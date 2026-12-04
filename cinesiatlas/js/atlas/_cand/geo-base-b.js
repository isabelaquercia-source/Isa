/* CinesiAtlas · geometria: base do atlas 2D (proposta B, construção por massas).
   Silhueta do corpo (pele) nas vistas anterior e posterior + dicionário de pontos de referência.

   Figura: adulto atlético, de pé em posição anatômica, 7,8 cabeças de altura (vértice y = 45, planta y ≈ 1355).
   Membro superior afastado ~15° do tronco, antebraço supinado; pés levemente rodados para fora.
   A silhueta é UM contorno fechado, montado por massas (cabeça, pescoço/ombro, braço, antebraço, mão, tórax, abdome, pelve,
   coxa, perna, pé) encaixadas em linha contínua: só a metade esquerda da prancha é escrita (do vértice até a virilha) e o
   espelho fecha a figura. As duas vistas usam a mesma silhueta; a posterior só troca o recorte dos dedos dos pés por uma
   planta lisa (diferença máxima de ~2,5 unidades) e muda os traços de detalhe (nuca, dorso, glúteos, unhas, calcanhares).
   Gerado a partir de eixos e perfis de largura por segmento; os números podem ser ajustados à mão. */
(function (CA) {
  'use strict';
  var geo = CA.atlasGeo;

  /* Pontos de referência. Coordenadas do lado ESQUERDO da prancha (x < 300) e da linha média.
     O espelho de um ponto [x, y] é [600 - x, y]. Todos ficam dentro da silhueta. */
  geo.landmarks = {
    // linha média
    vertex: [300, 45], queixo: [300, 213], incisuraJugular: [300, 284], processoXifoide: [300, 448], umbigo: [300, 568], sinfisePubica: [300, 684],
    protuberanciaOccipital: [300, 152], c7: [300, 235], t12: [300, 495], l5: [300, 592], apiceDoSacro: [300, 672],
    // cabeça, ombro e tronco (lado esquerdo da prancha)
    processoMastoide: [252, 175], acromio: [180, 280], ombro: [192, 304], axila: [205.5, 356], mamilo: [235, 402],
    anguloInferiorDaEscapula: [245, 410], espinhaDaEscapula: [258, 306], rebordoCostal: [222, 526], cristaIliaca: [232, 575], eias: [226, 618],
    eips: [270, 616],
    // membro superior
    cotovelo: [143.2, 514.7], epicondiloMedial: [164.5, 509.6], epicondiloLateral: [124.8, 499.3], olecrano: [148.1, 507.4], punho: [92, 693.2],
    baseDoPolegar: [73.9, 702.1], pontaDoDedoMedio: [54.2, 816.8],
    // quadril e membro inferior
    trocanterMaior: [205, 678], quadril: [246, 662], tuberIsquiatico: [262, 709], pregaGlutea: [247, 737], joelho: [240.5, 985], patela: [240.5, 966],
    fossaPoplitea: [240.5, 980], cabecaDaFibula: [216, 1006], tuberosidadeDaTibia: [240, 1018], tornozelo: [237.5, 1284],
    maleoloMedial: [255.5, 1281], maleoloLateral: [219, 1289], calcanhar: [238, 1338], pontaDoPe: [243, 1350],
    // extras (não obrigatórios)
    pontaDoPolegar: [28.3, 763.1], pontaDoDedoMinimo: [92.1, 800.6], pontaDoIndicador: [39.9, 804.8], cabecaDoMetacarpo3: [69.5, 756.7],
    cabecaDoMetacarpo5: [97.3, 754.8], cabecaDoMetacarpo2: [57.4, 749.5], pisiforme: [102.2, 704]
  };

  /* Larguras úteis da silhueta (lado esquerdo da prancha; espelhe com 600 - x).
     { y, x }: borda lateral do tronco/cabeça no nível y.  { y, xLateral, xMedial }: corte horizontal de um membro no nível y
     (xLateral = contorno de fora, xMedial = contorno de dentro).  largura: largura do segmento medida perpendicularmente ao seu eixo
     (no membro superior, que é inclinado, fica um pouco menor que xMedial - xLateral).
     eixos: linha central de cada segmento, [ponto proximal, ponto distal]. */
  geo.guides = {
    cabeca: { y: 110, x: 241.8 },
    pescoco: { y: 226, x: 266.5 },
    ombros: { y: 345, x: 139.6 },
    torax: { y: 400, x: 204.8 },
    cintura: { y: 544, x: 218.7 },
    quadris: { y: 713, x: 196.8 },
    bracoMeio: { y: 418.7, xLateral: 137.3, xMedial: 194.4, largura: 55.9 },
    cotovelo: { y: 512.5, xLateral: 115.8, xMedial: 168.1, largura: 50.5 },
    antebracoLargo: { y: 548.6, xLateral: 104.1, xMedial: 160.8, largura: 55 },
    antebracoMeio: { y: 602.9, xLateral: 93.8, xMedial: 142, largura: 46.5 },
    punho: { y: 689.6, xLateral: 74.8, xMedial: 110.5, largura: 34.1 },
    coxaAlta: { y: 735, xLateral: 197.1, xMedial: 296, largura: 98.8 },
    coxaMeio: { y: 850, xLateral: 202, xMedial: 281.6, largura: 79.6 },
    joelho: { y: 985, xLateral: 210.5, xMedial: 271.6, largura: 61 },
    panturrilha: { y: 1077, xLateral: 201.5, xMedial: 279.4, largura: 77.9 },
    pernaMeio: { y: 1135, xLateral: 206.9, xMedial: 273.4, largura: 66.6 },
    tornozelo: { y: 1250, xLateral: 219.5, xMedial: 256, largura: 36.5 },
    pe: { y: 1338, xLateral: 197.7, xMedial: 256.9, largura: 59.2 },
    eixos: {
      braco: [[192, 304], [143.9, 512.5]],
      antebraco: [[143.9, 512.5], [92, 693.2]],
      mao: [[92, 693.2], [59.9, 822.3]],
      coxa: [[246, 662], [240.5, 985]],
      perna: [[240.5, 985], [237.5, 1284]]
    }
  };

  /* ---------------- silhueta ---------------- */
  // cabeça: do vértice (linha média) até o ângulo da mandíbula, com a orelha
  var cabeca = [
    [300, 45], [284.5, 46.4], [270.5, 51.2], [259, 60.5], [250.2, 73.5], [244.5, 89.5],
    [242, 107], [241.7, 118.5], [238.2, 122], [235.8, 129.5], [235.5, 141], [237, 152.5],
    [240, 161.5], [243, 166], [245.5, 172], [249, 182], [254.5, 192], [261.5, 200.2]
  ];
  // pescoço, trapézio e topo do ombro (acrômio)
  var pescocoOmbro = [
    [265.5, 205.5], [266.5, 215], [266.5, 226], [264.5, 236.5], [259, 245.5], [248, 253.5],
    [233, 260.5], [216, 266], [199, 270.5], [183, 274.5], [169.5, 278], [158, 284],
    [149, 294], [143, 308], [140, 324], [139.5, 340], [140.2, 356], [141.4, 372],
    [141.8, 388], [140.2, 403]
  ];
  // deltoide e face lateral do braço, cotovelo e antebraço (lado radial), até o punho
  var bracoLateral = [
    [136.8, 420.8], [132, 441.7], [127.7, 464.9], [123.8, 485.9], [118.2, 505.9], [111.8, 522.9],
    [105.1, 544.4], [99.5, 570.2], [94.9, 596.3], [90.7, 622.4], [85.7, 648.4], [80.4, 670.3],
    [75.1, 688.7]
  ];
  // mão em supinação: tenar, polegar, indicador, médio, anelar, mínimo, hipotenar
  var mao = [
    [70.2, 698.1], [62.7, 707.6], [54.9, 715.9], [46.5, 725.8], [35.5, 741.5], [28.1, 752.5],
    [23.9, 760.3], [25.9, 766.3], [32.2, 766.6], [38.5, 760.4], [49.9, 745.6], [43.8, 769.2],
    [39.1, 785.3], [36.3, 795.1], [34.9, 803.8], [38.7, 808.7], [44.7, 806.8], [48.5, 799],
    [51.8, 789.3], [57.2, 773.4], [59.7, 766.1, 'c'], [56.8, 778.2], [52.6, 795.7], [50, 806.8],
    [49, 815.8], [53.2, 820.6], [59.3, 818.4], [62.8, 810.1], [65.9, 799.1], [70.7, 781.8],
    [74.3, 768.7, 'c'], [72.4, 779], [69.3, 795.3], [67.6, 805.2], [67.1, 814], [71.5, 818.4],
    [77.2, 816], [80.2, 807.8], [82.5, 798], [86.1, 781.7], [89.7, 766.3, 'c'], [89.2, 773.3],
    [87.9, 786.4], [87.4, 793.4], [87.6, 801], [91.6, 804.6], [96.5, 802.1], [98.5, 794.7],
    [99.6, 787.9], [101.6, 774.8], [105, 754.2], [108.8, 739.7], [110.3, 725.6], [109.5, 712]
  ];
  // punho (lado ulnar), antebraço e braço pela face medial, subindo até a axila (canto)
  var bracoMedial = [
    [108.5, 697.6], [113.8, 679.9], [120.7, 658.4], [129.6, 633.6], [139.6, 609.1], [148.9, 584.4],
    [157.9, 559.6], [163.2, 537.6], [167.1, 518.5], [170.9, 496.8], [178.8, 472.3], [188, 443.6],
    [195.2, 414.6], [198.5, 386.8], [201.9, 361.2, 'c']
  ];
  // lateral do tronco: grande dorsal, cintura, crista ilíaca, quadril (trocanter)
  var tronco = [
    [203.5, 378], [204.7, 398], [206, 420], [208, 445], [211, 470], [214.5, 495],
    [217, 518], [218.5, 536], [218.5, 552], [216.7, 568], [213.5, 585], [210, 602],
    [206.5, 621], [203.1, 641], [200.1, 661], [198, 681], [196.9, 704]
  ];
  // face lateral da coxa, joelho, panturrilha e maléolo lateral
  var pernaLateral = [
    [197, 730], [198, 762], [199.4, 800], [201.4, 840], [204, 882], [207, 920],
    [209.4, 952], [210.5, 978], [210, 1000], [207, 1022], [203.5, 1045], [201.5, 1070],
    [202.7, 1098], [206.2, 1130], [211, 1163], [215, 1197], [218, 1228], [219.5, 1252],
    [218.5, 1271]
  ];
  // pé (vista anterior): borda lateral, dedos (do mínimo ao hálux) e borda medial até o maléolo medial
  var pe = [
    [214.5, 1288], [214.5, 1299], [211.5, 1310], [206, 1321], [200.5, 1331.5], [197, 1340.5],
    [197.5, 1347], [200.5, 1350], [204.5, 1348, 'c'], [209.5, 1352.5], [214.5, 1350, 'c'], [220, 1354.5],
    [225, 1352, 'c'], [230.5, 1356], [236, 1353, 'c'], [242.5, 1356.8], [250.5, 1356.3], [255.5, 1351.5],
    [257, 1342], [256.5, 1331], [258, 1317], [259.5, 1303], [260.5, 1291], [260, 1280]
  ];
  // pé (vista posterior): mesmas bordas; a planta fica lisa (sem recorte dos dedos, diferença máxima de ~3 unidades)
  var pePosterior = [
    [214.5, 1288], [214.5, 1299], [211.5, 1310], [206, 1321], [200.5, 1331.5], [197, 1340.5],
    [197.5, 1347], [200.5, 1349.5], [210, 1351.5], [221.5, 1353.5], [234, 1354.8], [246, 1355.3],
    [253.5, 1353.2], [257, 1342], [256.5, 1331], [258, 1317], [259.5, 1303], [260.5, 1291],
    [260, 1280]
  ];
  // face medial da perna, joelho e coxa, subindo até a virilha (linha média)
  var pernaMedial = [
    [257.5, 1266], [256, 1250], [257, 1230], [260.5, 1204], [266, 1174], [272, 1143],
    [277, 1113], [279.5, 1086], [278.2, 1062], [275, 1040], [272, 1018], [271, 998],
    [272, 980], [274, 962], [274.5, 942], [274.5, 920], [276.7, 890], [280.7, 856],
    [286, 822], [290.5, 790], [293.5, 762], [295.5, 740], [297.2, 724.5], [300, 717.5]
  ];

  function espelhar(pts) {
    return pts.map(function (p) { return p[2] ? [600 - p[0], p[1], p[2]] : [600 - p[0], p[1]]; });
  }
  /* metade esquerda: começa no vértice (x = 300) e termina na virilha (x = 300);
     contorno completo: metade esquerda + espelho (sem repetir os dois pontos da linha média) */
  function fechar(metade) { return metade.concat(espelhar(metade.slice(1, -1)).reverse()); }
  var contornoAnterior = fechar([].concat(cabeca, pescocoOmbro, bracoLateral, mao, bracoMedial, tronco, pernaLateral, pe, pernaMedial));
  var contornoPosterior = fechar([].concat(cabeca, pescocoOmbro, bracoLateral, mao, bracoMedial, tronco, pernaLateral, pePosterior, pernaMedial));
  geo.silhueta = { anterior: contornoAnterior, posterior: contornoPosterior };

  function pele(contorno) { return { id: 'pele', side: 'meio', shapes: [{ blob: contorno }], fibers: null, label: [300, 470] }; }

  /* ---------------- vista anterior ---------------- */
  geo.add('anterior', [
    pele(contornoAnterior),
    { id: 'detalhe-rosto', side: 'meio', lines: [
      { pts: [[263.6, 203], [269, 207], [277.5, 211.4], [288.5, 214.3], [300, 215.2], [311.5, 214.3], [322.5, 211.4], [331, 207], [336.4, 203]], w: 1.1 },
      { pts: [[265.5, 118.5], [275.5, 115], [287.5, 117.5]], w: 1 },
      { pts: [[334.5, 118.5], [324.5, 115], [312.5, 117.5]], w: 1 },
      { pts: [[268, 129.5], [277.7, 125.5], [287.4, 129.5]], w: 1 },
      { pts: [[332, 129.5], [322.3, 125.5], [312.6, 129.5]], w: 1 },
      { pts: [[268, 129.5], [277.7, 132.5], [287.4, 129.5]], w: 0.8 },
      { pts: [[332, 129.5], [322.3, 132.5], [312.6, 129.5]], w: 0.8 },
      { pts: [[292.5, 158.5], [296, 162.4], [300, 163.4], [304, 162.4], [307.5, 158.5]], w: 1 },
      { pts: [[287.5, 179.6], [295, 178.2], [300, 179], [305, 178.2], [312.5, 179.6]], w: 1 },
      { pts: [[294, 187], [300, 188.1], [306, 187]], w: 0.8 },
      { pts: [[240, 125.5], [238.2, 137], [239.7, 150.5], [242.2, 158.5]], w: 0.8 },
      { pts: [[360, 125.5], [361.8, 137], [360.3, 150.5], [357.8, 158.5]], w: 0.8 }
    ]},
    { id: 'detalhe-tronco', side: 'meio', lines: [
      { pts: [[290, 287.5], [270, 284.5], [245, 283], [218, 279.5], [191, 280]], w: 1 },
      { pts: [[310, 287.5], [330, 284.5], [355, 283], [382, 279.5], [409, 280]], w: 1 },
      { pts: [[293, 282.5], [300, 286.5], [307, 282.5]], w: 1 },
      { pts: [[296.8, 564.5], [300, 570.5], [303.2, 564.5]], w: 1.2 }
    ]},
    { id: 'detalhe-maos', side: 'par', lines: [
      { pts: [[55, 740.7], [68.8, 734.8], [79.2, 724], [85.5, 709.1], [86.9, 697.1]], w: 0.9 },
      { pts: [[102, 756.5], [90.5, 757.3], [79, 758], [69, 756.5], [61.4, 752.1]], w: 0.9 }
    ]},
    { id: 'detalhe-joelhos', side: 'par', lines: [
      { pts: [[227.5, 955], [226.5, 968], [232, 980], [240.5, 985], [249, 980], [254.5, 968], [253.5, 955]], w: 1 }
    ]},
    { id: 'detalhe-pes', side: 'par', lines: [
      { pts: [[204.5, 1348], [206, 1338]], w: 0.9 },
      { pts: [[214.5, 1350], [215.7, 1339]], w: 0.9 },
      { pts: [[225, 1352], [225.7, 1340]], w: 0.9 },
      { pts: [[236, 1353], [236.2, 1340]], w: 0.9 }
    ]}
  ]);

  /* ---------------- vista posterior ---------------- */
  geo.add('posterior', [
    pele(contornoPosterior),
    { id: 'detalhe-nuca', side: 'meio', lines: [
      { pts: [[242, 118.5], [240.8, 139.5], [243.2, 162.5]], w: 0.8 },
      { pts: [[358, 118.5], [359.2, 139.5], [356.8, 162.5]], w: 0.8 }
    ]},
    { id: 'detalhe-dorso', side: 'meio', lines: [
      { pts: [[300, 236], [300, 310], [300, 385], [300, 460], [300, 535], [300, 606]], w: 0.9 },
      { pts: [[255, 316], [253, 343], [249.5, 370], [244, 396]], w: 0.8 },
      { pts: [[345, 316], [347, 343], [350.5, 370], [356, 396]], w: 0.8 },
      { pts: [[267, 611.5], [270, 616.5], [267, 621.5]], w: 0.8 },
      { pts: [[333, 611.5], [330, 616.5], [333, 621.5]], w: 0.8 }
    ]},
    { id: 'detalhe-gluteos', side: 'meio', lines: [
      { pts: [[300, 656], [300, 687], [300, 717]], w: 1.1 },
      { pts: [[292, 731], [274, 740.5], [250, 742], [226, 735]], w: 1 },
      { pts: [[308, 731], [326, 740.5], [350, 742], [374, 735]], w: 1 }
    ]},
    { id: 'detalhe-cotovelos', side: 'par', lines: [
      { pts: [[155.5, 506.5], [150.8, 515.5], [143.9, 517.7], [139.3, 512.2], [140.1, 502.1]], w: 0.8 }
    ]},
    { id: 'detalhe-maos', side: 'par', lines: [
      { pts: [[31.3, 752.5], [26.8, 758], [27.5, 764.1], [33.6, 763.2], [37.7, 757.3]], w: 0.8 },
      { pts: [[39.2, 794], [36.8, 800.7], [39.5, 806.1], [44.9, 803.2], [46.7, 796.4]], w: 0.8 },
      { pts: [[52.9, 805.5], [50.8, 812.5], [53.9, 817.9], [59.3, 814.7], [60.8, 807.6]], w: 0.8 },
      { pts: [[70.4, 803.8], [68.7, 810.7], [72, 815.8], [77, 812.4], [78.2, 805.4]], w: 0.8 },
      { pts: [[89.7, 792], [88.7, 798.1], [91.9, 802.3], [96.1, 799], [96.6, 792.8]], w: 0.8 }
    ]},
    { id: 'detalhe-joelhos', side: 'par', lines: [
      { pts: [[223, 984], [232, 988], [240.5, 989], [249, 988], [258, 984]], w: 1 }
    ]},
    { id: 'detalhe-pes', side: 'par', lines: [
      { pts: [[230, 1236], [233, 1262], [233.5, 1288], [230, 1308]], w: 0.9 },
      { pts: [[247.5, 1236], [244, 1262], [243, 1288], [245, 1308]], w: 0.9 },
      { pts: [[224, 1298], [220.5, 1317], [222, 1336], [228.5, 1349.5]], w: 0.9 }
    ]}
  ]);
})(window.CinesiAtlas);
