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
     perna: soleo 0 < fibulares 1 < gastrocnemio 2 (as cabeças saem por baixo dos tendões dos isquiotibiais, que têm z maior)
     coxa:  adutor-magno 1 < semimembranaceo 3 = vasto-lateral 3 < gracil 4 < semitendineo 5 = biceps-femoral 5
     quadril: gluteo-medio 3 < gluteo-maximo 6 (cobre a origem dos isquiotibiais e o alto do vasto lateral)
     trato-iliotibial, tendao-calcaneo e fascia-plantar ficam na camada do conectivo, por cima dos músculos. */
(function (CA) {
  'use strict';
  var geo = CA.atlasGeo, L = geo.landmarks, G = geo.guides;

  /* ---------- construtores curtos ---------- */
  function r(n) { return Math.round(n * 10) / 10; }
  function ponto(p) { return p[2] ? [r(p[0]), r(p[1]), p[2]] : [r(p[0]), r(p[1])]; }      // todo ponto fica com uma casa decimal
  function blob(pts, smooth) { return { blob: pts.map(ponto), smooth: smooth == null ? 1 : smooth }; }
  function traco(pts, w) { return { pts: pts.map(ponto), w: w || 1, smooth: 1 }; }
  function canto(p) { return [p[0], p[1], 'c']; }
  /* fita fina (tendão) ao longo de uma linha central [[x, y], ...], com largura w */
  function fita(c, w) {
    var a = [], b = [], i, p, q, dx, dy, n, h = w / 2, u = c.length - 1;
    for (i = 0; i <= u; i++) {
      p = c[Math.max(0, i - 1)]; q = c[Math.min(u, i + 1)];
      dx = q[0] - p[0]; dy = q[1] - p[1]; n = Math.sqrt(dx * dx + dy * dy) || 1;
      a.push([r(c[i][0] + dy / n * h), r(c[i][1] - dx / n * h)]);
      b.push([r(c[i][0] - dy / n * h), r(c[i][1] + dx / n * h)]);
    }
    return { blob: a.concat(b.reverse()), smooth: 0.8 };
  }
  /* Direção das fibras, em graus, da origem (de) para a inserção (para), como o motor a desenha: é o ângulo da reta na
     prancha, com y para baixo (0 = horizontal, 90 = vertical; entre 0 e 90 a fibra desce para a direita, isto é, para a
     linha média; entre 90 e 180 desce para a esquerda, para fora). Vale para a metade esquerda; o espelho inverte sozinho. */
  function fibra(de, para) { var a = Math.atan2(para[1] - de[1], para[0] - de[0]) * 180 / Math.PI; if (a < 0) a += 180; if (a >= 180) a -= 180; return r(a); }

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
  /* onde a borda superior do glúteo máximo encontra a crista: uns 4 cm para fora da eips (linha glútea posterior) */
  var GMAX_CRISTA = crista(0.66);
  /* fibras do glúteo máximo: do meio da origem (borda do sacro, pouco acima do ápice) ao meio da inserção no trato iliotibial */
  var GMAX_ORIGEM = [L.apiceDoSacro[0] - 14, L.apiceDoSacro[1] - 18];
  /* ápice da fossa poplítea: onde o bíceps femoral se afasta do semitendíneo e do semimembranáceo, uns 7 cm acima da interlinha */
  var APICE_FOSSA = [FP[0] + 1, FP[1] - 55];
  /* vértice de baixo da fossa: onde as duas cabeças do gastrocnêmio se encostam */
  var FUNDO_FOSSA = [FP[0] + 0.5, FP[1] + 50];
  /* tubérculo do adutor: no côndilo medial do fêmur, logo acima do epicôndilo medial */
  var TUB_ADUTOR = [EM[0] - 1.5, EM[1] - 11];
  /* pata de ganso vista por trás: os tendões do grácil e do semitendíneo contornam a borda medial da tíbia nesse nível */
  var PATA_POST = [r(peleMed(PG[1]) - 2.8), PG[1]];
  /* borda de baixo da inserção do tendão do calcâneo: terço médio da face posterior do calcâneo, pouco acima do ponto do calcanhar */
  var INS_CALCANEO = [CAL[0], CAL[1] - 8];

  /* sulco posterior da coxa: limite entre o bíceps femoral (por fora) e o semitendíneo (por dentro), do túber isquiático ao ápice da fossa */
  var sulco = guia([[TI[0] + 0.5, TI[1] + 1], [250.5, 770], [G.coxaMeio.eixo[0] + 4.7, G.coxaMeio.y], [243.4, 880], [APICE_FOSSA[0], APICE_FOSSA[1]]]);
  /* borda lateral do bíceps femoral: do túber isquiático, em diagonal, até a cabeça da fíbula (a cabeça curta engrossa o terço de baixo) */
  var bicepsLat = guia([[TI[0] - 4.5, TI[1] + 2], [243, 750], [233.5, 775], [225.8, 800], [G.coxaMeio.eixo[0] - 20.3, G.coxaMeio.y], [217.5, 860],
    [217, 895], [218.5, 925], [218.8, 945], [216.6, 962], [213.6, 980], [CF[0] + 0.7, CF[1] - 12]]);
  /* largura do trato iliotibial visto de costas (unidades), do trocanter ao joelho */
  var larguraTrato = guia([[11, 676], [12.5, 720], [13, 760], [12.5, 800], [10.5, 840], [9, 880], [7.5, 920], [5.8, 950], [3.8, 975]]);
  function tratoMed(y, d) { return [r(peleLat(y) + 3 + larguraTrato(y) + (d || 0)), y]; }
  var GMAX_INSERCAO = tratoMed(742);
  /* largura dos fibulares vistos de costas (unidades), da cabeça da fíbula ao tornozelo */
  var larguraFib = guia([[5.8, 1030], [7, 1050], [7.3, 1070], [7.5, 1090], [7.3, 1110], [7, 1130], [6.8, 1150], [6.5, 1170], [6.2, 1190], [5.9, 1210], [5.4, 1230], [4.8, 1250]]);
  function fibMed(y, d) { return [r(peleLat(y) + 3 + larguraFib(y) + (d || 0)), y]; }

  /* fim dos ventres do gastrocnêmio = começo do tendão do calcâneo. A mesma linha entra no contorno das duas cabeças e do tendão,
     para encostarem sem vão. O ventre medial desce mais (uns 2,5 cm) que o lateral. */
  var PM = G.pernaMeio.y;
  var FIM_LATERAL = [canto([216.4, PM - 25]), [220.6, PM - 13], [227, PM - 5.5], [234, PM - 10], canto([239.8, PM - 22])];   // de fora para o meio
  var FIM_MEDIAL = [canto([240.6, PM - 22]), [241.8, PM - 13], [245, PM - 1], [251, PM + 11], [258.5, PM + 14.5], [265, PM + 8], [270, PM - 2], canto([273.2, PM - 13])];   // do meio para dentro

  /* ================= QUADRIL ================= */
  var gluteoMedio = {
    id: 'gluteo-medio', side: 'par', z: 3, fibers: { fan: [TM[0] + 1, TM[1] + 2] }, label: [213, 612],
    shapes: [blob([
      [CI[0] - 1.8, CI[1] + 3.2], [CI[0] + 1.8, CI[1] + 2.6],                     // crista, junto à pele do flanco
      crista(0.12), crista(0.3), crista(0.48), canto(GMAX_CRISTA),                // origem ao longo da crista ilíaca
      [247.5, 612], [248, 630], [241, 648], [228, 663], [212, 676],               // borda posterior (linha glútea posterior), coberta pelo glúteo máximo
      [TM[0] + 6, TM[1] + 2], [TM[0] + 1.5, TM[1] + 6],                           // tendão no trocanter maior
      lat(680, 3), lat(660, 3), lat(640, 3), lat(620, 3), lat(600, 3), lat(584, 3), lat(573, 3.2)   // borda lateral, acompanhando a pele
    ])]
  };
  var gluteoMaximo = {
    id: 'gluteo-maximo', side: 'par', z: 6, fibers: { angle: fibra(GMAX_ORIGEM, GMAX_INSERCAO) }, label: [250, 690],
    shapes: [blob([
      canto(GMAX_CRISTA), crista(0.83), [EIPS[0] - 0.5, EIPS[1] + 0.5],           // crista ilíaca posterior até a eips
      [272, 630], [280.5, 643.5], [289, 656.5], [295.5, 667],                     // borda do sacro
      [299.2, L.apiceDoSacro[1] + 10], [299.2, L.coccix[1] + 2], [299.2, 700],    // sulco interglúteo (encosta na linha média)
      /* borda inferior: em diagonal e levemente abaulada para baixo (a massa do glúteo não acaba em linha reta) */
      [296, 711], [288.4, 722], [277.1, 736.8], [263.1, 752.4], [247.1, 766.9], [230.1, 779.8], [214.4, 790], [205.5, 795.5],
      [203.4, 799],                                                               // ponta: fim da inserção no trato iliotibial
      tratoMed(780, -1), tratoMed(760, -1), tratoMed(740, -1), tratoMed(720, -1), tratoMed(700, -1), tratoMed(680, -1),   // inserção no trato
      [199.3, 672],                                                               // acima do trocanter maior
      [203.6, 662.2], [210.8, 646.4], [221.6, 628.4], [233.4, 612.4]              // borda superior, levemente abaulada para cima
    ])]
  };

  /* ================= COXA ================= */
  var tratoIliotibial = {
    id: 'trato-iliotibial', side: 'par', z: 1, fibers: null, label: [199.5, 850],
    shapes: [blob([
      [CI[0] - 1.4, CI[1] + 4.5],                                                 // tubérculo ilíaco: de costas, um filete na borda lateral, por cima do glúteo médio
      lat(580, 2.8), lat(610, 2.8), lat(645, 3), lat(676, 3), lat(700, 3), lat(740, 3), lat(780, 3), lat(820, 3), lat(860, 3), lat(900, 3), lat(940, 3), lat(965, 3), lat(982, 2.8),
      canto(lat(993, 3.6)),                                                       // some atrás da borda lateral do joelho, a caminho do tubérculo de Gerdy
      tratoMed(975), tratoMed(950), tratoMed(920), tratoMed(880), tratoMed(840), tratoMed(800), tratoMed(760), tratoMed(720), tratoMed(700), tratoMed(680),
      lat(664, 10.6), lat(645, 7.6), lat(625, 6), lat(600, 5), lat(580, 4.6)
    ])]
  };
  var vastoLateral = {
    id: 'vasto-lateral', side: 'par', z: 3, fibers: { angle: fibra([223.8, 800], lat(880, 3.5)) }, label: [210.5, 850],
    shapes: [blob([
      [196, 700], [209, 703],                                                     // abaixo do trocanter maior, sob o glúteo máximo
      [216.5, 725], [221, 750], [223.5, 775], [223.8, 800]                        // lábio lateral da linha áspera
    ].concat(pela(bicepsLat, [826.5, 860, 895, 925], -0.8), [
      [217.5, 940], [213, 957],                                                   // afila acima do epicôndilo lateral
      lat(950, 3.5), lat(920, 3.5), lat(880, 3.5), lat(840, 3.5), lat(800, 3.5), lat(760, 3.5), lat(725, 3.5), lat(708, 4)
    ]))]
  };
  var adutorMagno = {
    id: 'adutor-magno', side: 'par', z: 1, fibers: { fan: [TI[0], TI[1]] }, label: [276.5, 790],
    shapes: [blob([
      canto([TI[0] + 1, TI[1]]), [272, 714.5], [286, 709.5],                      // ramo do ísquio e do púbis
      [289, 726], med(740, 9.8), med(760, 10), med(800, 10), med(826.5, 9.5), med(860, 9), med(895, 8.3), [272.4, 925], [271, 948],   // borda medial, junto ao grácil
      canto(TUB_ADUTOR),                                                          // tendão no tubérculo do adutor
      [267.5, 948], [262.5, 925], [254, 900], [244, 875],                         // borda do hiato dos adutores
      [235, 850], [227, 826.5], [222, 800], [222, 772], [226.5, 750], [234, 733], [246, 723]   // linha áspera e tuberosidade glútea
    ])]
  };
  var semimembranaceo = {
    id: 'semimembranaceo', side: 'par', z: 3, fibers: { angle: fibra([TI[0], TI[1] + 3], [263, 1001]) }, label: [268.5, 880],
    shapes: [blob([
      [TI[0] - 2.5, TI[1] + 3], [TI[0] + 2.5, TI[1] + 3],                         // tendão largo no túber isquiático
      [262.5, 760], [265, 780], [268.5, 800], [272.5, 826.5], [273.8, 860], [273.2, 895], [272.6, 925], [271.6, 950], [270.8, 968], [269.2, 984], [267.6, 995],   // borda medial
      [265, 1001.5], [261, 1000.5],                                               // face posterior do côndilo medial da tíbia
      [259, 993], [256.2, 981], [252.6, 967], [248.6, 953], [244.6, 938],         // parede medial da fossa poplítea
      [APICE_FOSSA[0] + 1.3, APICE_FOSSA[1]],
      [r(sulco(895) + 0.5), 895], [r(sulco(865) + 1), 865], [247.5, 826.5], [250, 800], [252.5, 760]   // borda lateral, sob o semitendíneo
    ])]
  };
  var gracil = {
    id: 'gracil', side: 'par', z: 4, fibers: { angle: fibra([293, 724], PATA_POST) }, label: [283.5, 826.5],
    shapes: [blob([
      [293, 724],                                                                 // sai do púbis, junto à virilha
      med(732, 3), med(745, 3), med(780, 3), med(826.5, 3), med(860, 3), med(900, 3), med(940, 2.8), med(965, 2.8), med(985, 2.8), med(1000, 2.8),   // borda medial
      canto([PATA_POST[0] + 0.2, PATA_POST[1] - 1]),                              // pata de ganso
      med(1000, 5.4), med(985, 5.6), med(965, 5.7), med(940, 6), med(925, 6.6), med(900, 7.6), med(860, 8.5), med(826.5, 9), med(780, 9.5), med(745, 9.3), med(732, 8)
    ])]
  };
  var semitendineo = {
    id: 'semitendineo', side: 'par', z: 5, fibers: { angle: fibra([TI[0] + 3, TI[1] + 2], [252.5, 900]) }, label: [255.5, 826.5],
    shapes: [blob([
      [TI[0] + 0.5, TI[1] + 1], [TI[0] + 5.5, TI[1] + 3.5],                       // tendão comum com o bíceps, no túber isquiático
      [264.5, 750], [265.8, 780], [265.8, 805], [264.6, 826.5], [262.5, 860], [259.6, 885], [257.2, 905],   // borda medial do ventre
      canto([253.6, 922]),                                                        // o ventre acaba no terço de baixo da coxa
      [247.8, 900]
    ].concat(pela(sulco, [880, 860, 826.5, 800, 770, 745], 0.5)))],
    /* tendão longo, por cima do semimembranáceo, até a pata de ganso (atrás e abaixo do grácil) */
    tendons: [blob([
      [255.6, 911], [256.6, 920], [257.6, 935], [260.4, 955], [263.8, 975], [267.4, 993], [269.8, 1008],
      canto([PATA_POST[0] - 2.8, PATA_POST[1] + 4.5]),
      [265.8, 1008], [263.2, 993], [259.6, 975], [256, 955], [253, 935], [251, 921], [251.8, 911]
    ])]
  };
  var bicepsFemoral = {
    id: 'biceps-femoral', side: 'par', z: 5, fibers: { angle: fibra([TI[0] - 2, TI[1] + 1.5], CF) }, label: [231, 850],
    shapes: [blob([
      [TI[0] - 4.5, TI[1] + 1.5], [TI[0] + 0.5, TI[1] + 1]                        // cabeça longa: tendão comum no túber isquiático
    ].concat(pela(sulco, [745, 770, 800, 826.5, 860, 880], -0.5), [
      [APICE_FOSSA[0] - 1.1, APICE_FOSSA[1] - 1],                                 // ápice da fossa poplítea
      [236, 936], [231.6, 947],                                                   // parede lateral da fossa
      canto([r((226.6 + bicepsLat(962)) / 2), 964])                               // o ventre acaba acima do joelho
    ], pela(bicepsLat, [945, 925, 895, 860, 826.5, 800, 775, 750])))],
    /* tendão: desce pela parede lateral da fossa até a cabeça da fíbula */
    tendons: [fita([[r((231.4 + bicepsLat(948)) / 2), 948], [r((226.2 + bicepsLat(963)) / 2), 963], [r((220.6 + bicepsLat(981)) / 2), 981],
      [r((216.2 + bicepsLat(994)) / 2), 994], [CF[0] + 0.4, CF[1] + 1]], 4.2)],
    lines: [traco([[218.2, 872], [221.6, 900], [222.6, 928], [220.6, 952], [216.8, 970]], 1)]                 // limite entre a cabeça longa (tendão) e a cabeça curta
  };

  /* ================= PERNA ================= */
  var soleo = {
    id: 'soleo', side: 'par', z: 0, fibers: { angle: 90 }, label: [222.5, 1195],
    shapes: [blob([
      [CF[0] + 4.4, CF[1] + 6],                                                   // cabeça da fíbula, por trás (sob a cabeça lateral do gastrocnêmio)
      [224, 1017], [236, 1027], [250, 1041], [261, 1056], [269, 1072],            // arco tendíneo e linha do sóleo da tíbia
      med(1090, 4.8), med(1110, 3.4), med(1130, 3.4), med(1150, 3.5), med(1170, 3.8), med(1190, 4.4), med(1210, 5.6), med(1230, 7.6),   // borda medial
      [250.5, 1248], [247.6, 1262], [CAL[0], 1270], [235, 1262], [231, 1248],     // as últimas fibras entram no tendão
      [226.5, 1230], [222.8, 1210],
      fibMed(1190, 0.6), fibMed(1170, 0.6), fibMed(1150, 0.6), fibMed(1130, 0.6), fibMed(1110, 0.6), fibMed(1090, 0.6), fibMed(1070, 0.6), fibMed(1050, 0.8), fibMed(1030, 3)   // borda lateral, junto aos fibulares
    ])]
  };
  var fibulares = {
    id: 'fibulares', side: 'par', z: 1, fibers: { angle: fibra([CF[0] - 2, CF[1] + 7], [L.maleoloLateral[0] + 2.5, L.maleoloLateral[1] - 13]) }, label: [205.5, 1110],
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
        [EL[0] + 7.7, EL[1] - 11], [220.6, 958.5], [223.5, 964],                  // origem acima do côndilo lateral, sob o tendão do bíceps
        [226.8, 975], [230.2, 988], [234.2, 1001], [237.8, 1014],                 // parede de baixo da fossa poplítea
        [FUNDO_FOSSA[0] - 0.4, FUNDO_FOSSA[1]], [239.8, 1060], [239.8, 1090]      // sulco entre as duas cabeças
      ].concat(FIM_LATERAL.slice().reverse(), [
        [214.8, 1090], [214.4, 1070], [213, 1050], [211, 1030], [213, 1012], [215, 994], [216.6, 977]   // borda lateral
      ])),
      /* cabeça medial: maior e mais baixa, do côndilo medial do fêmur, por baixo do semimembranáceo */
      blob([
        [EM[0] - 14, EM[1] - 17], [262.5, 955.5], [266, 958.5],                   // origem acima do côndilo medial, sob o semimembranáceo
        [266.8, 975], [266.6, 995], [268.2, 1012], [271.3, 1030], [273.3, 1050], [275.8, 1070], [276.8, 1090], [275.6, 1108]   // borda medial
      ].concat(FIM_MEDIAL.slice().reverse(), [
        [240.6, 1090], [240.6, 1060], [FUNDO_FOSSA[0] + 0.4, FUNDO_FOSSA[1]],     // sulco entre as duas cabeças
        [242.4, 1015], [245.4, 1001], [249.2, 986], [252.8, 972], [255, 959]      // parede de baixo da fossa poplítea
      ]))
    ]
  };
  var tendaoCalcaneo = {
    id: 'tendao-calcaneo', side: 'par', z: 1, fibers: null, label: [CAL[0], 1250],
    shapes: [blob(FIM_LATERAL.concat(FIM_MEDIAL, [
      [270.3, 1140], [266.3, 1158], [261.8, 1176], [257, 1194], [252.4, 1212], [248.8, 1228],   // aponeurose, afinando
      [CAL[0] + 5.7, 1240], [CAL[0] + 5.9, 1258], [CAL[0] + 7, 1278],             // parte mais estreita, acima do tornozelo (como nos traços da pele do geo-base)
      [CAL[0] + 8.2, 1292], [CAL[0] + 9.8, 1305], [CAL[0] + 11.4, 1317],          // alarga para a tuberosidade do calcâneo
      [CAL[0] + 12, INS_CALCANEO[1] - 7], [CAL[0] + 9.6, INS_CALCANEO[1] - 1.6], [CAL[0] + 4.6, INS_CALCANEO[1] + 0.2], [CAL[0], INS_CALCANEO[1] + 0.6],
      [CAL[0] - 4.6, INS_CALCANEO[1] + 0.2], [CAL[0] - 9.6, INS_CALCANEO[1] - 1.6], [CAL[0] - 12, INS_CALCANEO[1] - 7],
      [CAL[0] - 11.4, 1317], [CAL[0] - 9.8, 1305], [CAL[0] - 8.2, 1292],
      [CAL[0] - 7, 1278], [CAL[0] - 5.6, 1258], [CAL[0] - 5.8, 1240],
      [233.9, 1228], [231, 1210], [227.6, 1190], [224, 1170], [220.6, 1150], [217.6, 1130]
    ]))]
  };
  var fasciaPlantar = {
    id: 'fascia-plantar', side: 'par', z: 1, fibers: null, label: [CAL[0], CAL[1] + 10.5],
    shapes: [blob([
      [CAL[0] + 14.2, CAL[1] + 8.8], [CAL[0] + 9, CAL[1] + 6.6], [CAL[0] + 1, CAL[1] + 6.2], [CAL[0] - 7, CAL[1] + 7.2], [CAL[0] - 13, CAL[1] + 8.8],   // por baixo da tuberosidade do calcâneo
      canto([CAL[0] - 16.4, CAL[1] + 11.2]),                                      // afila para a frente (o antepé aparece por fora do calcanhar)
      [CAL[0] - 12, CAL[1] + 13.4], [CAL[0] - 5, CAL[1] + 14.3], [CAL[0] + 3, CAL[1] + 14.5], [CAL[0] + 10, CAL[1] + 13.6], [CAL[0] + 14, CAL[1] + 11.4]   // junto ao chão
    ])]
  };

  geo.add('posterior', [
    adutorMagno, semimembranaceo, vastoLateral, gracil, semitendineo, bicepsFemoral, gluteoMedio, gluteoMaximo,
    soleo, fibulares, gastrocnemio,
    tratoIliotibial, tendaoCalcaneo, fasciaPlantar
  ]);
})(window.CinesiAtlas);
