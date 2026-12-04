/* CinesiAtlas · geometria: geo-esqueleto · os 21 ossos do registro, nas duas vistas (camada 'esqueleto').
   Linha média ('meio', metade + espelho): cranio, mandibula, coluna-cervical, coluna-toracica, coluna-lombar, sacro (com o cóccix), esterno.
   Pares ('par', só a metade esquerda da prancha): costelas, clavicula, escapula, umero, radio, ulna, ossos-da-mao, osso-do-quadril, femur,
   patela, tibia, fibula, calcaneo, ossos-do-pe.

   Como o corpo é simétrico, a projeção de um osso par tem o mesmo contorno de frente e de costas; o que muda é a ordem de empilhamento (z)
   e os detalhes de superfície. Por isso cada osso é uma função que devolve o contorno e recebe a vista só para escolher os detalhes.
   Ordem z: o que fica mais atrás na vista tem z menor. De frente: escápula < costelas < coluna < esterno < clavícula; osso do quadril < sacro < fêmur.
   De costas: esterno < clavícula < costelas < coluna < úmero < escápula; patela < fêmur < sacro < osso do quadril; tíbia < fíbula; pé < calcâneo.
   As costelas são 12 peças com o mesmo id: cada uma é um arco inteiro (da vértebra, pela parede lateral, até a cartilagem costal), e o z de cada
   arco resolve os cruzamentos (de frente, a costela de cima passa na frente do arco posterior das de baixo; de costas, o contrário). */
(function (CA) {
  'use strict';
  var geo = CA.atlasGeo, L = geo.landmarks, G = geo.guides, MID = CA.geom.MID;

  /* ================= utilidades ================= */
  function esp(p) { return p[2] ? [2 * MID - p[0], p[1], p[2]] : [2 * MID - p[0], p[1]]; }
  /* forma da linha média: a metade esquerda começa e termina em x = 300 */
  function simetrico(metade) { return metade.concat(metade.slice(1, -1).reverse().map(esp)); }
  function rel(p, dx, dy, c) { var q = [p[0] + dx, p[1] + dy]; if (c) q.push('c'); return q; }
  function entre(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  function blob(pts, smooth) { return { blob: pts, smooth: smooth == null ? 1 : smooth }; }
  function traco(pts, w, smooth) { return { pts: pts, w: w || 0.9, smooth: smooth == null ? 1 : smooth }; }
  function fechado(pts) { return pts.concat([pts[0].slice(0, 2)]); }
  /* um traço e o seu espelho (detalhes de itens 'meio') */
  function doisLados(pts, w, smooth) { return [traco(pts, w, smooth), traco(pts.map(esp), w, smooth)]; }
  /* Referencial de um osso longo: eixo de a até b. Devolve a(s, l) e b(s, l): ponto a 's' unidades ao longo do eixo (a partir de a ou de b,
     positivo no sentido a -> b) e 'l' unidades para o lado LATERAL (para fora do corpo, na metade esquerda da prancha). */
  function ref(a, b) {
    var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy), ux = dx / len, uy = dy / len;
    function em(o) { return function (s, l, c) { var p = [o[0] + ux * s - uy * l, o[1] + uy * s + ux * l]; if (c) p.push('c'); return p; }; }
    return { a: em(a), b: em(b), len: len };
  }
  /* arco de círculo (graus; 0 = para a direita, 90 = para baixo) */
  function arco(c, r, a0, a1, n) {
    var out = [], i, t;
    for (i = 0; i <= n; i++) { t = (a0 + (a1 - a0) * i / n) * Math.PI / 180; out.push([c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]); }
    return out;
  }
  /* Faixa de largura 'larg' (número ou lista, um valor por ponto) ao longo de uma linha de centro: contorno fechado com pontas arredondadas. */
  function faixa(linha, larg, sub) {
    var n = linha.length, pts = [], ws = [], i, k;
    sub = sub || 2;
    function at(j) { return linha[Math.max(0, Math.min(n - 1, j))]; }
    function wAt(j) { return typeof larg === 'number' ? larg : larg[Math.max(0, Math.min(n - 1, j))]; }
    function cr(a, b, c, d, t) { return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); }
    for (i = 0; i < n - 1; i++) {
      var p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
      for (k = 0; k < sub; k++) {
        var t = k / sub;
        pts.push([cr(p0[0], p1[0], p2[0], p3[0], t), cr(p0[1], p1[1], p2[1], p3[1], t)]);
        ws.push(wAt(i) + (wAt(i + 1) - wAt(i)) * t);
      }
    }
    pts.push(linha[n - 1].slice(0, 2)); ws.push(wAt(n - 1));
    var m = pts.length, fora = [], dentro = [], tg = [];
    for (i = 0; i < m; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(m - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], tl = Math.sqrt(tx * tx + ty * ty) || 1, h = ws[i] / 2;
      tx /= tl; ty /= tl; tg.push([tx, ty]);
      fora.push([pts[i][0] - ty * h, pts[i][1] + tx * h]);
      dentro.push([pts[i][0] + ty * h, pts[i][1] - tx * h]);
    }
    var ini = [pts[0][0] - tg[0][0] * ws[0] * 0.42, pts[0][1] - tg[0][1] * ws[0] * 0.42];
    var fim = [pts[m - 1][0] + tg[m - 1][0] * ws[m - 1] * 0.42, pts[m - 1][1] + tg[m - 1][1] * ws[m - 1] * 0.42];
    return fora.concat([fim], dentro.reverse(), [ini]);
  }
  /* traço atravessado numa faixa, no ponto i da linha de centro (junção entre costela e cartilagem) */
  function corte(linha, i, larg) {
    var a = linha[i - 1], b = linha[i + 1], p = linha[i], tx = b[0] - a[0], ty = b[1] - a[1], tl = Math.sqrt(tx * tx + ty * ty) || 1, h = larg / 2 - 0.3;
    tx /= tl; ty /= tl;
    return traco([[p[0] - ty * h, p[1] + tx * h], [p[0] + ty * h, p[1] - tx * h]], 0.8, 0);
  }
  /* Haste de osso curto (metacarpo, falange, metatarso), de a até b: larguras na base (wa), no meio (wm) e na cabeça (wb). */
  function haste(a, b, wa, wm, wb) {
    var f = ref(a, b), n = f.len;
    var lado = [[0.2, wa * 0.34], [n * 0.1, wa * 0.5], [n * 0.3, wm * 0.5 + (wa - wm) * 0.08], [n * 0.55, wm * 0.5], [n * 0.8, wm * 0.5 + (wb - wm) * 0.1], [n * 0.93, wb * 0.5], [n - 0.2, wb * 0.34]];
    return lado.map(function (q) { return f.a(q[0], q[1]); }).concat(lado.slice().reverse().map(function (q) { return f.a(q[0], -q[1]); }));
  }
  /* o trecho de a até b, encurtado de ga na ponta a e de gb na ponta b (folga das articulações) */
  function encurta(a, b, ga, gb) { var f = ref(a, b); return [f.a(ga, 0), f.b(-gb, 0)]; }

  /* ================= pontos extras (derivados dos pontos de referência do geo-base) ================= */
  var Q = L.quadril, K = L.joelho, A = L.tornozelo, O = L.ombro;
  /* articulações dos dedos da mão: centro das pregas dos dedos desenhadas no geo-base (detalhe-maos) */
  var cabecaDoQuartoMetacarpo = [81.9, 756];           // nó do anelar (entre as cabeças do 3.º e do 5.º metacarpos)
  var metacarpofalangicaDoPolegar = [44.5, 733];       // meio da eminência tenar, no eixo baseDoPolegar -> pontaDoPolegar
  var interfalangicaDoPolegar = [31.8, 752];
  var IFP = [[49.6, 789.2], [64.8, 794.5], [81.3, 791.9], [97.7, 781.7]];   // interfalângicas proximais: indicador, médio, anelar, mínimo
  var IFD = [[46.7, 805.1], [63, 812.3], [81, 808.5], [99, 795]];           // interfalângicas distais

  /* ================= coluna vertebral: níveis ================= */
  /* Pontas dos processos espinhosos (o que se palpa nas costas): presas a L.c7, L.t7, L.t12, L.l3 e L.l5, com as outras por interpolação.
     O corpo de cada vértebra fica um pouco acima da ponta do seu processo espinhoso (bem mais nas torácicas médias, que são inclinadas). */
  var yC7 = L.c7[1], yT7 = L.t7[1], yT12 = L.t12[1], yL3 = L.l3[1], yL5 = L.l5[1];
  var VERT = [];   // de C1 a L5
  function vert(nome, ponta, desloc, w, tp, wl, tpp, we, disco) {
    VERT.push({ n: nome, ponta: ponta, y: ponta - desloc, w: w, tp: tp, wl: wl, tpp: tpp, we: we, disco: disco });
  }
  /* nome, ponta do espinhoso, distância ponta -> centro do corpo, meia-largura do corpo (de frente), meia-largura com os processos transversos
     (de frente; 0 = escondidos), meia-largura das lâminas (de costas), meia-largura com os processos transversos (de costas),
     meia-largura do processo espinhoso, espessura do disco de baixo */
  vert('C1', yC7 - 59, 5, 13, 21, 11, 23, 1.5, 1.4);
  vert('C2', yC7 - 47.5, 6, 9.6, 15, 11, 16, 3.2, 2.2);
  vert('C3', yC7 - 38, 5.5, 9.6, 15.5, 10.5, 15.5, 2.2, 2.2);
  vert('C4', yC7 - 29, 5.5, 10, 16, 10.5, 16, 2.2, 2.2);
  vert('C5', yC7 - 19.5, 5.5, 10.4, 16.5, 10.5, 16.5, 2.2, 2.3);
  vert('C6', yC7 - 9.5, 5.5, 10.9, 17, 10.5, 17, 2.4, 2.4);
  vert('C7', yC7, 5, 11.6, 19, 10.5, 20, 2.8, 3);
  (function () {
    var desloc = [7, 9, 10.5, 11.5, 12, 12, 12, 11.5, 10.5, 9, 7, 5], w = [12, 11.5, 11, 10.8, 11, 11.3, 11.7, 12.2, 12.8, 13.5, 14.3, 15];
    var wl = [10, 9.8, 9.6, 9.5, 9.5, 9.6, 9.8, 10, 10.3, 10.6, 11, 11.5], tpp = [27, 26, 25, 24.2, 23.6, 23, 22.5, 22, 21, 19.5, 16.5, 14.5];
    var disco = [3, 3, 3, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 4.6], k, ponta;
    for (k = 1; k <= 12; k++) {
      ponta = k <= 7 ? yC7 + (yT7 - yC7) * k / 7 : yT7 + (yT12 - yT7) * (k - 7) / 5;
      vert('T' + k, ponta, desloc[k - 1], w[k - 1], 0, wl[k - 1], tpp[k - 1], 2.4, disco[k - 1]);
    }
  })();
  vert('L1', yT12 + (yL3 - yT12) * 26 / 84, 3.5, 15.8, 27, 12, 27, 3, 5.2);
  vert('L2', yT12 + (yL3 - yT12) * 54 / 84, 3, 16.5, 31, 12.5, 31, 3, 5.4);
  vert('L3', yL3, 3, 17.3, 35, 13, 35, 3, 5.4);
  vert('L4', yL3 + (yL5 - yL3) * 23 / 44, 2.5, 18, 33, 13.5, 33, 3, 5);
  vert('L5', yL5, 1.5, 18.8, 32, 14, 32, 3, 5);
  VERT.forEach(function (v, i) {
    var ant = VERT[i - 1], seg = VERT[i + 1];
    v.topo = ant ? (ant.y + v.y) / 2 + ant.disco / 2 : v.y - 4.5;
    v.base = seg ? (v.y + seg.y) / 2 - v.disco / 2 : v.y + 9;
  });
  var CERV = VERT.slice(0, 7), TORAC = VERT.slice(7, 19), LOMB = VERT.slice(19, 24);
  var ySacro = LOMB[4].base + LOMB[4].disco;   // topo do sacro (promontório), logo abaixo do disco L5-S1

  /* De frente: a coluna de corpos vertebrais de uma região, com o disco de baixo de cada vértebra. yFim = topo do corpo seguinte. */
  function colunaAnterior(vs, yFim) {
    var metade = [[MID, vs[0].topo]], linhas = [], ult = vs[vs.length - 1];
    vs.forEach(function (v, i) {
      var x = MID - v.w, h = v.base - v.topo, yc = v.topo + h / 2, segue = vs[i + 1], prox = segue ? segue.topo : yFim, wd = segue ? (v.w + segue.w) / 2 : v.w, d = v.tp - v.w;
      metade.push([x, v.topo + 0.4]);
      if (v.tp) metade.push([x + 0.6, yc - 0.3 * h], [MID - v.tp + 0.24 * d, yc - 0.27 * h], [MID - v.tp, yc - 0.08 * h], [MID - v.tp + 0.26 * d, yc + 0.1 * h], [x + 0.7, yc + 0.17 * h]);
      else metade.push([x + v.w * 0.09, yc]);
      metade.push([x, v.base - 0.4]);
      metade.push([MID - wd + 0.4, (v.base + prox) / 2]);
      linhas.push(traco([[x + 0.6, v.base], [2 * MID - x - 0.6, v.base]], 0.8, 0));
      if (segue) linhas.push(traco([[MID - segue.w + 0.6, prox], [MID + segue.w - 0.6, prox]], 0.8, 0));
    });
    metade.push([MID - ult.w + 0.3, yFim, 'c'], [MID, yFim]);
    return { forma: blob(simetrico(metade), 0.9), linhas: linhas };
  }
  /* De costas: lâminas com os processos transversos de cada lado e, na linha média, o processo espinhoso de cada vértebra (traço fechado). */
  function colunaPosterior(vs, yFim, regiao) {
    var metade = [[MID, vs[0].topo]], linhas = [], ult = vs[vs.length - 1];
    vs.forEach(function (v, i) {
      var x = MID - v.wl, h = v.base - v.topo, yc = v.topo + h / 2, segue = vs[i + 1], prox = segue ? segue.topo : yFim, d = v.tpp - v.wl;
      var sobe = regiao === 'toracica' ? 0.16 : 0.04;   // os processos transversos torácicos apontam um pouco para cima
      metade.push([x, v.topo + 0.4]);
      metade.push([x - 0.4, yc - 0.3 * h], [MID - v.tpp + 0.28 * d, yc - (0.22 + sobe) * h], [MID - v.tpp, yc - sobe * h], [MID - v.tpp + 0.3 * d, yc + (0.16 - sobe) * h], [x - 0.4, yc + 0.16 * h]);
      metade.push([x - 0.2, v.base - 0.4]);
      metade.push([x + 1.6, (v.base + prox) / 2]);
      /* processo espinhoso: da lâmina até a ponta */
      var y0 = regiao === 'lombar' ? v.topo + 0.22 * h : yc - 0.12 * h, y1 = regiao === 'lombar' ? v.ponta + 2 : v.ponta, we = v.we;
      linhas.push(traco(fechado(simetrico([[MID, y0], [MID - we, y0 + (y1 - y0) * 0.3], [MID - we * 1.08, y1 - we * 1.25], [MID - we * 0.55, y1 - 0.35], [MID, y1]])), 0.9));
      /* borda de baixo das lâminas */
      if (segue) linhas = linhas.concat(doisLados([[x + 1.8, (v.base + prox) / 2], [MID - we - 1.6, (v.base + prox) / 2 + 1.4]], 0.7, 0));
    });
    metade.push([MID - ult.wl + 0.3, yFim, 'c'], [MID, yFim]);
    return { forma: blob(simetrico(metade), 0.9), linhas: linhas };
  }

  /* ================= crânio e mandíbula ================= */
  var yTopo = L.vertex[1] + 4.8;   // o osso fica uns 5 abaixo do couro cabeludo
  var xLado = G.cabeca.x + 5.1;    // lado da calota, na altura mais larga da cabeça
  var calota = [[MID, yTopo], [MID - 16, yTopo + 1.8], [MID - 31, yTopo + 7.8], [MID - 42.5, yTopo + 17.8], [MID - 49.4, yTopo + 31.2], [xLado + 0.8, G.cabeca.y - 8], [xLado, G.cabeca.y + 5]];
  var yOclusal = L.queixo[1] - 25;   // linha em que os dentes de cima e os de baixo se encontram (altura da boca)
  var GON = L.anguloDaMandibula, MAST = L.processoMastoide, GLA = L.glabela;

  function cranioAnterior() {
    var metade = calota.concat([
      [xLado + 0.9, GLA[1] + 3], [xLado + 2.9, GLA[1] + 13], [xLado + 2.4, GLA[1] + 22],            // fossa temporal
      [xLado + 1.2, GLA[1] + 28.5], [xLado + 2.6, GLA[1] + 33.5],                                    // arco zigomático (parte mais larga da face)
      [MID - 47, GLA[1] + 37.5], [MID - 42.5, GLA[1] + 41.5], [MID - 39.5, GLA[1] + 47.5], [MID - 37.5, GLA[1] + 54.5],   // osso zigomático e maxila
      [MID - 35, yOclusal - 4], [MID - 31.5, yOclusal - 2, 'c'], [MID - 22, yOclusal - 0.8], [MID - 11, yOclusal - 0.2], [MID, yOclusal]   // processo alveolar e dentes de cima
    ]);
    var orbita = fechado([[MID - 35.2, GLA[1] + 9], [MID - 33.5, GLA[1] + 1.5], [MID - 27.5, GLA[1] - 2.7], [MID - 19, GLA[1] - 3.2], [MID - 12.2, GLA[1] - 0.2],
      [MID - 9.7, GLA[1] + 6.5], [MID - 11, GLA[1] + 14.5], [MID - 16.5, GLA[1] + 20], [MID - 25, GLA[1] + 21.2], [MID - 32, GLA[1] + 17.5]]);
    var nariz = fechado(simetrico([[MID, GLA[1] + 19.5], [MID - 3.8, GLA[1] + 22], [MID - 6.8, GLA[1] + 29], [MID - 8.4, GLA[1] + 36.5], [MID - 7, GLA[1] + 41.5], [MID - 3, GLA[1] + 42.8], [MID, GLA[1] + 41.2]]));
    var linhas = doisLados(orbita, 1)
      .concat([traco(nariz, 1)])
      .concat(doisLados([[xLado + 2.3, GLA[1] + 23.5], [MID - 45, GLA[1] + 22], [MID - 39, GLA[1] + 18.5], [MID - 35.6, GLA[1] + 13.5]], 0.8))   // arco zigomático, borda de cima
      .concat(doisLados([[MID - 23.5, GLA[1] + 21.2], [MID - 28.5, GLA[1] + 30.5], [MID - 36.5, GLA[1] + 40.5]], 0.8))                            // sutura entre o zigomático e a maxila
      .concat([traco(simetrico([[MID, yOclusal - 6.2], [MID - 11, yOclusal - 6.4], [MID - 22, yOclusal - 7], [MID - 33, yOclusal - 8.6]]).slice(0, 4).reverse().concat(
        [[MID + 11, yOclusal - 6.4], [MID + 22, yOclusal - 7], [MID + 33, yOclusal - 8.6]]), 0.7)]);                                             // margem alveolar (gengiva de cima)
    [7.2, 13.5, 19, 24.5, 29.5].forEach(function (m) { linhas = linhas.concat(doisLados([[MID - m, yOclusal - 6.3 - m * 0.05], [MID - m, yOclusal - 0.3 - m * 0.03]], 0.6, 0)); });
    linhas.push(traco([[MID, yOclusal - 6.2], [MID, yOclusal]], 0.6, 0));
    return { id: 'cranio', side: 'meio', z: 0, shapes: [blob(simetrico(metade))], lines: linhas, fibers: null, label: [MID, yTopo + 40] };
  }
  function cranioPosterior() {
    var metade = calota.concat([
      [xLado + 0.6, G.cabeca.y + 18], [xLado + 1.9, G.cabeca.y + 31], [xLado + 3.1, MAST[1] - 20], [xLado + 3.1, MAST[1] - 11],
      rel(MAST, -1.2, -3.5), rel(MAST, 0.8, 2.5), rel(MAST, 4, 1.5), rel(MAST, 7.5, -2),            // processo mastoide
      [MID - 34, MAST[1]], [MID - 24, MAST[1] + 3.5], [MID - 12, MAST[1] + 5.5], [MID, MAST[1] + 6]   // base do occipital
    ]);
    var POC = L.protuberanciaOccipital, yLambda = yTopo + (POC[1] - yTopo) * 0.46;
    var lambdoide = [[MID, yLambda], [MID - 13, yLambda + 8], [MID - 26, yLambda + 20], [MID - 37, yLambda + 34], [MID - 45.5, yLambda + 49]];
    var nucal = [[MID, POC[1]], [MID - 10, POC[1] - 2.8], [MID - 22, POC[1] - 1.5], [MID - 34, POC[1] + 3.5], [MID - 43, POC[1] + 9.5]];
    var linhas = [
      traco([[MID, yTopo + 0.8], [MID, yLambda]], 0.9, 0),                                             // sutura sagital
      traco(lambdoide.slice().reverse().concat(lambdoide.slice(1).map(esp)), 0.9),                      // sutura lambdoide
      traco(nucal.slice().reverse().concat(nucal.slice(1).map(esp)), 0.9),                              // linha nucal superior
      traco([[MID - 3.6, POC[1] + 0.4], [MID - 2, POC[1] + 3], [MID, POC[1] + 3.8], [MID + 2, POC[1] + 3], [MID + 3.6, POC[1] + 0.4]], 0.9),   // protuberância occipital externa
      traco([[MID, POC[1] + 4], [MID, MAST[1] + 5.4]], 0.7, 0)                                           // crista occipital externa
    ];
    return { id: 'cranio', side: 'meio', z: 0, shapes: [blob(simetrico(metade))], lines: linhas, fibers: null, label: [MID, yTopo + 40] };
  }
  function mandibulaAnterior() {
    var metade = [
      [MID, yOclusal], [MID - 11, yOclusal - 0.2], [MID - 22, yOclusal - 0.8], [MID - 31.5, yOclusal - 2, 'c'],     // dentes de baixo
      rel(GON, 10, -9), rel(GON, 6, -18), rel(GON, 3, -27), rel(GON, 1.5, -34),                                      // borda anterior do ramo e processo coronoide
      rel(GON, -1, -30.5), rel(GON, -3.3, -35.5), rel(GON, -4.9, -33.5),                                             // incisura e côndilo
      rel(GON, -4.7, -24), rel(GON, -3.7, -13), rel(GON, -1.9, -5), GON,                                             // borda posterior do ramo e ângulo
      rel(GON, 4, 5.5), rel(GON, 11, 11.5), rel(GON, 21, 16.5), rel(GON, 33, 20), [MID, L.queixo[1] - 2]             // base da mandíbula até o mento
    ];
    var linhas = [traco([[MID - 33, yOclusal + 3.6], [MID - 22, yOclusal + 5.6], [MID - 11, yOclusal + 6.6], [MID, yOclusal + 6.8], [MID + 11, yOclusal + 6.6], [MID + 22, yOclusal + 5.6], [MID + 33, yOclusal + 3.6]], 0.7)];   // margem alveolar de baixo
    [6.3, 12, 17.5, 23, 28.5].forEach(function (m) { linhas = linhas.concat(doisLados([[MID - m, yOclusal - 0.2 - m * 0.03], [MID - m, yOclusal + 6.6 - m * 0.07]], 0.6, 0)); });
    linhas.push(traco([[MID, yOclusal], [MID, yOclusal + 6.8]], 0.6, 0));
    return { id: 'mandibula', side: 'meio', z: -2, shapes: [blob(simetrico(metade))], lines: linhas, fibers: null, label: [MID, L.queixo[1] - 9] };
  }
  /* de costas só aparecem os ramos e os ângulos, por baixo da base do crânio */
  function mandibulaPosterior() {
    var ramo = [rel(GON, -4.7, -28), rel(GON, -3.7, -13), rel(GON, -1.9, -5), GON, rel(GON, 4, 5.3), rel(GON, 9.5, 9.5),
      rel(GON, 13.5, 7), rel(GON, 10, 1), rel(GON, 6.5, -8), rel(GON, 4, -20), rel(GON, 2.5, -29)];
    return { id: 'mandibula', side: 'meio', z: -20, shapes: [blob(ramo), blob(ramo.map(esp))], fibers: null, label: [MID, GON[1]] };
  }

  /* ================= esterno ================= */
  var yJug = L.incisuraJugular[1], yAng = L.anguloDoEsterno[1], yXif = L.processoXifoide[1], yXJ = yXif - 16.5, corpoEst = yXJ - yAng;
  function esterno(z) {
    var metade = [
      [MID, yJug], [MID - 4.5, yJug - 1.7], [MID - 9, yJug - 2.8], [MID - 13.5, yJug - 0.5],                          // incisura jugular e incisura clavicular
      [MID - 18, yJug + 5.5], [MID - 20.5, yJug + 13], [MID - 19, yJug + 20], [MID - 15.5, yJug + 26.5], [MID - 12, yAng - 1.5],   // manúbrio
      [MID - 10.5, yAng + 1],                                                                                         // ângulo do esterno
      [MID - 12.5, yAng + corpoEst * 0.094], [MID - 13.5, yAng + corpoEst * 0.23], [MID - 14, yAng + corpoEst * 0.39], [MID - 14.5, yAng + corpoEst * 0.555],
      [MID - 14, yAng + corpoEst * 0.7], [MID - 12.5, yAng + corpoEst * 0.827], [MID - 10, yAng + corpoEst * 0.932], [MID - 7.5, yXJ - 0.5],   // corpo
      [MID - 5.5, yXJ + 3.5], [MID - 5, yXJ + 10.5], [MID - 3.5, yXJ + 16.5], [MID, yXif + 4]                          // processo xifoide
    ];
    return { id: 'esterno', side: 'meio', z: z, shapes: [blob(simetrico(metade))], fibers: null, label: [MID, yAng + corpoEst * 0.4], lines: [
      traco([[MID - 10.8, yAng], [MID + 10.8, yAng]], 0.9, 0),         // articulação manubrioesternal (ângulo do esterno)
      traco([[MID - 7.2, yXJ], [MID + 7.2, yXJ]], 0.9, 0)              // articulação xifoesternal
    ] };
  }
  /* ponta esternal das cartilagens costais 1 a 7 (a 2.ª chega no ângulo do esterno; a 7.ª, na junção com o xifoide) */
  var ESTERNAL = [[MID - 18.5, yJug + 16.5], [MID - 9.5, yAng], [MID - 11.5, yAng + corpoEst * 0.2], [MID - 12, yAng + corpoEst * 0.4],
    [MID - 12.5, yAng + corpoEst * 0.59], [MID - 11.5, yAng + corpoEst * 0.765], [MID - 8.5, yAng + corpoEst * 0.915]];

  /* ================= costelas ================= */
  /* Linha de centro de cada costela: [distância da linha média, altura abaixo da cabeça da costela]. A cabeça fica na margem de cima do corpo
     da vértebra torácica de mesmo número. 'osso' vai da cabeça até a junção costocondral; 'cart' é a cartilagem costal (as de 1 a 7 terminam
     no esterno; as de 8 a 10 sobem até a cartilagem de cima; 11 e 12 são flutuantes). A parte mais larga da caixa (costelas 7 e 8) fica
     uns 20 para dentro de G.torax; a 10.ª passa por L.rebordoCostal, o ponto mais baixo do rebordo. */
  var RC = rel(L.rebordoCostal, 2.3, -3.2);
  var COSTELAS = [
    { osso: [[9, 0], [20, -1], [32, 1.5], [40.5, 7.5], [45.2, 16.5], [44, 26.5], [38.5, 36], [32, 43]], cart: [[25, 45.5]] },
    { osso: [[9, 0], [22, -1], [37, 1], [50.5, 7], [59.5, 15.5], [63, 25.5], [61, 35.5], [53.5, 43.5], [41, 48]], cart: [[26, 47.5]] },
    { osso: [[9, 0], [24, -1.4], [41, 1.1], [57, 7.6], [70, 18.1], [76.7, 28.6], [77.2, 38.6], [72, 47.6], [61, 54.1], [47, 56.6]], cart: [[30, 53.6]] },
    { osso: [[9, 0.4], [25, -1.1], [44, 1.9], [62, 9.4], [76.5, 21.4], [86, 34.4], [88, 45.4], [84, 55.4], [72, 62.9], [53.5, 66.4]], cart: [[34, 60.4]] },
    { osso: [[9, 0.1], [26, -0.9], [46, 2.6], [65, 11.1], [81, 24.1], [91.5, 38.6], [94.5, 50.6], [91.5, 61.6], [79, 70.6], [60, 75.6]], cart: [[44, 72.6], [28, 62.6]] },
    { osso: [[9, 0.3], [27, -0.2], [48, 3.8], [68, 13.3], [84.5, 27.8], [95.2, 44.3], [98.2, 57.3], [96, 69.3], [83.5, 79.3], [66, 84.3]], cart: [[50, 82.8], [32, 69.3]] },
    { osso: [[9, 0], [28, 0], [50, 5], [70, 15.5], [86.5, 31], [96.5, 49], [99.5, 64], [97.5, 77], [87, 88], [71.5, 93.5]], cart: [[56, 94], [41, 84], [25, 66]] },
    { osso: [[9, 0.1], [29, 0.6], [51, 6.6], [71, 18.6], [87, 35.6], [96.5, 55.1], [99, 71.1], [97, 84.1], [88.5, 95.6], [77, 101.6]], cart: [[64, 100.1], [52, 87.1], [43, 72.1], [38.5, 65.6]] },
    { osso: [[9, 0.2], [29, 1.2], [50.5, 8.2], [70, 21.7], [85.5, 40.2], [94.5, 60.7], [97, 77.7], [95, 90.7], [89.5, 101.2], [82, 107.7]], cart: [[72, 106.2], [62, 92.7], [54, 76.7], [51, 69.2]] },
    { osso: [[9, -0.2], [29, 1.3], [50, 9.3], [68.5, 23.8], [83, 43.3], [91.5, 64.8], [93.5, 82.8], [92.5, 96.8], [90, 107.8], 'RC'], cart: [[80.5, 113.3], [74, 100.8], [68, 85.8], [65.5, 79.3]] },
    { osso: [[9, 0], [27, 2.4], [45.5, 11.9], [61, 26.9], [72.5, 45.4], [79, 62.4], [82, 75.4]], cart: [] },
    { osso: [[9, 0], [23, 3.5], [36, 13], [45.5, 26], [50.5, 40]], cart: [] }
  ];
  function costelas(vista) {
    return COSTELAS.map(function (c, i) {
      var y0 = TORAC[i].y - 6, pt = function (p) { return p === 'RC' ? RC : [MID - p[0], y0 + p[1]]; };
      var osso = c.osso.map(pt), linha = osso.concat(c.cart.map(pt)), nOsso = osso.length, larg, linhas = [];
      if (i < 7) linha.push(ESTERNAL[i]);
      if (i >= 10) larg = linha.map(function (p, j) { var r = linha.length - 1 - j; return r === 0 ? 2.4 : r === 1 ? 4.6 : r === 2 ? 6 : 6.8; });   // flutuantes: afinam na ponta
      else larg = linha.map(function (p, j) { return j < 2 ? 7.4 : j < nOsso ? 7 : 6.6; });
      if (i === 0) larg = larg.map(function (w) { return w + 0.8; });
      if (i < 10) linhas.push(corte(linha, nOsso - 1, larg[nOsso - 1]));   // junção costocondral
      return { id: 'costelas', side: 'par', z: vista === 'anterior' ? -20 - i * 0.1 : -30 + i * 0.1, shapes: [blob(faixa(linha, larg))], lines: linhas, fibers: null,
        label: osso[Math.min(osso.length - 1, 5)] };
    });
  }

  /* ================= clavícula e escápula ================= */
  var EC = L.articulacaoEsternoclavicular, ACR = L.acromio;
  function clavicula(z) {
    var pts = [
      rel(EC, 2.5, -6.5), rel(EC, -4, -7), rel(EC, -15, -4.5), rel(EC, -29, -4.2), rel(EC, -47, -7.2), rel(EC, -65, -8.8),          // borda de cima, da ponta esternal para fora
      rel(ACR, 42, -5), rel(ACR, 29, -3.7), rel(ACR, 19, -3),
      rel(ACR, 15.5, -1.5), rel(ACR, 15, 2), rel(ACR, 16.5, 5.3),                                                                   // ponta acromial
      rel(ACR, 23, 5.5), rel(ACR, 33, 4.6), rel(ACR, 45, 3.6),
      rel(EC, -65, 0.6), rel(EC, -49, 1.6), rel(EC, -33, 5), rel(EC, -19, 7.2), rel(EC, -7, 7.5), rel(EC, 1, 6), rel(EC, 3.5, 0)    // borda de baixo e ponta esternal
    ];
    return { id: 'clavicula', side: 'par', z: z, shapes: [blob(pts)], fibers: null, label: rel(EC, -50, -3) };
  }
  var EE = L.espinhaDaEscapula, AI = L.anguloInferiorDaEscapula, raioCabecaUmero = 16.5;
  function escapula(vista) {
    var corpo = [
      rel(EE, 3, -25), rel(EE, 1.5, -13), EE, rel(EE, -1.5, 11), rel(EE, -3.5, 37), rel(AI, 8, -23), rel(AI, 4.8, -8),      // ângulo superior e borda medial
      rel(AI, 2, 0), rel(AI, -1, 2.3), rel(AI, -4.5, -0.5),                                                                 // ângulo inferior
      rel(AI, -6.5, -5), rel(AI, -11.5, -16), rel(AI, -16, -27), rel(AI, -23.5, -42), rel(AI, -32.5, -57), rel(O, 28, 20), rel(O, 23.5, 16.5),   // borda lateral
      rel(O, 19.5, 12), rel(O, 17.3, 5), rel(O, 17, -4), rel(O, 18.5, -11), rel(O, 16, -14.5),                               // cavidade glenoidal
      rel(ACR, 19, 4.2), rel(ACR, 9, 3.6), rel(ACR, 0.5, 3.6), rel(ACR, -4, 2), rel(ACR, -5, -1),                            // acrômio, por baixo e na ponta
      rel(ACR, -2.5, -3.4), rel(ACR, 5, -4.1), rel(ACR, 15, -3.5), rel(ACR, 25, -1.8), rel(ACR, 35, 0),                      // acrômio, por cima
      rel(ACR, 43, 1.8), rel(ACR, 50, 5.5, 'c'), rel(ACR, 54, 3.5),                                                          // raiz do coracoide e incisura da escápula
      rel(EE, -28, -20.5), rel(EE, -13, -23), rel(EE, -3, -25.2)                                                             // borda superior
    ];
    var glenoide = fechado([rel(O, 18.6, -11), rel(O, 21.6, -6), rel(O, 22.4, 1), rel(O, 21.6, 8), rel(O, 19.6, 12.4), rel(O, 17.6, 8), rel(O, 17, 0.5), rel(O, 17.4, -6.5)]);
    if (vista === 'anterior') {
      return [
        { id: 'escapula', side: 'par', z: -30, shapes: [blob(corpo)], lines: [traco(glenoide, 0.9)], fibers: null, label: rel(O, 30, 6) },
        /* processo coracoide: aponta para a frente e para fora, por baixo da clavícula e na frente da cabeça do úmero */
        { id: 'escapula', side: 'par', z: 3, fibers: null, label: L.processoCoracoide, shapes: [blob([
          rel(L.processoCoracoide, 19, -14.5), rel(L.processoCoracoide, 13, -17.2), rel(L.processoCoracoide, 6, -15.5), rel(L.processoCoracoide, 0.5, -10),
          rel(L.processoCoracoide, -2.4, -3.5), rel(L.processoCoracoide, -2.4, 1), rel(L.processoCoracoide, -0.5, 3.8), rel(L.processoCoracoide, 2.5, 2.5),
          rel(L.processoCoracoide, 5.5, -2), rel(L.processoCoracoide, 9.5, -6.5), rel(L.processoCoracoide, 15, -9), rel(L.processoCoracoide, 19.5, -9.5)])] }
      ];
    }
    return [{ id: 'escapula', side: 'par', z: 5, shapes: [blob(corpo)], fibers: null, label: rel(EE, -22, 40), lines: [
      traco([rel(EE, 0.3, -3.5), rel(EE, -16, -7), rel(EE, -34, -12), rel(EE, -51, -16.5), rel(ACR, 29, 1.5)], 1),             // espinha da escápula, margem de cima
      traco([rel(EE, -0.4, 4), rel(EE, -16, 0.5), rel(EE, -32, -3.5), rel(EE, -48, -8), rel(EE, -59, -12), rel(ACR, 26, 6.5), rel(ACR, 19.5, 4.4)], 1),   // margem de baixo, até o ângulo do acrômio
      traco([rel(AI, -9, -9), rel(AI, -18, -29), rel(AI, -30, -50), rel(O, 27, 17)], 0.7)                                      // crista da borda lateral
    ] }];
  }

  /* ================= membro superior ================= */
  var BR = ref(O, L.cotovelo), AB = ref(L.cotovelo, L.punho), MAO = ref(L.punho, L.pontaDoDedoMedio);
  function umero(vista, z) {
    var pts = [
      BR.a(40, -8.4), rel(O, 7.5, 21), rel(O, 12, 11.3), rel(O, 16, 4), rel(O, 16, -4), rel(O, 12.2, -11.1), rel(O, 5.5, -15.6), rel(O, -1, -16.5),   // colo e cabeça (centro em L.ombro)
      rel(O, -6.5, -14.2), rel(O, -11.5, -13.8), rel(O, -15.5, -9.5), L.tuberculoMaiorDoUmero, rel(O, -17, 5), rel(O, -16.2, 16), BR.a(34, 8.8),     // tubérculo maior
      BR.a(60, 8.6), BR.a(92, 9.6), L.tuberosidadeDeltoidea, BR.a(133, 9.6), BR.a(160, 8.6),                                                         // diáfise, lado lateral
      BR.b(-45, 10), BR.b(-25, 14.5), BR.b(-13, 18.6), L.epicondiloLateral, BR.b(-2, 18.3),                                                          // crista supracondilar e epicôndilo lateral
      BR.b(1.2, 11), BR.b(-0.3, 4.6), BR.b(1.6, 0.6), BR.b(0.6, -5), BR.b(4.6, -11.3), BR.b(2.6, -14.6), BR.b(-1.2, -16.6),                          // capítulo e tróclea
      L.epicondiloMedial, BR.b(-10.5, -19.6), BR.b(-21, -13.6), BR.b(-40, -9.6), BR.b(-66, -8.4), BR.a(120, -8), BR.a(80, -8.2)                      // epicôndilo medial e diáfise, lado medial
    ];
    var linhas = vista === 'anterior' ? [
      traco([rel(O, -8, -12.5), rel(O, -9.5, -2), BR.a(22, 3.5), BR.a(46, 2.5)], 0.8),                  // sulco intertubercular
      traco([rel(O, -6.5, -14), rel(O, 1.5, -4.5), rel(O, 6.5, 8), rel(O, 9.5, 17)], 0.8),               // colo anatômico
      traco([BR.b(-9, -11), BR.b(-14.5, -5), BR.b(-9, 0.5)], 0.8),                                       // fossa coronóidea
      traco([BR.b(-7.5, 4.8), BR.b(-0.3, 4.6)], 0.7, 0)                                                  // sulco entre o capítulo e a tróclea
    ] : [
      traco([rel(O, -6.5, -14), rel(O, 1.5, -4.5), rel(O, 6.5, 8), rel(O, 9.5, 17)], 0.8),               // colo anatômico
      traco([BR.a(78, -5.5), BR.a(100, 0.5), BR.a(124, 7)], 0.8),                                        // sulco do nervo radial
      traco(fechado([BR.b(-7.5, -11), BR.b(-17, -4.5), BR.b(-7.5, 1.5)]), 0.8)                            // fossa do olécrano
    ];
    return { id: 'umero', side: 'par', z: z, shapes: [blob(pts)], lines: linhas, fibers: null, label: BR.a(100, 0) };
  }
  function ulna(vista, z) {
    var pts = [
      AB.a(-12.5, -4), AB.a(-10.5, 2.2), AB.a(-4, 4.2), AB.a(2.5, 3.6), AB.a(8, 3.4), AB.a(13.5, 2), AB.a(24, -1.2),          // olécrano, incisura radial e processo coronoide
      AB.a(45, -4), AB.a(94, -3.6), AB.a(140, -5.6), AB.b(-22, -6.6), AB.b(-12, -5.9), AB.b(-6.5, -6.6),                        // diáfise (margem interóssea) e cabeça da ulna
      AB.b(-4.2, -9.5), AB.b(-3.2, -13), AB.b(-2.8, -14.4), L.estiloideDaUlna, AB.b(-5.6, -16.4),                               // processo estiloide
      AB.b(-11, -16.6), AB.b(-20, -15.2), AB.a(140, -14.4), AB.a(94, -12.4), AB.a(45, -12.6), AB.a(24, -13), AB.a(8, -13.6), AB.a(-2, -13.2), AB.a(-9.5, -11)
    ];
    var linhas = vista === 'anterior' ? [
      traco([AB.a(1.5, 3.4), AB.a(4.5, -2), AB.a(3, -8), AB.a(0.5, -12.6)], 0.8),                         // incisura troclear (borda do processo coronoide)
      traco([AB.a(13, 0.5), AB.a(20, -4.5), AB.a(30, -7)], 0.7)                                           // tuberosidade da ulna
    ] : [
      traco([AB.a(-3, 3.6), AB.a(3, -3.5), AB.a(10, -8.5), AB.a(22, -9)], 0.8),                           // face posterior do olécrano afilando para a margem posterior
      traco([AB.a(26, -8.5), AB.a(94, -8.2), AB.b(-24, -11)], 0.7)                                        // margem posterior (subcutânea)
    ];
    return { id: 'ulna', side: 'par', z: z, shapes: [blob(pts)], lines: linhas, fibers: null, label: AB.a(100, -8) };
  }
  function radio(vista, z) {
    var pts = [
      AB.a(4, 5.6), AB.a(3.2, 13), AB.a(4, 20.2), AB.a(7.5, 21.2), AB.a(11, 20), AB.a(15, 17.4), AB.a(22, 16.6),                 // cabeça e colo
      AB.a(45, 16.6), AB.a(94, 17.3), AB.a(140, 15.4), AB.a(165, 15.2), AB.b(-12, 16.2), AB.b(-6.5, 16), L.estiloideDoRadio, AB.b(-0.9, 10.2),   // diáfise e processo estiloide
      AB.b(-2.6, 5.5), AB.b(-3.6, -1), AB.b(-3.9, -4.8), AB.b(-8, -5.4), AB.b(-14, -4.6), AB.b(-24, -0.5),                        // face articular do carpo e incisura ulnar
      AB.a(140, 5.6), AB.a(94, 7.7), AB.a(45, 7.2), AB.a(33, 5.2), AB.a(27, 4.6), AB.a(21, 6.6), AB.a(15, 8.2), AB.a(11, 5.9), AB.a(7.5, 4.9)   // margem interóssea e tuberosidade do rádio
    ];
    var linhas = vista === 'anterior' ? [
      traco([AB.a(10.5, 6.2), AB.a(11.6, 13), AB.a(10.6, 19.8)], 0.8),                                    // borda de baixo da cabeça
      traco([AB.a(45, 12), AB.a(94, 13.5), AB.a(140, 11)], 0.6)                                           // margem anterior
    ] : [
      traco([AB.a(10.5, 6.2), AB.a(11.6, 13), AB.a(10.6, 19.8)], 0.8),
      traco([AB.b(-13, 9.5), AB.b(-9.5, 7.5), AB.b(-13, 5.5), AB.b(-17, 7.5), AB.b(-13, 9.5)], 0.7)       // tubérculo dorsal (de Lister)
    ];
    return { id: 'radio', side: 'par', z: z, shapes: [blob(pts)], lines: linhas, fibers: null, label: AB.a(100, 12.5) };
  }
  function ossosDaMao(z) {
    var carpo = [
      MAO.a(3, 13.4), MAO.a(-0.8, 9), MAO.a(-2.6, 3), MAO.a(-2.2, -3.5), MAO.a(-0.6, -9), MAO.a(2, -12.8), MAO.a(5.5, -16), MAO.a(11, -16.4),     // fileira proximal e pisiforme
      MAO.a(16.5, -15.2), MAO.a(19.8, -13.8), MAO.a(20.5, -9), MAO.a(22.2, -1), MAO.a(22.6, 6), MAO.a(21.3, 12.2), MAO.a(17.5, 17.2), MAO.a(13, 18.2), MAO.a(8, 16.6)   // fileira distal e trapézio
    ];
    var formas = [blob(carpo)], bases = [MAO.a(23.4, 10.4), MAO.a(24.4, 3), MAO.a(23.6, -4.6), MAO.a(21.8, -11.6)];
    var cabecas = [L.cabecaDoSegundoMetacarpo, L.cabecaDoTerceiroMetacarpo, cabecaDoQuartoMetacarpo, L.cabecaDoQuintoMetacarpo];
    var pontas = [L.pontaDoIndicador, L.pontaDoDedoMedio, L.pontaDoDedoAnelar, L.pontaDoDedoMinimo], s;
    /* polegar: metacarpo, falange proximal e falange distal */
    s = encurta(L.baseDoPolegar, metacarpofalangicaDoPolegar, 1.4, 1.2); formas.push(blob(haste(s[0], s[1], 7.6, 5, 7.2)));
    s = encurta(metacarpofalangicaDoPolegar, interfalangicaDoPolegar, 1.4, 1); formas.push(blob(haste(s[0], s[1], 6.6, 4.4, 5.6)));
    s = encurta(interfalangicaDoPolegar, L.pontaDoPolegar, 1.2, 3); formas.push(blob(haste(s[0], s[1], 5.4, 3.6, 4.6)));
    /* dedos: metacarpo e três falanges */
    cabecas.forEach(function (cab, i) {
      var w = i === 3 ? 0.88 : 1;
      s = encurta(bases[i], cab, 0, -1.8); formas.push(blob(haste(s[0], s[1], 6.2 * w, 4.2 * w, 6.6 * w)));
      s = encurta(cab, IFP[i], 3.4, 1); formas.push(blob(haste(s[0], s[1], 6 * w, 3.8 * w, 5 * w)));
      s = encurta(IFP[i], IFD[i], 1.2, 0.9); formas.push(blob(haste(s[0], s[1], 5 * w, 3.4 * w, 4.4 * w)));
      s = encurta(IFD[i], pontas[i], 1.1, 2.8); formas.push(blob(haste(s[0], s[1], 4.4 * w, 2.9 * w, 3.8 * w)));
    });
    return { id: 'ossos-da-mao', side: 'par', z: z, shapes: formas, fibers: null, label: MAO.a(42, 3), lines: [
      traco([MAO.a(9.6, 16), MAO.a(8.6, 7), MAO.a(11.4, -1), MAO.a(9.6, -9), MAO.a(11, -15.6)], 0.7),   // articulação mediocarpal (entre as duas fileiras)
      traco([MAO.a(-2.2, 3.2), MAO.a(8.4, 6.2)], 0.6, 0), traco([MAO.a(-1.4, -6), MAO.a(10, -5)], 0.6, 0),
      traco([MAO.a(9.4, 12), MAO.a(21.2, 12.4)], 0.6, 0), traco([MAO.a(10.2, 5), MAO.a(22.4, 5.6)], 0.6, 0), traco([MAO.a(11.2, -3.4), MAO.a(21.8, -4)], 0.6, 0)
    ] };
  }

  /* ================= pelve ================= */
  var CI = L.cristaIliaca, EA = L.eias, EI = L.eiai, EP = L.eips, TI = L.tuberIsquiatico, TUP = L.tuberculoPubico, SP = L.sinfisePubica;
  var raioAcetabulo = 20, raioCabecaFemur = 17.5;
  function ossoDoQuadril(vista, z) {
    var pts = [
      EP, rel(EP, -0.5, -10), rel(EP, -3, -22), rel(EP, -9, -38), rel(CI, 42, 2), rel(CI, 29, -5.5), rel(CI, 16, -6.5), rel(CI, 6, -4), CI,   // crista ilíaca, da eips até o ponto mais lateral
      rel(CI, -1.3, 9), rel(CI, -1, 22), rel(EA, -10, -22), rel(EA, -5, -9), EA,                                                              // crista até a eias
      rel(EA, 4.5, 8), rel(EI, -1.5, -8), EI, rel(EI, -1.5, 8),                                                                               // eiai
      rel(Q, -20.5, -7), rel(Q, -20.5, 5), rel(Q, -18, 16), rel(Q, -13, 26),                                                                  // margem do acetábulo
      rel(TI, -24, -13), rel(TI, -19, -3), rel(TI, -13, 6), rel(TI, -6, 11.5), rel(TI, 1, 12), rel(TI, 9, 9.5),                               // ísquio e túber isquiático
      rel(TI, 18, 5), rel(SP, -16, 22.5), rel(SP, -8.5, 18.5), rel(SP, -3, 15, 'c'),                                                          // ramo isquiopúbico
      rel(SP, -2, 7), rel(SP, -2.3, 0, 'c'), rel(SP, -8, -2), TUP,                                                                            // face da sínfise, crista púbica e tubérculo púbico
      rel(TUP, -8, -6.5), rel(TUP, -15.5, -15), rel(Q, 22.8, 1.5), rel(Q, 18.5, -8), rel(Q, 14.5, -17), rel(Q, 13.5, -26),                    // linha pectínea e linha arqueada (abertura superior da pelve)
      rel(EP, -7.5, 18), rel(EP, -2, 10)
    ];
    var forame = fechado([rel(TI, 2, -19.5), rel(TI, 5, -25), rel(TI, 11, -26), rel(TI, 17.5, -21.5), rel(TI, 23.5, -15.5), rel(TI, 26.5, -9),
      rel(TI, 24, -4), rel(TI, 17, -1.7), rel(TI, 9.5, -1.7), rel(TI, 4, -5.5), rel(TI, 1.5, -12)]);
    var linhas;
    if (vista === 'anterior') {
      linhas = [
        traco(arco(Q, raioAcetabulo, 0, 360, 24), 0.9),                                                   // margem do acetábulo
        traco(forame, 0.9),                                                                               // forame obturado
        traco([rel(EA, 5, 2), rel(EA, 17, -12), rel(EP, -22, -6), rel(EP, -6, -1)], 0.6)                  // fossa ilíaca (sombra suave)
      ];
    } else {
      linhas = [
        traco([rel(CI, 18, 3), rel(CI, 30, 22), rel(CI, 44, 48), rel(EP, -11.5, 22)], 0.7),               // linha glútea anterior
        traco([rel(EP, -3.5, -20), rel(EP, -8, -2), rel(EP, -8.5, 14)], 0.7),                             // linha glútea posterior
        traco([rel(Q, 14, -22), rel(Q, 17.5, -10), rel(Q, 22, -3.5), rel(Q, 26.5, 0.5, 'c'), rel(Q, 23.5, 5.5), rel(Q, 21, 14), rel(Q, 21, 24), rel(TI, 6, -18)], 0.9),   // incisura isquiática maior, espinha isquiática e incisura menor
        traco(fechado([rel(TI, 0, -18.5), rel(TI, 6.5, -15), rel(TI, 9.5, -6), rel(TI, 8, 4), rel(TI, 2.5, 10.5), rel(TI, -3.5, 8), rel(TI, -6.2, -1.5), rel(TI, -5, -12.5)]), 0.9),   // túber isquiático
        traco([rel(TI, 11.5, -16.5), rel(TI, 17, -20.5), rel(TI, 23.5, -15.5), rel(TI, 26.5, -9), rel(TI, 24, -4), rel(TI, 17, -1.7), rel(TI, 11.5, -2)], 0.9),          // forame obturado (parte visível)
        traco(arco(Q, raioAcetabulo, 115, 255, 10), 0.7)                                                  // margem posterior do acetábulo
      ];
    }
    return { id: 'osso-do-quadril', side: 'par', z: z, shapes: [blob(pts)], lines: linhas, fibers: null, label: rel(CI, 24, 46) };
  }
  function sacro(vista, z) {
    var AP = L.apiceDoSacro, CX = L.coccix;
    var metade = [
      [MID, ySacro], [MID - 12, ySacro - 0.5], [MID - 24, ySacro + 0.8], [MID - 33, ySacro + 2.1], rel(EP, -3, -15.5), rel(EP, -3.5, -7), rel(EP, -2.7, 3),   // base e asa do sacro
      rel(EP, 1, 13.5), rel(EP, 6.5, 23), [MID - 22, AP[1] - 18], [MID - 16, AP[1] - 10], [MID - 10.5, AP[1] - 3], [MID - 6.7, AP[1] + 1.5, 'c'],             // margem lateral até o ápice
      [MID - 5.4, AP[1] + 5], [MID - 4.7, AP[1] + 12], [MID - 3, CX[1] - 3], [MID, CX[1] + 1]                                                                 // cóccix
    ];
    var h = AP[1] - ySacro, linhas = [traco([[MID - 6.2, AP[1] + 1.2], [MID + 6.2, AP[1] + 1.2]], 0.8, 0)];   // articulação sacrococcígea
    [0.2, 0.42, 0.62, 0.79].forEach(function (f, i) {
      var y = ySacro + h * f, mf = 17.5 - i * 2.1, r = 2.6 - i * 0.25;   // forames sacrais: quatro pares
      linhas = linhas.concat(doisLados(arco([MID - mf, y], r, 0, 360, 8), 0.8));
      if (vista === 'anterior') linhas.push(traco([[MID - mf + r + 1, y + 2.6], [MID + mf - r - 1, y + 2.6]], 0.6, 0));   // linhas transversas (fusão dos corpos)
    });
    if (vista === 'anterior') linhas.push(traco([[MID - 3.6, AP[1] + 9.5], [MID + 3.6, AP[1] + 9.5]], 0.6, 0));
    else {
      linhas.push(traco([[MID, ySacro + 3], [MID, ySacro + h * 0.8]], 1, 0));                              // crista sacral mediana
      linhas.push(traco([[MID - 3.4, AP[1] - 0.5], [MID, AP[1] - 9], [MID + 3.4, AP[1] - 0.5]], 0.8));    // hiato sacral
    }
    return { id: 'sacro', side: 'meio', z: z, shapes: [blob(simetrico(metade))], lines: linhas, fibers: null, label: [MID, ySacro + h * 0.5] };
  }

  /* ================= membro inferior ================= */
  var TM = L.trocanterMaior, Tm = L.trocanterMenor, EL = L.epicondiloLateralDoFemur, EM = L.epicondiloMedialDoFemur;
  /* eixo da diáfise do fêmur: oblíquo para dentro, da região dos trocânteres ao centro do joelho */
  var topoDiafise = rel(TM, 19, 41);
  function diaf(y, d) { return [topoDiafise[0] + (K[0] - topoDiafise[0]) * (y - topoDiafise[1]) / (K[1] - topoDiafise[1]) + d, y]; }
  function femur(vista, z) {
    var yM = G.coxaMeio.y, pts = [
      rel(Q, -9, -15), rel(Q, 0, -17.5), rel(Q, 12.4, -12.4), rel(Q, 17.5, 0), rel(Q, 13.5, 11.2), rel(Q, 5.5, 16.6),                 // cabeça (centro em L.quadril)
      rel(Q, -0.5, 21.8), rel(Tm, 6.5, -13.5), rel(Tm, 1, -9), rel(Tm, -1.7, -5), Tm, rel(Tm, -1, 4.5), rel(Tm, -3.8, 9),             // colo, por baixo, e trocânter menor
      diaf(740, 12.6), diaf(770, 12), diaf(yM, 11.6), diaf(875, 11.8), diaf(910, 12.6), diaf(932, 14.5), diaf(948, 19),              // diáfise, lado medial
      rel(EM, -9.5, -15), rel(EM, -3, -9), EM, rel(EM, -0.6, 5),                                                                     // tubérculo do adutor e epicôndilo medial
      rel(K, 28.5, -1.5), rel(K, 20.5, -0.2), rel(K, 10, -1.3), rel(K, 2, -3.6), rel(K, -6.5, -1.6), rel(K, -16.5, -0.8), rel(K, -25.5, -1.8),   // côndilos
      rel(EL, 0.6, 4.5), EL, rel(EL, 1.5, -8), rel(EL, 5.5, -17.5),                                                                  // epicôndilo lateral
      diaf(944, -17.5), diaf(928, -14), diaf(905, -12.5), diaf(875, -11.8), diaf(yM, -11.6), diaf(770, -12), diaf(740, -12.8),       // diáfise, lado lateral
      rel(TM, 5, 30), rel(TM, 2, 16), rel(TM, 0.3, 7), TM, rel(TM, 1, -8), rel(TM, 4.5, -15), rel(TM, 9.5, -19.5), rel(TM, 14.5, -20.5),   // trocânter maior
      rel(TM, 19, -18.3), rel(TM, 24.5, -15.6), rel(Q, -20, -5.6), rel(Q, -14.5, -10.6)                                             // colo, por cima
    ];
    var linhas = vista === 'anterior' ? [
      traco([rel(Q, -9, -15), rel(Q, -7.5, -5), rel(Q, -3.5, 7), rel(Q, 5, 16.5)], 0.8),                  // limite entre a cabeça e o colo
      traco([rel(TM, 17, -15), rel(TM, 24, 0), rel(Tm, -6, -11), rel(Tm, -1.5, -2)], 0.8),                // linha intertrocantérica
      traco([rel(K, -17, -22), rel(K, -15, -9), rel(K, -5, -4.5), rel(K, 2, -6), rel(K, 9, -4.5), rel(K, 19, -9), rel(K, 21, -22)], 0.7)   // face patelar
    ] : [
      traco([rel(TM, 15, -17), rel(TM, 21, -3), rel(Tm, -8, -10), rel(Tm, -2, -1)], 0.9),                 // crista intertrocantérica
      traco([diaf(752, 0.5), diaf(yM, 0), diaf(905, 0)], 0.8),                                            // linha áspera
      traco([diaf(905, 0), diaf(930, -6), rel(EL, 6, -12)], 0.7), traco([diaf(905, 0), diaf(930, 6.5), rel(EM, -8, -12)], 0.7),   // linhas supracondilares
      traco([rel(K, -7, 0.5), rel(K, -6, -11), rel(K, 1, -17), rel(K, 8, -11), rel(K, 9, 0.5)], 0.9)       // fossa intercondilar
    ];
    return { id: 'femur', side: 'par', z: z, shapes: [blob(pts)], lines: linhas, fibers: null, label: diaf(yM, 0) };
  }
  var PAT = L.patela;
  function patela(z) {
    var pts = [rel(PAT, 0, -16.6), rel(PAT, 7.6, -14.9), rel(PAT, 11.6, -11.5), rel(PAT, 13.1, -4.5), rel(PAT, 11.8, 3.2), rel(PAT, 7.6, 9.6), rel(PAT, 3.2, 13.6),
      rel(PAT, 0, 14.6), rel(PAT, -3.2, 13.6), rel(PAT, -7.6, 9.6), rel(PAT, -11.8, 3.2), rel(PAT, -13.1, -4.5), rel(PAT, -11.6, -11.5), rel(PAT, -7.6, -14.9)];
    return { id: 'patela', side: 'par', z: z, shapes: [blob(pts)], fibers: null, label: PAT };
  }
  var TT = L.tuberosidadeDaTibia, MM = L.maleoloMedial, ML = L.maleoloLateral, GER = L.tuberculoDeGerdy, PG = L.pataDeGanso, CF = L.cabecaDaFibula;
  var yPant = G.panturrilha.y, yPerna = G.pernaMeio.y, yTorn = G.tornozelo.y;
  /* eixo da diáfise da tíbia (medial ao eixo da perna) e da fíbula (lateral, fina) */
  function tib(y, d) { return [K[0] + 1.9 + (y - (K[1] + 68)) * 0.0115 + d, y]; }
  function fib(y, d) { return [CF[0] + 5.3 + (y - (CF[1] + 34)) * 0.0317 + d, y]; }
  function tibia(vista, z) {
    var pts = [
      rel(K, -25.1, 2.8), rel(K, -14.6, 2), rel(K, -4.1, 1.6), rel(K, 0, 0.8), rel(K, 4.4, 1.6), rel(K, 15.4, 2), rel(K, 28.4, 2.8),        // platô tibial
      rel(K, 31.4, 6.5), rel(K, 31.6, 13), rel(K, 29.4, 21), rel(PG, 5.9, -5), rel(PG, 2.4, 3), rel(PG, -1.6, 14),                          // côndilo medial
      tib(K[1] + 66, 12.4), tib(yPant, 10.8), tib(yPerna, 10.3), tib(yTorn - 51, 10), tib(yTorn - 6, 11),                                    // diáfise, lado medial
      rel(MM, -5.1, -23), rel(MM, -2.1, -13), rel(MM, 1.2, -5), rel(MM, 2.2, 1), rel(MM, 0.9, 7.5), rel(MM, -2.6, 10.5), rel(MM, -6.1, 7), rel(MM, -7.6, 1.5),   // maléolo medial
      rel(A, 7.8, -4), rel(A, -1.2, -4.8), rel(A, -9.2, -4), rel(A, -12.7, -6, 'c'),                                                         // face articular para o tálus
      rel(A, -12.2, -16), rel(A, -9.7, -30), tib(yTorn - 6, -11), tib(yTorn - 51, -10), tib(yPerna, -10.3), tib(yPant, -10.6), tib(K[1] + 68, -11),   // diáfise, lado lateral
      rel(TT, -10.1, 23), rel(TT, -13.6, 10), rel(GER, 1.2, 9), rel(GER, -3.3, 0), rel(K, -25.6, 14), rel(K, -26.6, 8)                       // côndilo lateral
    ];
    var linhas = vista === 'anterior' ? [
      traco([rel(TT, -6.1, -9), rel(TT, -5.1, 0), TT.slice(0, 2), rel(TT, 0, 7.5)].slice(0, 2).concat([rel(TT, 0, 7.5), rel(TT, 5.1, 0), rel(TT, 6.1, -9)]), 0.9),   // tuberosidade da tíbia
      traco([rel(TT, 0, 8), tib(yPant, -1), tib(yPerna, 0.2), tib(yTorn - 51, 1.5), rel(MM, -13, -22)], 0.8)                                 // margem anterior (canela)
    ] : [
      traco([rel(K, -17, 24), rel(K, -6, 38), rel(K, 8, 62), tib(K[1] + 92, 9)], 0.8),                     // linha do sóleo
      traco([rel(K, -9, 3.5), rel(K, -5, 9), rel(K, 4, 9), rel(K, 8, 3.5)], 0.7)                           // área intercondilar posterior
    ];
    return { id: 'tibia', side: 'par', z: z, shapes: [blob(pts)], lines: linhas, fibers: null, label: tib(yPerna, 0) };
  }
  function fibula(z) {
    var pts = [
      rel(CF, 2.2, -9.2), rel(CF, -2.3, -6.5), rel(CF, -4, -0.5), rel(CF, -3, 6), rel(CF, -0.3, 14),                                         // cabeça e colo
      fib(CF[1] + 34, -4.1), fib(yPant, -4), fib(yPerna, -4), fib(yTorn - 51, -4), fib(yTorn - 6, -4.1),                                      // diáfise, lado lateral
      rel(ML, -0.1, -35), rel(ML, -1.4, -22), rel(ML, -2.6, -10), rel(ML, -2.9, -1), rel(ML, -0.6, 7.5), rel(ML, 3.1, 6.5), rel(ML, 5.7, 0.5), rel(ML, 6.7, -9), rel(ML, 6.7, -22), rel(ML, 7.3, -35),   // maléolo lateral
      fib(yTorn - 6, 4.1), fib(yTorn - 51, 4), fib(yPerna, 4), fib(yPant, 4), fib(CF[1] + 34, 4),                                            // diáfise, lado medial
      rel(CF, 8.3, 16), rel(CF, 7.7, 6), rel(CF, 6.7, -3), rel(CF, 4.7, -8)
    ];
    return { id: 'fibula', side: 'par', z: z, shapes: [blob(pts)], fibers: null, label: fib(yPerna, 0) };
  }

  /* ================= pé ================= */
  var B5 = L.baseDoQuintoMetatarso, C1 = L.cabecaDoPrimeiroMetatarso, CAL = L.calcanhar;
  /* O pé aparece em escorço nas duas vistas: aponta para a frente (para baixo na prancha) e um pouco para fora. */
  function ossosDoPe(z) {
    var tarso = [
      rel(A, -10.2, -1.5), rel(A, -1.2, -3), rel(A, 7.8, -2.5), rel(A, 14.3, -0.5),                              // tróclea do tálus, entre os maléolos
      rel(A, 16.3, 8), rel(A, 16.8, 18), rel(A, 17.8, 28), rel(C1, 3.2, -14.5),                                  // navicular e cuneiforme medial
      rel(C1, -4.3, -12.5), rel(C1, -13.3, -13.5), rel(C1, -22.3, -15), rel(B5, 13, -4), rel(B5, 6, -6.5),       // linha das articulações tarsometatarsais
      rel(B5, 5, -14), rel(A, -22.2, 12), rel(A, -17.2, 6.5), rel(A, -13.2, 1.5)                                 // cuboide e lado lateral do tálus
    ];
    var formas = [blob(tarso)], s;
    var basesMT = [rel(C1, -2.8, -11.3), rel(C1, -13.3, -12.3), rel(C1, -22.3, -13.8), rel(B5, 12.5, -2.3), rel(B5, 4.5, -2.6)];
    var cabMT = [rel(C1, -3.3, 1.5), rel(L.pontaDoPe, 3, -11.5), rel(L.pontaDoPe, -8.6, -12), rel(L.pontaDoPe, -19.1, -13), rel(B5, -9, 13.5)];
    var pontasDedos = [rel(L.pontaDoPe, 18.4, 3), rel(L.pontaDoPe, -0.1, 2), rel(L.pontaDoPe, -12.5, 1.5), rel(L.pontaDoPe, -23.8, 0.5), rel(L.pontaDoPe, -33.1, -1)];
    basesMT.forEach(function (b, i) {
      var w = i === 0 ? 1.75 : 1, m, f;
      formas.push(blob(haste(b, cabMT[i], 5.2 * w, 3.6 * w, 5 * w)));                                           // metatarso
      m = entre(cabMT[i], pontasDedos[i], i === 0 ? 0.52 : 0.6);
      s = encurta(cabMT[i], m, 2.6, 0.5); f = haste(s[0], s[1], 4.2 * w * 0.92, 3 * w * 0.92, 3.6 * w * 0.92); formas.push(blob(f));   // falange proximal
      s = encurta(m, pontasDedos[i], 0.6, 0); formas.push(blob(haste(s[0], s[1], 3.4 * w * 0.9, 2.6 * w * 0.9, 3 * w * 0.9)));        // falanges da ponta
    });
    return { id: 'ossos-do-pe', side: 'par', z: z, shapes: formas, fibers: null, label: rel(A, 4, 22), lines: [
      traco([rel(A, -11.2, 10.5), rel(A, 0.8, 13.5), rel(A, 15.3, 11.5)], 0.7),                                  // articulação talonavicular
      traco([rel(A, -3.2, 22.5), rel(A, 6.8, 23.5), rel(A, 17.3, 21.5)], 0.7),                                   // navicular e cuneiformes
      traco([rel(A, -12.2, 12), rel(A, -8.2, 23), rel(A, -7.7, 34.5)], 0.7)                                      // cuboide
    ] };
  }
  function calcaneo(vista, z) {
    var pts = vista === 'anterior' ? [
      /* de frente quase todo escondido atrás do tálus e do tarso: sobra o lado de fora, abaixo do maléolo lateral */
      rel(A, -20.2, 8), rel(A, -10.2, 5), rel(A, 3.8, 6.5), rel(A, 11.8, 12), rel(A, 14.3, 24), rel(A, 12.8, 38), rel(A, 6.8, 47.5), rel(A, -3.2, 50),
      rel(A, -13.2, 47), rel(A, -20.2, 38), rel(A, -23.7, 26), rel(A, -23.4, 15)
    ] : [
      /* de costas: a tuberosidade do calcâneo, mais estreita em cima (onde chega o tendão do calcâneo) e larga embaixo */
      rel(CAL, -7.7, -43), rel(CAL, -0.2, -45), rel(CAL, 7.3, -43), rel(CAL, 11.3, -34), rel(CAL, 13.6, -22), rel(CAL, 14.1, -10), rel(CAL, 12.3, 0),
      rel(CAL, 7.3, 6), rel(CAL, 0, 7.5), rel(CAL, -7.7, 6), rel(CAL, -12.9, 0), rel(CAL, -14.4, -10), rel(CAL, -13.4, -22), rel(CAL, -10.9, -34)
    ];
    var linhas = vista === 'anterior' ? [] : [traco([rel(CAL, -10.5, -26), rel(CAL, 0, -23.5), rel(CAL, 10.5, -26)], 0.8)];   // limite de baixo da área do tendão do calcâneo
    return { id: 'calcaneo', side: 'par', z: z, shapes: [blob(pts)], lines: linhas, fibers: null, label: vista === 'anterior' ? rel(A, -20, 16) : rel(CAL, 0, -12) };
  }

  /* ================= montagem das vistas ================= */
  function colunas(vista) {
    var fn = vista === 'anterior' ? colunaAnterior : colunaPosterior;
    var c = fn(CERV, TORAC[0].topo, 'cervical'), t = fn(TORAC, LOMB[0].topo, 'toracica'), l = fn(LOMB, ySacro, 'lombar');
    return [
      { id: 'coluna-cervical', side: 'meio', z: -10, shapes: [c.forma], lines: c.linhas, fibers: null, label: [MID, CERV[4].y] },
      { id: 'coluna-toracica', side: 'meio', z: -10, shapes: [t.forma], lines: t.linhas, fibers: null, label: [MID, TORAC[6].y] },
      { id: 'coluna-lombar', side: 'meio', z: -10, shapes: [l.forma], lines: l.linhas, fibers: null, label: [MID, LOMB[2].y] }
    ];
  }

  geo.add('anterior', [].concat(
    [cranioAnterior(), mandibulaAnterior()], colunas('anterior'), [esterno(5), clavicula(6)], costelas('anterior'), escapula('anterior'),
    [umero('anterior', 2), ulna('anterior', 0), radio('anterior', 1), ossosDaMao(1)],
    [ossoDoQuadril('anterior', -6), sacro('anterior', -4), femur('anterior', 0), patela(3), tibia('anterior', 0), fibula(-1), ossosDoPe(-2), calcaneo('anterior', -40)]
  ));
  geo.add('posterior', [].concat(
    [cranioPosterior(), mandibulaPosterior()], colunas('posterior'), [esterno(-40), clavicula(-38)], costelas('posterior'), escapula('posterior'),
    [umero('posterior', 2), ulna('posterior', 4), radio('posterior', 3), ossosDaMao(3)],
    [ossoDoQuadril('posterior', -4), sacro('posterior', -6), femur('posterior', -8), patela(-12), tibia('posterior', 0), fibula(1), ossosDoPe(-3), calcaneo('posterior', 2)]
  ));
})(window.CinesiAtlas);
