#!/usr/bin/env node
/* Valida os arquivos de conteúdo em js/data/ contra o registro (js/data/registry.js).
   Uso:  node tools/validate-data.mjs [--only estruturas|cadeias|movimentos|ossos|articulacoes|neurovascular] [--partial]
         node tools/validate-data.mjs --file js/data/<arquivo>.js     (valida só esse arquivo)
   --partial : não reclama de itens do registro que ainda não têm ficha (útil enquanto se escreve um arquivo).
   Sai com código 1 se houver erros. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;
const oneFile = args.includes('--file') ? path.basename(args[args.indexOf('--file') + 1]) : null; // valida só um arquivo (implica --partial)
const partial = args.includes('--partial') || !!oneFile;

const win = {};
const ctx = vm.createContext({ window: win, console });
const load = (rel) => vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), ctx, { filename: rel });
load('js/ns.js');
load('js/data/registry.js');
const dataDir = path.join(root, 'js/data');
const files = fs.readdirSync(dataDir).filter((f) => f.endsWith('.js') && f !== 'registry.js' && (!oneFile || f === oneFile)).sort();
if (oneFile && !files.length) { console.log('Arquivo não encontrado em js/data/: ' + oneFile); process.exit(1); }
const errors = [];
const warns = [];
for (const f of files) {
  try { load('js/data/' + f); } catch (e) { errors.push(`[${f}] erro ao carregar: ${e.message}`); }
}
const CA = win.CinesiAtlas;
const reg = CA.registry;
const D = CA.data;

const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);
const isStr = (v, min = 1, max = 2000) => typeof v === 'string' && v.trim().length >= min && v.length <= max;
const isArr = (v, min = 0, max = 99) => Array.isArray(v) && v.length >= min && v.length <= max;
const strArr = (v, min, max, smax = 400) => isArr(v, min, max) && v.every((s) => isStr(s, 1, smax));
const emojiRe = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;
const words = (s) => (typeof s === 'string' ? s.trim().split(/\s+/).filter(Boolean).length : 0);

function dupes(kind) {
  const seen = new Set();
  for (const it of D[kind]) {
    if (!it || !isStr(it.id)) { err(`[${kind}] item sem id`); continue; }
    if (seen.has(it.id)) err(`[${kind}] id duplicado: ${it.id}`);
    seen.add(it.id);
  }
  return seen;
}
function scanEmoji(kind) {
  for (const it of D[kind]) {
    const s = JSON.stringify(it);
    if (emojiRe.test(s)) err(`[${kind}/${it.id}] contém emoji ou símbolo decorativo; remova`);
    if (/—/.test(s)) warn(`[${kind}/${it.id}] contém travessão (—); prefira vírgula, dois-pontos ou ponto`);
  }
}
const estIds = new Set(reg.estruturas.map((e) => e.id));
const artIds = new Set(reg.articulacoes.map((e) => e.id));
const cadIds = new Set(reg.cadeias.map((e) => e.id));
const refs = (where, list, set, label) => {
  if (!Array.isArray(list)) { err(`${where}: deveria ser um array de ids (${label})`); return; }
  for (const id of list) if (!set.has(id)) err(`${where}: id inexistente no registro (${label}): "${id}"`);
};

/* ---------- estruturas ---------- */
function vEstruturas() {
  const k = 'estruturas';
  const seen = dupes(k);
  scanEmoji(k);
  for (const r of reg.estruturas) if (!seen.has(r.id) && !partial) err(`[${k}] falta a ficha de "${r.id}"`);
  for (const e of D[k]) {
    const w = `[${k}/${e.id}]`;
    const r = reg.estruturas.find((x) => x.id === e.id);
    if (!r) { err(`${w} id não existe no registro`); continue; }
    if (e.nome !== r.nome) err(`${w} nome deve ser exatamente "${r.nome}"`);
    if (!isStr(e.latim, 3, 160)) err(`${w} latim ausente`);
    if (!isStr(e.grupo, 3, 80)) err(`${w} grupo ausente`);
    if (!isStr(e.onde, 15, 220)) err(`${w} onde: 1 frase (15–220 caracteres)`);
    if (!strArr(e.origem, 1, 6, 220)) err(`${w} origem: array de 1–6 textos`);
    if (!strArr(e.insercao, 1, 6, 220)) err(`${w} insercao: array de 1–6 textos`);
    if (!strArr(e.acoes, 1, 6, 160)) err(`${w} acoes: array de 1–6 textos`);
    if (r.tipo === 'musculo') {
      if (!e.inervacao || !isStr(e.inervacao.nervo, 3, 160) || !isStr(e.inervacao.raizes, 1, 60)) err(`${w} inervacao: { nervo, raizes } obrigatório para músculo`);
    } else if (e.inervacao !== null && e.inervacao !== undefined) {
      if (!isStr(e.inervacao.nervo, 3, 160)) err(`${w} inervacao: use null ou { nervo, raizes }`);
    }
    refs(`${w} articulacoes`, e.articulacoes, artIds, 'articulação');
    if (!isStr(e.funcaoSimples, 20, 260)) err(`${w} funcaoSimples: 1–2 frases simples (20–260 caracteres)`);
    if (!isStr(e.relevancia, 80, 600)) err(`${w} relevancia: 2–3 frases (80–600 caracteres)`);
    if (!['prender', 'enfraquecer', 'ambos', 'variavel'].includes(e.tendencia)) err(`${w} tendencia: prender | enfraquecer | ambos | variavel`);
    if (!isStr(e.tendenciaTexto, 20, 320)) err(`${w} tendenciaTexto: 1–2 frases`);
    if (!strArr(e.sinais, 1, 4, 200)) err(`${w} sinais: array de 1–4 textos`);
    const ec = e.emCasa;
    if (!ec || typeof ec !== 'object') err(`${w} emCasa: objeto { soltar, alongar, ativar, fortalecer }`);
    else {
      for (const key of ['soltar', 'alongar', 'ativar', 'fortalecer']) {
        if (!(key in ec)) err(`${w} emCasa.${key}: ausente (use texto ou null)`);
        else if (ec[key] !== null && !isStr(ec[key], 10, 300)) err(`${w} emCasa.${key}: texto (10–300) ou null`);
      }
      if (['soltar', 'alongar', 'ativar', 'fortalecer'].every((key) => ec[key] === null)) warn(`${w} emCasa: todos nulos`);
    }
    refs(`${w} sinergistas`, e.sinergistas, estIds, 'estrutura');
    refs(`${w} antagonistas`, e.antagonistas, estIds, 'estrutura');
    if (Array.isArray(e.sinergistas) && e.sinergistas.includes(e.id)) err(`${w} sinergistas contém a si mesmo`);
    if (e.curiosidade != null && !isStr(e.curiosidade, 10, 300)) err(`${w} curiosidade: texto curto ou omitir`);
    for (const forb of ['cadeias', 'tipo', 'regiao', 'camada', 'vistas']) if (forb in e) err(`${w} não escreva o campo "${forb}": ele é derivado do registro`);
  }
}

/* ---------- cadeias ---------- */
function vCadeias() {
  const k = 'cadeias';
  const seen = dupes(k);
  scanEmoji(k);
  for (const r of reg.cadeias) if (!seen.has(r.id) && !partial) err(`[${k}] falta a cadeia "${r.id}"`);
  for (const c of D[k]) {
    const w = `[${k}/${c.id}]`;
    const r = reg.cadeias.find((x) => x.id === c.id);
    if (!r) { err(`${w} id não existe no registro`); continue; }
    if (c.sigla !== r.sigla) err(`${w} sigla deve ser "${r.sigla}"`);
    if (c.nome !== r.nome) err(`${w} nome deve ser "${r.nome}"`);
    if (c.grupo !== r.grupo) err(`${w} grupo deve ser "${r.grupo}"`);
    if (!isStr(c.nomeEn, 5, 60) || !isStr(c.siglaEn, 2, 8)) err(`${w} nomeEn/siglaEn ausentes`);
    if (!isStr(c.resumo, 40, 260)) err(`${w} resumo: 1–2 frases (40–260 caracteres)`);
    if (words(c.descricao) < 50 || words(c.descricao) > 140) err(`${w} descricao: 50–140 palavras (tem ${words(c.descricao)})`);
    if (!isStr(c.funcaoPostural, 30, 420)) err(`${w} funcaoPostural ausente`);
    if (!isStr(c.funcaoMovimento, 30, 420)) err(`${w} funcaoMovimento ausente`);
    if (!isArr(c.trajeto, 3, 30)) { err(`${w} trajeto: array com 3+ segmentos`); continue; }
    let nTrilhos = 0;
    c.trajeto.forEach((s, i) => {
      const ws = `${w} trajeto[${i}]`;
      if (!s || !['estacao', 'trilho'].includes(s.tipo)) { err(`${ws} tipo: estacao | trilho`); return; }
      if (!isStr(s.nome, 3, 160)) err(`${ws} nome ausente`);
      if (s.tipo === 'trilho') {
        nTrilhos++;
        if (!isArr(s.estruturas, 1, 8)) err(`${ws} trilho precisa de estruturas (1+ ids do registro)`);
        else refs(`${ws} estruturas`, s.estruturas, estIds, 'estrutura');
      } else if (s.estruturas && s.estruturas.length) refs(`${ws} estruturas`, s.estruturas, estIds, 'estrutura');
    });
    if (nTrilhos < 2) err(`${w} trajeto precisa de pelo menos 2 trilhos`);
    if (!['anterior', 'posterior'].includes(c.vistaPrincipal)) err(`${w} vistaPrincipal: anterior | posterior`);
    if (!['bilateral', 'cruzada'].includes(c.lado)) err(`${w} lado: bilateral | cruzada`);
    if (!strArr(c.sinais, 3, 5, 220)) err(`${w} sinais: 3–5 textos`);
    const x = c.experimento;
    if (!x || !isStr(x.titulo, 3, 80) || !strArr(x.passos, 2, 5, 260) || !isStr(x.nota, 10, 300)) err(`${w} experimento: { titulo, passos[2–5], nota }`);
    const ec = c.emCasa;
    if (!ec || !strArr(ec.soltar, 0, 3, 260) || !strArr(ec.alongar, 0, 3, 260) || !strArr(ec.fortalecer, 0, 3, 260)) err(`${w} emCasa: { soltar[], alongar[], fortalecer[] } com 0–3 textos cada`);
    const ev = c.evidencia;
    if (!ev || !['forte', 'moderada', 'limitada', 'sem-evidencia'].includes(ev.nivel) || !isStr(ev.texto, 40, 520) || !strArr(ev.fontes, 1, 4, 300)) err(`${w} evidencia: { nivel: forte|moderada|limitada|sem-evidencia, texto, fontes[1–4] }`);
    if (!reg.demosCadeia.includes(c.movimento3d)) err(`${w} movimento3d deve ser um de: ${reg.demosCadeia.join(', ')}`);
    if ('estruturas' in c) err(`${w} não escreva "estruturas": é derivado do trajeto`);
  }
}

/* ---------- movimentos ---------- */
function vMovimentos() {
  const k = 'movimentos';
  const seen = dupes(k);
  scanEmoji(k);
  for (const r of reg.movimentos) if (!seen.has(r.id) && !partial) err(`[${k}] falta o movimento "${r.id}"`);
  for (const m of D[k]) {
    const w = `[${k}/${m.id}]`;
    const r = reg.movimentos.find((x) => x.id === m.id);
    if (!r) { err(`${w} id não existe no registro`); continue; }
    if (m.nome !== r.nome) err(`${w} nome deve ser "${r.nome}"`);
    if (!isStr(m.nomeCurto, 3, 34)) err(`${w} nomeCurto (até 34 caracteres)`);
    if (!isStr(m.padrao, 3, 40)) err(`${w} padrao ausente`);
    if (!isStr(m.descricao, 60, 520)) err(`${w} descricao: 2–3 frases`);
    if (!strArr(m.comoFazer, 3, 5, 240)) err(`${w} comoFazer: 3–5 passos`);
    const id = m.ideal;
    if (!id) { err(`${w} ideal ausente`); } else {
      if (!strArr(id.pontos, 5, 5, 40)) err(`${w} ideal.pontos: exatamente 5 textos curtos (até 40 caracteres)`);
      if (!isStr(id.explicacao, 60, 520)) err(`${w} ideal.explicacao: 2–3 frases`);
      if (!id.ativacao) err(`${w} ideal.ativacao ausente`);
      else {
        refs(`${w} ideal.ativacao.principais`, id.ativacao.principais, estIds, 'estrutura');
        refs(`${w} ideal.ativacao.estabilizadores`, id.ativacao.estabilizadores, estIds, 'estrutura');
        if (!isArr(id.ativacao.principais, 1, 8)) err(`${w} ideal.ativacao.principais: 1–8 ids`);
      }
    }
    if (!Array.isArray(m.compensacoes)) { err(`${w} compensacoes ausente`); continue; }
    const cseen = new Set(m.compensacoes.map((c) => c && c.id));
    for (const rc of r.compensacoes) if (!cseen.has(rc.id)) err(`${w} falta a compensação "${rc.id}"`);
    for (const c of m.compensacoes) {
      const wc = `${w}/${c.id}`;
      const rc = r.compensacoes.find((x) => x.id === c.id);
      if (!rc) { err(`${wc} compensação não existe no registro`); continue; }
      if (c.nome !== rc.nome) err(`${wc} nome deve ser "${rc.nome}"`);
      if (!isStr(c.oQueSeVe, 30, 320)) err(`${wc} oQueSeVe: 1–2 frases`);
      if (!strArr(c.pontos, 5, 5, 44)) err(`${wc} pontos: exatamente 5 textos curtos (até 44 caracteres)`);
      if (!isStr(c.porQue, 60, 620)) err(`${wc} porQue: 2–3 frases`);
      refs(`${wc} presos`, c.presos, estIds, 'estrutura');
      refs(`${wc} fracos`, c.fracos, estIds, 'estrutura');
      refs(`${wc} sobrecarga`, c.sobrecarga, estIds, 'estrutura');
      if (!artIds.has(c.articulacaoChave)) err(`${wc} articulacaoChave: id de articulação do registro`);
      if (!isArr(c.correcao, 4, 4)) err(`${wc} correcao: exatamente 4 passos`);
      else {
        const ordem = ['soltar', 'mobilizar', 'ativar', 'integrar'];
        c.correcao.forEach((p, i) => {
          if (!p || p.passo !== ordem[i]) err(`${wc} correcao[${i}].passo deve ser "${ordem[i]}"`);
          if (!p || !isStr(p.titulo, 3, 48)) err(`${wc} correcao[${i}].titulo (até 48 caracteres)`);
          if (!p || !isStr(p.texto, 20, 300)) err(`${wc} correcao[${i}].texto (20–300 caracteres)`);
          if (p) refs(`${wc} correcao[${i}].estruturas`, p.estruturas, estIds, 'estrutura');
        });
      }
      if (!isArr(c.dicas, 4, 4)) err(`${wc} dicas: exatamente 4`);
      else c.dicas.forEach((d, i) => {
        if (!d || !isStr(d.titulo, 3, 34)) err(`${wc} dicas[${i}].titulo (até 34 caracteres)`);
        if (!d || !isStr(d.texto, 20, 150)) err(`${wc} dicas[${i}].texto (20–150 caracteres)`);
      });
      if (c.teste !== null && c.teste !== undefined) {
        if (!isStr(c.teste.nome, 3, 60) || !isStr(c.teste.como, 30, 420) || !isStr(c.teste.referencia, 5, 220)) err(`${wc} teste: null ou { nome, como, referencia }`);
      }
    }
  }
}

/* ---------- ossos, articulações, neurovascular ---------- */
function vOssos() {
  const k = 'ossos';
  const seen = dupes(k); scanEmoji(k);
  for (const r of reg.ossos) if (!seen.has(r.id) && !partial) err(`[${k}] falta "${r.id}"`);
  for (const o of D[k]) {
    const w = `[${k}/${o.id}]`;
    const r = reg.ossos.find((x) => x.id === o.id);
    if (!r) { err(`${w} id não existe no registro`); continue; }
    if (o.nome !== r.nome) err(`${w} nome deve ser "${r.nome}"`);
    if (!isStr(o.latim, 2, 160)) err(`${w} latim ausente`);
    if (!isStr(o.descricao, 60, 420)) err(`${w} descricao: 1–3 frases`);
    if (!strArr(o.marcos, 1, 8, 200)) err(`${w} marcos: 1–8 acidentes ósseos relevantes`);
    refs(`${w} estruturas`, o.estruturas, estIds, 'estrutura');
  }
}
function vArticulacoes() {
  const k = 'articulacoes';
  const seen = dupes(k); scanEmoji(k);
  for (const r of reg.articulacoes) if (!seen.has(r.id) && !partial) err(`[${k}] falta "${r.id}"`);
  for (const a of D[k]) {
    const w = `[${k}/${a.id}]`;
    const r = reg.articulacoes.find((x) => x.id === a.id);
    if (!r) { err(`${w} id não existe no registro`); continue; }
    if (a.nome !== r.nome) err(`${w} nome deve ser "${r.nome}"`);
    if (!['mobilidade', 'estabilidade'].includes(a.papel)) err(`${w} papel: mobilidade | estabilidade`);
    if (!isStr(a.tipoArticular, 5, 200)) err(`${w} tipoArticular ausente`);
    if (!strArr(a.movimentos, 1, 8, 120)) err(`${w} movimentos: 1–8`);
    if (!isStr(a.funcao, 40, 420)) err(`${w} funcao: 1–3 frases`);
    if (!isStr(a.quandoFalha, 40, 420)) err(`${w} quandoFalha: 1–3 frases`);
    refs(`${w} prende`, a.prende, estIds, 'estrutura');
    refs(`${w} enfraquece`, a.enfraquece, estIds, 'estrutura');
    if (a.teste !== null && a.teste !== undefined) {
      if (!isStr(a.teste.nome, 3, 60) || !isStr(a.teste.como, 30, 420) || !isStr(a.teste.referencia, 5, 220)) err(`${w} teste: null ou { nome, como, referencia }`);
    }
  }
}
function vNeuro() {
  const k = 'neurovascular';
  const seen = dupes(k); scanEmoji(k);
  for (const r of reg.neurovascular) if (!seen.has(r.id) && !partial) err(`[${k}] falta "${r.id}"`);
  for (const n of D[k]) {
    const w = `[${k}/${n.id}]`;
    const r = reg.neurovascular.find((x) => x.id === n.id);
    if (!r) { err(`${w} id não existe no registro`); continue; }
    if (n.nome !== r.nome) err(`${w} nome deve ser "${r.nome}"`);
    if (n.tipo !== r.tipo) err(`${w} tipo deve ser "${r.tipo}"`);
    if (!isStr(n.latim, 2, 160)) err(`${w} latim ausente`);
    if (!isStr(n.origem, 5, 260)) err(`${w} origem ausente`);
    if (!isStr(n.trajeto, 40, 420)) err(`${w} trajeto: 1–3 frases`);
    if (!isStr(n.supre, 20, 420)) err(`${w} supre: o que inerva ou irriga`);
    if (!isStr(n.relevancia, 40, 420)) err(`${w} relevancia: 1–3 frases`);
    refs(`${w} estruturas`, n.estruturas, estIds, 'estrutura');
  }
}

const table = { estruturas: vEstruturas, cadeias: vCadeias, movimentos: vMovimentos, ossos: vOssos, articulacoes: vArticulacoes, neurovascular: vNeuro };
for (const [k, fn] of Object.entries(table)) if (!only || only === k) fn();

if (!only && !oneFile) {
  try { CA.data.finalize(); } catch (e) { err('finalize() falhou: ' + e.message); }
  if (!partial && D.ready) {
    for (const e of D.estruturas) if (!e.cadeias.length) warn(`[estruturas/${e.id}] não aparece em nenhuma cadeia`);
  }
}

const count = Object.fromEntries(D._kinds.map((k) => [k, D[k].length]));
console.log('Arquivos:', files.join(', ') || '(nenhum)');
console.log('Itens:', JSON.stringify(count));
if (warns.length) console.log(`\nAvisos (${warns.length}):\n` + warns.map((w) => '  - ' + w).join('\n'));
if (errors.length) {
  console.log(`\nERROS (${errors.length}):\n` + errors.map((e) => '  x ' + e).join('\n'));
  process.exit(1);
}
console.log('\nOK: dados válidos.');
