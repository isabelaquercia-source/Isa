/* CinesiAtlas · geometria: geo-base (PROPOSTA A) · silhueta do corpo (pele) nas duas vistas e pontos de referência.
   Tudo o que os outros arquivos de geometria desenham se apoia aqui: use CA.atlasGeo.landmarks e CA.atlasGeo.guides.

   CONSTRUÇÃO (clássica, por proporção): grade de 8 cabeças -> esqueleto (pontos de referência) -> contorno.
     Altura: vértex em y = 45, planta dos pés em y = 1355 (1310 unidades). Cabeça (vértex ao queixo) = 164 = 1/8 da altura.
     Linhas da grade (a cada 163,75): 45, 208.8, 372.5, 536.3, 700, 863.8, 1027.5, 1191.3, 1355
       0 vértex · 1 queixo · 2 mamilos (386, um pouco abaixo da linha) · 3 cintura e umbigo (530 e 556) · 4 sínfise púbica (698; a virilha fecha em 722)
       5 meio da coxa e ponta dos dedos da mão (827) · 6 logo abaixo do joelho (interlinha em 982 = 28,5% da altura) · 7 meio da perna · 8 planta dos pés
     Larguras (unidades): crânio 117 (134 com as orelhas) · pescoço 74 · biacromial 264 (2,26 crânios) · ombros, de deltoide a deltoide em y = 320, 335 (2,05 cabeças de altura)
       tórax logo abaixo da axila 237 · cintura 198 · quadril nos trocânteres 232 · coxa 111 (alta) e 98 (meio) · joelho 73 · panturrilha 83 · tornozelo 46
       braço 58 · cotovelo 53 · antebraço 58 · punho 39 (larguras perpendiculares ao eixo) · mão 135 de comprimento · pé 73 de largura
     Membro superior: braço abduzido 15 graus (ombro -> cotovelo), antebraço a 10,5 graus e eixo da palma a 4,5 graus da vertical; antebraço supinado
       (palma para a frente na vista anterior, polegar para fora). O punho (y = 695.2) fica na altura do trocânter maior (y = 684).
     Membro inferior: quadril, joelho e tornozelo quase na mesma vertical (pés afastados na largura do quadril), pés rodados uns 10 graus para fora.

   A silhueta é UMA forma só ('meio'), montada a partir da metade esquerda da prancha (x < 300) e do seu espelho, do topo da cabeça [300, 44.4] à virilha [300, 722]
   (a pele passa 0,6 acima do ponto vertex, para que ele fique dentro do contorno).
   As duas vistas usam o mesmo contorno; só muda a base do pé (dedos na vista anterior; calcanhar, na frente do hálux e do 2.º dedo, na posterior).
   Vista anterior: o lado esquerdo da prancha é o lado direito do corpo. Vista posterior: é o lado esquerdo do corpo. */
(function (CA) {
  'use strict';
  var geo = CA.atlasGeo;

  /* Pontos de referência. Coordenadas do lado ESQUERDO da prancha (x < 300) e da linha média; o espelho de um ponto [x, y] é [600 - x, y].
     Todos ficam dentro da silhueta. Os pontos do dorso (protuberanciaOccipital, c7, t12, l5, apiceDoSacro, espinhaDaEscapula, anguloInferiorDaEscapula,
     olecrano, eips, tuberIsquiatico, pregaGlutea, fossaPoplitea, calcanhar) valem para a vista posterior; os demais servem às duas vistas. */
  geo.landmarks = {
    /* linha média */
    vertex: [300, 45], queixo: [300, 209], incisuraJugular: [300, 270], processoXifoide: [300, 415], umbigo: [300, 556],
    sinfisePubica: [300, 698], protuberanciaOccipital: [300, 156], c7: [300, 236], t12: [300, 456], l5: [300, 584], apiceDoSacro: [300, 668],
    /* lado esquerdo da prancha */
    processoMastoide: [252, 168], acromio: [168, 273], ombro: [177, 292], axila: [192, 372], mamilo: [237, 386],
    anguloInferiorDaEscapula: [241.5, 377], espinhaDaEscapula: [256, 293], cotovelo: [118.5, 510.3], epicondiloMedial: [140.3, 510.3],
    epicondiloLateral: [100.9, 498.6], olecrano: [122.3, 507.8], punho: [84.2, 695.2], baseDoPolegar: [66.4, 705.8],
    pontaDoDedoMedio: [65.4, 826.7], rebordoCostal: [209, 508], cristaIliaca: [204, 564], eias: [216, 622], eips: [265, 618],
    trocanterMaior: [191, 684], quadril: [241, 671], tuberIsquiatico: [257, 720], pregaGlutea: [242, 750], joelho: [244, 982],
    patela: [243.5, 961], fossaPoplitea: [244, 978], cabecaDaFibula: [214, 1006], tuberosidadeDaTibia: [246, 1012],
    tornozelo: [246.5, 1288], maleoloMedial: [268.5, 1285], maleoloLateral: [225, 1297], calcanhar: [249, 1342], pontaDoPe: [236, 1353],
    /* extras da linha média */
    glabela: [300, 119], anguloDoEsterno: [300, 303], t7: [300, 364], l3: [300, 540], coccix: [300, 690],
    /* extras do lado esquerdo da prancha */
    anguloDaMandibula: [254.5, 186], articulacaoEsternoclavicular: [287, 274], processoCoracoide: [195, 288],
    tuberculoMaiorDoUmero: [160, 288], tuberosidadeDeltoidea: [136.2, 398], cabecaDoRadio: [104.4, 515.3], estiloideDoRadio: [71.5, 689.9],
    estiloideDaUlna: [98.9, 693.1], cabecaDoTerceiroMetacarpo: [72.3, 757.4], pontaDoPolegar: [27.3, 765.7],
    pontaDoDedoMinimo: [103.9, 804.8], eiai: [223, 647], tuberculoPubico: [284, 697], trocanterMenor: [262, 713],
    epicondiloLateralDoFemur: [214, 974], epicondiloMedialDoFemur: [276, 974], tuberculoDeGerdy: [224, 1002], pataDeGanso: [264, 1016],
    baseDoQuintoMetatarso: [217, 1325], cabecaDoPrimeiroMetatarso: [261, 1338]
  };

  /* Guias de largura, medidas no contorno (lado esquerdo da prancha; espelhe com 600 - x).
     Membros: nível horizontal y, com a borda lateral (xLateral, de fora) e a medial (xMedial, de dentro).
       No braço e no antebraço, que são inclinados, 'eixo' é o ponto do eixo nesse nível e 'largura' é a largura perpendicular ao eixo.
     Tronco: nível y e a borda do corpo em x (a meia-largura é 300 - x). */
  geo.guides = {
    bracoMeio: { y: 401.1, xLateral: 118.6, xMedial: 179.1, largura: 58, eixo: [147.8, 401.1] },
    antebracoMeio: { y: 602.7, xLateral: 76.8, xMedial: 127.1, largura: 49.4, eixo: [101.4, 602.7] },
    coxaMeio: { y: 826, xLateral: 192, xMedial: 290.1 },
    pernaMeio: { y: 1135, xLateral: 203.5, xMedial: 277.4 },
    cintura: { y: 530, x: 201 },
    torax: { y: 400, x: 181.3 },
    /* extras */
    pescoco: { y: 215, x: 263.1 },
    ombros: { y: 316, x: 133.6 },
    quadril: { y: 686, x: 183.8 },
    cotovelo: { y: 510.3, xLateral: 91.6, xMedial: 146.5, largura: 53.2, eixo: [118.5, 510.3] },
    antebracoLargo: { y: 551, xLateral: 81.2, xMedial: 140, largura: 58, eixo: [111, 551] },
    punho: { y: 695.2, xLateral: 64.7, xMedial: 103.3, largura: 38.5, eixo: [84.2, 695.2] },
    coxaAlta: { y: 745, xLateral: 186, xMedial: 297.2 },
    joelho: { y: 982, xLateral: 209.5, xMedial: 282.4 },
    panturrilha: { y: 1085, xLateral: 200, xMedial: 282.5 },
    tornozelo: { y: 1250, xLateral: 221.1, xMedial: 267.3 },
    /* eixos dos segmentos (de -> até, nomes de geo.landmarks) e ângulo com a vertical, em graus (positivo = afastando-se do tronco para baixo) */
    eixos: {
      braco: { de: 'ombro', ate: 'cotovelo', angulo: 15 }, antebraco: { de: 'cotovelo', ate: 'punho', angulo: 10.5 }, mao: { de: 'punho', ate: 'pontaDoDedoMedio', angulo: 8.1 },
      coxa: { de: 'quadril', ate: 'joelho', angulo: -0.6 }, perna: { de: 'joelho', ate: 'tornozelo', angulo: -0.5 }
    },
    /* grade de 8 cabeças */
    grade: { topo: 45, base: 1355, cabeca: 163.75, linhas: [45, 208.8, 372.5, 536.3, 700, 863.8, 1027.5, 1191.3, 1355] }
  };

  /* Contorno da pele: metade esquerda da prancha, no sentido vértex -> lado da cabeça -> ombro -> braço (por fora) -> mão -> braço (por dentro)
     -> tronco -> perna (por fora) -> pé -> perna (por dentro) -> virilha. 'c' marca canto vivo (entre os dedos, vão axilar, virilha). */
  var lateral = [
    /* cabeça: do vértex à têmpora */
    [300, 44.4], [282, 46.6], [265, 53.3], [252, 65], [244.5, 81], [241.5, 99], [241.5, 113], [242.5, 121.5],
    /* orelha */
    [238, 121], [234, 127], [233, 139], [234.8, 152], [238.5, 161.5], [243, 165],
    /* mandíbula e pescoço */
    [246, 174], [249.8, 184.5], [255, 192.5], [260.8, 199], [263, 206.5], [263, 215], [262, 223.5],
    /* trapézio e ombro (deltoide) */
    [258, 232.5], [248.5, 241], [233.5, 248.5], [215, 254.5], [197, 259.5], [183, 263.3], [172.5, 266], [163.5, 270], [155.5, 276], [149, 284],
    [143.5, 294.5], [134.5, 313.4], [129, 332.9],
    /* braço, borda lateral */
    [125.2, 357.7], [122.3, 380.3], [118.7, 400.4], [113.3, 422.3], [106.9, 451], [101.4, 477.6], [95.6, 497.2],
    /* antebraço, borda lateral (radial) */
    [89.1, 518.2], [83.7, 536.3], [80.1, 558.6], [78.1, 583.1], [76.2, 609.5], [73.9, 635.9], [71, 662.1], [67.8, 682.5],
    /* mão: eminência tenar e polegar */
    [63.4, 698.5], [57.2, 707.1], [50, 716.5], [42.7, 725.6], [28.7, 749.1], [23, 759.7], [22.8, 765.3], [25.5, 768.5], [29.7, 769.5], [34.5, 766.7],
    [41.4, 756.9], [47.2, 748], [50.2, 744.9],
    /* mão: indicador */
    [52.6, 747.6], [52.7, 754.9], [51.2, 765.8], [48.9, 780.4], [45.5, 799.4], [43.7, 812.3], [44.9, 817.9], [47.9, 819.9], [51.4, 819.1],
    [54.6, 814.3], [57.5, 801.6], [61.2, 782.7], [64, 772.3, 'c'],
    /* mão: dedo médio */
    [63.3, 784.5], [61.2, 806.5], [60.2, 820.9], [61.9, 827.1], [65.2, 829], [68.8, 827.8], [71.7, 822.1], [73.8, 807.8], [76.2, 785.9],
    [78.2, 773.9, 'c'],
    /* mão: anelar */
    [79.2, 783.8], [79, 803.6], [79.3, 816.9], [81.4, 822.4], [84.7, 824], [88, 822.5], [90.3, 817.1], [91.1, 803.8], [91.7, 784], [92.7, 769.5, 'c'],
    /* mão: mínimo e borda ulnar (hipotenar) */
    [95.4, 776.7], [97.1, 791.7], [98.7, 802.3], [101.1, 806.5], [104.2, 807.4], [107, 805.9], [108.6, 801.4], [108.2, 790.6], [106.9, 775.6],
    [106.2, 764.1], [108.2, 752.2], [109.3, 738.3], [108.4, 723.1], [105.5, 708.9],
    /* antebraço, borda medial (ulnar) */
    [103.5, 693], [107.7, 672.7], [114, 647.1], [121.3, 621.7], [129, 596.4], [135.8, 570.9], [140.7, 546.9], [143.5, 526.4],
    /* braço, borda medial até o vértice do vão axilar */
    [146.9, 508.6], [151.3, 486.3], [161, 456.2], [169.9, 430.5], [176.2, 408.8], [181, 397, 'c'],
    /* tronco: tórax, cintura e quadril */
    [182.5, 413], [185.5, 433], [190, 457], [194.5, 478], [198, 497], [200.2, 514], [201, 530], [200.2, 547], [198, 565], [194.8, 586], [191, 610],
    [187.5, 636], [185, 660], [183.8, 684], [184, 708],
    /* coxa e joelho, borda lateral */
    [185.5, 736], [187.5, 772], [190.5, 812], [195, 852], [200.5, 890], [205.8, 922], [209, 945], [209.9, 965], [209.4, 983],
    /* perna, borda lateral */
    [208.3, 1001], [206.3, 1020], [203, 1045], [200, 1074], [201, 1108], [206, 1156], [214, 1208], [220.5, 1246], [223, 1270]
  ];
  var peAnterior = [
    /* maléolo lateral, borda lateral do pé, dedos (do 5.º ao hálux), borda medial e maléolo medial */
    [220, 1291], [220, 1303], [218.5, 1313], [215, 1322.5], [210, 1331], [204.5, 1338.5], [200, 1344.5], [198, 1349.5], [199, 1353.5], [202, 1355.5],
    [205, 1353.5], [206.5, 1347, 'c'], [208, 1354], [212, 1356.5], [216, 1354.5], [217.5, 1347.5, 'c'], [219, 1355], [223.5, 1357.5], [228, 1355],
    [229.5, 1347.5, 'c'], [231, 1355.5], [236, 1358], [240.5, 1355.5], [242, 1346, 'c'], [243.5, 1353.5], [249, 1358], [257, 1359], [263.5, 1356],
    [267, 1349.5], [268, 1340.5], [267.3, 1329], [268.3, 1316], [270.5, 1301.5], [273.5, 1287]
  ];
  var pePosterior = [
    /* igual ao pé anterior até o 3.º dedo; depois o calcanhar (na frente do 2.º dedo e do hálux) e a borda medial */
    [220, 1291], [220, 1303], [218.5, 1313], [215, 1322.5], [210, 1331], [204.5, 1338.5], [200, 1344.5], [198, 1349.5], [199, 1353.5], [202, 1355.5],
    [205, 1353.5], [206.5, 1347, 'c'], [208, 1354], [212, 1356.5], [216, 1354.5], [217.5, 1347.5, 'c'], [219, 1355], [223.5, 1357.5], [228, 1355],
    [229.5, 1347.5, 'c'], [231, 1354.5], [236.5, 1357.8], [246, 1359], [257, 1359], [263.5, 1356], [267, 1349.5], [268, 1340.5], [267.3, 1329],
    [268.3, 1316], [270.5, 1301.5], [273.5, 1287]
  ];
  var medial = [
    /* perna, borda medial */
    [270, 1268], [267, 1244], [268, 1210], [272.5, 1168], [279, 1124], [282.5, 1088], [280.5, 1058], [278.2, 1034], [278.6, 1016],
    /* joelho e coxa, borda medial até a virilha */
    [281, 998], [282.5, 980], [281.5, 962], [280.5, 944], [281.8, 924], [284, 896], [287, 862], [290, 828], [292.8, 796], [295.2, 768], [297.3, 744],
    [299, 729], [300, 722, 'c']
  ];
  function espelho(p) { return p[2] ? [600 - p[0], p[1], p[2]] : [600 - p[0], p[1]]; }
  /* corpo inteiro: metade esquerda + espelho (sem repetir o vértex e a virilha, que ficam na linha média) */
  function corpo(pe) {
    var metade = lateral.concat(pe, medial);
    return metade.concat(metade.slice(1, -1).reverse().map(espelho));
  }

  geo.add('anterior', [
    { id: 'pele', side: 'meio', shapes: [{ blob: corpo(peAnterior), smooth: 1 }] },
    { id: 'detalhe-rosto', side: 'meio', lines: [
      { pts: [[293.5, 159.5], [295, 164.5], [300, 166.5], [305, 164.5], [306.5, 159.5]], w: 1.1 },   // base do nariz
      { pts: [[287.5, 181.5], [294, 180.5], [300, 181.5], [306, 180.5], [312.5, 181.5]], w: 1.2 },   // boca
      { pts: [[294.5, 189.5], [300, 190.6], [305.5, 189.5]], w: 0.8 },   // sulco abaixo do lábio
      { pts: [[262, 200], [270.5, 204.6], [284, 208.3], [300, 209.5], [316, 208.3], [329.5, 204.6], [338, 200]], w: 1.1 }   // mandíbula e queixo
    ] },
    { id: 'detalhe-olhos', side: 'par', lines: [
      { pts: [[262.5, 119], [269, 115.3], [279, 114.6], [289, 117.6]], w: 1.2 },   // sobrancelha
      { pts: [[266, 130.2], [271, 126.4], [277, 125.2], [283.5, 126.4], [288, 129.6]], w: 1.2 },   // pálpebra superior
      { pts: [[269, 132], [277, 133.8], [285, 132.2]], w: 0.7 },   // pálpebra inferior
      { pts: [[273.2, 126.6], [273.8, 130.6], [277.2, 132.4], [280.6, 130.6], [281.2, 126.6]], w: 0.8 },   // íris
      { pts: [[238, 128.5], [236.5, 138], [237.5, 150], [240, 157]], w: 0.9 }   // orelha
    ] },
    { id: 'detalhe-claviculas', side: 'par', lines: [
      { pts: [[290, 273.5], [275, 275.5], [257, 274.5], [237, 271], [215, 270], [196, 271.5], [181, 272.5]], w: 1.1 },   // clavícula
      { pts: [[290.5, 263], [294.5, 269], [300, 271.5]], w: 0.9 }   // incisura jugular
    ] },
    { id: 'detalhe-umbigo', side: 'meio', lines: [
      { pts: [[297, 552], [296.3, 556.5], [300, 560.5], [303.7, 556.5], [303, 552]], w: 1.2 }   // umbigo
    ] },
    { id: 'detalhe-torax', side: 'par', lines: [
      { pts: [[240, 386], [239.1, 388.1], [237, 389], [234.9, 388.1], [234, 386], [234.9, 383.9], [237, 383], [239.1, 383.9], [240, 386]], w: 0.9 },   // mamilo
      { pts: [[181.3, 395], [183.6, 385], [187, 373], [189.4, 361]], w: 0.9 }   // prega axilar anterior
    ] },
    { id: 'detalhe-virilha', side: 'par', lines: [
      { pts: [[227, 647], [240.5, 663], [255, 676.5]], w: 0.9 }   // prega inguinal
    ] },
    { id: 'detalhe-joelhos', side: 'par', lines: [
      { pts: [[243.5, 980], [239.5, 977.5], [233.5, 970.5], [229.3, 961], [229.8, 952], [235, 945.8], [243.5, 943.8], [252, 945.8], [257.2, 952], [257.7, 961], [253.5, 970.5], [247.5, 977.5], [243.5, 980]], w: 1 },   // patela (ápice para baixo)
      { pts: [[239, 984], [241, 993], [243, 1002]], w: 0.8 },   // ligamento da patela, borda lateral
      { pts: [[249.5, 984], [249.5, 993], [249, 1002]], w: 0.8 }   // ligamento da patela, borda medial
    ] },
    { id: 'detalhe-cotovelos', side: 'par', lines: [
      { pts: [[106.6, 500.6], [114.3, 506.8], [122.7, 510.2], [132.5, 510.3]], w: 0.8 }   // prega do cotovelo
    ] },
    { id: 'detalhe-maos', side: 'par', lines: [
      { pts: [[53.4, 742.9], [65.2, 733.8], [73.2, 720.4], [76.6, 703.6]], w: 0.9 },   // prega tenar
      { pts: [[106.8, 753.1], [91.5, 755.9], [77.2, 759.8], [65.7, 764.9]], w: 0.9 },   // prega palmar distal
      { pts: [[68.2, 694.9], [84.1, 697.6], [100.1, 697.4]], w: 0.8 },   // prega do punho
      { pts: [[47.8, 788.1], [59.4, 790.3]], w: 0.8 },   // pregas dos dedos: indicador
      { pts: [[45.3, 804.1], [56.1, 806.1]], w: 0.8 },
      { pts: [[62.7, 793.8], [74.9, 795.1]], w: 0.8 },   // médio
      { pts: [[61.2, 811.7], [72.7, 812.9]], w: 0.8 },
      { pts: [[79.4, 791.8], [91.2, 792]], w: 0.8 },   // anelar
      { pts: [[79.5, 808.4], [90.5, 808.6]], w: 0.8 },
      { pts: [[96.3, 782.2], [107.1, 781.2]], w: 0.8 },   // mínimo
      { pts: [[98, 795.5], [107.9, 794.5]], w: 0.8 },
      { pts: [[29.5, 748.5], [41.6, 755.9]], w: 0.8 }   // polegar
    ] },
    { id: 'detalhe-pes', side: 'par', lines: [
      { pts: [[206.5, 1347], [208, 1340]], w: 0.8 },   // separação dos dedos
      { pts: [[217.5, 1347.5], [218.5, 1340]], w: 0.8 },
      { pts: [[229.5, 1347.5], [230, 1339.5]], w: 0.8 },
      { pts: [[242, 1346], [242, 1337]], w: 0.8 },
      { pts: [[248.5, 1353], [255.5, 1350.6], [262.5, 1353]], w: 0.8 }   // unha do hálux
    ] }
  ]);

  geo.add('posterior', [
    { id: 'pele', side: 'meio', shapes: [{ blob: corpo(pePosterior), smooth: 1 }] },
    { id: 'detalhe-nuca', side: 'meio', lines: [
      { pts: [[300, 196], [300, 230]], w: 0.9 }   // sulco nucal
    ] },
    { id: 'detalhe-orelhas', side: 'par', lines: [
      { pts: [[240.5, 127], [238, 138], [239, 150], [242, 159]], w: 0.9 }   // orelha
    ] },
    { id: 'detalhe-coluna', side: 'meio', lines: [
      { pts: [[300, 246], [300, 320], [300, 400], [300, 480], [300, 560], [300, 598]], w: 0.8 },   // sulco da coluna (de C7 a L5)
      { pts: [[300, 650], [300, 690], [300, 721.5]], w: 1.3 }   // sulco interglúteo
    ] },
    { id: 'detalhe-dorso', side: 'par', lines: [
      { pts: [[254.5, 304], [252.5, 330], [249.5, 354], [246.3, 369], [242.8, 377.5], [238.8, 377.8], [235, 372], [230, 361], [225.5, 350]], w: 0.8 },   // escápula: borda medial e ângulo inferior
      { pts: [[181.3, 395], [183.6, 385], [187, 373], [189.4, 361]], w: 0.9 },   // prega axilar posterior
      { pts: [[263, 616], [265, 620], [267.5, 616.5]], w: 0.9 }   // fossa lombar (sobre a eips)
    ] },
    { id: 'detalhe-gluteos', side: 'par', lines: [
      { pts: [[297, 738], [283, 747.5], [264, 752.5], [244, 752], [228, 747]], w: 1.1 }   // prega glútea
    ] },
    { id: 'detalhe-cotovelos', side: 'par', lines: [
      { pts: [[117.3, 499.4], [111.2, 504.8], [113, 513.5], [119.6, 517.6], [127.7, 512.8], [128.6, 503.6]], w: 0.9 }   // olécrano
    ] },
    { id: 'detalhe-joelhos', side: 'par', lines: [
      { pts: [[228, 978], [238, 980.5], [250, 980.5], [261, 977.5]], w: 1 }   // prega poplítea
    ] },
    { id: 'detalhe-maos', side: 'par', lines: [
      { pts: [[55, 756.7], [59.9, 755], [63.9, 758.3]], w: 0.9 },   // nós dos dedos (cabeças dos metacarpos)
      { pts: [[67.7, 759.3], [72.7, 756.9], [77.2, 760.3]], w: 0.9 },
      { pts: [[81.3, 758.6], [85.9, 756], [90.3, 758.8]], w: 0.9 },
      { pts: [[95, 754.3], [98.8, 751.8], [103, 753.5]], w: 0.9 },
      { pts: [[47.5, 790.2], [58.9, 792.3]], w: 0.8 },   // articulações interfalângicas proximais
      { pts: [[62.6, 796.1], [74.5, 797.4]], w: 0.8 },
      { pts: [[79.4, 793.9], [91, 794.1]], w: 0.8 },
      { pts: [[96.6, 783.9], [107.1, 782.9]], w: 0.8 },
      { pts: [[45.3, 809.9], [45.5, 815.7], [51.7, 816.9], [53.9, 811.5]], w: 0.8 },   // unhas
      { pts: [[61.7, 818.2], [62.3, 824.7], [68.9, 825.4], [70.8, 819.1]], w: 0.8 },
      { pts: [[80.5, 814.3], [81.6, 820.2], [87.9, 820.3], [89.3, 814.4]], w: 0.8 },
      { pts: [[99.4, 799.2], [101, 804.3], [106.7, 803.7], [107.3, 798.5]], w: 0.8 },
      { pts: [[27.1, 756], [24.6, 762.9], [31, 766.8], [36, 761.4]], w: 0.8 }
    ] },
    { id: 'detalhe-pes', side: 'par', lines: [
      { pts: [[241.5, 1236], [242, 1258], [241, 1278], [237.5, 1297], [233.5, 1314], [231, 1330], [229.5, 1347.5]], w: 0.9 },   // tendão do calcâneo e calcanhar, lado lateral
      { pts: [[253, 1236], [253.5, 1258], [255, 1278], [259, 1296], [263.5, 1310]], w: 0.9 },   // tendão do calcâneo, lado medial
      { pts: [[206.5, 1347], [208, 1341]], w: 0.8 },   // separação dos dedos laterais
      { pts: [[217.5, 1347.5], [218.5, 1341]], w: 0.8 }
    ] }
  ]);
})(window.CinesiAtlas);
