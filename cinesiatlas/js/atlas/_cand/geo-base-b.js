/* CinesiAtlas · geometria: base do atlas 2D (proposta B, construção por massas).
   Silhueta do corpo (pele) nas vistas anterior e posterior + dicionário de pontos de referência.

   Figura: adulto atlético, de pé em posição anatômica, 7,9 cabeças de altura (vértice y = 45, planta y ≈ 1355).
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
    vertex: [300, 45], queixo: [300, 211], incisuraJugular: [300, 284], processoXifoide: [300, 448], umbigo: [300, 568], sinfisePubica: [300, 692],
    protuberanciaOccipital: [300, 160], c7: [300, 234], t12: [300, 495], l5: [300, 594], apiceDoSacro: [300, 680],
    // cabeça, ombro e tronco (lado esquerdo da prancha)
    processoMastoide: [252, 174], acromio: [179, 281.5], ombro: [190, 304], axila: [204, 356], mamilo: [235, 402],
    anguloInferiorDaEscapula: [246, 412], espinhaDaEscapula: [259, 306], rebordoCostal: [220, 528], cristaIliaca: [232, 577], eias: [226, 622],
    eips: [270, 620],
    // membro superior
    cotovelo: [141, 515.7], epicondiloMedial: [162.3, 510.6], epicondiloLateral: [124.1, 500.7], olecrano: [145.9, 508.4], punho: [89.3, 696.1],
    baseDoPolegar: [71.3, 706.1], pontaDoDedoMedio: [48.9, 824.2],
    // quadril e membro inferior
    trocanterMaior: [203.5, 670], quadril: [246, 664], tuberIsquiatico: [262, 718], pregaGlutea: [247, 744], joelho: [241, 985], patela: [241, 966],
    fossaPoplitea: [241, 980], cabecaDaFibula: [215.5, 1006], tuberosidadeDaTibia: [240, 1018], tornozelo: [237.5, 1288],
    maleoloMedial: [255.5, 1286], maleoloLateral: [219, 1295], calcanhar: [238, 1340], pontaDoPe: [242, 1350],
    // extras (não obrigatórios)
    pontaDoPolegar: [25.5, 766.6], pontaDoDedoMinimo: [87.1, 807.4], pontaDoIndicador: [34.2, 813.1], cabecaDoMetacarpo3: [65.5, 762.4],
    cabecaDoMetacarpo5: [92, 759.7], cabecaDoMetacarpo2: [53.9, 755.3], pisiforme: [99, 706.8]
  };

  /* Larguras úteis da silhueta (lado esquerdo da prancha). Em cada nível y: xLateral = contorno de fora, xMedial = contorno de dentro.
     Nos membros superiores (inclinados) a medida é perpendicular ao eixo do segmento: lateral/medial são pontos [x, y] do contorno
     e largura é a distância entre eles. eixos: linha central de cada segmento [proximal, distal]. */
  geo.guides = {
    eixos: {
      braco: [[190, 304], [141.6, 513.5]],
      antebraco: [[141.6, 513.5], [89.3, 696.1]],
      mao: [[89.3, 696.1], [55.9, 830]],
      coxa: [[246, 664], [241, 985]],
      perna: [[241, 985], [237.5, 1288]]
    }
  };

  /* ---------------- silhueta ---------------- */
  // cabeça: do vértice (linha média) até o ângulo da mandíbula, com a orelha
  var cabeca = [
    [300, 45], [284.5, 46.4], [270, 51.6], [257.5, 61.5], [248.5, 76], [243, 94],
    [241, 113], [237.5, 117], [234.5, 125.5], [234.5, 138], [236.5, 150.5], [240, 160],
    [243, 164.5], [244.5, 170], [247, 180], [251.5, 190.5], [258, 199]
  ];
  // pescoço, trapézio e topo do ombro (acrômio)
  var pescocoOmbro = [
    [263.5, 204], [266.5, 213], [267.5, 225], [266, 237], [260.5, 247.5], [248, 256],
    [229, 263], [208, 269], [190, 274], [176, 277.5], [164, 282.5], [155, 291.5]
  ];
  // deltoide e face lateral do braço, cotovelo e antebraço (lado radial), até o punho
  var bracoLateral = [
    [153.5, 306.6], [149.1, 325.5], [145.3, 346.6], [142.9, 368.1], [141, 389.8], [135.1, 414.9],
    [130.3, 440.3], [126, 465.7], [122.1, 489.1], [117.4, 507.2], [108.9, 527.8], [101.6, 551.4],
    [96.2, 579.5], [91.7, 607.9], [86.7, 636.1], [80.8, 664], [73.3, 691.9]
  ];
  // mão em supinação: tenar, polegar, indicador, médio, anelar, mínimo, hipotenar
  var mao = [
    [67.7, 702.1], [59.7, 711.4], [51.2, 720.6], [42, 730.9], [31.4, 746.4], [23, 758.9],
    [21.1, 765.6], [23, 769.8], [27.6, 770.5], [33.6, 766.8], [43.3, 755.3], [48.6, 746.8, 'c'],
    [39.8, 776.8], [34.6, 793.7], [30.5, 807.3], [30.4, 813.8], [32.9, 816.9], [36.8, 816],
    [40.7, 810.8], [45.9, 797.6], [52.2, 781.1], [55.7, 771.7, 'c'], [52.2, 785.5], [48, 803.7],
    [44.7, 818.2], [45.1, 825], [47.8, 828], [51.8, 826.8], [55.5, 821.1], [59.9, 806.9],
    [65.3, 789.1], [69.3, 774.1, 'c'], [67.1, 786.4], [64.5, 803.6], [62.6, 817.4], [63.5, 823.8],
    [66.4, 826.4], [70.1, 825], [73.2, 819.4], [76.3, 805.8], [80.1, 788.8], [83.8, 771.5, 'c'],
    [83.6, 779.7], [82.8, 793.5], [82.4, 804.5], [83.8, 809.5], [86.7, 811.4], [89.9, 810],
    [92.1, 805.4], [93.6, 794.4], [95.3, 780.7], [100.5, 756.6], [104.3, 741.1], [105.8, 725],
    [105.3, 710.4]
  ];
  // punho (lado ulnar), antebraço e braço pela face medial, subindo até a axila (canto)
  var bracoMedial = [
    [104.7, 700.3], [113, 673.3], [122.3, 646.3], [132.5, 619.6], [144.8, 589.5], [155.6, 561],
    [161.4, 538.9], [164.9, 519.5], [168.4, 497.6], [176.6, 473], [186.3, 444.4], [193.6, 415.2],
    [197.4, 387.4], [200.3, 361.5, 'c']
  ];
  // lateral do tronco: grande dorsal, cintura, crista ilíaca, quadril (trocanter)
  var tronco = [
    [201.5, 380], [203, 402], [205, 427], [207.5, 453], [210.5, 480], [213.5, 507],
    [216.5, 531], [217.5, 551], [216, 571], [211.5, 593], [206, 617], [200.5, 643],
    [196.5, 670], [194.5, 698], [194.5, 728]
  ];
  // face lateral da coxa, joelho, panturrilha e maléolo lateral
  var pernaLateral = [
    [195.5, 765], [198, 805], [201.5, 847], [205, 888], [208, 925], [210, 955],
    [210.5, 980], [209.5, 1005], [206, 1030], [203.5, 1058], [204, 1088], [207, 1122],
    [211.5, 1158], [215.5, 1195], [218.5, 1228], [219.5, 1255], [218, 1276]
  ];
  // pé: borda lateral, dedos (do mínimo ao hálux) e borda medial até o maléolo medial
  var pe = [
    [214.5, 1294], [214, 1306], [209, 1318], [202, 1329], [196.5, 1339], [196, 1346.5],
    [200, 1351], [205, 1349.5, 'c'], [210.5, 1353], [216, 1351.5, 'c'], [221.5, 1355], [227, 1353.5, 'c'],
    [233, 1356.5], [239, 1354.5, 'c'], [246, 1358], [254, 1356.5], [258.5, 1350], [259.5, 1339],
    [258.5, 1326], [259, 1312], [260, 1299], [259.5, 1287]
  ];
  // face medial da perna, joelho e coxa, subindo até a virilha (linha média)
  var pernaMedial = [
    [257.5, 1270], [256, 1252], [257.5, 1230], [261.5, 1203], [267, 1173], [272.5, 1142],
    [276.5, 1112], [278, 1085], [276.5, 1060], [273.5, 1035], [271.5, 1012], [271.5, 990],
    [272.5, 970], [273.5, 948], [274.5, 920], [277, 885], [280.5, 845], [285, 805],
    [290, 770], [294, 748], [297, 734.5], [300, 727.5]
  ];

  function espelhar(pts) {
    return pts.map(function (p) { return p[2] ? [600 - p[0], p[1], p[2]] : [600 - p[0], p[1]]; });
  }
  /* metade esquerda: começa no vértice (x = 300) e termina na virilha (x = 300) */
  var metade = [].concat(cabeca, pescocoOmbro, bracoLateral, mao, bracoMedial, tronco, pernaLateral, pe, pernaMedial);
  /* contorno completo: metade esquerda + espelho (sem repetir os dois pontos da linha média) */
  var contorno = metade.concat(espelhar(metade.slice(1, -1)).reverse());
  geo.silhueta = { metade: metade, contorno: contorno };

  function pele() { return { id: 'pele', side: 'meio', shapes: [{ blob: contorno }], fibers: null, label: [300, 470] }; }

  /* ---------------- vista anterior ---------------- */
  geo.add('anterior', [
    pele(),
    { id: 'detalhe-rosto', side: 'meio', lines: [
      { pts: [[258, 199], [264.5, 205], [274, 209.8], [286.5, 212.6], [300, 213.3], [313.5, 212.6], [326, 209.8], [335.5, 205], [342, 199]], w: 1.1 },
      { pts: [[264.5, 117.5], [275, 114], [286.5, 116.5]], w: 1 },
      { pts: [[335.5, 117.5], [325, 114], [313.5, 116.5]], w: 1 },
      { pts: [[268.5, 128.5], [276.5, 125], [284.5, 128.5]], w: 1 },
      { pts: [[331.5, 128.5], [323.5, 125], [315.5, 128.5]], w: 1 },
      { pts: [[268.5, 128.5], [276.5, 131], [284.5, 128.5]], w: 0.8 },
      { pts: [[331.5, 128.5], [323.5, 131], [315.5, 128.5]], w: 0.8 },
      { pts: [[292.5, 157.5], [296, 161.3], [300, 162.3], [304, 161.3], [307.5, 157.5]], w: 1 },
      { pts: [[287, 178.3], [295, 176.8], [300, 177.6], [305, 176.8], [313, 178.3]], w: 1 },
      { pts: [[294, 185.5], [300, 186.6], [306, 185.5]], w: 0.8 },
      { pts: [[239, 122.5], [237.2, 134], [239, 148.5], [241.5, 156.5]], w: 0.8 },
      { pts: [[361, 122.5], [362.8, 134], [361, 148.5], [358.5, 156.5]], w: 0.8 }
    ]},
    { id: 'detalhe-tronco', side: 'meio', lines: [
      { pts: [[291, 288], [266, 285], [238, 281], [212, 279.5], [188, 282]], w: 1.1 },
      { pts: [[309, 288], [334, 285], [362, 281], [388, 279.5], [412, 282]], w: 1.1 },
      { pts: [[293, 282.5], [300, 286.5], [307, 282.5]], w: 1 },
      { pts: [[296.8, 564.5], [300, 570.5], [303.2, 564.5]], w: 1.2 }
    ]},
    { id: 'detalhe-maos', side: 'par', lines: [
      { pts: [[51.9, 746.6], [66, 739.8], [76.2, 727.9], [82.5, 710.9], [84.4, 699]], w: 0.9 },
      { pts: [[97.6, 762.1], [81.1, 762.1], [66.5, 762.6], [58.3, 762.6]], w: 0.9 }
    ]},
    { id: 'detalhe-joelhos', side: 'par', lines: [
      { pts: [[228, 955], [227, 968], [232.5, 980], [241, 985], [249.5, 980], [255, 968], [254, 955]], w: 1 }
    ]},
    { id: 'detalhe-pes', side: 'par', lines: [
      { pts: [[205, 1349.5], [206.5, 1340]], w: 0.9 },
      { pts: [[216, 1351.5], [217, 1341]], w: 0.9 },
      { pts: [[227, 1353.5], [227.5, 1342.5]], w: 0.9 },
      { pts: [[239, 1354.5], [239, 1342]], w: 0.9 }
    ]}
  ]);

  /* ---------------- vista posterior ---------------- */
  geo.add('posterior', [
    pele(),
    { id: 'detalhe-nuca', side: 'meio', lines: [
      { pts: [[300, 198], [300, 232]], w: 1 },
      { pts: [[241, 115], [240, 137], [242.5, 162]], w: 0.8 },
      { pts: [[359, 115], [360, 137], [357.5, 162]], w: 0.8 }
    ]},
    { id: 'detalhe-dorso', side: 'meio', lines: [
      { pts: [[300, 240], [300, 320], [300, 400], [300, 480], [300, 560], [300, 640]], w: 1 },
      { pts: [[256, 308], [253, 345], [248, 385], [244, 410], [234, 402], [222, 385]], w: 0.9 },
      { pts: [[344, 308], [347, 345], [352, 385], [356, 410], [366, 402], [378, 385]], w: 0.9 }
    ]},
    { id: 'detalhe-gluteos', side: 'meio', lines: [
      { pts: [[300, 668], [300, 700], [300, 727]], w: 1.1 },
      { pts: [[291, 741], [272, 750.5], [248, 751], [224, 743]], w: 1 },
      { pts: [[309, 741], [328, 750.5], [352, 751], [376, 743]], w: 1 }
    ]},
    { id: 'detalhe-joelhos', side: 'par', lines: [
      { pts: [[223, 984], [232, 988], [241, 989], [250, 988], [259, 984]], w: 1 }
    ]},
    { id: 'detalhe-pes', side: 'par', lines: [
      { pts: [[229.5, 1232], [233, 1262], [233.5, 1290], [229.5, 1312]], w: 0.9 },
      { pts: [[248, 1232], [244, 1262], [243, 1290], [245.5, 1312]], w: 0.9 },
      { pts: [[224.5, 1300], [221, 1320], [222.5, 1340], [229.5, 1352.5]], w: 0.9 }
    ]}
  ]);
})(window.CinesiAtlas);
