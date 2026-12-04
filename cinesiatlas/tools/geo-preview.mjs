#!/usr/bin/env node
/* Pré-visualização da geometria do atlas 2D (independente do motor js/atlas/atlas.js).
   Carrega js/ns.js, js/data/registry.js, js/atlas/geom.js e os arquivos de geometria, e gera um PNG.
   Uso:
     node tools/geo-preview.mjs --view anterior --out /caminho/x.png
   Opções:
     --view anterior|posterior
     --files a.js,b.js      arquivos de geometria (relativos a js/atlas/). Padrão: todos os geo-*.js
     --layers pele,musculos,conectivo      camadas a desenhar (padrão: pele,musculos,conectivo,detalhe).
                                           Todas: pele,esqueleto,profundos,arterias,nervos,musculos,conectivo,detalhe
     --fade musculos        camadas desenhadas bem apagadas (contexto)
     --only id1,id2         destaca só esses ids (o resto fica apagado)
     --labels               escreve o id de cada estrutura na âncora
     --grid                 grade de 50 em 50 unidades com coordenadas
     --landmarks            desenha os pontos de referência (CA.atlasGeo.landmarks) com nome
     --crop x,y,w,h         recorte em unidades da prancha (ex.: 150,250,300,350)
     --width 900            largura do PNG em pixels (padrão: 900; a altura acompanha)
     --flat                 cores chapadas por id (ajuda a ver sobreposição e limites)
     --half                 não espelha os itens 'par' (mostra só o que foi desenhado)
   Também imprime avisos: ids sem registro, ids do registro ainda sem desenho na vista, erros de caminho. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT, loadPlaywright, parseArgs } from './_lib.mjs';

const a = parseArgs(process.argv.slice(2));
const view = a.view === 'posterior' ? 'posterior' : 'anterior';
const out = a.out || '/tmp/claude-0/s/587985932357/scratchpad/geo.png';
const csv = (v, d) => (v && v !== true ? String(v).split(',').map((s) => s.trim()).filter(Boolean) : d);
const layers = csv(a.layers, ['pele', 'musculos', 'conectivo', 'detalhe']);
const fade = csv(a.fade, []);
const only = csv(a.only, null);

const win = {};
const ctx = vm.createContext({ window: win, globalThis: win, console });
const load = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
load('js/ns.js'); load('js/data/registry.js'); load('js/atlas/geom.js');
const dir = path.join(ROOT, 'js/atlas');
const files = csv(a.files, fs.readdirSync(dir).filter((f) => /^geo-.*\.js$/.test(f)).sort((x, y) => (x === 'geo-base.js' ? -1 : y === 'geo-base.js' ? 1 : x.localeCompare(y))));
const notes = [];
for (const f of files) {
  try { load('js/atlas/' + f); } catch (e) { notes.push(`ERRO ao carregar ${f}: ${e.message}`); }
}
const CA = win.CinesiAtlas, geo = CA.atlasGeo, G = CA.geom, reg = CA.registry;
if (a.half) for (const it of geo.views[view]) if ((it.side || 'par') === 'par') it.side = 'esq';
let parts = [];
try { parts = geo.resolve(view); } catch (e) { notes.push('ERRO em resolve(): ' + e.message); }

/* conferências */
const known = new Set([...reg.estruturas.map((e) => e.id), ...reg.ossos.map((e) => e.id), ...reg.neurovascular.map((e) => e.id)]);
const drawn = new Set(geo.views[view].map((i) => i.id));
for (const id of drawn) if (!known.has(id) && id !== 'pele' && !id.startsWith('detalhe')) notes.push(`id fora do registro: "${id}"`);
const expected = reg.estruturas.filter((e) => e.vistas.includes(view)).map((e) => e.id);
const missing = expected.filter((id) => !drawn.has(id));
for (const p of parts) for (const d of p.paths) if (!d || /NaN|undefined/.test(d)) notes.push(`caminho inválido em "${p.id}"`);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const palette = { pele: ['#f6ece4', '#c9b3a4'], esqueleto: ['#f3eddc', '#a89a78'], profundos: ['#d9a08f', '#8a5546'], arterias: ['none', '#cf4040'], nervos: ['none', '#c9971a'], musculos: ['#e3b3a3', '#9c6b5c'], conectivo: ['#f8f5ee', '#b3aa94'], detalhe: ['none', '#a48d7f'] };
function hue(id) { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 360; return h; }
let body = '';
for (const p of parts) {
  if (!layers.includes(p.layer) && !fade.includes(p.layer)) continue;
  const faded = fade.includes(p.layer) || (only && !only.includes(p.id) && p.layer !== 'pele');
  let [fill, stroke] = palette[p.layer] || ['#ddd', '#888'];
  if (a.flat && p.layer !== 'pele' && fill !== 'none') { fill = `hsl(${hue(p.id)} 62% 70%)`; stroke = `hsl(${hue(p.id)} 50% 34%)`; }
  if (only && only.includes(p.id)) { fill = fill === 'none' ? 'none' : '#1aa5a0'; stroke = '#0b6f6c'; }
  const op = faded ? 0.18 : 1;
  body += `<g opacity="${op}" data-id="${p.id}">`;
  for (const d of p.paths) body += `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${p.layer === 'pele' ? 1.6 : 1.1}" stroke-linejoin="round"/>`;
  const lineStroke = (p.layer === 'nervos' || p.layer === 'arterias' || p.layer === 'detalhe') ? stroke : stroke;
  for (const l of p.lines) body += `<path d="${l.d}" fill="none" stroke="${lineStroke}" stroke-width="${p.paths.length ? Math.min(l.w, 1.4) : l.w}" stroke-linecap="round" stroke-linejoin="round" opacity="${p.paths.length ? 0.7 : 1}"/>`;
  body += '</g>';
}
let overlay = '';
if (a.grid) {
  for (let x = 0; x <= G.W; x += 50) overlay += `<line x1="${x}" y1="0" x2="${x}" y2="${G.H}" stroke="#3b82f6" stroke-width="${x % 100 ? 0.3 : 0.6}" opacity=".5"/><text x="${x + 2}" y="12" font-size="9" fill="#1d4ed8">${x}</text>`;
  for (let y = 0; y <= G.H; y += 50) overlay += `<line x1="0" y1="${y}" x2="${G.W}" y2="${y}" stroke="#3b82f6" stroke-width="${y % 100 ? 0.3 : 0.6}" opacity=".5"/><text x="2" y="${y - 2}" font-size="9" fill="#1d4ed8">${y}</text>`;
}
if (a.landmarks && geo.landmarks) {
  for (const [name, pt] of Object.entries(geo.landmarks)) {
    if (!Array.isArray(pt)) continue;
    overlay += `<circle cx="${pt[0]}" cy="${pt[1]}" r="2.6" fill="#dc2626"/><text x="${pt[0] + 4}" y="${pt[1] + 3}" font-size="7.5" fill="#991b1b" font-family="monospace">${esc(name)}</text>`;
  }
}
if (a.labels) {
  for (const p of parts) {
    if (!layers.includes(p.layer) || p.layer === 'pele' || p.layer === 'detalhe') continue;
    if (only && !only.includes(p.id)) continue;
    if (p.lado === 'dir') continue;
    overlay += `<circle cx="${p.label[0]}" cy="${p.label[1]}" r="1.8" fill="#111"/><text x="${p.label[0] + 3}" y="${p.label[1] + 2.5}" font-size="7" font-family="monospace" fill="#111" stroke="#fff" stroke-width="2" paint-order="stroke">${esc(p.id)}</text>`;
  }
}
const crop = csv(a.crop, null);
const vb = crop && crop.length === 4 ? crop.map(Number) : [0, 0, G.W, G.H];
const width = Number(a.width) || 900;
const height = Math.round(width * vb[3] / vb[2]);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" width="${width}" height="${height}" style="background:#fff">${body}${overlay}</svg>`;
const html = `<!doctype html><html><body style="margin:0;background:#fff">${svg}</body></html>`;

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height: Math.min(height, 4000) }, deviceScaleFactor: 1 });
await page.setContent(html);
await page.screenshot({ path: out, fullPage: true });
await browser.close();

console.log(`Prancha ${view}: ${parts.length} partes de ${drawn.size} ids (arquivos: ${files.join(', ') || 'nenhum'})`);
console.log('PNG: ' + path.resolve(out) + `  (${width}x${height})`);
if (missing.length) console.log(`Estruturas do registro ainda sem desenho na vista ${view} (${missing.length}): ${missing.join(', ')}`);
if (notes.length) console.log('Avisos:\n' + notes.map((n) => '  - ' + n).join('\n'));
