#!/usr/bin/env node
/* Conferência da geometria do atlas 2D: SIMETRIA, pontos de referência e limites.
   A regra do projeto: o corpo é perfeitamente simétrico em torno da linha média (x = 300).
   Uso:
     node tools/check-geo.mjs                 confere todos os js/atlas/geo-*.js
     node tools/check-geo.mjs --files geo-base.js,geo-esqueleto.js
     node tools/check-geo.mjs --tol 1.5       tolerância (unidades) para "fora da pele" (padrão 2)
   O que confere, nas duas vistas:
     1. Itens 'par': desenhados só na metade esquerda da prancha (x <= 300). O espelho é automático, logo a simetria é exata.
     2. Itens 'meio': a forma tem de ser igual ao próprio espelho (desvio máximo 0,35 unidade).
     3. Itens 'esq' ou 'dir' (sem espelho): não são aceitos, porque quebram a simetria (use 'par' ou 'meio').
     4. Pontos de referência: os da linha média têm x = 300 exato; os outros ficam na metade esquerda e DENTRO da pele.
     5. Limites: nenhuma estrutura passa da pele (tolerância --tol).
     6. Cobertura: quais estruturas do registro ainda não têm desenho em cada vista (aviso, não erro).
   Sai com código 1 se houver erro. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT, parseArgs } from './_lib.mjs';

const a = parseArgs(process.argv.slice(2));
const TOL = Number(a.tol) || 2;
const SYM = 0.35;
const csv = (v, d) => (v && v !== true ? String(v).split(',').map((s) => s.trim()).filter(Boolean) : d);

const win = {};
const ctx = vm.createContext({ window: win, globalThis: win, console });
const load = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
load('js/ns.js'); load('js/data/registry.js'); load('js/atlas/geom.js');
const dir = path.join(ROOT, 'js/atlas');
let files = csv(a.files, fs.readdirSync(dir).filter((f) => /^geo-.*\.js$/.test(f)).sort());
if (!files.includes('geo-base.js')) files = ['geo-base.js', ...files];
files.sort((x, y) => (x === 'geo-base.js' ? -1 : y === 'geo-base.js' ? 1 : x.localeCompare(y)));
const fileOf = new Map();
const CA = win.CinesiAtlas, geo = CA.atlasGeo, R = CA.registry, MID = CA.geom.MID;
for (const f of files) {
  const before = { anterior: geo.views.anterior.length, posterior: geo.views.posterior.length };
  load('js/atlas/' + f);
  for (const v of ['anterior', 'posterior']) for (let i = before[v]; i < geo.views[v].length; i++) fileOf.set(geo.views[v][i], f);
}

/* ---- caminho SVG (M L C Q Z absolutos) -> polilinhas ---- */
function flatten(d, step = 14) {
  const tk = String(d).match(/[MLCQZ]|-?\d*\.?\d+(?:e-?\d+)?/gi) || [];
  const subs = []; let cur = null, i = 0, p = [0, 0], start = [0, 0];
  const num = () => parseFloat(tk[i++]);
  while (i < tk.length) {
    const c = tk[i++];
    if (c === 'M') { p = [num(), num()]; start = p; cur = [p]; subs.push(cur); }
    else if (c === 'L') { p = [num(), num()]; cur.push(p); }
    else if (c === 'C') {
      const c1 = [num(), num()], c2 = [num(), num()], e = [num(), num()];
      for (let k = 1; k <= step; k++) { const t = k / step, u = 1 - t; cur.push([u * u * u * p[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * e[0], u * u * u * p[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * e[1]]); }
      p = e;
    } else if (c === 'Q') {
      const c1 = [num(), num()], e = [num(), num()];
      for (let k = 1; k <= step; k++) { const t = k / step, u = 1 - t; cur.push([u * u * p[0] + 2 * u * t * c1[0] + t * t * e[0], u * u * p[1] + 2 * u * t * c1[1] + t * t * e[1]]); }
      p = e;
    } else if (c === 'Z') { cur.push(start); p = start; }
    else { i = tk.length; }
  }
  return subs.filter((s) => s.length > 1);
}
function distSeg(q, s0, s1) {
  const dx = s1[0] - s0[0], dy = s1[1] - s0[1], l2 = dx * dx + dy * dy;
  let t = l2 ? ((q[0] - s0[0]) * dx + (q[1] - s0[1]) * dy) / l2 : 0; t = Math.max(0, Math.min(1, t));
  return Math.hypot(q[0] - (s0[0] + t * dx), q[1] - (s0[1] + t * dy));
}
function distPoly(q, poly) { let m = Infinity; for (let i = 0; i + 1 < poly.length; i++) m = Math.min(m, distSeg(q, poly[i], poly[i + 1])); return m; }
function inside(q, poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const A = poly[i], B = poly[j];
    if ((A[1] > q[1]) !== (B[1] > q[1]) && q[0] < ((B[0] - A[0]) * (q[1] - A[1])) / (B[1] - A[1]) + A[0]) c = !c;
  }
  return c;
}
const r1 = (n) => Math.round(n * 10) / 10;

const errors = [], warns = [];
const err = (view, it, msg) => errors.push(`[${view}] ${it ? it.id + ' (' + (fileOf.get(it) || '?') + ')' : ''}: ${msg}`);

for (const view of ['anterior', 'posterior']) {
  const items = geo.views[view];
  const peleItem = items.find((it) => it.id === 'pele');
  const skin = peleItem ? flatten(CA.geom.shapeToPath(peleItem.shapes[0]), 24)[0] : null;
  if (!skin) { errors.push(`[${view}] não há silhueta (item 'pele')`); continue; }

  for (const it of items) {
    const side = it.side || 'par';
    const polys = [];
    for (const s of (it.shapes || []).concat(it.tendons || [])) for (const sub of flatten(CA.geom.shapeToPath(s))) polys.push({ pts: sub, closed: true });
    for (const l of it.lines || []) for (const sub of flatten(CA.geom.lineToPath(l))) polys.push({ pts: sub, closed: false });
    if (!polys.length) { err(view, it, 'item sem forma nem traço'); continue; }
    const all = polys.flatMap((p) => p.pts);
    if (all.some((p) => !Number.isFinite(p[0]) || !Number.isFinite(p[1]))) { err(view, it, 'coordenada inválida no caminho'); continue; }

    if (side === 'esq' || side === 'dir') err(view, it, `side '${side}' quebra a simetria: use 'par' (espelho automático) ou 'meio'`);
    if (side === 'par') {
      const maxX = Math.max(...all.map((p) => p[0]));
      if (maxX > MID + 0.05) err(view, it, `item 'par' passa da linha média (x máximo ${r1(maxX)}; o limite é 300). Desenhe só a metade esquerda.`);
    }
    if (side === 'meio') {
      /* cada ponto, espelhado, tem de cair sobre a própria forma */
      let worst = 0;
      for (const P of polys) for (const q of P.pts) {
        const m = [2 * MID - q[0], q[1]];
        let d = Infinity; for (const P2 of polys) d = Math.min(d, distPoly(m, P2.pts));
        if (d > worst) worst = d;
      }
      if (worst > SYM) err(view, it, `item 'meio' não é simétrico: desvio de ${r1(worst)} unidade(s) em relação ao próprio espelho. Monte a forma com a metade esquerda + espelho.`);
      if (it.label && Math.abs(it.label[0] - MID) > 0.05) err(view, it, `âncora (label) de item 'meio' fora da linha média: x = ${it.label[0]}`);
    }
    if (it.fibers && it.fibers.fan && side === 'meio' && Math.abs(it.fibers.fan[0] - MID) > 0.05) err(view, it, 'fibras em leque de item \'meio\' precisam convergir para a linha média');

    if (it.id !== 'pele') {
      let out = 0, where = null;
      for (const q of all) if (!inside(q, skin)) { const d = distPoly(q, skin); if (d > out) { out = d; where = q; } }
      if (out > TOL) err(view, it, `passa ${r1(out)} unidade(s) para fora da pele perto de [${r1(where[0])}, ${r1(where[1])}]`);
    }
  }

  /* cobertura (aviso) */
  const drawn = new Set(items.map((it) => it.id));
  const miss = R.estruturas.filter((e) => e.vistas.includes(view) && !drawn.has(e.id)).map((e) => e.id);
  const missB = R.ossos.filter((o) => !drawn.has(o.id)).map((o) => o.id);
  const missN = R.neurovascular.filter((n) => !drawn.has(n.id)).map((n) => n.id);
  if (miss.length) warns.push(`[${view}] ${miss.length} estruturas sem desenho: ${miss.join(', ')}`);
  if (missB.length) warns.push(`[${view}] ${missB.length} ossos sem desenho: ${missB.join(', ')}`);
  if (missN.length) warns.push(`[${view}] ${missN.length} nervos e artérias sem desenho: ${missN.join(', ')}`);
  const known = new Set([...R.estruturas.map((e) => e.id), ...R.ossos.map((o) => o.id), ...R.neurovascular.map((n) => n.id)]);
  for (const it of items) if (it.id !== 'pele' && !it.id.startsWith('detalhe') && !known.has(it.id)) err(view, it, 'id não existe no registro');
  for (const it of items) { const e = R.estruturas.find((x) => x.id === it.id); if (e && !e.vistas.includes(view)) err(view, it, `o registro não prevê desenho desta estrutura na vista ${view}`); }

  /* pontos de referência (uma vez por vista, contra a pele da vista) */
  for (const [name, p] of Object.entries(geo.landmarks || {})) {
    if (!Array.isArray(p)) continue;
    if (p[0] > MID + 0.001) errors.push(`[pontos] ${name}: x = ${p[0]} está na metade direita; marque só a metade esquerda (o espelho é 600 - x)`);
    if (!inside(p, skin) && distPoly(p, skin) > 0.5) errors.push(`[pontos/${view}] ${name} [${p}] está fora da pele`);
  }
}

console.log(`Geometria conferida: ${files.join(', ')}`);
console.log(`Itens: anterior ${geo.views.anterior.length}, posterior ${geo.views.posterior.length}; pontos de referência: ${Object.keys(geo.landmarks || {}).length}`);
if (warns.length) console.log('\nAvisos (' + warns.length + '):\n' + warns.map((w) => '  - ' + w).join('\n'));
if (errors.length) { console.log('\nERROS (' + errors.length + '):\n' + [...new Set(errors)].map((e) => '  - ' + e).join('\n')); process.exit(1); }
console.log('\nOK: corpo simétrico (pares por espelho exato, formas da linha média iguais ao próprio espelho), pontos de referência dentro da pele, nada fora dos limites.');
