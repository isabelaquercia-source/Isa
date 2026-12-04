/* CinesiAtlas · geometria: base do atlas 2D (proposta B, construção por massas).
   Silhueta do corpo (pele) nas vistas anterior e posterior + dicionário de pontos de referência.

   Figura: adulto atlético, de pé em posição anatômica, 7,8 cabeças de altura (vértice y = 45, planta y ≈ 1355).
   Membro superior afastado ~15° do tronco, antebraço supinado; pés levemente rodados para fora.
   A silhueta é UM contorno fechado, montado por segmentos (cabeça, pescoço/ombro, braço, mão, tronco, perna, pé):
   só a metade esquerda da prancha é escrita (do vértice até a virilha, em sentido anti-horário) e o espelho fecha a figura.
   A mesma silhueta serve às duas vistas (o corpo é simétrico); mudam só os traços de detalhe.
   Arquivo gerado a partir de eixos e perfis de largura por segmento; os números podem ser ajustados à mão. */
(function (CA) {
  'use strict';
  var geo = CA.atlasGeo;

  /* Pontos de referência. Coordenadas do lado ESQUERDO da prancha (x < 300) e da linha média.
     O espelho de um ponto [x, y] é [600 - x, y]. Todos ficam dentro da silhueta. */
  geo.landmarks = {
    // linha média
    vertex: [300, 45], queixo: [300, 213], incisuraJugular: [300, 284], processoXifoide: [300, 448], umbigo: [300, 568], sinfisePubica: [300, 684],
    protuberanciaOccipital: [300, 161], c7: [300, 235], t12: [300, 495], l5: [300, 592], apiceDoSacro: [300, 672],
    // cabeça, ombro e tronco (lado esquerdo da prancha)
    processoMastoide: [252, 175], acromio: [180, 280], ombro: [192, 304], axila: [205.5, 356], mamilo: [235, 402],
    anguloInferiorDaEscapula: [245, 410], espinhaDaEscapula: [258, 306], rebordoCostal: [222, 526], cristaIliaca: [232, 575], eias: [226, 618],
    eips: [270, 616],
    // membro superior
    cotovelo: [143.7, 512.7], epicondiloMedial: [165, 507.7], epicondiloLateral: [125.3, 497.4], olecrano: [148.6, 505.5], punho: [93, 689.4],
    baseDoPolegar: [74.9, 698.2], pontaDoDedoMedio: [55.5, 811.9],
    // quadril e membro inferior
    trocanterMaior: [207, 663], quadril: [246, 657], tuberIsquiatico: [262, 709], pregaGlutea: [247, 737], joelho: [240.5, 985], patela: [240.5, 966],
    fossaPoplitea: [240.5, 980], cabecaDaFibula: [216, 1006], tuberosidadeDaTibia: [240, 1018], tornozelo: [237.5, 1284],
    maleoloMedial: [255.5, 1281], maleoloLateral: [219, 1289], calcanhar: [238, 1338], pontaDoPe: [243, 1350],
    // extras (não obrigatórios)
    pontaDoPolegar: [29.3, 759.2], pontaDoDedoMinimo: [93.1, 796.8], pontaDoIndicador: [40.9, 801], cabecaDoMetacarpo3: [70.5, 752.8],
    cabecaDoMetacarpo5: [98.3, 751], cabecaDoMetacarpo2: [58.4, 745.7], pisiforme: [103.2, 700.1]
  };

  /* Larguras úteis da silhueta (lado esquerdo da prancha). Em cada nível y: xLateral = contorno de fora, xMedial = contorno de dentro.
     Nos membros superiores (inclinados) a medida é perpendicular ao eixo do segmento: lateral/medial são pontos [x, y] do contorno
     e largura é a distância entre eles. eixos: linha central de cada segmento [proximal, distal]. */
  geo.guides = {
    cabeca: { y: 110, x: 241.8 },
    pescoco: { y: 226, x: 266.5 },
    ombros: { y: 345, x: 139.5 },
    torax: { y: 400, x: 204.8 },
    cintura: { y: 545, x: 216.7 },
    quadris: { y: 720, x: 197.4 },
    bracoMeio: { y: 417.6, xLateral: 137.8, xMedial: 194.6, largura: 55.7 },
    cotovelo: { y: 510.6, xLateral: 116.2, xMedial: 168.3, largura: 50.4 },
    antebracoLargo: { y: 546.4, xLateral: 104.6, xMedial: 161.4, largura: 55.1 },
    antebracoMeio: { y: 600, xLateral: 95.1, xMedial: 142.2, largura: 45.4 },
    punho: { y: 685.8, xLateral: 75.7, xMedial: 111.5, largura: 34.1 },
    coxaAlta: { y: 735, xLateral: 197.5, xMedial: 295.6, largura: 98.1 },
    coxaMeio: { y: 850, xLateral: 202.7, xMedial: 280.7, largura: 78 },
    joelho: { y: 985, xLateral: 210.5, xMedial: 271.6, largura: 61.1 },
    panturrilha: { y: 1075, xLateral: 203, xMedial: 277.9, largura: 74.9 },
    pernaMeio: { y: 1135, xLateral: 207.6, xMedial: 272.8, largura: 65.2 },
    tornozelo: { y: 1250, xLateral: 219.5, xMedial: 256, largura: 36.5 },
    pe: { y: 1338, xLateral: 197.7, xMedial: 256.9, largura: 59.2 },
    eixos: {
      braco: [[192, 304], [144.3, 510.6]],
      antebraco: [[144.3, 510.6], [93, 689.4]],
      mao: [[93, 689.4], [61.1, 817.4]],
      coxa: [[246, 657], [240.5, 985]],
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
    [149, 294], [143.5, 308], [140.5, 324], [139.5, 341], [139.8, 358], [140.4, 374],
    [140.4, 390]
  ];
  // deltoide e face lateral do braço, cotovelo e antebraço (lado radial), até o punho
  var bracoLateral = [
    [139, 411.4], [133.3, 436.2], [128.5, 461.2], [124.2, 484.2], [118.7, 503.9], [112.3, 520.7],
    [105.6, 542], [100.4, 567.6], [96.1, 593.5], [91.8, 619.3], [86.5, 644.9], [81.3, 666.7],
    [76.1, 684.8]
  ];
  // mão em supinação: tenar, polegar, indicador, médio, anelar, mínimo, hipotenar
  var mao = [
    [71.2, 694.2], [63.7, 703.7], [55.9, 712.1], [47.5, 721.9], [36.5, 737.7], [29.1, 748.7],
    [24.9, 756.5], [26.9, 762.4], [33.2, 762.7], [39.5, 756.5], [50.9, 741.7], [44.8, 765.3],
    [40.1, 781.4], [37.3, 791.3], [35.9, 799.9], [39.7, 804.8], [45.7, 803], [49.5, 795.1],
    [52.8, 785.4], [58.2, 769.5], [60.7, 762.2, 'c'], [57.9, 774], [53.7, 791.2], [51.2, 802],
    [50.3, 811], [54.5, 815.8], [60.5, 813.6], [64, 805.3], [67.1, 794.7], [71.8, 777.6],
    [75.3, 764.8, 'c'], [73.4, 775.1], [70.3, 791.5], [68.6, 801.4], [68.2, 810.1], [72.5, 814.5],
    [78.2, 812.1], [81.2, 803.9], [83.5, 794.1], [87.1, 777.9], [90.7, 762.5, 'c'], [90.2, 769.4],
    [88.9, 782.6], [88.4, 789.5], [88.6, 797.1], [92.6, 800.7], [97.5, 798.2], [99.5, 790.9],
    [100.6, 784], [102.6, 770.9], [106, 750.3], [109.8, 735.8], [111.3, 721.7], [110.5, 708.1]
  ];
  // punho (lado ulnar), antebraço e braço pela face medial, subindo até a axila (canto)
  var bracoMedial = [
    [109.5, 693.8], [114.7, 676.2], [121.6, 655], [130.2, 630.4], [139.8, 606], [149.4, 581.7],
    [158.5, 557.2], [163.7, 535.5], [167.5, 516.6], [170.5, 494.9], [178.7, 470.6], [188.3, 442.4],
    [195.4, 413.6], [198.7, 386.1], [202, 360.7, 'c']
  ];
  // lateral do tronco: grande dorsal, cintura, crista ilíaca, quadril (trocanter)
  var tronco = [
    [203.5, 378], [204.7, 398], [206, 420], [208, 445], [210.5, 470], [213.5, 495],
    [215.5, 518], [216.5, 536], [216.5, 552], [215, 568], [212, 585], [208.5, 602],
    [205.5, 621], [202.5, 641], [200, 661], [198.2, 683], [197.5, 707]
  ];
  // face lateral da coxa, joelho, panturrilha e maléolo lateral
  var pernaLateral = [
    [197.5, 733], [198, 764], [199.5, 800], [202, 840], [205, 882], [207.7, 920],
    [209.8, 952], [210.5, 978], [210, 1000], [207.5, 1022], [204.5, 1045], [203, 1070],
    [204, 1098], [207, 1130], [211, 1163], [215, 1197], [218, 1228], [219.5, 1252],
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
    [257.5, 1266], [256, 1250], [257, 1230], [260.5, 1204], [266, 1174], [271.5, 1143],
    [276, 1113], [278, 1086], [277, 1062], [274.5, 1040], [272, 1018], [271, 998],
    [272, 980], [274, 962], [274.5, 942], [274.5, 920], [276.5, 890], [280, 856],
    [284.5, 822], [289, 790], [292.5, 762], [295, 740], [297, 724.5], [300, 717.5]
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
      { pts: [[261.5, 200.2], [268, 206.3], [277, 211.2], [288.5, 214.3], [300, 215.2], [311.5, 214.3], [323, 211.2], [332, 206.3], [338.5, 200.2]], w: 1.1 },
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
      { pts: [[290, 287.5], [270, 284.5], [245, 283], [220, 279.5], [196, 279.5]], w: 1 },
      { pts: [[310, 287.5], [330, 284.5], [355, 283], [380, 279.5], [404, 279.5]], w: 1 },
      { pts: [[293, 282.5], [300, 286.5], [307, 282.5]], w: 1 },
      { pts: [[296.8, 564.5], [300, 570.5], [303.2, 564.5]], w: 1.2 }
    ]},
    { id: 'detalhe-maos', side: 'par', lines: [
      { pts: [[56, 736.8], [69.8, 731], [80.2, 720.2], [86.5, 705.3], [88, 693.2]], w: 0.9 },
      { pts: [[103, 752.7], [91.5, 753.4], [80, 754.1], [70, 752.7], [62.4, 748.2]], w: 0.9 }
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
      { pts: [[155.9, 504.5], [151.2, 513.6], [144.4, 515.8], [139.7, 510.3], [140.5, 500.1]], w: 0.8 }
    ]},
    { id: 'detalhe-maos', side: 'par', lines: [
      { pts: [[32.3, 748.6], [27.8, 754.1], [28.5, 760.3], [34.6, 759.3], [38.7, 753.4]], w: 0.8 },
      { pts: [[40.2, 790.2], [37.8, 796.8], [40.5, 802.2], [45.9, 799.3], [47.7, 792.5]], w: 0.8 },
      { pts: [[54.2, 800.7], [52.1, 807.7], [55.2, 813.1], [60.5, 809.9], [62.1, 802.8]], w: 0.8 },
      { pts: [[71.4, 800], [69.7, 806.8], [73, 811.9], [78, 808.5], [79.2, 801.5]], w: 0.8 },
      { pts: [[90.7, 788.1], [89.7, 794.2], [92.9, 798.4], [97.1, 795.1], [97.6, 788.9]], w: 0.8 }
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
