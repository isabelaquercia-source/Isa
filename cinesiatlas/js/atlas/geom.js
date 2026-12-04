/* CinesiAtlas · geometria do atlas 2D: formato dos desenhos e construtores de caminho.
   Usado pelo motor do atlas (js/atlas/atlas.js), pelos arquivos de geometria (js/atlas/geo-*.js) e pela
   ferramenta de pré-visualização (tools/geo-preview.mjs). Não depende do DOM: roda também em Node.

   SISTEMA DE COORDENADAS
     Prancha de 600 x 1400 unidades (viewBox "0 0 600 1400"), x cresce para a direita de quem olha, y cresce para baixo.
     A figura fica de pé, em posição anatômica (palmas para a frente na vista anterior), centrada em x = 300.
     Vista anterior: o lado ESQUERDO da prancha (x < 300) é o lado direito do corpo. Vista posterior: é o lado esquerdo.

   REGISTRO DE DESENHOS
     CA.atlasGeo.add('anterior' | 'posterior', item | [itens])
     item = {
       id: 'reto-femoral',     // id do registro (estruturas, ossos ou neurovascular), ou 'pele' / 'detalhe-<nome>'
       side: 'par',            // 'par'  : desenhe só a metade ESQUERDA da prancha (x < 300); o espelho é automático
                               // 'meio' : forma única na linha média (desenhe inteira)
                               // 'esq' | 'dir' : só de um lado, sem espelhar
       layer: undefined,       // opcional. Se omitido, vem do registro: musculos | conectivo | profundos | esqueleto | nervos | arterias.
                               // Para extras use: 'pele' (silhueta) ou 'detalhe' (traços finos por cima da pele: rosto, dedos, umbigo).
       z: 0,                   // ordem dentro da camada (maior = por cima)
       shapes: [               // uma ou mais formas FECHADAS (áreas). Tipos:
         { blob: [[x, y], [x, y, 'c'], ...], smooth: 1 },      // contorno suave pelos pontos; 'c' marca canto vivo
         { spindle: { a: [x, y], b: [x, y], w: 40, peak: 0.45, bias: 0, ta: 0, tb: 0 } },   // fuso (ventre muscular) de a até b
         { ellipse: { c: [x, y], rx: 20, ry: 30, rot: 0 } },
         { d: 'M 10 10 L 20 20 C 1 2 3 4 5 6 Q 1 2 3 4 Z' }     // caminho SVG bruto: só comandos ABSOLUTOS M L C Q Z
       ],
       lines: [                // traços ABERTOS: nervos e artérias (camadas nervos/arterias) ou detalhes internos (costelas,
         { pts: [[x, y], ...], w: 2, smooth: 1 }               // interseções tendíneas, septos). Em estruturas com área, viram detalhe.
       ],
       tendons: [ ...formas ], // opcional: partes de TENDÃO do mesmo músculo (mesmos tipos de shapes). Saem em tom claro,
                               // sem fibras, e acompanham a seleção e a pintura do músculo.
       fibers: { angle: 80 },  // direção das fibras para a textura: { angle: graus } (0 = horizontal, 90 = vertical),
                               // { fan: [x, y] } (fibras convergem para um ponto: peitoral, glúteo, trapézio)
                               // ou null (sem fibras: fáscia, tendão, osso)
       label: [x, y]           // opcional: âncora para linhas de chamada (padrão: centro da primeira forma)
     }
   Pontos de referência (articulações e acidentes ósseos) ficam em CA.atlasGeo.landmarks, definidos em geo-base.js. */
(function (CA) {
  'use strict';
  var W = 600, H = 1400, MID = 300;
  function r(n) { return Math.round(n * 10) / 10; }
  function P(p) { return r(p[0]) + ' ' + r(p[1]); }
  function isCorner(p) { return p[2] === 'c'; }

  /* Catmull-Rom -> Bézier cúbica. closed: fecha o contorno. smooth: 0 (polígono) a ~1.5 (bem arredondado). */
  function smoothPath(pts, closed, smooth) {
    var n = pts.length;
    if (!n) return '';
    if (n === 1) return 'M ' + P(pts[0]);
    var s = (smooth == null ? 1 : smooth) / 6;
    function at(i) { return closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]; }
    var d = 'M ' + P(pts[0]);
    var segs = closed ? n : n - 1;
    for (var i = 0; i < segs; i++) {
      var p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
      var c1 = isCorner(p1) ? [p1[0], p1[1]] : [p1[0] + (p2[0] - p0[0]) * s, p1[1] + (p2[1] - p0[1]) * s];
      var c2 = isCorner(p2) ? [p2[0], p2[1]] : [p2[0] - (p3[0] - p1[0]) * s, p2[1] - (p3[1] - p1[1]) * s];
      d += ' C ' + P(c1) + ' ' + P(c2) + ' ' + P(p2);
    }
    return closed ? d + ' Z' : d;
  }

  /* Fuso entre a e b. w: largura máxima; peak: posição da largura máxima (0..1); bias: -1..1 desloca o ventre para um lado;
     ta/tb: largura nas pontas (0 = ponta fina; use >0 para fixações largas). */
  function spindlePoints(o) {
    var a = o.a, b = o.b, w = o.w || 30, peak = o.peak == null ? 0.45 : o.peak, bias = o.bias || 0;
    var ta = o.ta || 0, tb = o.tb || 0;
    var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / len, ny = dx / len;
    function half(t) {
      var u = t <= peak ? t / (peak || 1e-6) : (1 - t) / ((1 - peak) || 1e-6);
      var base = Math.sin(Math.max(0, Math.min(1, u)) * Math.PI / 2);
      var end = ta + (tb - ta) * t;
      return (end + (w - end) * Math.pow(base, 0.85)) / 2;
    }
    var ts = [0.12, 0.28, peak, (peak + 1) / 2 + 0.02, 0.9];
    var left = [], right = [];
    ts.forEach(function (t) {
      var cx = a[0] + dx * t, cy = a[1] + dy * t, hw = half(t);
      left.push([cx + nx * hw * (1 + bias), cy + ny * hw * (1 + bias)]);
      right.push([cx - nx * hw * (1 - bias), cy - ny * hw * (1 - bias)]);
    });
    var pts = [];
    if (ta > 0) { pts.push([a[0] + nx * ta / 2, a[1] + ny * ta / 2]); } else pts.push([a[0], a[1], 'c']);
    pts = pts.concat(left);
    if (tb > 0) { pts.push([b[0] + nx * tb / 2, b[1] + ny * tb / 2]); pts.push([b[0] - nx * tb / 2, b[1] - ny * tb / 2]); } else pts.push([b[0], b[1], 'c']);
    pts = pts.concat(right.reverse());
    if (ta > 0) pts.push([a[0] - nx * ta / 2, a[1] - ny * ta / 2]);
    return pts;
  }

  function ellipsePath(e) {
    var c = e.c, rx = e.rx, ry = e.ry, rot = (e.rot || 0) * Math.PI / 180, k = 0.5523;
    var base = [[rx, 0], [rx, ry * k], [rx * k, ry], [0, ry], [-rx * k, ry], [-rx, ry * k], [-rx, 0], [-rx, -ry * k], [-rx * k, -ry], [0, -ry], [rx * k, -ry], [rx, -ry * k], [rx, 0]];
    var q = base.map(function (p) { return [c[0] + p[0] * Math.cos(rot) - p[1] * Math.sin(rot), c[1] + p[0] * Math.sin(rot) + p[1] * Math.cos(rot)]; });
    return 'M ' + P(q[0]) + ' C ' + P(q[1]) + ' ' + P(q[2]) + ' ' + P(q[3]) + ' C ' + P(q[4]) + ' ' + P(q[5]) + ' ' + P(q[6]) + ' C ' + P(q[7]) + ' ' + P(q[8]) + ' ' + P(q[9]) + ' C ' + P(q[10]) + ' ' + P(q[11]) + ' ' + P(q[12]) + ' Z';
  }

  /* Espelha um caminho bruto (só M L C Q Z absolutos) em torno de x = 300. */
  function mirrorD(d) {
    var tokens = String(d).match(/[MLCQZ]|-?\d*\.?\d+(?:e-?\d+)?/gi) || [];
    var out = [], isX = true;
    tokens.forEach(function (t) {
      if (/^[A-Za-z]$/.test(t)) {
        if ('MLCQZ'.indexOf(t) < 0) throw new Error('geom: caminho bruto só aceita comandos absolutos M L C Q Z (achei "' + t + '")');
        out.push(t); isX = true;
      } else { out.push(isX ? r(2 * MID - parseFloat(t)) : r(parseFloat(t))); isX = !isX; }
    });
    return out.join(' ');
  }
  function mirrorPts(pts) { return pts.map(function (p) { return p[2] ? [2 * MID - p[0], p[1], p[2]] : [2 * MID - p[0], p[1]]; }); }
  function mirrorShape(s) {
    if (s.blob) return { blob: mirrorPts(s.blob), smooth: s.smooth };
    if (s.spindle) { var o = s.spindle; return { spindle: { a: [2 * MID - o.a[0], o.a[1]], b: [2 * MID - o.b[0], o.b[1]], w: o.w, peak: o.peak, bias: -(o.bias || 0), ta: o.ta, tb: o.tb } }; }
    if (s.ellipse) { var e = s.ellipse; return { ellipse: { c: [2 * MID - e.c[0], e.c[1]], rx: e.rx, ry: e.ry, rot: -(e.rot || 0) } }; }
    if (s.d) return { d: mirrorD(s.d) };
    return s;
  }
  function mirrorLine(l) { return { pts: mirrorPts(l.pts), w: l.w, smooth: l.smooth }; }
  function mirrorFibers(f) {
    if (!f) return f;
    if (f.fan) return { fan: [2 * MID - f.fan[0], f.fan[1]] };
    if (f.angle != null) return { angle: 180 - f.angle };
    return f;
  }

  function shapeToPath(s) {
    if (s.d) return s.d;
    if (s.blob) return smoothPath(s.blob, true, s.smooth);
    if (s.spindle) return smoothPath(spindlePoints(s.spindle), true, 1);
    if (s.ellipse) return ellipsePath(s.ellipse);
    return '';
  }
  function lineToPath(l) { return smoothPath(l.pts, false, l.smooth); }

  /* Centro aproximado de uma forma (média dos pontos de controle). */
  function shapeCenter(s) {
    var pts = s.blob || (s.spindle ? [s.spindle.a, s.spindle.b] : null) || (s.ellipse ? [s.ellipse.c] : null);
    if (!pts && s.d) {
      var nums = (s.d.match(/-?\d*\.?\d+(?:e-?\d+)?/gi) || []).map(parseFloat); pts = [];
      for (var i = 0; i + 1 < nums.length; i += 2) pts.push([nums[i], nums[i + 1]]);
    }
    if (!pts || !pts.length) return [MID, H / 2];
    var x = 0, y = 0; pts.forEach(function (p) { x += p[0]; y += p[1]; });
    return [r(x / pts.length), r(y / pts.length)];
  }

  CA.geom = {
    W: W, H: H, MID: MID,
    smoothPath: smoothPath, spindlePoints: spindlePoints, ellipsePath: ellipsePath,
    mirrorD: mirrorD, mirrorShape: mirrorShape, mirrorLine: mirrorLine, mirrorFibers: mirrorFibers,
    shapeToPath: shapeToPath, lineToPath: lineToPath, shapeCenter: shapeCenter
  };

  /* ---------------- registro de desenhos ---------------- */
  var LAYERS = ['pele', 'esqueleto', 'profundos', 'arterias', 'nervos', 'musculos', 'conectivo', 'detalhe'];   // de baixo para cima
  var geo = (CA.atlasGeo = {
    LAYERS: LAYERS,
    views: { anterior: [], posterior: [] },
    landmarks: {},
    add: function (view, items) {
      if (!geo.views[view]) throw new Error('atlasGeo.add: vista desconhecida "' + view + '"');
      (Array.isArray(items) ? items : [items]).forEach(function (it) {
        if (!it || !it.id) throw new Error('atlasGeo.add: item sem id');
        geo.views[view].push(it);
      });
    },
    /* Camada de um item: explícita ou derivada do registro. */
    layerOf: function (it) {
      if (it.layer) return it.layer;
      var reg = CA.registry || {}, id = it.id, i, e;
      if (id === 'pele') return 'pele';
      if (id.indexOf('detalhe') === 0) return 'detalhe';
      for (i = 0; i < (reg.estruturas || []).length; i++) {
        e = reg.estruturas[i];
        if (e.id === id) return e.camada === 'profunda' ? 'profundos' : (e.tipo === 'musculo' ? 'musculos' : 'conectivo');
      }
      for (i = 0; i < (reg.ossos || []).length; i++) if (reg.ossos[i].id === id) return 'esqueleto';
      for (i = 0; i < (reg.neurovascular || []).length; i++) if (reg.neurovascular[i].id === id) return reg.neurovascular[i].tipo === 'nervo' ? 'nervos' : 'arterias';
      return 'detalhe';
    },
    /* Lista resolvida de uma vista: cada item vira 1 ou 2 "partes" já com caminhos prontos.
       -> [{ id, layer, z, lado: 'esq'|'dir'|'meio', paths: [d...], lines: [{ d, w }], fibers, label: [x, y], src }] ordenado para pintura. */
    resolve: function (view) {
      var out = [];
      (geo.views[view] || []).forEach(function (it, idx) {
        var layer = geo.layerOf(it), side = it.side || 'par', shapes = it.shapes || [], lines = it.lines || [];
        function part(lado, mirrored) {
          var sh = mirrored ? shapes.map(mirrorShape) : shapes, ln = mirrored ? lines.map(mirrorLine) : lines;
          var tn = mirrored ? (it.tendons || []).map(mirrorShape) : (it.tendons || []);
          var label = it.label ? (mirrored ? [2 * MID - it.label[0], it.label[1]] : it.label) : (sh.length ? shapeCenter(sh[0]) : (ln.length ? ln[0].pts[Math.floor(ln[0].pts.length / 2)].slice(0, 2) : [MID, H / 2]));
          out.push({
            id: it.id, layer: layer, z: it.z || 0, lado: lado, order: idx,
            paths: sh.map(shapeToPath), tendons: tn.map(shapeToPath), lines: ln.map(function (l) { return { d: lineToPath(l), w: l.w || 2 }; }),
            fibers: mirrored ? mirrorFibers(it.fibers) : (it.fibers || null), label: label, src: it
          });
        }
        if (side === 'par') { part('esq', false); part('dir', true); }
        else if (side === 'dir') part('dir', false);
        else if (side === 'esq') part('esq', false);
        else part('meio', false);
      });
      out.sort(function (a, b) { return (LAYERS.indexOf(a.layer) - LAYERS.indexOf(b.layer)) || (a.z - b.z) || (a.order - b.order); });
      return out;
    },
    /* Ids com desenho em uma vista. */
    ids: function (view) {
      var seen = {}; (geo.views[view] || []).forEach(function (it) { seen[it.id] = true; }); return Object.keys(seen);
    }
  });
})(typeof window !== 'undefined' ? window.CinesiAtlas : globalThis.CinesiAtlas);
