/* CinesiAtlas · geometria: geo-anterior-inferior · quadril, coxa, perna e pé na vista anterior, camada superficial.
   Desenha 15 estruturas, todas pares (só a metade esquerda da prancha, x <= 300; o espelho é automático):
     quadril: tensor-da-fascia-lata
     coxa:    sartorio, reto-femoral, vasto-lateral, vasto-medial, pectineo, adutor-longo, gracil,
              trato-iliotibial (fáscia), ligamento-da-patela (tendão do quadríceps + ligamento da patela)
     perna:   tibial-anterior, extensores-longos-dos-dedos, fibulares, gastrocnemio, soleo
   Na vista anterior a metade esquerda da prancha é o lado DIREITO do corpo: a borda lateral (de fora) fica em x menor
   e a medial (de dentro) perto de x = 300.

   LIMITES
     Em cima, o membro começa na crista ilíaca e no ligamento inguinal (L.cristaIliaca -> L.eias -> L.tuberculoPubico): nada sobe além dessa linha.
     A patela e a face medial da tíbia (a "canela") são osso logo abaixo da pele: ficam livres. No dorso do pé só há tendões; os dedos são pele.
     O trígono femoral (entre o ligamento inguinal, o sartório e o adutor longo) fica aberto junto ao sartório: ali aparece o iliopsoas, da camada profunda.

   COMO OS PONTOS SÃO MARCADOS
     Origens e inserções saem de CA.atlasGeo.landmarks (L), pelo nome. As bordas que acompanham a pele usam o contorno da silhueta:
     lat(y, d) é o ponto a d unidades para dentro da borda lateral no nível y; med(y, d), o mesmo a partir da borda medial.
     Os pontos do meio dos ventres são marcados a partir do eixo do segmento (G.eixos: quadril -> joelho -> tornozelo): ex(y, d) fica a d unidades
     do eixo no nível y (d negativo = para fora, d positivo = para dentro). As bordas entre vizinhos são curvas-guia com nome, usadas pelos dois
     lados, para as peças se encaixarem como numa prancha.
   SOBREPOSIÇÃO (z, de baixo para cima)
     coxa:  pectineo 1 < adutor-longo 2 = vasto-lateral 2 < gracil 3 = vasto-medial 3 < reto-femoral 5 < tensor-da-fascia-lata 6 < sartorio 7
     perna: soleo 0 < gastrocnemio 1 < extensores-longos-dos-dedos 2 < fibulares 3 < tibial-anterior 4
     trato-iliotibial e ligamento-da-patela ficam na camada do conectivo, por cima dos músculos.
   FIBRAS
     fibers.angle é o ângulo da reta na prancha, com y para baixo, como no motor (hatchAngle): entre 0 e 90 a fibra desce para a direita
     (para a linha média, nesta metade); entre 90 e 180 desce para a esquerda (para fora). Vale da origem para a inserção. */
(function (CA) {
  'use strict';
  var geo = CA.atlasGeo, L = geo.landmarks, G = geo.guides;

  /* ---------- construtores curtos ---------- */
  function blob(pts, smooth) { return { blob: pts, smooth: smooth == null ? 1 : smooth }; }
  function traco(pts, w) { return { pts: pts, w: w || 1, smooth: 1 }; }
  function r(n) { return Math.round(n * 10) / 10; }
  function canto(p) { return [p[0], p[1], 'c']; }
  /* ponto a partir de um ponto de referência, com um pequeno deslocamento */
  function de(p, dx, dy) { return [r(p[0] + dx), r(p[1] + dy)]; }

  /* ---------- bordas da pele ----------
     Contorno suavizado da silhueta anterior (a mesma curva que o motor desenha), reduzido a segmentos curtos.
     Serve para medir, em qualquer nível y, onde ficam a borda lateral e a borda medial do membro inferior. */
  var PELE = (function () {
    var c = geo.silhueta.anterior, n = c.length, segs = [], i, k;
    function vivo(p) { return p[2] === 'c'; }
    for (i = 0; i < n; i++) {
      var p0 = c[(i - 1 + n) % n], p1 = c[i], p2 = c[(i + 1) % n], p3 = c[(i + 2) % n];
      if (p1[0] > 300 && p2[0] > 300) continue;                      // só a metade esquerda da prancha
      if (Math.max(p1[1], p2[1]) < L.cristaIliaca[1] - 30) continue; // só da cintura para baixo
      var a = vivo(p1) ? p1 : [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      var b = vivo(p2) ? p2 : [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      var ant = [p1[0], p1[1]];
      for (k = 1; k <= 10; k++) {
        var t = k / 10, u = 1 - t;
        var q = [u * u * u * p1[0] + 3 * u * u * t * a[0] + 3 * u * t * t * b[0] + t * t * t * p2[0],
                 u * u * u * p1[1] + 3 * u * u * t * a[1] + 3 * u * t * t * b[1] + t * t * t * p2[1]];
        segs.push([ant, q]); ant = q;
      }
    }
    return segs;
  })();
  /* eixo do membro inferior no nível y: quadril -> joelho -> tornozelo (G.eixos.coxa e G.eixos.perna) */
  var QUADRIL = L[G.eixos.coxa.de], JOELHO = L[G.eixos.coxa.ate], TORNOZELO = L[G.eixos.perna.ate];
  function eixo(y) {
    if (y <= QUADRIL[1]) return QUADRIL[0];
    if (y <= JOELHO[1]) return QUADRIL[0] + (JOELHO[0] - QUADRIL[0]) * (y - QUADRIL[1]) / (JOELHO[1] - QUADRIL[1]);
    if (y <= TORNOZELO[1]) return JOELHO[0] + (TORNOZELO[0] - JOELHO[0]) * (y - JOELHO[1]) / (TORNOZELO[1] - JOELHO[1]);
    return TORNOZELO[0];
  }
  /* x dos cruzamentos da pele com o nível y (metade esquerda da prancha) */
  function cortes(y) {
    var xs = [];
    PELE.forEach(function (s) {
      var a = s[0], b = s[1];
      if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]) xs.push(a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]));
    });
    return xs;
  }
  /* borda lateral: o cruzamento mais próximo do eixo, do lado de fora (o braço e a mão ficam mais longe);
     borda medial: o mais próximo do lado de dentro (acima da virilha não há borda: vale a linha média) */
  function peleLat(y) { var e = eixo(y), m = -Infinity; cortes(y).forEach(function (x) { if (x < e && x > m) m = x; }); return m; }
  function peleMed(y) { var e = eixo(y), m = 300; cortes(y).forEach(function (x) { if (x > e && x < m) m = x; }); return m; }
  /* ponto a d unidades para dentro da borda lateral (lat) ou da borda medial (med) da pele, no nível y */
  function lat(y, d) { return [r(peleLat(y) + d), y]; }
  function med(y, d) { return [r(peleMed(y) - d), y]; }
  /* ponto a d unidades do eixo do membro, no nível y (d < 0: para fora; d > 0: para dentro) */
  function ex(y, d) { return [r(eixo(y) + d), y]; }

  /* Curva-guia: x em função de y, passando suave pelos pontos [x, y] dados (y crescente). Fora do intervalo vale a ponta. */
  function guia(pts) {
    return function (y) {
      var n = pts.length, i = 0;
      if (y <= pts[0][1]) return pts[0][0];
      if (y >= pts[n - 1][1]) return pts[n - 1][0];
      while (y > pts[i + 1][1]) i++;
      var p1 = pts[i], p2 = pts[i + 1], p0 = pts[i - 1] || p1, p3 = pts[i + 2] || p2;
      var h = p2[1] - p1[1], t = (y - p1[1]) / h, t2 = t * t, t3 = t2 * t;
      var m1 = (p2[0] - p0[0]) / (p2[1] - p0[1]) * h, m2 = (p3[0] - p1[0]) / (p3[1] - p1[1]) * h;
      return (2 * t3 - 3 * t2 + 1) * p1[0] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * p2[0] + (t3 - t2) * m2;
    };
  }
  /* pontos [f(y) + d, y] de uma curva-guia nos níveis dados (na ordem dada: para subir, passe os níveis em ordem decrescente) */
  function pela(f, ys, d) { return ys.map(function (y) { return [r(f(y) + (d || 0)), y]; }); }
  /* fita fina (tendão) ao longo de uma linha central [[x, y], ...], com largura w */
  function fita(c, w) {
    var a = [], b = [], i, p, q, dx, dy, n, h = w / 2, u = c.length - 1;
    for (i = 0; i <= u; i++) {
      p = c[Math.max(0, i - 1)]; q = c[Math.min(u, i + 1)];
      dx = q[0] - p[0]; dy = q[1] - p[1]; n = Math.sqrt(dx * dx + dy * dy) || 1;
      a.push([r(c[i][0] + dy / n * h), r(c[i][1] - dx / n * h)]);
      b.push([r(c[i][0] - dy / n * h), r(c[i][1] + dx / n * h)]);
    }
    return blob(a.concat(b.reverse()), 0.8);
  }

  /* ---------- pontos de referência usados ---------- */
  var CI = L.cristaIliaca, EIAS = L.eias, EIAI = L.eiai, PUB = L.tuberculoPubico, TM = L.trocanterMaior, TMEN = L.trocanterMenor,
      PAT = L.patela, TUB = L.tuberosidadeDaTibia, GERDY = L.tuberculoDeGerdy, GANSO = L.pataDeGanso, CF = L.cabecaDaFibula,
      MM = L.maleoloMedial, ML = L.maleoloLateral, Q5 = L.baseDoQuintoMetatarso, DEDO2 = L.pontaDoPe;
  /* níveis das guias de largura */
  var Y_COXA = G.coxaMeio.y, Y_PANT = G.panturrilha.y, Y_PERNA = G.pernaMeio.y, Y_PE = G.pe.y;

  /* ---------- pontos e curvas que este arquivo acrescenta (derivados dos pontos de referência) ---------- */
  /* crista ilíaca vista de frente: da eias (t = 0) até o ponto mais alto e lateral da crista (t = 1), d unidades para o lado da coxa
     (para fora e para baixo da linha, que é a fronteira com o abdome) */
  function crista(t, d) {
    var ux = CI[0] - EIAS[0], uy = CI[1] - EIAS[1], n = Math.sqrt(ux * ux + uy * uy);
    return [r(EIAS[0] + ux * t + uy / n * d), r(EIAS[1] + uy * t - ux / n * d)];
  }
  /* ligamento inguinal: da eias (t = 0) ao tubérculo púbico (t = 1), d unidades para o lado da coxa (abaixo da linha) */
  function inguinal(t, d) {
    var ux = PUB[0] - EIAS[0], uy = PUB[1] - EIAS[1], n = Math.sqrt(ux * ux + uy * uy);
    return [r(EIAS[0] + ux * t - uy / n * d), r(EIAS[1] + uy * t + ux / n * d)];
  }
  /* base (borda de cima) e ápice (ponta de baixo) da patela, como no contorno do joelho em geo-base */
  var BASE_PATELA = [PAT[0], PAT[1] - 17.6], APICE_PATELA = [PAT[0], PAT[1] + 15.6];
  /* origem do adutor longo: corpo do púbis, logo abaixo da crista púbica, entre o tubérculo púbico e a sínfise */
  var ORIGEM_ADUTOR = [PUB[0] + 2.8, PUB[1] + 4.5];
  /* origem do grácil: parte de baixo do corpo do púbis e ramo inferior, junto à sínfise */
  var ORIGEM_GRACIL = [PUB[0] + 9.5, PUB[1] + 13];
  /* linha pectínea do fêmur: logo abaixo do trocanter menor (inserção do pectíneo) */
  var LINHA_PECTINEA = [TMEN[0] + 2, TMEN[1] + 22];
  /* cuneiforme medial e base do primeiro metatarsal, na borda medial do dorso do pé (inserção do tibial anterior) */
  var CUNEIFORME = [MM[0] - 5, MM[1] + 34];
  /* bases dos dedos (articulações metatarsofalângicas), onde os tendões extensores terminam no desenho:
     o 2.º dedo segue o eixo de L.pontaDoPe; os outros são marcados a partir dele, no nível de G.pe */
  var BASE_HALUX = [DEDO2[0] + 21.4, Y_PE - 0.5], BASE_DEDO2 = [DEDO2[0] + 0.7, Y_PE - 1], BASE_DEDO3 = [DEDO2[0] - 10.9, Y_PE],
      BASE_DEDO4 = [DEDO2[0] - 21.5, Y_PE], BASE_DEDO5 = [DEDO2[0] - 26.3, Y_PE - 1.5];

  /* tensor da fáscia lata: borda de fora (junto ao trato, que passa por trás dele) e borda de dentro (junto ao reto femoral e ao vasto lateral) */
  var tflLat = guia([lat(612, 15.3), lat(630, 12), lat(650, 9.5), lat(672, 8.5), lat(696, 8), lat(722, 8.2), lat(745, 9.2), lat(762, 11)]);
  var tflMed = guia([ex(640, -23.8), ex(662, -23.7), ex(688, -24.6), ex(712, -26.8), ex(734, -30.2), ex(752, -34.1), ex(764, -37.6)]);
  var APICE_TFL = lat(771, 13.5);                                    // ponta de baixo do ventre, onde entra no trato iliotibial
  /* trato iliotibial: borda de dentro, do fim do tensor até o tubérculo de Gerdy */
  var tratoMed = guia([lat(774, 13.8), lat(786, 13.6), lat(800, 12.7), lat(Y_COXA, 11), lat(852, 10.5), lat(875, 10), lat(896, 10), lat(912, 10),
    lat(930, 10), lat(944, 10.5), lat(960, 11.8), lat(974, 14.2), lat(988, 17.4)]);
  /* reto femoral: bordas do ventre, da eiai até o tendão */
  var retoLat = guia([de(EIAI, -1.3, 1.5), ex(665, -19.7), ex(690, -20.5), ex(720, -21.9), ex(750, -23.3), ex(785, -22.5), ex(820, -20.3), ex(850, -17.5),
    ex(875, -14.6), ex(890, -12), ex(899, -10.5)]);
  var retoMed = guia([de(EIAI, 1.5, 1.5), ex(670, -14), ex(695, -9.4), ex(722, -2.2), ex(750, 4.1), ex(785, 6.3), ex(820, 7.4), ex(850, 7.5), ex(875, 7.1),
    ex(888, 6.8), ex(898, 6.2)]);
  /* tendão do quadríceps: bordas, do fim do ventre do reto femoral até os cantos da base da patela */
  var tendaoLat = guia([ex(897, -10.65), ex(910, -10.9), ex(925, -11.25), ex(938, -11.4)]);
  var tendaoMed = guia([ex(897, 6.05), ex(910, 6.9), ex(925, 8.65), ex(938, 10.2)]);
  /* sartório: bordas da fita, da eias (em diagonal, por cima da coxa) até a face medial do joelho e a pata de ganso */
  var sartLat = guia([ex(641, -25), ex(666, -19.3), ex(696, -11.1), ex(726, -3), ex(756, 4.5), ex(786, 11.4), ex(816, 17.4), ex(846, 22.5),
    med(876, 17.4), med(901, 13.9), med(926, 10.9), med(950, 10.1), med(975, 10.1), med(996, 11), med(1010, 14.6)]);
  var sartMed = guia([ex(641, -14.6), ex(666, -5.7), ex(696, 3.9), ex(726, 12.5), ex(756, 19.9), ex(786, 26.2), ex(816, 31.6), ex(846, 35.6),
    med(876, 5.9), med(901, 4.5), med(926, 4.3), med(950, 4.3), med(975, 4.3), med(996, 4.7), med(1010, 6.7)]);
  /* grácil: borda de fora (a de dentro acompanha a pele) */
  var gracilLat = guia([med(712, 11.4), med(725, 12.6), med(745, 12.5), med(772, 12.9), med(800, 13.6), med(Y_COXA, 13.2), med(852, 11.2), med(875, 9.3),
    med(896, 8), med(912, 7.5), med(930, 7), med(950, 6.5), med(975, 6.3), med(988, 5.9)]);

  /* crista da tíbia (margem anterior): da tuberosidade até a frente do maléolo medial. Por fora dela fica o tibial anterior; por dentro, a face medial (osso) */
  var cristaTibia = guia([de(TUB, -0.5, 4), ex(1030, 0.8), ex(1050, 2.3), ex(Y_PANT, 4), ex(Y_PERNA, 6.1), ex(1170, 7.4)]);
  /* borda medial da tíbia: por dentro dela aparecem o sóleo e o gastrocnêmio */
  var tibiaMed = guia([ex(1040, 24.5), ex(1060, 22), ex(Y_PANT, 21), ex(Y_PERNA, 20.1), ex(1175, 19.2), ex(1210, 18.7), ex(1240, 19.3)]);
  /* limite entre o tibial anterior (ventre em fuso, mais largo no terço de cima) e os extensores longos, que aparecem por fora e por baixo dele */
  var tibialLat = guia([ex(1012, -17.1), ex(1025, -16), ex(1040, -15), ex(1065, -13.5), ex(Y_PANT, -12), ex(1110, -9.9), ex(Y_PERNA, -6.9), ex(1160, -3.4),
    ex(1180, 0.2), ex(1195, 3.2), ex(1205, 4)]);
  /* limite entre os extensores longos e os fibulares */
  var fibMed = guia([ex(1020, -25), ex(1040, -23.7), ex(1065, -22.5), ex(Y_PANT, -22), ex(1110, -21.1), ex(Y_PERNA, -20.4), ex(1160, -19.4), ex(1190, -18.1),
    ex(1215, -17.7), ex(1240, -17.9)]);
  /* borda de fora dos fibulares: por fora dela aparecem as bordas do gastrocnêmio (em cima) e do sóleo (embaixo) */
  var fibLat = guia([lat(1025, 4.7), lat(1045, 6.2), lat(1070, 7.4), lat(1095, 7.3), lat(1120, 7), lat(1145, 6.6), lat(1170, 6), lat(1195, 5),
    lat(1215, 3.8), lat(1234, 3), lat(1256, 3), lat(1278, 3)]);
  /* limite entre a cabeça medial do gastrocnêmio (por fora, na borda) e o sóleo (junto à tíbia) */
  var gastroInterno = guia([ex(1030, 29.8), ex(1040, 28.5), ex(1060, 27.5), ex(Y_PANT, 28), ex(1108, 28.8), ex(1132, 29.4), ex(1148, 28.8)]);

  /* ================= QUADRIL ================= */
  var tensor = {
    id: 'tensor-da-fascia-lata', side: 'par', z: 6, fibers: { angle: 94 }, label: [205.5, 684],
    shapes: [blob([canto(crista(0, 0.8))].concat(                                  // eias
      pela(tflMed, [640, 662, 688, 712, 734, 752, 764]),                           // borda de dentro
      [APICE_TFL],                                                                 // ponta: entra no trato iliotibial
      pela(tflLat, [762, 745, 722, 696, 672, 650, 630, 612]),                      // borda de fora
      [canto(crista(0.36, 0.8)), crista(0.18, 0.8)]))]                             // origem na parte anterior da crista ilíaca
  };
  var trato = {
    id: 'trato-iliotibial', side: 'par', z: 0, fibers: null, label: [197, 845],
    shapes: [blob([de(CI, -1.7, 7.5), crista(0.86, 1.2), crista(0.62, 1), crista(0.42, 1)].concat(   // tubérculo ilíaco e crista, atrás da origem do tensor
      pela(tflLat, [612, 630, 650, 672, 696, 722, 745, 762], -0.8),                // desce por fora do tensor (aponeurose glútea)
      [de(APICE_TFL, -0.2, 3)],                                                    // recebe a ponta do tensor
      pela(tratoMed, [786, 800, Y_COXA, 852, 875, 896, 912, 930, 944, 960, 974, 988]),
      [de(GERDY, 4.5, -3), de(GERDY, 3.9, 3.5), de(GERDY, 0, 6), de(GERDY, -3.7, 3)],   // inserção no tubérculo de Gerdy
      [lat(996, 9.9), lat(985, 7.6), lat(974, 5.6), lat(960, 3.8)],                // afasta-se da pele para chegar à frente da tíbia
      [944, 930, 912, 896, 875, 852, Y_COXA, 800, 772, 745, 708, 684, 660, 636, 610, 586, 576].map(function (y) { return lat(y, 3); })))]
  };

  /* ================= COXA ================= */
  var vastoLateral = {
    id: 'vasto-lateral', side: 'par', z: 2, fibers: { angle: 76 }, label: [210.5, 850],
    shapes: [blob([de(TM, 5, 10), de(TM, 13, 6.5), de(TM, 22, 6.5)].concat(        // base do trocanter maior (coberta pelo tensor)
      pela(retoLat, [705, 720, 750, 785, 820, 850, 875, 890, 899], -0.5),          // junto ao reto femoral
      pela(tendaoLat, [910, 925, 934], -0.6),                                      // junto ao tendão do quadríceps
      [ex(940.5, -14.3), ex(938, -19.3), ex(931, -23.8), ex(921, -27), lat(908, 3.4)],   // fim do ventre, em bisel, acima do canto da patela
      [880, 852, Y_COXA, 800, 772, 745].map(function (y) { return lat(y, 3.5); }),       // borda de fora, por baixo do trato
      [lat(720, 3.8), lat(704, 5)]))]
  };
  var retoFemoral = {
    id: 'reto-femoral', side: 'par', z: 5, fibers: { angle: 87 }, label: [232.5, 805],
    shapes: [blob([de(EIAI, -1.3, 1.5)].concat(                                    // tendão na eiai (por baixo do sartório e do tensor)
      pela(retoLat, [665, 690, 720, 750, 785, 820, 850, 875, 890, 899]),
      [ex(905.5, -7.45), ex(908, -2.25), ex(905.5, 2.85)],                         // fim do ventre, onde nasce o tendão do quadríceps
      pela(retoMed, [898, 888, 875, 850, 820, 785, 750, 722, 695, 670]),
      [de(EIAI, 1.5, 1.5)]))],
    lines: [traco([ex(715, -12.8), ex(760, -10.3), ex(805, -8), ex(850, -5.6)], 0.9)]   // tendão central (músculo bipenado)
  };
  var vastoMedial = {
    id: 'vasto-medial', side: 'par', z: 3, fibers: { angle: 122 }, label: [257.5, 905],
    shapes: [blob([canto(ex(748, 3.2))].concat(                                    // ponta de cima, entre o reto femoral e o sartório
      pela(retoMed, [770, 785, 820, 850, 875, 888], -1),                           // junto ao reto femoral
      pela(tendaoMed, [899, 910, 925, 938], 0.6),                                  // junto ao tendão do quadríceps
      [de(BASE_PATELA, 12.8, 3.5), de(PAT, 14.8, -8), de(PAT, 16.5, -1)],          // borda medial da patela, até o meio
      [de(PAT, 19.5, 2.5), de(PAT, 23.7, 1), de(PAT, 27.1, -5.5)],                 // fundo da "gota"
      pela(sartLat, [942, 926, 901, 876, 846, 816, 786, 762], 1.5)))]              // junto ao sartório (entra um pouco por baixo dele)
  };
  var sartorio = {
    id: 'sartorio', side: 'par', z: 7, fibers: { angle: 76 }, label: [258.5, 756],
    shapes: [blob([canto(de(EIAS, 0.4, 1))].concat(                                // eias
      pela(sartLat, [632, 641, 666, 696, 726, 756, 786, 816, 846, 876, 901, 926, 950, 975, 996, 1010]),
      [de(GANSO, -1.8, 3.3), de(GANSO, 0, 7), de(GANSO, 3.8, 5.7)],                // pata de ganso
      pela(sartMed, [1010, 996, 975, 950, 926, 901, 876, 846, 816, 786, 756, 726, 696, 666, 641]),
      [de(EIAS, 5.3, 8.5)]))]
  };
  var gracil = {
    id: 'gracil', side: 'par', z: 3, fibers: { angle: 94 }, label: [288.5, 790],
    shapes: [blob([de(ORIGEM_GRACIL, -3.7, -3), de(ORIGEM_GRACIL, 0.5, -0.5), de(ORIGEM_GRACIL, 3.7, 4), de(ORIGEM_GRACIL, 3.8, 9)].concat(   // púbis, junto à sínfise
      [729, 745, 772, 800, Y_COXA, 852, 875, 896, 912, 930, 950, 975].map(function (y) { return med(y, 2.6); }),   // borda medial da coxa
      [med(990, 2.7), med(1000, 3.5), de(GANSO, 10.9, -5), de(GANSO, 5.9, 4)],     // o tendão contorna o côndilo medial
      [de(GANSO, 0.7, 9.5)],                                                       // pata de ganso, logo abaixo do sartório
      [de(GANSO, 2.9, 3), de(GANSO, 7.4, -5.5), med(1000, 7.4)],
      pela(gracilLat, [988, 975, 950, 930, 912, 896, 875, 852, Y_COXA, 800, 772, 745, 725, 712])))]
  };
  var adutorLongo = {
    id: 'adutor-longo', side: 'par', z: 2, fibers: { fan: de(ORIGEM_ADUTOR, 2, -4) }, label: [274.5, 758],
    shapes: [blob([de(ORIGEM_ADUTOR, -2.7, -1.5), de(ORIGEM_ADUTOR, 0.3, -2), de(ORIGEM_ADUTOR, 3, 0.3), de(ORIGEM_ADUTOR, 2.2, 6.5)].concat(   // tendão estreito no púbis
      pela(gracilLat, [722, 740, 758, 776, 794, 808], -1.1),                       // borda medial, junto ao grácil
      [ex(822, 34.2), ex(838, 29.7), ex(853, 21.8), ex(866, 11.9)],                // some por baixo do sartório
      [ex(869, 4.9), ex(858, 1.3), ex(836, -1.8), ex(810, -4.4), ex(786, -6)],     // inserção no terço médio da linha áspera
      [ex(777, -4.5), ex(766, 0.9), ex(751, 9.4), ex(735.5, 18.8), ex(721, 27.7), ex(709, 36.2)]))]   // borda de cima, junto ao pectíneo
  };
  var pectineo = {
    id: 'pectineo', side: 'par', z: 1, fibers: { angle: 124 }, label: [266, 701],
    shapes: [blob([canto(inguinal(0.65, 3)), inguinal(0.8, 2.4), canto(inguinal(0.97, 2.2)),   // linha pectínea do púbis, logo abaixo do ligamento inguinal
      ex(707, 35.6), ex(719.5, 27.2), ex(734, 18.3), ex(749.5, 8.9), ex(762, 0.4),             // borda de baixo, junto ao adutor longo
      de(LINHA_PECTINEA, 5, 32.5), de(LINHA_PECTINEA, 1.5, 24), de(LINHA_PECTINEA, 0, 8), de(LINHA_PECTINEA, -0.5, -8),   // linha pectínea do fêmur
      ex(716, -7.8), ex(703, -0.4), ex(689.5, 7.6), ex(678, 14)])]                             // borda de cima, junto ao iliopsoas
  };
  var ligamentoDaPatela = {
    id: 'ligamento-da-patela', side: 'par', z: 1, fibers: null, label: [239.5, 926],
    shapes: [
      /* tendão do quadríceps: nasce no fim do reto femoral, recebe os vastos e chega à base da patela */
      blob([canto(ex(897, -10.65))].concat(
        pela(tendaoLat, [910, 925, 938]),
        [canto(de(BASE_PATELA, -11, 3.6)), de(BASE_PATELA, -8, 2), de(BASE_PATELA, 0, 0.3), de(BASE_PATELA, 8.2, 2), canto(de(BASE_PATELA, 11.5, 3.6))],
        pela(tendaoMed, [938, 925, 910]),
        [canto(ex(897, 6.05)), ex(903.5, 2.85), ex(906, -2.25), ex(903.5, -7.45)])),      // borda de cima em arco: o fim do ventre do reto femoral
      /* ligamento da patela: do ápice da patela à tuberosidade da tíbia */
      blob([canto(de(APICE_PATELA, -6.8, -3.2)), de(APICE_PATELA, -3.3, -0.1), de(APICE_PATELA, 0.1, 1), de(APICE_PATELA, 3.4, -0.1), canto(de(APICE_PATELA, 7, -3.2)),
        de(APICE_PATELA, 6.2, 5), de(APICE_PATELA, 5.2, 14), de(APICE_PATELA, 4, 22.5),
        de(TUB, 3.7, -6), de(TUB, 2.2, -0.5), de(TUB, 0.2, 1.5), de(TUB, -1.8, -0.5), de(TUB, -2.3, -6),
        de(APICE_PATELA, -3.6, 22.5), de(APICE_PATELA, -4.6, 14), de(APICE_PATELA, -5.9, 5)])
    ]
  };

  /* ================= PERNA E PÉ ================= */
  var tibialAnterior = {
    id: 'tibial-anterior', side: 'par', z: 4, fibers: { angle: 86 }, label: [234.5, 1080],
    shapes: [blob([de(TUB, -16.4, 1.5), de(TUB, -10.6, -3.5), de(TUB, -3.1, -0.5)].concat(   // côndilo lateral da tíbia, abaixo do tubérculo de Gerdy
      pela(cristaTibia, [1022, 1030, 1050, Y_PANT, Y_PERNA, 1170], -0.8),          // borda de dentro: junto à crista da tíbia
      [ex(1200, 8), ex(1230, 10.5)],                                               // começo do tendão, no terço de baixo
      [de(MM, -8.8, -27), de(MM, -6.4, -5), de(MM, -4.6, 13), de(MM, -3.6, 27)],   // o tendão cruza a frente do tornozelo para o lado medial
      [de(CUNEIFORME, 0.9, 2)],                                                    // cuneiforme medial e base do 1.º metatarsal
      [de(MM, -7.3, 29), de(MM, -8.6, 13), de(MM, -10.6, -5), de(MM, -13.1, -27), ex(1230, 6.2)],
      pela(tibialLat, [1205, 1195, 1180, 1160, Y_PERNA, 1110, Y_PANT, 1065, 1040, 1025])))]   // borda de fora, junto aos extensores
  };
  var extensores = {
    id: 'extensores-longos-dos-dedos', side: 'par', z: 2, fibers: { angle: 88 }, label: [225.5, 1160],
    shapes: [
      /* extensor longo dos dedos: ventre e feixe de tendões até a frente do tornozelo */
      blob([de(GERDY, -3.3, 16), de(GERDY, -0.1, 12.5), de(GERDY, 3, 16.5)].concat(   // côndilo lateral da tíbia e fíbula, entre o tibial anterior e os fibulares
        pela(tibialLat, [1040, 1065, Y_PANT, 1110, Y_PERNA, 1160], -0.6),          // junto ao tibial anterior
        [ex(1185, -3.5), ex(1215, -3.5), ex(1240, -3.8), ex(1260, -3.3), ex(1278, -2.4), ex(1292, -1.7)],
        [ex(1295.5, -4)],                                                          // frente do tornozelo: o feixe se abre nos quatro tendões
        [ex(1292, -6.5), ex(1278, -8.3), ex(1260, -11.3), ex(1240, -14.8)],
        pela(fibMed, [1215, 1190, 1160, Y_PERNA, 1110, Y_PANT, 1065, 1040, 1028], 0.6))),   // junto aos fibulares
      /* extensor longo do hálux: aparece entre o tibial anterior e o extensor dos dedos, no terço de baixo */
      blob([canto(ex(1170, -2.5)), ex(1185, 0.5), ex(1195, 2.6), ex(1205, 3.4), ex(1215, 3.9), ex(1230, 4.3), ex(1245, 3.9), ex(1260, 3.3), ex(1272, 4.8),
        de(TORNOZELO, 6.6, 0), de(TORNOZELO, 9.1, 17), de(BASE_HALUX, 0.8, -15), de(BASE_HALUX, 1.2, -2), de(BASE_HALUX, 0.2, 0.8),
        de(BASE_HALUX, -0.8, -2), de(BASE_HALUX, -1.6, -15), de(TORNOZELO, 6.3, 17), de(TORNOZELO, 3.4, 0),
        ex(1272, 0.8), ex(1260, -1.3), ex(1245, -2.7), ex(1230, -3), ex(1215, -2.9), ex(1200, -2.9), ex(1185, -2.9)]),
      /* tendões para o 2.º, 3.º, 4.º e 5.º dedos, no dorso do pé */
      fita([ex(1290, -2.3), de(BASE_DEDO2, 4.2, -21), BASE_DEDO2], 1.7),
      fita([ex(1291.5, -3.4), de(BASE_DEDO3, 9.2, -21), BASE_DEDO3], 1.7),
      fita([ex(1291.5, -4.7), de(BASE_DEDO4, 13.8, -20.5), BASE_DEDO4], 1.7),
      fita([ex(1290, -5.9), de(BASE_DEDO5, 16.2, -21), BASE_DEDO5], 1.7)
    ]
  };
  var fibulares = {
    id: 'fibulares', side: 'par', z: 3, fibers: { angle: 88 }, label: [211.5, 1085],
    shapes: [
      /* fibular longo (da cabeça da fíbula) e fibular curto (terço de baixo): os tendões descem para trás do maléolo lateral */
      blob([de(CF, -2.5, 6), de(CF, 0.7, 3.5), de(CF, 4.2, 6.5)].concat(
        pela(fibMed, [1020, 1040, 1065, Y_PANT, 1110, Y_PERNA, 1160, 1190, 1215, 1240]),
        [de(ML, 2.5, -37), de(ML, 1.1, -22), de(ML, -0.9, -11)],                   // some por trás do maléolo lateral
        pela(fibLat, [1278, 1256, 1234, 1215, 1195, 1170, 1145, 1120, 1095, 1070, 1045, 1025]))),
      /* tendão do fibular curto: reaparece abaixo do maléolo e termina na base do 5.º metatarsal */
      fita([de(ML, -2.1, 5.5), de(ML, -3.3, 15), de(Q5, 2.4, -4.5), de(Q5, 0.8, -0.5)], 1.9)
    ]
  };
  var gastrocnemio = {
    id: 'gastrocnemio', side: 'par', z: 1, fibers: { angle: 92 }, label: [273.5, 1090],
    shapes: [
      /* cabeça medial: a borda mais saliente da panturrilha */
      blob([canto(de(GANSO, 11.9, 10))].concat(
        [1040, 1060, Y_PANT, 1108, 1132, 1148].map(function (y) { return med(y, 3); }),
        [med(1157, 4.6)],
        pela(gastroInterno, [1148, 1132, 1108, Y_PANT, 1060, 1040, 1030]))),
      /* cabeça lateral: só a borda, por trás dos fibulares */
      blob([canto(de(CF, -3.8, 10))].concat(
        [1025, 1044, 1070, 1095, 1112].map(function (y) { return lat(y, 3); }),
        [lat(1122, 4.2)],
        pela(fibLat, [1110, 1090, 1070, 1045, 1026], 2)))
    ]
  };
  var soleo = {
    id: 'soleo', side: 'par', z: 0, fibers: { angle: 90 }, label: [264, 1180],
    shapes: [
      /* borda medial: entre a tíbia e o gastrocnêmio e, mais abaixo, sozinho na borda */
      blob([canto(ex(1066, 23.8))].concat(
        pela(gastroInterno, [Y_PANT, 1108, 1132, 1148], 1.5),                      // por baixo da cabeça medial do gastrocnêmio
        [1162, 1175, 1190, 1205, 1218].map(function (y) { return med(y, 3); }),
        [med(1231, 3.3)],
        pela(tibiaMed, [1218, 1190, 1160, Y_PERNA, 1108, Y_PANT], 0.9))),          // junto à borda medial da tíbia
      /* borda lateral: faixa estreita por trás dos fibulares, abaixo do gastrocnêmio */
      blob([canto(lat(1092, 6.5)), lat(1105, 4.6)].concat(
        [1122, 1145, 1166, 1190, 1205].map(function (y) { return lat(y, 3); }),
        [lat(1219, 3.6)],
        pela(fibLat, [1205, 1185, 1165, 1140, 1118, 1100], 2)))
    ]
  };

  geo.add('anterior', [tensor, trato, vastoLateral, retoFemoral, vastoMedial, sartorio, gracil, adutorLongo, pectineo, ligamentoDaPatela,
    tibialAnterior, extensores, fibulares, gastrocnemio, soleo]);
})(window.CinesiAtlas);
