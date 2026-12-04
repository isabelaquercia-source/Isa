/* CinesiAtlas · motor do atlas 2D.
   Desenha em SVG a figura do atlas (prancha 600 x 1400, figura centrada em x = 300) a partir das peças de
   CA.atlasGeo.resolve('anterior' | 'posterior'). A geometria só dá as formas; a aparência (preenchimento do tecido,
   volume, estrias de fibra, papéis de pintura, seleção, rótulos, zoom) é toda daqui e de css/atlas.css.
   Depende de: js/core.js (CA.h, CA.s, CA.util, CA.icon), js/data/registry.js e js/atlas/geom.js.

   API
     var atlas = CA.Atlas.create(container, opts)
       opts = { view: 'anterior' | 'posterior', interactive: true, zoomable: true, compact: false, labels: true,
                layers: { pele, musculos, profundos, esqueleto, conectivo, nervos, arterias },
                controls: (padrão: zoomable && !compact)   botões de zoom dentro da prancha,
                wheel: 'auto' | 'ctrl' | 'always'          'auto': a roda amplia sem Ctrl só quando a página não rola }
     atlas.setView(view) / getView()
     atlas.setLayers(parcial) -> estado completo / getLayers()
     atlas.setDepth(0..3) -> estado completo das camadas / getDepth() -> 0..3 | null
     atlas.paint(mapa | null, { fade })         papéis: ativa | secundaria | ideal | sobrecarga | preso | fraco | neutra
     atlas.select(id | null, { silent }) / getSelected()
     atlas.focus(ids, { padding }) / reset() / zoomIn() / zoomOut() / getZoom()
     atlas.setLabels(lista | null)              [{ id | ids, text, sub, role, side: 'auto' | 'esq' | 'dir' }]
     atlas.flow(ids | null, { loop, role })
     atlas.reveal(id) -> { view, layers, depth } | null
     atlas.has(id, view?) / viewsOf(id)
     atlas.on(evento, fn) -> função que cancela / off(evento, fn)
       eventos: 'select' { id, tipo }, 'hover' { id }, 'label' { item }, 'view' { view },
                'layers' { layers, depth, ghost }, 'zoom' { k }, 'flowend' {}
     atlas.resize() / destroy() / atlas.el (o elemento raiz, .atl)
     CA.Atlas.thumb(id, { size, view }) -> <svg>
     CA.Atlas.mini(container, { view, paint, layers, fade }) -> atlas não interativo e compacto
     CA.Atlas.kindOf(id) -> 'estrutura' | 'osso' | 'neurovascular' | null
     CA.Atlas.has(id, view?) / CA.Atlas.viewsOf(id)   (as mesmas consultas, sem precisar de instância)

   Todas as chamadas toleram ids desconhecidos, repetição e qualquer ordem.

   COMPORTAMENTOS QUE VALE SABER
     - O container define o tamanho (sem altura, a raiz assume a proporção 3:7). O viewBox acompanha a proporção do
       container e a prancha fica centrada: a sobra lateral é a margem onde os rótulos se apoiam.
     - Clique ou toque numa peça sempre emite 'select' (mesmo repetindo a mesma); clique no fundo emite { id: null }.
       atlas.select() só emite quando a seleção muda e nunca com { silent: true }.
     - A seleção é guardada por id: se a estrutura não tem desenho na vista atual o realce some e volta com a vista.
     - setDepth mexe em pele, músculos, tendões, profundos e esqueleto; nervos e artérias seguem como estavam.
       setLayers com uma camada explícita tira o contorno fantasma dela; getDepth() devolve null fora dos 4 níveis.
     - Rótulos: side é o lado da PRANCHA ('esq' = margem esquerda da tela). Sem margem (figura pequena) eles somem;
       com pouca margem fica só o texto principal; no modo compact nunca aparecem.
     - Roda do mouse: com Ctrl (ou Cmd) sempre amplia; sem Ctrl só amplia se a página não rola (ou wheel: 'always'),
       senão a página rola e aparece a dica. Arrastar só desloca com a figura ampliada. */
(function (CA) {
  'use strict';
  var G = CA.geom, GEO = CA.atlasGeo, U = CA.util, S = CA.s, h = CA.h;
  var W = G.W, H = G.H, MID = G.MID;
  var VIEWS = ['anterior', 'posterior'];
  var LAYERS = GEO.LAYERS;                                   // de baixo para cima
  var TOGGLES = ['pele', 'musculos', 'profundos', 'esqueleto', 'conectivo', 'nervos', 'arterias'];
  var INTERACTIVE = { musculos: 1, profundos: 1, conectivo: 1, esqueleto: 1, nervos: 1, arterias: 1 };
  var GHOSTABLE = ['musculos', 'conectivo', 'profundos'];
  var ROLE_OK = { ativa: 1, secundaria: 1, ideal: 1, sobrecarga: 1, preso: 1, fraco: 1, neutra: 1 };
  var DEFAULT_LAYERS = { pele: true, musculos: true, profundos: false, esqueleto: false, conectivo: true, nervos: false, arterias: false };
  /* níveis de "descascar": camadas ligadas e quais viram contorno fantasma */
  var DEPTHS = [
    { on: { pele: 1 }, ghost: {} },
    { on: { pele: 1, musculos: 1, conectivo: 1 }, ghost: {} },
    { on: { pele: 1, musculos: 1, conectivo: 1, profundos: 1 }, ghost: { musculos: 1, conectivo: 1 } },
    { on: { pele: 1, musculos: 1, conectivo: 1, profundos: 1, esqueleto: 1 }, ghost: { musculos: 1, conectivo: 1, profundos: 1 } }
  ];
  var DEPTH_KEYS = ['pele', 'musculos', 'conectivo', 'profundos', 'esqueleto'];
  var KMIN = 1, KMAX = 6;
  var FIBER_GAP = 6.4, FIBER_INSET = 2.4;                    // em unidades da prancha
  var SEQ = 0;

  function r1(n) { return Math.round(n * 10) / 10; }
  function r3(n) { return Math.round(n * 1000) / 1000; }
  function copy(o) { var c = {}; Object.keys(o).forEach(function (k) { c[k] = o[k]; }); return c; }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  /* ================= registro: nome e tipo de cada id ================= */
  var META = null;
  function meta(id) {
    if (!META) {
      META = Object.create(null);
      var reg = CA.registry || {};
      (reg.neurovascular || []).forEach(function (n) { META[n.id] = { tipo: 'neurovascular', nome: n.nome }; });
      (reg.ossos || []).forEach(function (o) { META[o.id] = { tipo: 'osso', nome: o.nome }; });
      (reg.estruturas || []).forEach(function (e) { META[e.id] = { tipo: 'estrutura', nome: e.nome }; });
    }
    return META[id] || null;
  }
  function kindOf(id) { var m = meta(id); return m ? m.tipo : null; }
  /* Na vista anterior o lado esquerdo da prancha é o lado direito do corpo; na posterior, o esquerdo. */
  function ladoNome(view, lado) {
    if (lado !== 'esq' && lado !== 'dir') return '';
    return ((view === 'anterior') === (lado === 'esq')) ? 'lado direito' : 'lado esquerdo';
  }

  /* ================= geometria: achatar caminhos, caixas e estrias ================= */
  /* Converte um caminho SVG em polilinhas. A geometria usa só M L C Q Z absolutos; os demais comandos são
     tratados de forma tolerante para o motor nunca quebrar com um caminho inesperado. */
  function flatten(d) {
    var tk = String(d).match(/[a-zA-Z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) || [];
    var subs = [], cur = null, i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0, guard = 0;
    function num() { return parseFloat(tk[i++]); }
    function start(px, py) { cur = { pts: [[px, py]], closed: false }; subs.push(cur); sx = px; sy = py; }
    function to(px, py) { if (!cur) start(x, y); cur.pts.push([px, py]); }
    while (i < tk.length && guard++ < 20000) {
      if (/[a-zA-Z]/.test(tk[i])) cmd = tk[i++];
      var C = cmd.toUpperCase(), rel = cmd !== C, ox = rel ? x : 0, oy = rel ? y : 0, a, b, c, e, f, g, n, t, u;
      if (C === 'Z') { if (cur) cur.closed = true; x = sx; y = sy; cur = null; while (i < tk.length && !/[a-zA-Z]/.test(tk[i])) i++; continue; }
      if (i >= tk.length) break;
      if (C === 'M') { x = ox + num(); y = oy + num(); start(x, y); cmd = rel ? 'l' : 'L'; }
      else if (C === 'L') { x = ox + num(); y = oy + num(); to(x, y); }
      else if (C === 'H') { x = ox + num(); to(x, y); }
      else if (C === 'V') { y = oy + num(); to(x, y); }
      else if (C === 'C') {
        a = ox + num(); b = oy + num(); c = ox + num(); e = oy + num(); f = ox + num(); g = oy + num();
        for (n = 1; n <= 8; n++) { t = n / 8; u = 1 - t; to(u * u * u * x + 3 * u * u * t * a + 3 * u * t * t * c + t * t * t * f, u * u * u * y + 3 * u * u * t * b + 3 * u * t * t * e + t * t * t * g); }
        x = f; y = g;
      } else if (C === 'Q') {
        a = ox + num(); b = oy + num(); c = ox + num(); e = oy + num();
        for (n = 1; n <= 6; n++) { t = n / 6; u = 1 - t; to(u * u * x + 2 * u * t * a + t * t * c, u * u * y + 2 * u * t * b + t * t * e); }
        x = c; y = e;
      } else { x = ox + num(); y = oy + num(); to(x, y); }
    }
    subs.forEach(function (sp) { sp.pts = sp.pts.filter(function (p) { return isFinite(p[0]) && isFinite(p[1]); }); });
    return subs;
  }
  function growBox(bb, pts) {
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (!bb) bb = [p[0], p[1], p[0], p[1]];
      else { if (p[0] < bb[0]) bb[0] = p[0]; if (p[1] < bb[1]) bb[1] = p[1]; if (p[0] > bb[2]) bb[2] = p[0]; if (p[1] > bb[3]) bb[3] = p[1]; }
    }
    return bb;
  }
  function unionBox(a, b) { if (!a) return b ? b.slice() : null; if (!b) return a; return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]; }
  function boxesTouch(a, b) { return a[0] <= b[2] && a[2] >= b[0] && a[1] <= b[3] && a[3] >= b[1]; }
  function areaPerimeter(pts) {
    var a = 0, p = 0, n = pts.length;
    for (var i = 0; i < n; i++) { var q = pts[i], r = pts[(i + 1) % n]; a += q[0] * r[1] - r[0] * q[1]; p += Math.sqrt((r[0] - q[0]) * (r[0] - q[0]) + (r[1] - q[1]) * (r[1] - q[1])); }
    return [Math.abs(a) / 2, p];
  }
  function pointInPoly(x, y, pts) {
    var inside = false, n = pts.length;
    for (var i = 0, j = n - 1; i < n; j = i++) {
      var a = pts[i], b = pts[j];
      if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
    }
    return inside;
  }
  function byNum(a, b) { return a - b; }

  /* Estrias paralelas: linhas na direção do ângulo, recortadas pelo polígono (varredura), com recuo nas pontas
     para não encostar no contorno e comprimento alternado para dar o ar de gravura. */
  function hatchAngle(poly, deg, gap, inset, rnd) {
    var a = deg * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), n = poly.length, rp = new Array(n), i, minY = Infinity, maxY = -Infinity;
    for (i = 0; i < n; i++) {
      var p = poly[i], ry = -p[0] * sa + p[1] * ca;
      rp[i] = [p[0] * ca + p[1] * sa, ry];
      if (ry < minY) minY = ry; if (ry > maxY) maxY = ry;
    }
    var span = maxY - minY, count = Math.floor(span / gap), out = '';
    if (count < 1) return '';
    var y = minY + (span - (count - 1) * gap) / 2;
    for (var row = 0; row < count; row++, y += gap) {
      var xs = [];
      for (i = 0; i < n; i++) {
        var p1 = rp[i], p2 = rp[(i + 1) % n];
        if ((p1[1] <= y && p2[1] > y) || (p2[1] <= y && p1[1] > y)) xs.push(p1[0] + (y - p1[1]) * (p2[0] - p1[0]) / (p2[1] - p1[1]));
      }
      xs.sort(byNum);
      for (i = 0; i + 1 < xs.length; i += 2) {
        var x0 = xs[i] + inset, x1 = xs[i + 1] - inset, len = x1 - x0;
        if (len < 5) continue;
        if (row % 2) { x0 += len * (0.1 + 0.26 * rnd()); x1 -= len * (0.1 + 0.26 * rnd()); }
        else { x0 += len * 0.05 * rnd(); x1 -= len * 0.05 * rnd(); }
        out += 'M' + r1(x0 * ca - y * sa) + ' ' + r1(x0 * sa + y * ca) + 'L' + r1(x1 * ca - y * sa) + ' ' + r1(x1 * sa + y * ca);
      }
    }
    return out;
  }
  /* Estrias em leque: raios a partir do ponto de convergência, recortados pelo polígono. Raios alternados
     começam mais longe do foco, para a densidade não fechar perto dele. */
  function hatchFan(poly, fan, gap, inset, rnd) {
    var fx = fan[0], fy = fan[1], n = poly.length, i, cx = 0, cy = 0, R = 0;
    for (i = 0; i < n; i++) { cx += poly[i][0]; cy += poly[i][1]; R = Math.max(R, Math.sqrt((poly[i][0] - fx) * (poly[i][0] - fx) + (poly[i][1] - fy) * (poly[i][1] - fy))); }
    cx /= n; cy /= n;
    if (R < 6) return '';
    var ref = Math.atan2(cy - fy, cx - fx), lo = Infinity, hi = -Infinity;
    if (pointInPoly(fx, fy, poly)) { lo = -Math.PI; hi = Math.PI; }
    else for (i = 0; i < n; i++) {
      var da = Math.atan2(poly[i][1] - fy, poly[i][0] - fx) - ref;
      while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
      if (da < lo) lo = da; if (da > hi) hi = da;
    }
    var step = Math.max((hi - lo) / 150, gap / (0.62 * R)), count = Math.floor((hi - lo) / step), out = '';
    var th = ref + lo + ((hi - lo) - (count - 1) * step) / 2;
    for (var j = 0; j < count; j++, th += step) {
      var dx = Math.cos(th), dy = Math.sin(th), ts = [];
      for (i = 0; i < n; i++) {
        var p1 = poly[i], p2 = poly[(i + 1) % n], ex = p2[0] - p1[0], ey = p2[1] - p1[1], cross = dx * ey - dy * ex;
        if (Math.abs(cross) < 1e-9) continue;
        var wx = p1[0] - fx, wy = p1[1] - fy, t = (wx * ey - wy * ex) / cross, u = (wx * dy - wy * dx) / cross;
        if (t > 0 && u >= 0 && u < 1) ts.push(t);
      }
      ts.sort(byNum);
      if (ts.length % 2) ts.unshift(0);
      var near = (j % 2 ? 0.5 + 0.12 * rnd() : 0.16 + 0.05 * rnd()) * R;
      for (i = 0; i + 1 < ts.length; i += 2) {
        var t0 = Math.max(ts[i] + inset, near), t1 = ts[i + 1] - inset;
        if (t1 - t0 < 5) continue;
        t1 -= (t1 - t0) * 0.06 * rnd();
        out += 'M' + r1(fx + dx * t0) + ' ' + r1(fy + dy * t0) + 'L' + r1(fx + dx * t1) + ' ' + r1(fy + dy * t1);
      }
    }
    return out;
  }
  /* Caminho das estrias de uma peça, para um dado espaçamento (guardado em cache na própria peça). */
  function fiberPath(P, gap) {
    var f = P.fibers;
    if (!f || !P.area || !P.polys.length) return '';
    gap = gap || FIBER_GAP;
    var key = 'g' + r1(gap);
    if (P.fibCache[key] != null) return P.fibCache[key];
    var rnd = U.rng(P.seed), inset = Math.min(FIBER_INSET * gap / FIBER_GAP, 6), out = '';
    P.polys.forEach(function (poly) {
      if (f.fan && isFinite(f.fan[0]) && isFinite(f.fan[1])) out += hatchFan(poly, f.fan, gap, inset, rnd);
      else if (f.angle != null && isFinite(f.angle)) out += hatchAngle(poly, Number(f.angle), gap, inset, rnd);
    });
    P.fibCache[key] = out;
    return out;
  }

  /* ================= peças preparadas (cache por vista, compartilhado entre instâncias) ================= */
  var PREP = {};
  function prepPart(part, view, idx) {
    var layer = LAYERS.indexOf(part.layer) >= 0 ? part.layer : 'detalhe';
    var ok = function (d) { return typeof d === 'string' && d && !/NaN|undefined|Infinity/.test(d); };
    var paths = (part.paths || []).filter(ok), lines = (part.lines || []).filter(function (l) { return l && ok(l.d); });
    var tend = (part.tendons || []).filter(ok);
    var polys = [], bb = null, area = 0, per = 0;
    paths.forEach(function (d) {
      flatten(d).forEach(function (sp) {
        bb = growBox(bb, sp.pts);
        if (sp.pts.length > 2) { polys.push(sp.pts); var m = areaPerimeter(sp.pts); area += m[0]; per += m[1]; }
      });
    });
    lines.forEach(function (l) { flatten(l.d).forEach(function (sp) { bb = growBox(bb, sp.pts); }); });
    tend.forEach(function (d) { flatten(d).forEach(function (sp) { bb = growBox(bb, sp.pts); }); });
    if (!bb) return null;                                    // peça sem desenho nenhum
    var m = meta(part.id), hasArea = paths.length > 0, lado = part.lado === 'esq' || part.lado === 'dir' ? part.lado : 'meio';
    var nome = m ? m.nome : String(part.id).replace(/-/g, ' '), ln = ladoNome(view, lado);
    var lab = part.label, anchor = lab && isFinite(lab[0]) && isFinite(lab[1]) ? [lab[0], lab[1]] : [(bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2];
    var thick = per ? 2 * area / per : 0;                    // espessura média aproximada
    var tone = 0; for (var i = 0; i < String(part.id).length; i++) tone = (tone * 31 + String(part.id).charCodeAt(i)) % 97;
    return {
      id: String(part.id), layer: layer, lado: lado, view: view, area: hasArea,
      d: paths.join(' '), dTen: tend.join(' '), lines: lines.map(function (l) { return { d: l.d, w: isFinite(l.w) && l.w > 0 ? Number(l.w) : 2 }; }),
      bbox: bb, anchor: anchor, polys: polys, fibers: part.fibers || null, fibCache: {}, seed: 101 + idx * 7,
      small: !hasArea || thick < 13 || Math.min(bb[2] - bb[0], bb[3] - bb[1]) < 24,
      size: (bb[2] - bb[0]) * (bb[3] - bb[1]), tone: tone % 3 === 0 ? 2 : 1,
      nome: nome, aria: nome + (ln ? ', ' + ln : '')
    };
  }
  function prepared(view) {
    var src = GEO.views[view] || [], c = PREP[view];
    if (c && c.n === src.length) return c;
    var parts = [];
    try { parts = GEO.resolve(view) || []; }
    catch (e) { parts = []; if (window.console) console.error('CinesiAtlas: geometria inválida na vista ' + view + '.', e); }
    var list = [], ids = Object.create(null), fig = null, all = null;
    parts.forEach(function (part, i) {
      if (!part || part.id == null) return;
      var P = prepPart(part, view, i);
      if (!P) return;
      list.push(P); (ids[P.id] = ids[P.id] || []).push(P);
      if (P.layer === 'pele') fig = unionBox(fig, P.bbox);
      all = unionBox(all, P.bbox);
    });
    c = PREP[view] = { n: src.length, list: list, ids: ids, fig: fig || all || [0, 0, W, H] };
    return c;
  }
  function viewsOf(id) { return id == null ? [] : VIEWS.filter(function (v) { return !!prepared(v).ids[id]; }); }
  function hasDrawing(id, view) {
    if (id == null) return false;
    if (view != null) return VIEWS.indexOf(view) >= 0 && !!prepared(view).ids[id];
    return viewsOf(id).length > 0;
  }

  /* ================= construção do DOM ================= */
  function buildDefs(uid) {
    return S('defs', null,
      /* volume: luz no alto à esquerda, sombra suave na borda (em unidades da caixa de cada peça) */
      S('radialGradient', { id: uid + '-vol', cx: '0.4', cy: '0.36', r: '0.72' },
        S('stop', { offset: '0', class: 'atl-g-hi', 'stop-opacity': '0.5' }),
        S('stop', { offset: '0.4', class: 'atl-g-hi', 'stop-opacity': '0.06' }),
        S('stop', { offset: '0.58', class: 'atl-g-vol', 'stop-opacity': '0.04' }),
        S('stop', { offset: '0.86', class: 'atl-g-vol', 'stop-opacity': '0.34' }),
        S('stop', { offset: '1', class: 'atl-g-vol', 'stop-opacity': '0.52' })),
      /* ossos: sombra de borda mais marcada, para o marfim ganhar corpo sobre a pele */
      S('radialGradient', { id: uid + '-bone', cx: '0.42', cy: '0.36', r: '0.72' },
        S('stop', { offset: '0', class: 'atl-g-hi', 'stop-opacity': '0.35' }),
        S('stop', { offset: '0.45', class: 'atl-g-hi', 'stop-opacity': '0' }),
        S('stop', { offset: '0.55', class: 'atl-g-bone', 'stop-opacity': '0' }),
        S('stop', { offset: '1', class: 'atl-g-bone', 'stop-opacity': '0.5' })),
      /* acetinado de tendões e fáscias: uma faixa de luz ao longo da peça */
      S('linearGradient', { id: uid + '-sat', x1: '0', y1: '0', x2: '1', y2: '0.25' },
        S('stop', { offset: '0', class: 'atl-g-lo', 'stop-opacity': '0.12' }),
        S('stop', { offset: '0.3', class: 'atl-g-hi', 'stop-opacity': '0.42' }),
        S('stop', { offset: '0.55', class: 'atl-g-hi', 'stop-opacity': '0.05' }),
        S('stop', { offset: '1', class: 'atl-g-lo', 'stop-opacity': '0.16' })),
      /* sombra no chão, sob os pés */
      S('radialGradient', { id: uid + '-gnd' },
        S('stop', { offset: '0', class: 'atl-g-lo', 'stop-opacity': '0.2' }),
        S('stop', { offset: '1', class: 'atl-g-lo', 'stop-opacity': '0' })));
  }

  /* Uma peça. ctx = { uid, interactive, lite (sem volume nem estrias), fibGap } */
  function buildPiece(P, ctx) {
    var g = S('g', { class: 'atl-p' + (P.area ? '' : ' atl-p--line'), 'data-id': P.id, 'data-lado': P.lado });
    var inter = ctx.interactive && INTERACTIVE[P.layer];
    if (P.layer === 'musculos' && P.tone === 2) g.setAttribute('data-tone', '2');
    if (P.area) {
      if (inter && P.small) g.appendChild(S('path', { class: 'atl-hit', d: P.d }));
      g.appendChild(S('path', { class: 'atl-fill', d: P.d }));
      if (!ctx.lite && P.layer !== 'pele' && P.layer !== 'detalhe') {
        g.appendChild(S('path', { class: 'atl-vol', d: P.d, fill: 'url(#' + ctx.uid + (P.layer === 'conectivo' ? '-sat' : P.layer === 'esqueleto' ? '-bone' : '-vol') + ')' }));
        var fib = fiberPath(P, ctx.fibGap);
        if (fib) g.appendChild(S('path', { class: 'atl-fib', d: fib }));
      }
      if (P.dTen) {                                            // tendões do próprio músculo: tom claro, acetinado, sem fibras
        g.appendChild(S('path', { class: 'atl-ten', d: P.dTen }));
        if (!ctx.lite) g.appendChild(S('path', { class: 'atl-vol', d: P.dTen, fill: 'url(#' + ctx.uid + '-sat)' }));
      }
      if (P.lines.length) g.appendChild(S('path', { class: 'atl-det', d: P.lines.map(function (l) { return l.d; }).join(' ') }));
    } else if (P.layer === 'detalhe' || P.layer === 'pele') {
      g.appendChild(S('path', { class: 'atl-det', d: P.lines.map(function (l) { return l.d; }).join(' ') }));
    } else {
      /* só traços (nervos, artérias, costelas): área de toque larga + contorno + miolo, com a espessura w */
      if (inter) g.appendChild(S('path', { class: 'atl-hit', d: P.lines.map(function (l) { return l.d; }).join(' ') }));
      P.lines.forEach(function (l) { g.appendChild(S('path', { class: 'atl-case', d: l.d, style: '--w:' + l.w })); });
      P.lines.forEach(function (l) { g.appendChild(S('path', { class: 'atl-core', d: l.d, style: '--w:' + l.w })); });
    }
    if (inter) {
      g.setAttribute('class', g.getAttribute('class') + ' atl-p--int');
      g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', P.aria); g.setAttribute('aria-pressed', 'false');
    }
    return g;
  }

  /* Uma vista inteira, montada de uma vez fora do documento. */
  function buildView(view, ctx) {
    var data = prepared(view), g = S('g', { class: 'atl-view', 'data-view': view });
    var rec = { view: view, g: g, layers: {}, ghosted: {}, pieces: [], byId: Object.create(null), empty: !data.list.length, fig: data.fig, shown: false };
    LAYERS.forEach(function (name) {
      var lg = S('g', { class: 'atl-layer atl-l-' + name, 'data-layer': name });
      rec.layers[name] = lg; g.appendChild(lg);
    });
    data.list.forEach(function (P) {
      var el = buildPiece(P, ctx), pr = { P: P, el: el, role: '' };
      el._atl = pr;
      rec.layers[P.layer].appendChild(el);
      rec.pieces.push(pr); (rec.byId[P.id] = rec.byId[P.id] || []).push(pr);
    });
    return rec;
  }

  /* ================= instância ================= */
  function create(container, opts) {
    if (!container || container.nodeType !== 1) throw new Error('CA.Atlas.create: o container precisa ser um elemento.');
    opts = opts || {};
    var compact = !!opts.compact;
    var cfg = {
      interactive: opts.interactive !== false,
      zoomable: opts.zoomable !== false,
      compact: compact,
      labels: opts.labels !== false && !compact,
      controls: (opts.controls != null ? !!opts.controls : opts.zoomable !== false) && !compact,
      wheel: opts.wheel === 'ctrl' || opts.wheel === 'always' ? opts.wheel : 'auto'
    };
    var uid = 'atl' + (++SEQ);
    var st = {
      view: opts.view === 'posterior' ? 'posterior' : 'anterior',
      layers: copy(DEFAULT_LAYERS), ghost: { musculos: false, conectivo: false, profundos: false }, depth: null,
      paint: Object.create(null), fade: false, selected: null, hover: null, labels: null, flow: null,
      k: 1, tx: 0, ty: 0, vb: { x: 0, y: 0, w: W, h: H }, s: 0, cw: 0, ch: 0
    };
    if (opts.layers && typeof opts.layers === 'object') TOGGLES.forEach(function (k) { if (opts.layers[k] != null) st.layers[k] = !!opts.layers[k]; });
    var views = {}, handlers = {}, listeners = [], dead = false, api = {};
    var viewTimer = 0, hintTimer = 0, animRaf = 0, camTarget = null, lastU = 0, lastK = 1;
    var labelRecs = [], flowRun = null, selEls = [];

    /* ---------- DOM fixo ---------- */
    var titleEl = S('title', { id: uid + '-t' }), descEl = S('desc', { id: uid + '-d' });
    var ground = S('ellipse', { class: 'atl-ground', fill: 'url(#' + uid + '-gnd)' });
    var over = { flow: S('g', { class: 'atl-flow' }), sel: S('g', { class: 'atl-sel' }), ring: S('g', { class: 'atl-ring' }) };
    var overG = S('g', { class: 'atl-over', 'aria-hidden': 'true' }, over.flow, over.sel, over.ring);
    var cam = S('g', { class: 'atl-cam' }, ground, overG);
    var leaders = S('g', { class: 'atl-leaders', 'aria-hidden': 'true' });
    var svg = S('svg', {
      class: 'atl-svg', viewBox: '0 0 ' + W + ' ' + H, preserveAspectRatio: 'xMidYMid meet', focusable: 'false',
      role: cfg.interactive ? 'group' : 'img', 'aria-labelledby': uid + '-t', 'aria-describedby': uid + '-d'
    }, titleEl, descEl, buildDefs(uid), cam, leaders);
    var labelsBox = h('div', { class: 'atl-labels' });
    var emptyBox = h('div', { class: 'atl-empty', hidden: true });
    var hintBox = h('div', { class: 'atl-hint', 'aria-hidden': 'true' }, 'Segure Ctrl e gire a roda para ampliar');
    var root = h('div', {
      class: 'atl' + (compact ? ' atl--compact' : '') + (cfg.interactive ? ' atl--interactive' : ' atl--static') + (cfg.zoomable ? ' atl--zoomable' : ''),
      'data-view': st.view, 'data-zoomed': 'false'
    }, svg, labelsBox, emptyBox);
    var ctrl = null, btnIn = null, btnOut = null, btnFit = null;
    if (cfg.controls) {
      var ic = function (name, alt) { return CA.icon ? CA.icon(name, { size: 18 }) : alt; };
      btnIn = h('button', { type: 'button', class: 'icon-btn icon-btn--sm', 'aria-label': 'Ampliar', title: 'Ampliar' }, ic('plus', '+'));
      btnOut = h('button', { type: 'button', class: 'icon-btn icon-btn--sm', 'aria-label': 'Reduzir', title: 'Reduzir' }, ic('minus', '−'));
      btnFit = h('button', { type: 'button', class: 'icon-btn icon-btn--sm', 'aria-label': 'Ver a figura inteira', title: 'Ver a figura inteira' }, ic('scan', '⤢'));
      ctrl = h('div', { class: 'atl-ctrl', role: 'group', 'aria-label': 'Zoom do atlas' }, btnIn, btnOut, btnFit);
      root.appendChild(ctrl); root.appendChild(hintBox);
    }
    container.appendChild(root);

    /* ---------- eventos da API ---------- */
    function emit(evt, data) {
      (handlers[evt] || []).slice().forEach(function (fn) { try { fn(data); } catch (e) { if (window.console) console.error(e); } });
    }
    function listen(target, type, fn, o) { target.addEventListener(type, fn, o); listeners.push([target, type, fn, o]); }

    /* ---------- vistas ---------- */
    function cur() { return views[st.view] || null; }
    function ensureView(view) {
      if (views[view]) return views[view];
      var rec = buildView(view, { uid: uid, interactive: cfg.interactive, lite: compact });
      rec.g.style.display = 'none';
      cam.insertBefore(rec.g, overG);
      views[view] = rec;
      applyLayersTo(rec); applyPaintTo(rec);
      return rec;
    }
    function hideView(rec) { rec.g.style.display = 'none'; rec.g.removeAttribute('data-state'); rec.shown = false; }
    function layerOn(name) { return name === 'detalhe' ? (st.layers.pele && !st.layers.esqueleto) : !!st.layers[name]; }
    function applyLayersTo(rec) {
      LAYERS.forEach(function (name) {
        var g = rec.layers[name], ghost = !!st.ghost[name];
        g.setAttribute('data-on', layerOn(name) ? 'true' : 'false');
        if (ghost) g.setAttribute('data-ghost', 'true'); else g.removeAttribute('data-ghost');
        if (cfg.interactive && INTERACTIVE[name] && !!rec.ghosted[name] !== ghost) {   // camada fantasma sai da ordem do Tab
          rec.ghosted[name] = ghost;
          rec.pieces.forEach(function (pr) { if (pr.P.layer === name) pr.el.setAttribute('tabindex', ghost ? '-1' : '0'); });
        }
      });
    }
    function applyPaintTo(rec) {
      rec.pieces.forEach(function (pr) {
        if (!INTERACTIVE[pr.P.layer]) return;
        var role = st.paint[pr.P.id] || (st.fade ? 'apagada' : '');
        if (role === pr.role) return;
        pr.role = role;
        if (role) pr.el.setAttribute('data-role', role); else pr.el.removeAttribute('data-role');
      });
    }
    function eachView(fn) { VIEWS.forEach(function (v) { if (views[v]) fn(views[v]); }); }
    function syncMeta() {
      var rec = cur(), empty = !rec || rec.empty;
      titleEl.textContent = 'Atlas anatômico, vista ' + st.view;
      descEl.textContent = empty ? 'O desenho desta vista ainda não está disponível.'
        : cfg.interactive ? 'Figura humana em posição anatômica. Use Tab para percorrer as estruturas e Enter ou Espaço para selecionar.'
          : 'Figura humana em posição anatômica, com as estruturas em destaque pintadas.';
      root.setAttribute('data-empty', empty ? 'true' : 'false');
      emptyBox.hidden = !empty;
      if (empty) {
        CA.clear(emptyBox);
        if (CA.icon) emptyBox.appendChild(CA.icon('person-standing', { size: compact ? 22 : 34, stroke: 1.5 }));
        if (!compact) {
          emptyBox.appendChild(h('strong', { class: 'atl-empty__title' }, 'Desenho em preparação'));
          emptyBox.appendChild(h('span', { class: 'atl-empty__text' }, 'A vista ' + st.view + ' ainda não tem geometria carregada. Assim que os desenhos chegarem, a figura aparece aqui.'));
        } else emptyBox.setAttribute('aria-label', 'Vista ' + st.view + ' sem desenho');
      }
      /* sombra no chão, sob a figura */
      if (rec && !empty) {
        var f = rec.fig;
        ground.setAttribute('cx', r1((f[0] + f[2]) / 2)); ground.setAttribute('cy', r1(Math.min(H - 10, f[3] + 2)));
        ground.setAttribute('rx', r1((f[2] - f[0]) * 0.34)); ground.setAttribute('ry', 13);
        ground.style.display = '';
      } else ground.style.display = 'none';
    }
    function afterViewChange() {
      syncMeta(); CA.clear(over.ring); drawSel(); renderLabels(); startFlow();
    }

    /* ---------- câmera: zoom e deslocamento num <g>, em unidades do viewBox ---------- */
    function pxPerUnit() { var r = svg.getBoundingClientRect(); return r.width && st.vb.w ? r.width / st.vb.w : (st.s || 1); }
    function toUser(clientX, clientY) {
      var r = svg.getBoundingClientRect(), sc = r.width && st.vb.w ? r.width / st.vb.w : (st.s || 1);
      return [st.vb.x + (clientX - r.left) / sc, st.vb.y + (clientY - r.top) / sc];
    }
    /* Limites: a prancha nunca sai da janela. Se ela cabe inteira num eixo, fica centrada nele. */
    function clampCam(c) {
      var vb = st.vb, k = U.clamp(isFinite(c.k) ? c.k : 1, KMIN, KMAX);
      function axis(t, v0, len, plate) {
        if (plate * k <= len + 0.01) return v0 + len / 2 - plate * k / 2;
        return U.clamp(isFinite(t) ? t : 0, v0 + len - plate * k, v0);
      }
      return { k: k, tx: axis(c.tx, vb.x, vb.w, W), ty: axis(c.ty, vb.y, vb.h, H) };
    }
    function syncScale(force) {
      /* espessura dos traços com largura w: acompanha o zoom pela raiz quadrada, para não engrossar demais */
      var u = st.s * Math.sqrt(st.k);
      if (force || Math.abs(u - lastU) > lastU * 0.04) { lastU = u; svg.style.setProperty('--atl-u', u.toFixed(4)); }
      var lod = st.s * st.k < 0.34 ? 'baixo' : 'alto';
      if (root.getAttribute('data-lod') !== lod) root.setAttribute('data-lod', lod);
    }
    function applyCam() {
      cam.setAttribute('transform', 'translate(' + r3(st.tx) + ' ' + r3(st.ty) + ') scale(' + r3(st.k) + ')');
      var zoomed = st.k > 1.001 ? 'true' : 'false';
      if (root.getAttribute('data-zoomed') !== zoomed) root.setAttribute('data-zoomed', zoomed);
      syncScale(false);
      updateLeaders();
      if (ctrl) { btnIn.disabled = st.k >= KMAX - 0.001; btnOut.disabled = btnFit.disabled = st.k <= KMIN + 0.001; }
      if (Math.abs(st.k - lastK) > 0.0005) { lastK = st.k; emit('zoom', { k: st.k }); }
    }
    function setCam(c) { c = clampCam(c); st.k = c.k; st.tx = c.tx; st.ty = c.ty; applyCam(); }
    function cancelAnim() { if (animRaf) cancelAnimationFrame(animRaf); animRaf = 0; camTarget = null; }
    function animateTo(c, ms) {
      c = clampCam(c);
      cancelAnim();
      if (U.reducedMotion() || ms === 0 || !st.s) { setCam(c); syncScale(true); return; }
      camTarget = c;
      var vb = st.vb, vcx = vb.x + vb.w / 2, vcy = vb.y + vb.h / 2, k0 = st.k, dur = ms || 380, t0 = 0;
      var c0 = [(vcx - st.tx) / k0, (vcy - st.ty) / k0], c1 = [(vcx - c.tx) / c.k, (vcy - c.ty) / c.k];
      function frame(now) {
        if (dead) return;
        if (!t0) t0 = now;
        var t = U.clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - t, 3);
        var k = k0 * Math.pow(c.k / k0, e), x = c0[0] + (c1[0] - c0[0]) * e, y = c0[1] + (c1[1] - c0[1]) * e;
        if (t >= 1) { animRaf = 0; camTarget = null; setCam(c); syncScale(true); return; }
        setCam({ k: k, tx: vcx - x * k, ty: vcy - y * k });
        animRaf = requestAnimationFrame(frame);
      }
      animRaf = requestAnimationFrame(frame);
    }
    function zoomAtUser(ux, uy, k2, anim) {
      k2 = U.clamp(k2, KMIN, KMAX);
      var wx = (ux - st.tx) / st.k, wy = (uy - st.ty) / st.k, c = { k: k2, tx: ux - wx * k2, ty: uy - wy * k2 };
      if (anim) animateTo(c); else { cancelAnim(); setCam(c); }
    }
    function zoomCenter(f) {
      var vb = st.vb, base = camTarget || st, vcx = vb.x + vb.w / 2, vcy = vb.y + vb.h / 2;
      var k2 = U.clamp(base.k * f, KMIN, KMAX), wx = (vcx - base.tx) / base.k, wy = (vcy - base.ty) / base.k;
      animateTo({ k: k2, tx: vcx - wx * k2, ty: vcy - wy * k2 }, 260);
    }
    function measure() {
      if (dead) return false;
      var cw = root.clientWidth, ch = root.clientHeight;
      if (!cw || !ch) return false;
      var first = !st.s, sc = Math.min(cw / W, ch / H), vw = cw / sc, vh = ch / sc;
      /* enquadramento em andamento (focus/reset): medir de novo com o mesmo tamanho não pode interrompê-lo; se o
         tamanho mudou, o alvo é refeito para o novo viewBox (centro e zoom iguais) em vez de se perder no caminho */
      if (!first && camTarget && cw === st.cw && ch === st.ch) return true;
      var alvo = !first && camTarget ? { k: camTarget.k, cx: (st.vb.x + st.vb.w / 2 - camTarget.tx) / camTarget.k, cy: (st.vb.y + st.vb.h / 2 - camTarget.ty) / camTarget.k } : null;
      /* o viewBox acompanha a proporção do container: a prancha fica centrada e sobra margem para os rótulos */
      st.cw = cw; st.ch = ch; st.s = sc; st.vb = { x: MID - vw / 2, y: H / 2 - vh / 2, w: vw, h: vh };
      svg.setAttribute('viewBox', r3(st.vb.x) + ' ' + r3(st.vb.y) + ' ' + r3(vw) + ' ' + r3(vh));
      cancelAnim();
      var c = clampCam(alvo ? { k: alvo.k, tx: st.vb.x + vw / 2 - alvo.cx * alvo.k, ty: st.vb.y + vh / 2 - alvo.cy * alvo.k } : st); st.k = c.k; st.tx = c.tx; st.ty = c.ty;
      /* prancha pequena: os botões de zoom deitam (pouca altura) ou somem (pouca largura); pinça e duplo toque continuam */
      if (ctrl) ctrl.setAttribute('data-modo', cw < 250 || ch < 190 ? 'oculto' : ch < 340 ? 'linha' : 'coluna');
      syncScale(true); applyCam(); layoutLabels();
      if (first && st.pendingFocus) { var pf = st.pendingFocus; st.pendingFocus = null; api.focus(pf.ids, pf.o); }
      return true;
    }

    /* ---------- seleção, hover e anel de foco (desenhados numa camada por cima de tudo) ---------- */
    function pieceOf(target) {
      var el = target && target.closest ? target.closest('.atl-p--int') : null;
      return el && el._atl ? el : null;
    }
    function shapeD(P) { return P.area ? P.d : P.lines.map(function (l) { return l.d; }).join(' '); }
    /* peças só de traço (nervos, artérias, costelas): o realce acompanha a espessura w de cada traço
       e o miolo é redesenhado por cima, para a peça escolhida aparecer mesmo sob outra camada */
    function overLines(parent, P, classes, role) {
      classes.forEach(function (cls) {
        P.lines.forEach(function (l) {
          var el = S('path', { class: cls, d: l.d, style: '--w:' + l.w, 'data-layer': P.layer });
          if (role) el.setAttribute('data-role', role);
          parent.appendChild(el);
        });
      });
    }
    function drawSel() {
      selEls.forEach(function (el) { el.removeAttribute('data-sel'); el.setAttribute('aria-pressed', 'false'); });
      selEls = []; CA.clear(over.sel);
      var rec = cur(), id = st.selected;
      if (!rec || id == null || !rec.byId[id]) return;
      var role = st.paint[id];
      over.sel.setAttribute('data-role', role && role !== 'neutra' ? role : '');
      rec.byId[id].forEach(function (pr) {
        if (!INTERACTIVE[pr.P.layer] || !layerOn(pr.P.layer)) return;
        if (pr.P.area) {
          var d = shapeD(pr.P);
          over.sel.appendChild(S('path', { class: 'atl-sel__halo', d: d }));
          over.sel.appendChild(S('path', { class: 'atl-sel__line', d: d }));
        } else overLines(over.sel, pr.P, ['atl-sel__halo atl-over--w', 'atl-sel__case atl-over--w', 'atl-over__core atl-over--w'], role);
        if (cfg.interactive) { pr.el.setAttribute('data-sel', 'true'); pr.el.setAttribute('aria-pressed', 'true'); selEls.push(pr.el); }
      });
    }
    function setHover(id) {
      if (id === st.hover) return;
      var rec = cur();
      if (st.hover != null && rec && rec.byId[st.hover]) rec.byId[st.hover].forEach(function (pr) { pr.el.removeAttribute('data-hov'); });
      st.hover = id;
      if (id != null && rec && rec.byId[id]) rec.byId[id].forEach(function (pr) { pr.el.setAttribute('data-hov', ''); });
      emit('hover', { id: id });
    }
    function userSelect(id) {
      if (id == null && st.selected == null) return;
      st.selected = id; drawSel();
      emit('select', { id: id, tipo: id == null ? null : kindOf(id) });
    }

    /* ---------- rótulos com linha de chamada ---------- */
    function renderLabels() {
      CA.clear(labelsBox); CA.clear(leaders); labelRecs = [];
      var rec = cur();
      if (!cfg.labels || !st.labels || !rec || rec.empty) { root.removeAttribute('data-labels'); return; }
      st.labels.forEach(function (item, order) {
        if (!item || typeof item !== 'object') return;
        var ids = Array.isArray(item.ids) ? item.ids : (item.id != null ? [item.id] : []), cand = [];
        ids.forEach(function (id) { (rec.byId[id] || []).forEach(function (pr) { if (INTERACTIVE[pr.P.layer] && layerOn(pr.P.layer)) cand.push(pr); }); });
        if (!cand.length) return;                            // sem desenho visível nesta vista: o rótulo não aparece
        labelRecs.push({ item: item, order: order, cand: cand, side: item.side === 'esq' || item.side === 'dir' ? item.side : null, fixed: item.side === 'esq' || item.side === 'dir' });
      });
      if (!labelRecs.length) { root.removeAttribute('data-labels'); return; }
      /* 1) lado: quem só tem desenho de um lado vai para ele; o resto equilibra as duas margens */
      var count = { esq: 0, dir: 0 };
      function sideOf(pr) { var x = pr.P.anchor[0]; return pr.P.lado === 'esq' || (pr.P.lado === 'meio' && x < MID - 3) ? 'esq' : pr.P.lado === 'dir' || x > MID + 3 ? 'dir' : 'meio'; }
      labelRecs.forEach(function (L) {
        if (L.side) { count[L.side]++; return; }
        var e = false, d = false;
        L.cand.forEach(function (pr) { var s = sideOf(pr); if (s !== 'dir') e = true; if (s !== 'esq') d = true; });
        if (e !== d) { L.side = e ? 'esq' : 'dir'; count[L.side]++; }
      });
      labelRecs.forEach(function (L) { if (!L.side) { L.side = count.esq <= count.dir ? 'esq' : 'dir'; count[L.side]++; } });
      /* 2) âncora: a peça do lado escolhido; com várias candidatas, a que fica mais longe das âncoras já usadas */
      var used = { esq: [], dir: [] };
      function pool(L) {
        var p = L.cand.filter(function (pr) { var s = sideOf(pr); return s === L.side || s === 'meio'; });
        return p.length ? p : L.cand;
      }
      labelRecs.slice().sort(function (a, b) { return pool(a).length - pool(b).length || a.order - b.order; }).forEach(function (L) {
        var best = null, bestScore = -Infinity;
        pool(L).forEach(function (pr) {
          var y = pr.P.anchor[1], near = Infinity;
          used[L.side].forEach(function (uy) { near = Math.min(near, Math.abs(uy - y)); });
          var score = (near === Infinity ? 0 : Math.min(near, 260)) + Math.sqrt(pr.P.size) * 0.25;
          if (score > bestScore) { bestScore = score; best = pr; }
        });
        L.pr = best; L.anchor = best.P.anchor; used[L.side].push(L.anchor[1]);
      });
      /* 3) elementos */
      labelRecs.forEach(function (L) {
        var item = L.item, text = item.text != null && item.text !== '' ? String(item.text) : L.pr.P.nome;
        L.el = h(cfg.interactive ? 'button' : 'div', { class: 'atl-label', type: cfg.interactive ? 'button' : null, 'data-side': L.side },
          h('span', { class: 'atl-label__text' }, text),
          item.sub != null && item.sub !== '' ? h('span', { class: 'atl-label__sub' }, String(item.sub)) : null);
        if (cfg.interactive) L.el.addEventListener('click', function (e) { e.stopPropagation(); emit('label', { item: item }); });
        L.path = S('path', { class: 'atl-leader__line' }); L.dot = S('circle', { class: 'atl-leader__dot' }); L.ring = S('circle', { class: 'atl-leader__ring' });
        L.g = S('g', { class: 'atl-leader' }, L.path, L.ring, L.dot);
        labelsBox.appendChild(L.el); leaders.appendChild(L.g);
      });
      syncLabelRoles(); layoutLabels();
    }
    function syncLabelRoles() {
      labelRecs.forEach(function (L) {
        var role = ROLE_OK[L.item.role] ? L.item.role : (st.paint[L.pr.P.id] || '');
        if (role === 'neutra') role = '';
        L.el.setAttribute('data-role', role); L.g.setAttribute('data-role', role);
      });
    }
    function layoutLabels() {
      if (!labelRecs.length || !st.s) return;
      var rec = cur(); if (!rec) return;
      var sc = st.s, vb = st.vb, pad = 8, gap = 8, fig = rec.fig;
      var figL = (fig[0] - vb.x) * sc, figR = (fig[2] - vb.x) * sc;
      var room = Math.max(0, Math.min(figL, st.cw - figR) - pad - 12);
      /* sem margem nenhuma (figura muito pequena) os rótulos somem; com pouca, fica só o texto principal */
      var mode = room < 40 ? 'oculto' : (room < 132 || st.cw < 480) ? 'estreito' : 'largo', narrow = mode === 'estreito';
      root.setAttribute('data-labels', mode);
      if (mode === 'oculto') { labelRecs.forEach(function (L) { L.ex = null; }); return; }
      var maxW = narrow ? U.clamp(room, 48, 112) : Math.min(212, room);
      labelsBox.style.setProperty('--atl-label-w', Math.round(maxW) + 'px');
      /* texto que quebrou em duas linhas deixaria a caixa na largura máxima, com um vazio à direita: a caixa encolhe até a linha mais larga */
      var rg = document.createRange ? document.createRange() : null;
      labelRecs.forEach(function (L) {
        L.el.style.width = '';
        var sobra = Infinity;
        if (rg && rg.getBoundingClientRect) for (var c = L.el.firstChild; c; c = c.nextSibling) { rg.selectNodeContents(c); sobra = Math.min(sobra, c.getBoundingClientRect().width - rg.getBoundingClientRect().width); }
        if (sobra > 2 && sobra < Infinity) L.el.style.width = Math.ceil(L.el.getBoundingClientRect().width - sobra + 1) + 'px';
        L.w = L.el.offsetWidth; L.h = L.el.offsetHeight;
      });
      ['esq', 'dir'].forEach(function (side) {
        var col = labelRecs.filter(function (L) { return L.side === side; }).sort(function (a, b) { return a.anchor[1] - b.anchor[1] || a.order - b.order; });
        if (!col.length) return;
        var edge = side === 'esq' ? Math.max(pad + maxW, figL - 12) : Math.min(st.cw - pad - maxW, figR + 12);
        var top = pad, bottom = st.ch - pad - (side === 'dir' && ctrl ? ctrl.offsetHeight + 14 : 0), y = top, i, L;
        for (i = 0; i < col.length; i++) { L = col[i]; L.y = Math.max((L.anchor[1] - vb.y) * sc - L.h / 2, y); y = L.y + L.h + gap; }
        var lim = bottom;
        for (i = col.length - 1; i >= 0; i--) { L = col[i]; if (L.y + L.h > lim) L.y = lim - L.h; lim = L.y - gap; }
        col.forEach(function (L) {
          L.x = side === 'esq' ? Math.max(pad, edge - L.w) : Math.min(edge, st.cw - pad - L.w);
          L.el.style.left = Math.round(L.x) + 'px'; L.el.style.top = Math.round(L.y) + 'px';
          L.ex = side === 'esq' ? L.x + L.w : L.x; L.ey = L.y + L.h / 2;
        });
      });
      updateLeaders();
    }
    /* As caixas ficam paradas nas margens; só a ponta da linha de chamada acompanha o zoom. */
    function updateLeaders() {
      if (!labelRecs.length || !st.s) return;
      var sc = st.s, vb = st.vb, stub = 12 / sc;
      labelRecs.forEach(function (L) {
        if (L.ex == null) return;
        var ax = L.anchor[0] * st.k + st.tx, ay = L.anchor[1] * st.k + st.ty;
        var ex = vb.x + L.ex / sc, ey = vb.y + L.ey / sc, sx = ex + (L.side === 'esq' ? stub : -stub);
        var off = ax < vb.x + 4 || ax > vb.x + vb.w - 4 || ay < vb.y + 4 || ay > vb.y + vb.h - 4 || (L.side === 'esq' ? ax < sx : ax > sx);
        L.path.setAttribute('d', 'M' + r1(ex) + ' ' + r1(ey) + 'L' + r1(sx) + ' ' + r1(ey) + 'L' + r1(ax) + ' ' + r1(ay));
        L.dot.setAttribute('cx', r1(ex + (L.side === 'esq' ? 3.4 : -3.4) / sc)); L.dot.setAttribute('cy', r1(ey)); L.dot.setAttribute('r', r3(3.2 / sc));
        L.ring.setAttribute('cx', r1(ax)); L.ring.setAttribute('cy', r1(ay)); L.ring.setAttribute('r', r3(3.4 / sc));
        if (off !== L.off) { L.off = off; L.g.setAttribute('data-off', off ? 'true' : 'false'); L.el.setAttribute('data-off', off ? 'true' : 'false'); }
      });
    }

    /* ---------- fluxo: o brilho que percorre a cadeia ---------- */
    function stopFlow() {
      if (!flowRun) return;
      cancelAnimationFrame(flowRun.raf); clearTimeout(flowRun.timer);
      flowRun.els.forEach(function (el) { el.removeAttribute('data-flow'); });
      CA.clear(over.flow); root.removeAttribute('data-flow'); flowRun = null;
    }
    function startFlow() {
      stopFlow();
      var f = st.flow, rec = cur();
      if (!f || !rec || rec.empty) return;
      var seq = [];
      f.ids.forEach(function (id) {
        var prs = (rec.byId[id] || []).filter(function (pr) { return INTERACTIVE[pr.P.layer] && layerOn(pr.P.layer); });
        if (prs.length && !(seq.length && seq[seq.length - 1].id === id)) seq.push({ id: id, prs: prs });
      });
      if (!seq.length) return;
      var lados = {}, els = [];
      seq.forEach(function (q) { q.prs.forEach(function (pr) { lados[pr.P.lado] = 1; els.push(pr.el); }); });
      var sides = lados.esq || lados.dir ? ['esq', 'dir'].filter(function (l) { return lados[l]; }) : ['meio'];
      var still = U.reducedMotion();
      root.setAttribute('data-flow', f.role);
      var tracks = [];
      sides.forEach(function (lado) {
        var pts = [], idx = [];
        seq.forEach(function (q, i) {
          var pr = q.prs.filter(function (p) { return p.P.lado === lado; })[0] || q.prs.filter(function (p) { return p.P.lado === 'meio'; })[0];
          if (pr) { pts.push(pr.P.anchor); idx.push(i); }
        });
        if (pts.length < 2) return;
        var trail = S('path', { class: 'atl-flow__trail', d: G.smoothPath(pts, false, 1) });
        over.flow.appendChild(trail);
        var t = { trail: trail, idx: idx, cum: [0], total: 0, len: 0 };
        for (var i = 1; i < pts.length; i++) t.cum.push(t.cum[i - 1] + Math.sqrt(Math.pow(pts[i][0] - pts[i - 1][0], 2) + Math.pow(pts[i][1] - pts[i - 1][1], 2)));
        t.total = t.cum[t.cum.length - 1] || 1;
        if (!still) {
          t.comet = S('path', { class: 'atl-flow__comet' }); t.head = S('circle', { class: 'atl-flow__head' });
          over.flow.appendChild(t.comet); over.flow.appendChild(t.head);
          try { t.len = trail.getTotalLength(); } catch (e) { t.len = 0; }
        }
        tracks.push(t);
      });
      flowRun = { raf: 0, timer: 0, els: els, seq: seq, tracks: tracks, lit: -1 };
      if (still) {                                           // movimento reduzido: destaque parado em toda a cadeia
        els.forEach(function (el) { el.setAttribute('data-flow', 'fixo'); });
        over.flow.setAttribute('data-fixo', 'true');
        return;
      }
      over.flow.removeAttribute('data-fixo');
      var run = flowRun, n = seq.length, dur = Math.max(1500, n * 520), t0 = 0;
      function light(i) {
        if (i === run.lit) return;
        if (run.lit >= 0) seq[run.lit].prs.forEach(function (pr) { pr.el.removeAttribute('data-flow'); });
        run.lit = i;
        if (i >= 0) seq[i].prs.forEach(function (pr) { pr.el.setAttribute('data-flow', 'on'); });
      }
      function frame(now) {
        if (dead || flowRun !== run) return;
        if (root.isConnected === false) { st.flow = null; stopFlow(); return; }   // tiraram a figura da página sem destroy: não deixa o laço vivo
        if (!t0) t0 = now;
        var p = Math.min((now - t0) / dur, 1), fi = p * n, q = fi - 0.5, px = st.s * st.k || 1;
        light(Math.min(n - 1, Math.floor(fi)));
        tracks.forEach(function (t) {
          if (!t.len) return;
          var j = 0, frac = 0, last = t.idx.length - 1;
          if (q <= t.idx[0]) { j = 0; frac = 0; }
          else if (q >= t.idx[last]) { j = Math.max(0, last - 1); frac = 1; }
          else { while (j < last - 1 && t.idx[j + 1] <= q) j++; frac = (q - t.idx[j]) / (t.idx[j + 1] - t.idx[j]); }
          var at = (t.cum[j] + (t.cum[Math.min(j + 1, last)] - t.cum[j]) * frac) / t.total * t.len, tail = Math.min(60, t.len * 0.3), d = '';
          for (var s = 0; s <= 7; s++) { var pt = t.trail.getPointAtLength(Math.max(0, at - tail + tail * s / 7)); d += (s ? 'L' : 'M') + r1(pt.x) + ' ' + r1(pt.y); }
          var hp = t.trail.getPointAtLength(at);
          t.comet.setAttribute('d', d);
          t.head.setAttribute('cx', r1(hp.x)); t.head.setAttribute('cy', r1(hp.y)); t.head.setAttribute('r', r3(4.4 / px));
        });
        if (p >= 1) {
          if (f.loop) { run.timer = setTimeout(function () { if (flowRun !== run) return; t0 = 0; light(-1); run.raf = requestAnimationFrame(frame); }, 520); }
          else { st.flow = null; stopFlow(); emit('flowend', {}); }
          return;
        }
        run.raf = requestAnimationFrame(frame);
      }
      run.raf = requestAnimationFrame(frame);
    }

    /* ---------- camadas ---------- */
    function matchDepth() {
      for (var n = 0; n < DEPTHS.length; n++) {
        var d = DEPTHS[n], ok = true;
        DEPTH_KEYS.forEach(function (k) { if (!!st.layers[k] !== !!d.on[k]) ok = false; });
        GHOSTABLE.forEach(function (k) { if (!!st.ghost[k] !== !!d.ghost[k]) ok = false; });
        if (ok) return n;
      }
      return null;
    }
    function syncLayerAttrs() {
      root.setAttribute('data-depth', st.depth == null ? '' : String(st.depth));
      root.setAttribute('data-osso', st.layers.esqueleto ? 'true' : 'false');   // com o esqueleto à mostra a pele clareia
    }
    function commitLayers() {
      st.depth = matchDepth();
      eachView(applyLayersTo);
      syncLayerAttrs();
      CA.clear(over.ring); drawSel(); renderLabels(); startFlow();
      emit('layers', { layers: copy(st.layers), depth: st.depth, ghost: copy(st.ghost) });
    }

    /* ================= API ================= */
    api.getView = function () { return st.view; };
    api.setView = function (view) {
      if (dead || VIEWS.indexOf(view) < 0 || view === st.view) return api;
      setHover(null);
      var prev = cur(), next = ensureView(view);
      st.view = view; root.setAttribute('data-view', view);
      clearTimeout(viewTimer);
      eachView(function (r) { if (r !== next && r !== prev) hideView(r); });
      next.g.style.display = ''; next.shown = true;
      if (!prev || U.reducedMotion() || !st.s) { if (prev) hideView(prev); next.g.removeAttribute('data-state'); }
      else {                                                 // crossfade curto
        next.g.setAttribute('data-state', 'in');
        void window.getComputedStyle(next.g).opacity;
        next.g.removeAttribute('data-state');
        prev.g.setAttribute('data-state', 'out');
        viewTimer = setTimeout(function () { hideView(prev); }, 300);
      }
      afterViewChange();
      emit('view', { view: view });
      return api;
    };
    api.getLayers = function () { return copy(st.layers); };
    api.setLayers = function (p) {
      if (dead || !p || typeof p !== 'object') return copy(st.layers);
      var changed = false;
      TOGGLES.forEach(function (k) {
        if (p[k] == null) return;
        var v = !!p[k];
        if (st.layers[k] !== v) { st.layers[k] = v; changed = true; }
        if (st.ghost[k]) { st.ghost[k] = false; changed = true; }   // pedir a camada de forma explícita tira o fantasma
      });
      if (changed) commitLayers();
      return copy(st.layers);
    };
    api.getDepth = function () { return st.depth; };
    api.setDepth = function (n) {
      n = Math.round(Number(n));
      if (dead || !isFinite(n)) return copy(st.layers);
      var d = DEPTHS[U.clamp(n, 0, 3)], changed = false;
      DEPTH_KEYS.forEach(function (k) { var v = !!d.on[k]; if (st.layers[k] !== v) { st.layers[k] = v; changed = true; } });
      GHOSTABLE.forEach(function (k) { var v = !!d.ghost[k]; if (st.ghost[k] !== v) { st.ghost[k] = v; changed = true; } });
      if (changed) commitLayers();
      return copy(st.layers);
    };
    api.paint = function (map, o) {
      if (dead) return api;
      var clean = Object.create(null);
      if (map && typeof map === 'object') Object.keys(map).forEach(function (id) { if (ROLE_OK[map[id]]) clean[id] = map[id]; });
      st.paint = clean; st.fade = !!(map && typeof map === 'object' && o && o.fade);
      eachView(applyPaintTo);
      over.sel.setAttribute('data-role', st.selected != null && clean[st.selected] && clean[st.selected] !== 'neutra' ? clean[st.selected] : '');
      syncLabelRoles();
      return api;
    };
    api.getSelected = function () { return st.selected; };
    api.select = function (id, o) {
      if (dead) return api;
      id = id == null ? null : String(id);
      if (id != null && !meta(id) && !hasDrawing(id)) return api;   // id desconhecido: ignora
      var changed = id !== st.selected;
      st.selected = id; drawSel();
      if (changed && !(o && o.silent)) emit('select', { id: id, tipo: id == null ? null : kindOf(id) });
      return api;
    };
    api.focus = function (ids, o) {
      if (dead) return api;
      ids = ids == null ? [] : (Array.isArray(ids) ? ids : [ids]);
      if (!st.s) { st.pendingFocus = { ids: ids, o: o }; return api; }   // ainda sem tamanho: enquadra na primeira medida
      var rec = cur(), bb = null;
      if (rec) ids.forEach(function (id) { (rec.byId[id] || []).forEach(function (pr) { bb = unionBox(bb, pr.P.bbox); }); });
      if (!bb) return api;
      var pad = o && isFinite(o.padding) ? Math.max(0, Number(o.padding)) : 46, vb = st.vb;
      var k = U.clamp(Math.min(vb.w / (bb[2] - bb[0] + 2 * pad), vb.h / (bb[3] - bb[1] + 2 * pad)), KMIN, KMAX);
      var cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2;
      animateTo({ k: k, tx: vb.x + vb.w / 2 - cx * k, ty: vb.y + vb.h / 2 - cy * k }, 460);
      return api;
    };
    api.reset = function () { if (!dead) { st.pendingFocus = null; animateTo({ k: 1, tx: 0, ty: 0 }, 360); } return api; };
    api.zoomIn = function () { if (!dead) zoomCenter(1.6); return api; };
    api.zoomOut = function () { if (!dead) zoomCenter(1 / 1.6); return api; };
    api.getZoom = function () { return st.k; };
    api.setLabels = function (list) {
      if (dead) return api;
      st.labels = Array.isArray(list) && list.length ? list.slice() : null;
      renderLabels();
      return api;
    };
    api.flow = function (ids, o) {
      if (dead) return api;
      ids = ids == null ? [] : (Array.isArray(ids) ? ids : [ids]);
      st.flow = ids.length ? { ids: ids.map(String), loop: !o || o.loop !== false, role: o && ROLE_OK[o.role] && o.role !== 'neutra' ? o.role : 'ativa' } : null;
      startFlow();
      return api;
    };
    api.reveal = function (id) {
      if (dead) return null;
      var vs = viewsOf(id);
      if (!vs.length) return null;
      if (vs.indexOf(st.view) < 0) api.setView(vs[0]);
      var layer = prepared(st.view).ids[id][0].layer, changed = false;
      if (INTERACTIVE[layer]) {
        if (!st.layers[layer]) { st.layers[layer] = true; changed = true; }
        if (st.ghost[layer]) { st.ghost[layer] = false; changed = true; }
        /* o que fica por cima e esconderia a estrutura vira contorno fantasma */
        var above = layer === 'esqueleto' ? ['profundos', 'musculos', 'conectivo'] : (layer === 'musculos' || layer === 'conectivo') ? [] : ['musculos', 'conectivo'];
        above.forEach(function (k) { if (st.layers[k] && !st.ghost[k]) { st.ghost[k] = true; changed = true; } });
        if (changed) commitLayers();
      }
      return { view: st.view, layers: copy(st.layers), depth: st.depth };
    };
    api.has = function (id, view) { return hasDrawing(id, view); };
    api.viewsOf = function (id) { return viewsOf(id); };
    api.on = function (evt, fn) {
      if (typeof fn !== 'function') return function () {};
      (handlers[evt] = handlers[evt] || []).push(fn);
      return function () { api.off(evt, fn); };
    };
    /* off(evento, fn) tira um ouvinte; off(evento) tira todos daquele evento */
    api.off = function (evt, fn) {
      if (!handlers[evt]) return api;
      if (fn == null) delete handlers[evt]; else handlers[evt] = handlers[evt].filter(function (f) { return f !== fn; });
      return api;
    };
    api.resize = function () { measure(); return api; };
    api.destroy = function () {
      if (dead) return;
      cancelAnim(); stopFlow(); clearTimeout(viewTimer); clearTimeout(hintTimer);
      dead = true;
      if (stopResize) stopResize();
      listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); });
      listeners = []; handlers = {}; views = {}; labelRecs = []; selEls = [];
      if (root.parentNode) root.parentNode.removeChild(root);
    };
    api.el = root;

    /* ================= interação ================= */
    var ptrs = {}, nPtr = 0, drag = null, pinch = null, suppressClick = false, lastTap = { t: 0, x: 0, y: 0 }, gestureK = 1;
    function two() { var ids = Object.keys(ptrs); return [ptrs[ids[0]], ptrs[ids[1]]]; }
    function startPinch() {
      var p = two(), mx = (p[0].x + p[1].x) / 2, my = (p[0].y + p[1].y) / 2, u = toUser(mx, my);
      pinch = { d0: Math.max(8, Math.sqrt(Math.pow(p[0].x - p[1].x, 2) + Math.pow(p[0].y - p[1].y, 2))), k0: st.k, wx: (u[0] - st.tx) / st.k, wy: (u[1] - st.ty) / st.k };
      suppressClick = true; drag = null;
    }
    function onDown(e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      nPtr = Object.keys(ptrs).length;
      cancelAnim();
      if (nPtr === 2) startPinch();
      else if (nPtr === 1) { suppressClick = false; drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, tx: st.tx, ty: st.ty, on: false }; }
    }
    function onMove(e) {
      var p = ptrs[e.pointerId];
      if (!p) return;
      p.x = e.clientX; p.y = e.clientY;
      if (pinch && nPtr >= 2) {
        var q = two(), d = Math.sqrt(Math.pow(q[0].x - q[1].x, 2) + Math.pow(q[0].y - q[1].y, 2));
        var k2 = U.clamp(pinch.k0 * d / pinch.d0, KMIN, KMAX), u = toUser((q[0].x + q[1].x) / 2, (q[0].y + q[1].y) / 2);
        setCam({ k: k2, tx: u[0] - pinch.wx * k2, ty: u[1] - pinch.wy * k2 });
        return;
      }
      if (drag && drag.id === e.pointerId && st.k > 1.001) {   // em zoom 1 o gesto é da página (rolagem)
        var dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
        if (!drag.on && Math.sqrt(dx * dx + dy * dy) > (e.pointerType === 'mouse' ? 3 : 7)) {
          drag.on = true; suppressClick = true; root.setAttribute('data-drag', 'true');
          try { svg.setPointerCapture(e.pointerId); } catch (err) { /* segue sem captura */ }
        }
        if (drag.on) { var sc = pxPerUnit(); setCam({ k: st.k, tx: drag.tx + dx / sc, ty: drag.ty + dy / sc }); }
      }
    }
    function onUp(e) {
      if (!ptrs[e.pointerId]) return;
      delete ptrs[e.pointerId];
      nPtr = Object.keys(ptrs).length;
      if (pinch && nPtr < 2) {
        pinch = null;
        if (nPtr === 1) { var id = Object.keys(ptrs)[0], p = ptrs[id]; drag = { id: Number(id), x0: p.x, y0: p.y, tx: st.tx, ty: st.ty, on: true }; }
      }
      if (drag && drag.id === e.pointerId) drag = null;
      if (!nPtr) { root.removeAttribute('data-drag'); syncScale(true); }
    }
    function onClick(e) {
      if (suppressClick) { suppressClick = false; return; }
      var now = Date.now(), dbl = cfg.zoomable && now - lastTap.t < 330 && Math.abs(e.clientX - lastTap.x) < 28 && Math.abs(e.clientY - lastTap.y) < 28;
      lastTap = { t: dbl ? 0 : now, x: e.clientX, y: e.clientY };
      if (dbl) {                                             // duplo toque: amplia no ponto (no máximo, volta ao todo)
        var u = toUser(e.clientX, e.clientY);
        if (st.k > KMAX - 0.05) api.reset(); else zoomAtUser(u[0], u[1], st.k * 2, true);
        return;
      }
      if (!cfg.interactive) return;
      var el = pieceOf(e.target);
      userSelect(el ? el._atl.P.id : null);
    }
    function pageScrolls() {
      for (var el = root.parentElement; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
        var oy = window.getComputedStyle(el).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 1) return true;
      }
      var se = document.scrollingElement || document.documentElement;
      if (se.scrollHeight <= se.clientHeight + 1) return false;
      return window.getComputedStyle(document.body).overflowY !== 'hidden' && window.getComputedStyle(document.documentElement).overflowY !== 'hidden';
    }
    function showHint() {
      if (!ctrl) return;
      hintBox.setAttribute('data-on', 'true');
      clearTimeout(hintTimer);
      hintTimer = setTimeout(function () { hintBox.removeAttribute('data-on'); }, 1500);
    }
    function onWheel(e) {
      var ctrlKey = e.ctrlKey || e.metaKey;
      if (!ctrlKey && (cfg.wheel === 'ctrl' || (cfg.wheel === 'auto' && pageScrolls()))) { showHint(); return; }   // a rolagem é da página
      e.preventDefault();
      var dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 120 : 1);
      var f = U.clamp(Math.exp(-dy * (ctrlKey ? 0.01 : 0.0022)), 0.8, 1.25), u = toUser(e.clientX, e.clientY);
      zoomAtUser(u[0], u[1], st.k * f, false);
    }
    function onTouchMove(e) { if (e.touches.length > 1 || st.k > 1.001) e.preventDefault(); }
    function onGestureStart(e) { e.preventDefault(); gestureK = st.k; }
    function onGestureChange(e) {
      e.preventDefault();
      if (nPtr) return;                                      // no toque, a pinça já vem pelos eventos de ponteiro
      var u = toUser(e.clientX, e.clientY);
      zoomAtUser(u[0], u[1], gestureK * (e.scale || 1), false);
    }
    function onKey(e) {
      var el = pieceOf(e.target);
      if (el && (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar')) { e.preventDefault(); userSelect(el._atl.P.id); return; }
      if (e.key === 'Escape' && st.selected != null && cfg.interactive) { userSelect(null); return; }
      if (!cfg.zoomable || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === '+' || e.key === '=') { e.preventDefault(); api.zoomIn(); }
      else if (e.key === '-' || e.key === '_') { e.preventDefault(); api.zoomOut(); }
      else if (e.key === '0') { e.preventDefault(); api.reset(); }
      else if (st.k > 1.001 && e.key.indexOf('Arrow') === 0) {
        e.preventDefault();
        var step = 70 / (st.s || 1);
        animateTo({ k: st.k, tx: st.tx + (e.key === 'ArrowLeft' ? step : e.key === 'ArrowRight' ? -step : 0), ty: st.ty + (e.key === 'ArrowUp' ? step : e.key === 'ArrowDown' ? -step : 0) }, 160);
      }
    }
    function onFocusIn(e) {
      CA.clear(over.ring);
      var el = pieceOf(e.target), vis = true;
      if (!el) return;
      try { vis = el.matches(':focus-visible'); } catch (err) { vis = true; }
      if (!vis) return;
      var P = el._atl.P, d = shapeD(P);
      if (P.area) {
        over.ring.appendChild(S('path', { class: 'atl-ring__out', d: d }));
        over.ring.appendChild(S('path', { class: 'atl-ring__in', d: d }));
      } else overLines(over.ring, P, ['atl-ring__out atl-over--w', 'atl-ring__in atl-over--w', 'atl-over__core atl-over--w'], st.paint[P.id]);
      /* se a peça em foco está fora da janela (figura ampliada), traz para dentro */
      var vb = st.vb, cx = P.anchor[0] * st.k + st.tx, cy = P.anchor[1] * st.k + st.ty;
      if (st.k > 1.001 && (cx < vb.x + 20 || cx > vb.x + vb.w - 20 || cy < vb.y + 20 || cy > vb.y + vb.h - 20)) {
        animateTo({ k: st.k, tx: vb.x + vb.w / 2 - P.anchor[0] * st.k, ty: vb.y + vb.h / 2 - P.anchor[1] * st.k }, 240);
      }
    }
    function onFocusOut() { CA.clear(over.ring); }

    if (cfg.interactive) {
      listen(svg, 'pointerover', function (e) { if (e.pointerType === 'mouse') { var el = pieceOf(e.target); setHover(el ? el._atl.P.id : null); } });
      listen(svg, 'pointerleave', function () { setHover(null); });
      listen(svg, 'focusin', onFocusIn); listen(svg, 'focusout', onFocusOut);
    }
    if (cfg.interactive || cfg.zoomable) { listen(svg, 'click', onClick); listen(svg, 'keydown', onKey); }
    if (cfg.zoomable) {
      listen(svg, 'pointerdown', onDown); listen(svg, 'pointermove', onMove);
      listen(svg, 'pointerup', onUp); listen(svg, 'pointercancel', onUp); listen(svg, 'lostpointercapture', function (e) { if (drag && drag.on) onUp(e); });
      listen(svg, 'wheel', onWheel, { passive: false });
      listen(svg, 'touchmove', onTouchMove, { passive: false });
      listen(svg, 'gesturestart', onGestureStart); listen(svg, 'gesturechange', onGestureChange);
    }
    if (ctrl) {
      listen(btnIn, 'click', function () { api.zoomIn(); });
      listen(btnOut, 'click', function () { api.zoomOut(); });
      listen(btnFit, 'click', function () { api.reset(); });
    }

    /* ---------- partida ---------- */
    st.depth = matchDepth();
    syncLayerAttrs();
    var firstView = ensureView(st.view);
    firstView.g.style.display = ''; firstView.shown = true;
    afterViewChange();
    var stopResize = U.onResize(root, function () { measure(); });
    measure();
    return api;
  }

  /* ================= miniatura recortada em volta de uma estrutura ================= */
  var THUMB_CONTEXT = {
    musculos: ['musculos', 'conectivo'], conectivo: ['musculos', 'conectivo'], profundos: ['esqueleto', 'profundos'],
    esqueleto: ['esqueleto'], nervos: ['esqueleto'], arterias: ['esqueleto'], pele: [], detalhe: []
  };
  function thumb(id, o) {
    o = o || {};
    var size = Math.max(16, Number(o.size) || 96), vs = viewsOf(id);
    var view = VIEWS.indexOf(o.view) >= 0 && (!vs.length || vs.indexOf(o.view) >= 0) ? o.view : (vs[0] || 'anterior');
    var data = prepared(view), uid = 'atl' + (++SEQ), m = meta(id), mine = data.ids[id] || [];
    var svg = S('svg', { class: 'atl-thumb', width: size, height: size, role: 'img', focusable: 'false', 'aria-label': 'Miniatura' + (m ? ': ' + m.nome : ''), 'data-id': String(id), 'data-view': view });
    var box, f = data.fig, side;
    if (!mine.length) {                                      // sem desenho: silhueta inteira, apagada
      side = Math.max(f[2] - f[0], f[3] - f[1]) + 40;
      box = [(f[0] + f[2]) / 2 - side / 2, (f[1] + f[3]) / 2 - side / 2, side];
      svg.setAttribute('data-empty', 'true');
    } else {
      var boxOf = function (list) { var b = null; list.forEach(function (P) { b = unionBox(b, P.bbox); }); return b; };
      var pick = mine.filter(function (P) { return P.lado === 'meio'; });
      if (!pick.length) {
        var le = mine.filter(function (P) { return P.lado === 'esq'; }), ld = mine.filter(function (P) { return P.lado === 'dir'; });
        if (le.length && ld.length) {
          /* par colado à linha média (peitorais, glúteos): mostra os dois; par afastado (coxas, braços): um lado só */
          var be = boxOf(le), bd = boxOf(ld), vao = Math.max(be[0], bd[0]) - Math.min(be[2], bd[2]);
          pick = vao < (be[2] - be[0]) * 0.35 ? mine : le;
        } else pick = le.length ? le : mine;
      }
      var bb = boxOf(pick);
      var bw = bb[2] - bb[0], bh = bb[3] - bb[1];
      /* peça alongada: recorta o trecho central em vez de encolher tudo para caber */
      side = U.clamp(Math.max(bw, bh) * 1.3 + 24, 110, Math.min(bw, bh) * 2.6 + 96);
      box = [(bb[0] + bb[2]) / 2 - side / 2, (bb[1] + bb[3]) / 2 - side / 2, side];
    }
    var crop = [box[0], box[1], box[0] + side, box[1] + side], scale = size / side;
    svg.setAttribute('viewBox', r1(box[0]) + ' ' + r1(box[1]) + ' ' + r1(side) + ' ' + r1(side));
    svg.style.setProperty('--atl-u', scale.toFixed(4));
    svg.appendChild(buildDefs(uid));
    var layer = mine.length ? mine[0].layer : 'musculos', context = ['pele'].concat(THUMB_CONTEXT[layer] || []);
    LAYERS.forEach(function (name) {
      if (context.indexOf(name) < 0) return;
      var lg = S('g', { class: 'atl-layer atl-l-' + name, 'data-layer': name });
      data.list.forEach(function (P) {
        if (P.layer !== name || P.id === id || !boxesTouch(P.bbox, crop)) return;
        var el = buildPiece(P, { uid: uid, interactive: false, lite: true });
        if (name !== 'pele') el.setAttribute('data-role', 'apagada');
        lg.appendChild(el);
      });
      svg.appendChild(lg);
    });
    if (mine.length) {
      var top = S('g', { class: 'atl-layer atl-l-' + layer, 'data-layer': layer });
      mine.forEach(function (P) {
        if (!boxesTouch(P.bbox, crop)) return;
        var el = buildPiece(P, { uid: uid, interactive: false, lite: false, fibGap: U.clamp(4.6 / scale, FIBER_GAP, 40) });
        el.setAttribute('data-role', 'ativa');
        top.appendChild(el);
      });
      svg.appendChild(top);
    }
    return svg;
  }

  /* Atalho: figura não interativa e compacta (mini mapas). Com paint, o resto fica apagado (fade: false desliga). */
  function mini(container, o) {
    o = o || {};
    var a = create(container, { view: o.view, layers: o.layers, interactive: false, zoomable: false, compact: true, labels: false });
    if (o.paint) a.paint(o.paint, { fade: o.fade !== false });
    return a;
  }

  CA.Atlas = {
    create: create, thumb: thumb, mini: mini, kindOf: kindOf,
    has: hasDrawing, viewsOf: viewsOf,
    ROLES: Object.keys(ROLE_OK), LAYERS: TOGGLES.slice()
  };
})(window.CinesiAtlas);
