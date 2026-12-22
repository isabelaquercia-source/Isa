/* Nosso corpo 3D · passo 0: tira os contornos da NOSSA prancha 2D (js/atlas/geo-*.js) e grava em JSON.
   Uso: node 0_prancha.cjs <saida.json>      (só a metade esquerda e as peças do meio; o outro lado é espelho) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '../..'), win = {}, ctx = vm.createContext({ window: win, globalThis: win, console });
const ler = (r) => vm.runInContext(fs.readFileSync(path.join(R, r), 'utf8'), ctx, { filename: r });
['js/ns.js', 'js/data/registry.js', 'js/atlas/geom.js', 'js/atlas/geo-base.js'].forEach(ler);
fs.readdirSync(path.join(R, 'js/atlas')).filter((f) => /^geo-.*\.js$/.test(f) && f !== 'geo-base.js').sort().forEach((f) => ler('js/atlas/' + f));
const geo = win.CinesiAtlas.atlasGeo;
function plano(d, n = 14) {
  const t = String(d).match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [], S = []; let c = null, i = 0, p = [0, 0], s = p; const u = () => +t[i++];
  while (i < t.length) {
    const k = t[i++];
    if (k === 'M') { p = [u(), u()]; s = p; c = [p]; S.push(c); } else if (k === 'L') { p = [u(), u()]; c.push(p); }
    else if (k === 'C') { const a = [u(), u()], b = [u(), u()], e = [u(), u()]; for (let j = 1; j <= n; j++) { const q = j / n, r = 1 - q; c.push([0, 1].map((x) => r * r * r * p[x] + 3 * r * r * q * a[x] + 3 * r * q * q * b[x] + q * q * q * e[x])); } p = e; }
    else if (k === 'Q') { const a = [u(), u()], e = [u(), u()]; for (let j = 1; j <= n; j++) { const q = j / n, r = 1 - q; c.push([0, 1].map((x) => r * r * p[x] + 2 * r * q * a[x] + q * q * e[x])); } p = e; }
    else if (k === 'A') { const rx = u(), ry = u(); u(); const g = u(), w = u(), e = [u(), u()]; /* arco sem rotação */
      const dx = (p[0] - e[0]) / 2, dy = (p[1] - e[1]) / 2, l = (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry), m = l > 1 ? Math.sqrt(l) : 1, X = rx * m, Y = ry * m;
      const f = (g === w ? -1 : 1) * Math.sqrt(Math.max(0, (X * X * Y * Y - X * X * dy * dy - Y * Y * dx * dx) / (X * X * dy * dy + Y * Y * dx * dx))), cx = f * X * dy / Y, cy = -f * Y * dx / X, ox = cx + (p[0] + e[0]) / 2, oy = cy + (p[1] + e[1]) / 2;
      const a0 = Math.atan2((dy - cy) / Y, (dx - cx) / X); let da = Math.atan2((-dy - cy) / Y, (-dx - cx) / X) - a0; if (w && da < 0) da += 2 * Math.PI; if (!w && da > 0) da -= 2 * Math.PI;
      for (let j = 1; j <= n * 2; j++) c.push([ox + X * Math.cos(a0 + da * j / n / 2), oy + Y * Math.sin(a0 + da * j / n / 2)]); p = e; }
    else if (k === 'Z' || k === 'z') { c.push(s); p = s; } else throw new Error('comando ' + k + ' em ' + d.slice(0, 60));
  }
  return S.map((x) => x.map((q) => q.map((v) => Math.round(v * 100) / 100)));
}
const out = { marcos: geo.landmarks, vistas: {} };
for (const v of ['anterior', 'posterior']) {
  const ordem = { pele: 0, esqueleto: 1, profundos: 2, arterias: 3, nervos: 4, musculos: 5, conectivo: 6, detalhe: 7 };
  out.vistas[v] = geo.resolve(v).filter((p) => p.lado !== 'dir').map((p, i) => ({ id: p.id, camada: p.layer, z: p.z, ordem: ordem[p.layer] * 1000 + p.z * 10 + i * 0.001, lado: p.lado, formas: (p.paths || []).flatMap((d) => plano(d)), tendoes: (p.tendons || []).flatMap((d) => plano(d)), fibras: p.fibers || null }));
}
fs.writeFileSync(process.argv[2], JSON.stringify(out)); console.log(Object.entries(out.vistas).map(([k, v]) => k + ' ' + v.length).join(', '));
