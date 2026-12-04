/* CinesiAtlas · geometria: geo-posterior-inferior · quadril, coxa, perna e pé na vista posterior, camada superficial.
   Desenha 14 estruturas, todas pares (só a metade esquerda da prancha, x <= 300; o espelho é automático):
     quadril: gluteo-maximo, gluteo-medio
     coxa:    biceps-femoral, semitendineo, semimembranaceo, adutor-magno, gracil, vasto-lateral, trato-iliotibial
     perna:   gastrocnemio, soleo, fibulares, tendao-calcaneo, fascia-plantar
   Na vista posterior a metade esquerda da prancha é o lado esquerdo do corpo: a borda lateral (de fora) fica em x menor
   e a medial (de dentro) perto de x = 300.

   COMO OS PONTOS SÃO MARCADOS
     Origens e inserções saem de CA.atlasGeo.landmarks (L), pelo nome. As bordas que acompanham a pele usam o contorno
     da silhueta: lat(y, d) é o ponto a d unidades para dentro da borda lateral no nível y; med(y, d), o mesmo a partir
     da borda medial. As bordas entre vizinhos (sulco entre o bíceps e o semitendíneo, borda do trato, borda dos
     fibulares) são curvas-guia com nome, usadas pelos dois lados, para as peças se encaixarem como numa prancha.
   SOBREPOSIÇÃO (z, de baixo para cima)
     coxa:  adutor-magno 0 < semimembranaceo 1 = vasto-lateral 1 < gracil 2 < semitendineo 3 = biceps-femoral 3
     quadril: gluteo-medio 1 < gluteo-maximo 4 (cobre a origem dos isquiotibiais e o alto do vasto lateral)
     perna: soleo 0 < fibulares 1 < gastrocnemio 2 (as cabeças saem por baixo dos tendões dos isquiotibiais)
     trato-iliotibial, tendao-calcaneo e fascia-plantar ficam na camada do conectivo, por cima dos músculos. */
(function (CA) {
  'use strict';
  var geo = CA.atlasGeo, L = geo.landmarks, G = geo.guides;

  /* ---------- construtores curtos ---------- */
  function blob(pts, smooth) { return { blob: pts, smooth: smooth == null ? 1 : smooth }; }
  function traco(pts, w) { return { pts: pts, w: w || 1, smooth: 1 }; }
  function r(n) { return Math.round(n * 10) / 10; }
  function canto(p) { return [p[0], p[1], 'c']; }

  /* ---------- bordas da pele ----------
     Contorno suavizado da silhueta posterior (a mesma curva que o motor desenha), reduzido a segmentos curtos.
     Serve para medir, em qualquer nível y, onde ficam a borda lateral e a borda medial do membro inferior esquerdo. */
  var PELE = (function () {
    var c = geo.silhueta.posterior, n = c.length, segs = [], i, k;
    function vivo(p) { return p[2] === 'c'; }
    for (i = 0; i < n; i++) {
      var p0 = c[(i - 1 + n) % n], p1 = c[i], p2 = c[(i + 1) % n], p3 = c[(i + 2) % n];
      if (p1[0] > 300 && p2[0] > 300) continue;                      // só a metade esquerda da prancha
      if (Math.max(p1[1], p2[1]) < 540) continue;                    // só da cintura para baixo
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
  /* x dos cruzamentos da pele com o nível y, do lado esquerdo e fora do braço e da mão (x > 150) */
  function cortes(y) {
    var xs = [];
    PELE.forEach(function (s) {
      var a = s[0], b = s[1];
      if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]) {
        var x = a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]);
        if (x > 150 && x <= 300) xs.push(x);
      }
    });
    return xs;
  }
  var VIRILHA_Y = 722;                                               // fim da linha média: abaixo daqui existe borda medial da coxa
  function peleLat(y) { return Math.min.apply(null, cortes(y)); }
  function peleMed(y) { return y <= VIRILHA_Y ? 300 : Math.max.apply(null, cortes(y)); }
  /* ponto a d unidades para dentro da borda lateral (lat) ou da borda medial (med) da pele, no nível y */
  function lat(y, d) { return [r(peleLat(y) + d), y]; }
  function med(y, d) { return [r(peleMed(y) - d), y]; }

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

  /* ---------- pontos de referência usados ---------- */
  var CI = L.cristaIliaca, EIPS = L.eips, TM = L.trocanterMaior, TI = L.tuberIsquiatico, FP = L.fossaPoplitea, CF = L.cabecaDaFibula,
      EL = L.epicondiloLateralDoFemur, EM = L.epicondiloMedialDoFemur, PG = L.pataDeGanso, CAL = L.calcanhar, Q5 = L.baseDoQuintoMetatarso;

  /* ---------- pontos e curvas que este arquivo acrescenta (derivados dos pontos de referência) ---------- */
  /* crista ilíaca vista por trás: da crista (t = 0) até a eips (t = 1), 1 unidade abaixo da linha, que é a fronteira com o dorso */
  function crista(t) { return [r(CI[0] + (EIPS[0] - CI[0]) * t), r(CI[1] + (EIPS[1] - CI[1]) * t + 1)]; }
  /* onde a borda superior do glúteo máximo encontra a crista: uns 5 cm para fora da eips (linha glútea posterior) */
  var GMAX_CRISTA = crista(0.6);
  /* ápice da fossa poplítea: onde o bíceps femoral se afasta do semitendíneo e do semimembranáceo, uns 8 cm acima da interlinha */
  var APICE_FOSSA = [FP[0] + 1, FP[1] - 63];
  /* vértice de baixo da fossa: onde as duas cabeças do gastrocnêmio se encostam */
  var FUNDO_FOSSA = [FP[0] + 0.5, FP[1] + 56];
  /* tubérculo do adutor: no côndilo medial do fêmur, logo acima do epicôndilo medial */
  var TUB_ADUTOR = [EM[0] - 1.5, EM[1] - 11];
  /* pata de ganso vista por trás: os tendões do grácil e do semitendíneo contornam a borda medial da tíbia nesse nível */
  var PATA_POST = [r(peleMed(PG[1]) - 2.8), PG[1]];
  /* inserção do tendão do calcâneo: terço médio da face posterior do calcâneo, pouco acima do ponto do calcanhar */
  var INS_CALCANEO = [CAL[0], CAL[1] - 11];

  /* sulco posterior da coxa: limite entre o bíceps femoral (por fora) e o semitendíneo (por dentro), do túber isquiático ao ápice da fossa */
  var sulco = guia([[TI[0] + 0.5, TI[1] + 1], [251.5, 770], [G.coxaMeio.eixo[0] + 6.7, G.coxaMeio.y], [245, 880], [APICE_FOSSA[0], APICE_FOSSA[1]]]);
  /* borda lateral do bíceps femoral: do túber isquiático, em diagonal, até a cabeça da fíbula (a cabeça curta engrossa o terço de baixo) */
  var bicepsLat = guia([[TI[0] - 4.5, TI[1] + 2], [243, 750], [233.5, 775], [225.8, 800], [G.coxaMeio.eixo[0] - 20.3, G.coxaMeio.y], [217.5, 860],
    [217, 895], [218.5, 925], [218.8, 945], [216.6, 962], [213.6, 980], [CF[0] + 0.7, CF[1] - 12]]);
  /* largura do trato iliotibial visto de costas (unidades), do trocanter ao joelho */
  var larguraTrato = guia([[11, 676], [12.5, 720], [13, 760], [12.5, 800], [10.5, 840], [9, 880], [7.5, 920], [5.8, 950], [3.8, 975]]);
  function tratoMed(y, d) { return [r(peleLat(y) + 3 + larguraTrato(y) + (d || 0)), y]; }
  /* largura dos fibulares vistos de costas (unidades), da cabeça da fíbula ao tornozelo */
  var larguraFib = guia([[5.8, 1030], [7, 1050], [7.3, 1070], [7.5, 1090], [7.3, 1110], [7, 1130], [6.8, 1150], [6.5, 1170], [6.2, 1190], [5.9, 1210], [5.4, 1230], [4.8, 1250]]);
  function fibMed(y, d) { return [r(peleLat(y) + 3 + larguraFib(y) + (d || 0)), y]; }

  /* fim dos ventres do gastrocnêmio = começo do tendão do calcâneo. A mesma linha entra no contorno das duas cabeças e do tendão,
     para encostarem sem vão. O ventre medial desce mais (uns 2,5 cm) que o lateral. */
  var PM = G.pernaMeio.y;
  var FIM_LATERAL = [canto([215, PM - 25]), [219.5, PM - 13], [226.5, PM - 5.5], [234, PM - 10], canto([239.8, PM - 22])];   // de fora para o meio
  var FIM_MEDIAL = [canto([240.6, PM - 22]), [241.8, PM - 13], [245, PM - 1], [251, PM + 11], [258.5, PM + 14.5], [265, PM + 8], [270, PM - 2], canto([273.2, PM - 13])];   // do meio para dentro

  /* ================= QUADRIL ================= */
  var gluteoMedio = {
    id: 'gluteo-medio', side: 'par', z: 1, fibers: { fan: [TM[0] + 1, TM[1] + 2] }, label: [213, 612],
    shapes: [blob([
      [201.3, 566.5],                                                             // crista, junto à pele do flanco
      crista(0), crista(0.2), crista(0.4), GMAX_CRISTA, crista(0.75),             // origem ao longo da crista ilíaca
      [251.5, 622], [247, 640], [236, 656], [222, 669], [208, 678],               // borda posterior, coberta pelo glúteo máximo
      [TM[0] + 6, TM[1] + 2], [TM[0] + 1.5, TM[1] + 6],                           // tendão no trocanter maior
      lat(680, 3), lat(660, 3), lat(640, 3), lat(620, 3), lat(600, 3), lat(582, 3)   // borda lateral, acompanhando a pele
    ])]
  };
  var gluteoMaximo = {
    id: 'gluteo-maximo', side: 'par', z: 4, fibers: { angle: 48 }, label: [250, 690],
    shapes: [blob([
      canto(GMAX_CRISTA), crista(0.8), [EIPS[0] - 0.5, EIPS[1] + 0.5],            // crista ilíaca posterior até a eips
      [272, 630], [280.5, 643.5], [289, 656.5], [295.5, 667],                     // borda do sacro
      [299.2, L.apiceDoSacro[1] + 10], [299.2, L.coccix[1] + 2], [299.2, 700],    // sulco interglúteo (encosta na linha média)
      [296, 711], [287, 720.5], [274, 733.5], [259, 748], [243, 762.5], [227, 776.5], [213, 788.5], [205.5, 795.5],   // borda inferior, em diagonal
      [203.4, 799],                                                               // ponta: fim da inserção no trato iliotibial
      tratoMed(780, -1), tratoMed(760, -1), tratoMed(740, -1), tratoMed(720, -1), tratoMed(700, -1), tratoMed(680, -1),   // inserção no trato
      [199.3, 672],                                                               // acima do trocanter maior
      [203.5, 663], [211.5, 648], [221.5, 629.5], [231.5, 612]                    // borda superior
    ])]
  };

  /* ================= COXA ================= */
  var tratoIliotibial = {
    id: 'trato-iliotibial', side: 'par', z: 1, fibers: null, label: [199.5, 850],
    shapes: [blob([
      lat(669, 6.5),
      lat(676, 3), lat(700, 3), lat(740, 3), lat(780, 3), lat(820, 3), lat(860, 3), lat(900, 3), lat(940, 3), lat(965, 3), lat(982, 2.8),
      canto(lat(993, 3.6)),                                                       // some atrás da borda lateral do joelho, a caminho do tubérculo de Gerdy
      tratoMed(975), tratoMed(950), tratoMed(920), tratoMed(880), tratoMed(840), tratoMed(800), tratoMed(760), tratoMed(720), tratoMed(700), tratoMed(680),
      lat(671, 11)
    ])]
  };
  var vastoLateral = {
    id: 'vasto-lateral', side: 'par', z: 1, fibers: { angle: 72 }, label: [210.5, 850],
    shapes: [blob([
      [196, 700], [209, 703],                                                     // abaixo do trocanter maior, sob o glúteo máximo
      [216.5, 725], [221, 750], [223.5, 775], [223.8, 800]                        // lábio lateral da linha áspera
    ].concat(pela(bicepsLat, [826.5, 860, 895, 925], -0.8), [
      [217.5, 940], [213, 957],                                                   // afila acima do epicôndilo lateral
      lat(950, 3.5), lat(920, 3.5), lat(880, 3.5), lat(840, 3.5), lat(800, 3.5), lat(760, 3.5), lat(725, 3.5), lat(708, 4)
    ]))]
  };
  var adutorMagno = {
    id: 'adutor-magno', side: 'par', z: 0, fibers: { fan: [TI[0], TI[1]] }, label: [276.5, 790],
    shapes: [blob([
      canto([TI[0] + 1, TI[1]]), [272, 714.5], [286, 709.5],                      // ramo do ísquio e do púbis
      [289, 726], med(740, 9.8), med(760, 10), med(800, 10), med(826.5, 9.5), med(860, 9), med(895, 8.3), [272.4, 925], [271, 948],   // borda medial, junto ao grácil
      canto(TUB_ADUTOR),                                                          // tendão no tubérculo do adutor
      [267.5, 948], [262.5, 925], [254, 900], [244, 875],                         // borda do hiato dos adutores
      [235, 850], [228, 826.5], [224.6, 800], [224, 775], [226.5, 750], [234, 733], [246, 723]   // linha áspera e tuberosidade glútea
    ])]
  };
  var semimembranaceo = {
    id: 'semimembranaceo', side: 'par', z: 1, fibers: { angle: 91 }, label: [268.5, 880],
    shapes: [blob([
      [TI[0] - 2.5, TI[1] + 3], [TI[0] + 2.5, TI[1] + 3],                         // tendão largo no túber isquiático
      [262.5, 760], [265, 780], [268.5, 800], [272.5, 826.5], [273.8, 860], [273.2, 895], [272.6, 925], [271.6, 950], [270.8, 968], [269.2, 984], [267.6, 995],   // borda medial
      [265, 1001.5], [261, 1000.5],                                               // face posterior do côndilo medial da tíbia
      [259, 993], [256, 981], [252.2, 966], [248, 950], [244.2, 933],             // parede medial da fossa poplítea
      [APICE_FOSSA[0] + 1.3, APICE_FOSSA[1]],
      [244.4, 890], [247, 860], [248.5, 826.5], [250, 800], [252.5, 760]          // borda lateral, sob o semitendíneo
    ])]
  };
  var gracil = {
    id: 'gracil', side: 'par', z: 2, fibers: { angle: 86 }, label: [283.5, 826.5],
    shapes: [blob([
      [293, 724],                                                                 // sai do púbis, junto à virilha
      med(732, 3), med(745, 3), med(780, 3), med(826.5, 3), med(860, 3), med(900, 3), med(940, 2.8), med(965, 2.8), med(985, 2.8), med(1000, 2.8),   // borda medial
      canto([PATA_POST[0] + 0.2, PATA_POST[1] - 1]),                              // pata de ganso
      med(1000, 5.4), med(985, 5.6), med(965, 5.7), med(940, 6), med(925, 6.6), med(900, 7.6), med(860, 8.5), med(826.5, 9), med(780, 9.5), med(745, 9.3), med(732, 8)
    ])]
  };
  var semitendineo = {
    id: 'semitendineo', side: 'par', z: 3, fibers: { angle: 88 }, label: [255.5, 826.5],
    shapes: [blob([
      [TI[0] + 0.5, TI[1] + 1], [TI[0] + 5.5, TI[1] + 3.5],                       // tendão comum com o bíceps, no túber isquiático
      [264.5, 750], [265.8, 780], [265.8, 805], [264.6, 826.5], [262.5, 860], [259.6, 885], [257.2, 905],   // borda medial do ventre
      [256.6, 920], [257.6, 935], [260.4, 955], [263.8, 975], [267.4, 993], [269.8, 1008],   // tendão longo, por cima do semimembranáceo
      canto([PATA_POST[0] - 2.8, PATA_POST[1] + 4.5]),                            // pata de ganso, atrás e abaixo do grácil
      [265.8, 1008], [263.2, 993], [259.6, 975], [256, 955], [253, 935], [250.4, 918], [247.8, 900]
    ].concat(pela(sulco, [880, 860, 826.5, 800, 770, 745], 0.5)))]
  };
  var bicepsFemoral = {
    id: 'biceps-femoral', side: 'par', z: 3, fibers: { angle: 81 }, label: [231, 850],
    shapes: [blob([
      [TI[0] - 4.5, TI[1] + 1.5], [TI[0] + 0.5, TI[1] + 1]                        // cabeça longa: tendão comum no túber isquiático
    ].concat(pela(sulco, [745, 770, 800, 826.5, 860, 880], -0.5), [
      [APICE_FOSSA[0] - 1.1, APICE_FOSSA[1] - 1],                                 // ápice da fossa poplítea
      [234.8, 930], [228.8, 948], [223.6, 965], [219.6, 980], [215.6, 994],       // tendão: parede lateral da fossa
      [CF[0] + 3.1, CF[1] - 1], canto([CF[0] - 0.5, CF[1] + 3.5]), [CF[0] - 2.7, CF[1] - 4]   // cabeça da fíbula
    ], pela(bicepsLat, [994, 980, 962, 945, 925, 895, 860, 826.5, 800, 775, 750])))],
    lines: [traco([[224.5, 880], [222.8, 915], [221.3, 945]], 1)]                 // limite entre a cabeça longa (tendão) e a cabeça curta
  };

  /* ================= PERNA ================= */
  var soleo = {
    id: 'soleo', side: 'par', z: 0, fibers: { angle: 90 }, label: [222.5, 1195],
    shapes: [blob([
      [CF[0] + 1.2, CF[1] + 5],                                                   // cabeça da fíbula, por trás
      [222, 1017], [236, 1027], [250, 1041], [261, 1056], [268.5, 1072],          // arco tendíneo e linha do sóleo da tíbia
      med(1090, 3.6), med(1110, 3.4), med(1130, 3.4), med(1150, 3.5), med(1170, 3.8), med(1190, 4.4), med(1210, 5.6), med(1230, 7.6),   // borda medial
      [250.5, 1248], [247.6, 1262], [CAL[0], 1270], [235, 1262], [231, 1248],     // as últimas fibras entram no tendão
      [226.5, 1230], [222.8, 1210],
      fibMed(1190, 0.6), fibMed(1170, 0.6), fibMed(1150, 0.6), fibMed(1130, 0.6), fibMed(1110, 0.6), fibMed(1090, 0.6), fibMed(1070, 0.6), fibMed(1050, 0.6), fibMed(1030, 0.6)   // borda lateral, junto aos fibulares
    ])]
  };
  var fibulares = {
    id: 'fibulares', side: 'par', z: 1, fibers: { angle: 93 }, label: [205.5, 1110],
    shapes: [blob([
      [CF[0] - 2, CF[1] + 7],                                                     // logo abaixo da cabeça da fíbula
      fibMed(1030), fibMed(1050), fibMed(1070), fibMed(1090), fibMed(1110), fibMed(1130), fibMed(1150), fibMed(1170), fibMed(1190), fibMed(1210), fibMed(1230), fibMed(1250),
      [222.4, 1268], [222.9, 1284], [222, 1298],                                  // tendões por trás do maléolo lateral
      [219.2, 1309], [215.8, 1318],
      canto([Q5[0] + 3.2, Q5[1] - 1.5]),                                          // base do 5.º metatarso (fibular curto)
      [214.4, 1316], [216.4, 1306], [218, 1297], [218.4, 1284], [218, 1268],
      lat(1250, 3.3), lat(1230, 3.2), lat(1210, 3), lat(1190, 3), lat(1170, 3), lat(1150, 3), lat(1130, 3), lat(1110, 3), lat(1090, 3), lat(1070, 3), lat(1050, 3), lat(1030, 3), lat(1018, 3.2)
    ])]
  };
  var gastrocnemio = {
    id: 'gastrocnemio', side: 'par', z: 2, fibers: { angle: 90 }, label: [257, 1080],
    shapes: [
      /* cabeça lateral: do côndilo lateral do fêmur, por dentro do tendão do bíceps */
      blob([
        [EL[0] + 3, EL[1] - 16], [220, 955.5], [225.5, 960],                      // origem acima do côndilo lateral
        [226, 966], [229, 982], [233.4, 1000], [237.6, 1018],                     // parede de baixo da fossa poplítea
        [FUNDO_FOSSA[0] - 0.4, FUNDO_FOSSA[1]], [239.8, 1060], [239.8, 1090]      // sulco entre as duas cabeças
      ].concat(FIM_LATERAL.slice().reverse(), [
        [213, 1090], [213, 1070], [214, 1050], [215, 1030], [214.6, 1012], [213.4, 995], [212.6, 975]   // borda lateral
      ])),
      /* cabeça medial: maior e mais baixa, do côndilo medial do fêmur, por baixo do semimembranáceo */
      blob([
        [EM[0] - 14, EM[1] - 17], [264, 955], [269.4, 958.5],                     // origem acima do côndilo medial
        [270.4, 975], [270.5, 995], [270.4, 1012], [271.3, 1030], [273.3, 1050], [275.8, 1070], [276.8, 1090], [275.6, 1108]   // borda medial
      ].concat(FIM_MEDIAL.slice().reverse(), [
        [240.6, 1090], [240.6, 1060], [FUNDO_FOSSA[0] + 0.4, FUNDO_FOSSA[1]],     // sulco entre as duas cabeças
        [242.4, 1020], [245.5, 1003], [249.4, 985], [252.6, 970], [255, 958.5]    // parede de baixo da fossa poplítea
      ]))
    ]
  };
  var tendaoCalcaneo = {
    id: 'tendao-calcaneo', side: 'par', z: 1, fibers: null, label: [CAL[0], 1250],
    shapes: [blob(FIM_LATERAL.concat(FIM_MEDIAL, [
      [270.3, 1140], [266.3, 1158], [261.8, 1176], [257, 1194], [252.4, 1212], [248.8, 1228],   // aponeurose, afinando
      [CAL[0] + 5.7, 1240], [CAL[0] + 5.9, 1258], [CAL[0] + 7, 1278],             // parte mais estreita, acima do tornozelo
      [250.4, 1297], [252.6, 1312],                                               // alarga na inserção
      [252, INS_CALCANEO[1] - 9], [247.5, INS_CALCANEO[1] - 2], INS_CALCANEO, [235, INS_CALCANEO[1] - 2], [230.4, INS_CALCANEO[1] - 9],
      [229.8, 1312], [232, 1297],
      [CAL[0] - 7, 1278], [CAL[0] - 5.6, 1258], [CAL[0] - 5.8, 1240],
      [233.9, 1228], [231, 1210], [227.6, 1190], [224, 1170], [220.6, 1150], [217.6, 1130]
    ]))]
  };
  var fasciaPlantar = {
    id: 'fascia-plantar', side: 'par', z: 1, fibers: null, label: [CAL[0], CAL[1] + 10.5],
    shapes: [blob([
      [CAL[0] - 14.7, CAL[1] + 9], [233, CAL[1] + 7], [CAL[0], CAL[1] + 6.5], [249, CAL[1] + 7], [CAL[0] + 12.8, CAL[1] + 8.6],
      [CAL[0] + 13.6, CAL[1] + 11], [250, CAL[1] + 13.4], [CAL[0], CAL[1] + 14], [232, CAL[1] + 13.6], [CAL[0] - 15, CAL[1] + 11.6]
    ])]
  };

  geo.add('posterior', [
    adutorMagno, semimembranaceo, vastoLateral, gracil, semitendineo, bicepsFemoral, gluteoMedio, gluteoMaximo,
    soleo, fibulares, gastrocnemio,
    tratoIliotibial, tendaoCalcaneo, fasciaPlantar
  ]);
})(window.CinesiAtlas);
