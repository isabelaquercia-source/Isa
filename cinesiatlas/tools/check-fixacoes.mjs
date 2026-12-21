#!/usr/bin/env node
/* Conferência das FIXAÇÕES: cada músculo desenhado começa e termina no ponto de referência certo?
   Uso:
     node tools/check-fixacoes.mjs            lista só o que está fora da tolerância
     node tools/check-fixacoes.mjs --tudo     lista todas as medidas
     node tools/check-fixacoes.mjs --json     saída em JSON (para desenhar os pontos em uma prancha de conferência)
     node tools/check-fixacoes.mjs --tol 10   tolerância padrão em unidades da prancha (padrão 8, cerca de 1 cm no corpo)

   O QUE A TABELA É (proveniência)
     - "onde o músculo se fixa" é anatomia DOCUMENTADA em livro-texto (origem e inserção clássicas).
     - "onde isso cai na prancha" é um MARCO GRÁFICO RECONSTRUÍDO: usa os pontos de geo-base.js e a posição dos ossos
       desenhados em geo-esqueleto.js. Serve para manter o desenho coerente consigo mesmo. Não é medida de pessoa real
       nem validação clínica.
     - A medida é a distância, em unidades da prancha, do ponto até a forma do músculo (ventre + tendão). Zero = o ponto
       está dentro da forma. Só a metade esquerda da prancha é conferida: a outra é espelho exato.
   Sai com código 1 se alguma fixação passar da tolerância. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT, parseArgs } from './_lib.mjs';

const a = parseArgs(process.argv.slice(2));
const TOL = Number(a.tol) || 8;

const win = {};
const ctx = vm.createContext({ window: win, globalThis: win, console });
const load = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
load('js/ns.js'); load('js/data/registry.js'); load('js/atlas/geom.js'); load('js/atlas/geo-base.js');
for (const f of fs.readdirSync(path.join(ROOT, 'js/atlas')).filter((n) => /^geo-.*\.js$/.test(n) && n !== 'geo-base.js').sort()) load('js/atlas/' + f);
const CA = win.CinesiAtlas, geo = CA.atlasGeo, L = geo.landmarks;

function flatten(d, step = 16) {
  const tk = String(d).match(/[MLCQZ]|-?\d*\.?\d+(?:e-?\d+)?/gi) || [];
  const subs = []; let cur = null, i = 0, p = [0, 0], st = [0, 0];
  const num = () => parseFloat(tk[i++]);
  while (i < tk.length) {
    const c = tk[i++];
    if (c === 'M') { p = [num(), num()]; st = p; cur = [p]; subs.push(cur); }
    else if (c === 'L') { p = [num(), num()]; cur.push(p); }
    else if (c === 'C') { const c1 = [num(), num()], c2 = [num(), num()], e = [num(), num()]; for (let k = 1; k <= step; k++) { const t = k / step, u = 1 - t; cur.push([u * u * u * p[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * e[0], u * u * u * p[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * e[1]]); } p = e; }
    else if (c === 'Q') { const c1 = [num(), num()], e = [num(), num()]; for (let k = 1; k <= step; k++) { const t = k / step, u = 1 - t; cur.push([u * u * p[0] + 2 * u * t * c1[0] + t * t * e[0], u * u * p[1] + 2 * u * t * c1[1] + t * t * e[1]]); } p = e; }
    else if (c === 'Z') { cur.push(st); p = st; }
    else i = tk.length;
  }
  return subs.filter((s) => s.length > 1);
}
function inside(q, poly) { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const A = poly[i], B = poly[j]; if ((A[1] > q[1]) !== (B[1] > q[1]) && q[0] < ((B[0] - A[0]) * (q[1] - A[1])) / (B[1] - A[1]) + A[0]) c = !c; } return c; }
function near(q, s0, s1) { const dx = s1[0] - s0[0], dy = s1[1] - s0[1], l2 = dx * dx + dy * dy; let t = l2 ? ((q[0] - s0[0]) * dx + (q[1] - s0[1]) * dy) / l2 : 0; t = Math.max(0, Math.min(1, t)); return [s0[0] + t * dx, s0[1] + t * dy]; }
const r1 = (n) => Math.round(n * 10) / 10;

/* formas da metade esquerda, por vista e id */
const polys = { anterior: {}, posterior: {} };
for (const v of ['anterior', 'posterior']) for (const pt of geo.resolve(v)) {
  if (pt.lado === 'dir') continue;
  const arr = (polys[v][pt.id] = polys[v][pt.id] || []);
  for (const d of (pt.paths || []).concat(pt.tendons || [])) arr.push(...flatten(d));
}
function medida(view, ids, q) {
  let best = { d: Infinity, at: null };
  for (const id of ids) for (const po of polys[view][id] || []) {
    if (inside(q, po)) return { d: 0, at: q };
    for (let i = 0; i + 1 < po.length; i++) { const n = near(q, po[i], po[i + 1]); const d = Math.hypot(n[0] - q[0], n[1] - q[1]); if (d < best.d) best = { d, at: n }; }
  }
  return best;
}
/* posição nos ossos desenhados: faixa horizontal do osso na altura y (metade esquerda) */
function faixa(osso, y, view = 'anterior') {
  let lo = Infinity, hi = -Infinity;
  for (const po of polys[view][osso] || []) for (let i = 0; i + 1 < po.length; i++) {
    const A = po[i], B = po[i + 1];
    if ((A[1] - y) * (B[1] - y) > 0 || A[1] === B[1]) continue;
    const x = A[0] + ((y - A[1]) / (B[1] - A[1])) * (B[0] - A[0]); lo = Math.min(lo, x); hi = Math.max(hi, x);
  }
  if (!Number.isFinite(lo)) throw new Error('faixa: o osso "' + osso + '" não passa em y = ' + y);
  return [lo, hi];
}
const eixo = (osso, y, v) => { const f = faixa(osso, y, v); return [r1((f[0] + f[1]) / 2), y]; };
const lat = (osso, y, v) => [r1(faixa(osso, y, v)[0]), y];   /* borda de fora (longe da linha média) */
const med = (osso, y, v) => [r1(faixa(osso, y, v)[1]), y];   /* borda de dentro */

/* ---------------- tabela das fixações ----------------
   [vista, id do músculo, [ [papel, nome do ponto, ponto, tolerância?, outros ids que continuam o músculo?], ... ]]
   papel: 'O' = origem, 'I' = inserção. O ponto é um nome de geo.landmarks ou uma coordenada derivada dos ossos. */
const T = [
  ['anterior', 'esternocleidomastoideo', [['O', 'articulação esternoclavicular', 'articulacaoEsternoclavicular'], ['I', 'processo mastoide', 'processoMastoide']]],
  ['anterior', 'trapezio-descendente', [['I', 'acrômio', 'acromio', 10]]],
  ['anterior', 'deltoide', [['O', 'acrômio', 'acromio'], ['O', 'terço lateral da clavícula', [200, 273]], ['I', 'tuberosidade deltoidea', 'tuberosidadeDeltoidea']]],
  ['anterior', 'peitoral-maior', [['O', 'metade medial da clavícula', [255, 276]], ['O', 'borda do esterno', [293, 340]], ['I', 'crista do tubérculo maior do úmero', eixo('umero', 335), 10]]],
  ['anterior', 'reto-do-abdome', [['O', 'crista púbica', [290, 696]], ['I', 'cartilagens costais 5 a 7', [280, 408]]]],
  ['anterior', 'obliquo-externo', [['O', 'rebordo costal', 'rebordoCostal'], ['I', 'crista ilíaca', 'cristaIliaca'], ['I', 'tubérculo púbico', 'tuberculoPubico']]],
  ['anterior', 'biceps-braquial', [['O', 'processo coracoide', 'processoCoracoide'], ['I', 'tuberosidade do rádio', eixo('radio', 536)]]],
  ['anterior', 'braquial', [['O', 'metade distal do úmero', eixo('umero', 420)], ['I', 'tuberosidade da ulna', eixo('ulna', 533)]]],
  ['anterior', 'pronador-redondo', [['O', 'epicôndilo medial', 'epicondiloMedial'], ['I', 'meio do rádio, face lateral', lat('radio', 586)]]],
  ['anterior', 'flexores-do-antebraco', [['O', 'epicôndilo medial', 'epicondiloMedial'], ['I', 'pisiforme', 'pisiforme']]],
  ['anterior', 'braquiorradial', [['O', 'crista supracondilar lateral do úmero', lat('umero', 465)], ['I', 'processo estiloide do rádio', 'estiloideDoRadio']]],
  ['anterior', 'tensor-da-fascia-lata', [['O', 'espinha ilíaca anterossuperior', 'eias']]],
  ['anterior', 'trato-iliotibial', [['O', 'crista ilíaca', 'cristaIliaca'], ['I', 'tubérculo de Gerdy', 'tuberculoDeGerdy']]],
  ['anterior', 'reto-femoral', [['O', 'espinha ilíaca anteroinferior', 'eiai'], ['I', 'base da patela', [239.5, 947], 8, ['ligamento-da-patela']]]],
  ['anterior', 'vasto-lateral', [['O', 'base do trocanter maior', [197, 696]], ['I', 'borda lateral da patela', lat('patela', 952), 8, ['ligamento-da-patela']]]],
  ['anterior', 'vasto-medial', [['I', 'borda medial da patela', med('patela', 957), 8, ['ligamento-da-patela']]]],
  ['anterior', 'sartorio', [['O', 'espinha ilíaca anterossuperior', 'eias'], ['I', 'pata de ganso', 'pataDeGanso']]],
  ['anterior', 'gracil', [['O', 'ramo inferior do púbis', [287, 708]], ['I', 'pata de ganso', 'pataDeGanso']]],
  ['anterior', 'adutor-longo', [['O', 'corpo do púbis', [282, 703]], ['I', 'margem medial do fêmur (a linha áspera fica atrás)', med('femur', 850), 10]]],
  ['anterior', 'pectineo', [['O', 'linha pectínea do púbis', [268, 686]], ['I', 'abaixo do trocanter menor', [231, 748]]]],
  ['anterior', 'ligamento-da-patela', [['O', 'ápice da patela', [239.5, 974]], ['I', 'tuberosidade da tíbia', 'tuberosidadeDaTibia']]],
  ['anterior', 'tibial-anterior', [['O', 'côndilo lateral da tíbia', lat('tibia', 1030), 10], ['I', 'cuneiforme medial e base do primeiro metatarso', [256, 1316]]]],
  ['anterior', 'extensores-longos-dos-dedos', [['O', 'côndilo lateral da tíbia e fíbula', [219, 1022]]]],
  ['anterior', 'fibulares', [['O', 'cabeça da fíbula', 'cabecaDaFibula'], ['I', 'base do quinto metatarso', 'baseDoQuintoMetatarso']]],

  ['posterior', 'trapezio-descendente', [['O', 'protuberância occipital', 'protuberanciaOccipital'], ['I', 'acrômio (margem medial; o osso tem cerca de 2 cm e fica sem músculo por cima)', 'acromio', 12]]],
  ['posterior', 'trapezio-transverso', [['O', 'C7', 'c7'], ['I', 'acrômio', 'acromio', 12], ['I', 'espinha da escápula', [210, 284]]]],
  ['posterior', 'trapezio-ascendente', [['O', 'T12', 't12'], ['O', 'T7', 't7'], ['I', 'raiz da espinha da escápula', 'espinhaDaEscapula']]],
  ['posterior', 'deltoide', [['O', 'espinha da escápula', [210, 284]], ['O', 'acrômio', 'acromio'], ['I', 'tuberosidade deltoidea', 'tuberosidadeDeltoidea']]],
  ['posterior', 'infraespinal', [['O', 'fossa infraespinal', [226, 335]], ['I', 'tubérculo maior do úmero', 'tuberculoMaiorDoUmero']]],
  ['posterior', 'redondo-menor', [['O', 'margem lateral da escápula', [212, 340]], ['I', 'tubérculo maior, faceta inferior', [158, 297]]]],
  ['posterior', 'redondo-maior', [['O', 'ângulo inferior da escápula', 'anguloInferiorDaEscapula'], ['I', 'passa para a frente do úmero, na axila', [188, 338]]]],
  ['posterior', 'latissimo-do-dorso', [['O', 'T7', 't7', 8, ['fascia-toracolombar', 'trapezio-ascendente']], ['O', 'L5, pela fáscia toracolombar', 'l5', 8, ['fascia-toracolombar']], ['O', 'crista ilíaca, parte de trás', [243, 580], 8, ['fascia-toracolombar']], ['I', 'passa para a frente do úmero, na axila', [186, 352]]]],
  ['posterior', 'triceps-braquial', [['O', 'tubérculo infraglenoidal', [190, 318]], ['I', 'olécrano', 'olecrano']]],
  ['posterior', 'extensores-do-antebraco', [['O', 'epicôndilo lateral', 'epicondiloLateral'], ['I', 'dorso do punho', 'punho']]],
  ['posterior', 'braquiorradial', [['O', 'crista supracondilar lateral do úmero', lat('umero', 465, 'posterior')], ['I', 'processo estiloide do rádio', 'estiloideDoRadio']]],
  ['posterior', 'flexores-do-antebraco', [['O', 'epicôndilo medial', 'epicondiloMedial'], ['O', 'olécrano, lado medial', [L.olecrano[0] + 5, L.olecrano[1] + 3]], ['I', 'pisiforme', 'pisiforme']]],
  ['posterior', 'gluteo-maximo', [['O', 'espinha ilíaca posterossuperior', 'eips'], ['O', 'borda do sacro e cóccix', [294, 672]], ['I', 'tuberosidade glútea do fêmur', lat('femur', 768, 'posterior')], ['I', 'trato iliotibial', [203, 740]]]],
  ['posterior', 'gluteo-medio', [['O', 'crista ilíaca', 'cristaIliaca'], ['I', 'trocanter maior', 'trocanterMaior']]],
  ['posterior', 'biceps-femoral', [['O', 'túber isquiático', 'tuberIsquiatico'], ['I', 'cabeça da fíbula', 'cabecaDaFibula']]],
  ['posterior', 'semitendineo', [['O', 'túber isquiático', 'tuberIsquiatico'], ['I', 'margem medial da tíbia (a pata de ganso fica na frente)', med('tibia', 1014, 'posterior')]]],
  ['posterior', 'semimembranaceo', [['O', 'túber isquiático', 'tuberIsquiatico'], ['I', 'côndilo medial da tíbia', [262, 1000]]]],
  ['posterior', 'adutor-magno', [['O', 'túber isquiático e ramo do ísquio', [268, 722]], ['I', 'tubérculo adutor do fêmur', [270, 964]]]],
  ['posterior', 'gastrocnemio', [['O', 'côndilo lateral do fêmur', [219, 962]], ['O', 'côndilo medial do fêmur', [263, 962]], ['I', 'calcâneo, pelo tendão', 'calcanhar', 10, ['tendao-calcaneo']]]],
  ['posterior', 'soleo', [['O', 'cabeça da fíbula, por trás', [214, 1014]], ['I', 'calcâneo, pelo tendão', 'calcanhar', 10, ['tendao-calcaneo']]]],
  ['posterior', 'fibulares', [['O', 'cabeça da fíbula', 'cabecaDaFibula'], ['I', 'atrás do maléolo lateral', 'maleoloLateral']]]
];

const rows = [];
for (const [view, id, fix] of T) {
  if (!polys[view][id]) { rows.push({ view, id, erro: 'sem desenho nesta vista' }); continue; }
  for (const [papel, nome, ref, tol, mais] of fix) {
    const p = typeof ref === 'string' ? L[ref] : ref;
    if (!p) { rows.push({ view, id, papel, nome, erro: 'ponto "' + ref + '" não existe em geo.landmarks' }); continue; }
    const m = medida(view, [id].concat(mais || []), p);
    rows.push({ view, id, papel, nome, ponto: [r1(p[0]), r1(p[1])], dist: r1(m.d), perto: m.at ? [r1(m.at[0]), r1(m.at[1])] : null, tol: tol || TOL, ok: m.d <= (tol || TOL) });
  }
}
if (a.json) { process.stdout.write(JSON.stringify(rows)); process.exit(0); }
const ruins = rows.filter((r) => r.erro || !r.ok);
for (const r of (a.tudo ? rows : ruins)) {
  if (r.erro) { console.log(`ERRO  [${r.view}] ${r.id}: ${r.erro}`); continue; }
  console.log(`${r.ok ? 'ok   ' : 'FORA '} [${r.view}] ${r.id.padEnd(28)} ${r.papel} ${r.nome.padEnd(44)} ponto ${String(r.ponto).padEnd(13)} distância ${String(r.dist).padStart(5)}${r.ok ? '' : '  (músculo mais perto em ' + r.perto + ', tolerância ' + r.tol + ')'}`);
}
console.log(`\nFixações conferidas: ${rows.length}. Dentro da tolerância: ${rows.length - ruins.length}. Fora: ${ruins.length}.`);
process.exit(ruins.length ? 1 : 0);
