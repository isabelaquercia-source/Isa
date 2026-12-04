/* CinesiAtlas · GEOMETRIA DE ENSAIO do atlas 2D (só para o laboratório tools/lab-atlas.html).
   Figura simplificada, mas completa em estrutura, para desenvolver e testar o motor (js/atlas/atlas.js)
   enquanto a geometria real (js/atlas/geo-*.js) não chega. NÃO é anatomia de referência: as formas são
   aproximadas. Usa só ids reais do registro e o formato descrito em js/atlas/geom.js.
   Cobre: silhueta de pele nas duas vistas, músculos superficiais pares, profundos, ossos (com área e só com
   traços), nervos e artérias (traços com espessura), conectivo (faixas, tendões e uma peça fina na linha média),
   fibras nos dois formatos ({ angle } e { fan }), detalhes de traço fino e sobreposições com z. */
(function (CA) {
  'use strict';
  var geo = CA.atlasGeo;

  /* ---------- construtores curtos ---------- */
  function blob(pts, smooth) { return { blob: pts, smooth: smooth == null ? 1 : smooth }; }
  function fuso(a, b, w, o) { o = o || {}; return { spindle: { a: a, b: b, w: w, peak: o.peak, bias: o.bias, ta: o.ta, tb: o.tb } }; }
  function elipse(c, rx, ry, rot) { return { ellipse: { c: c, rx: rx, ry: ry, rot: rot || 0 } }; }
  function traco(pts, w, smooth) { return { pts: pts, w: w || 1, smooth: smooth == null ? 1 : smooth }; }
  /* contorno inteiro a partir da metade esquerda (do topo, descendo pelo lado esquerdo, até a linha média embaixo) */
  function inteiro(metade) {
    var dir = metade.slice(1, -1).reverse().map(function (p) { return p[2] ? [600 - p[0], p[1], p[2]] : [600 - p[0], p[1]]; });
    return metade.concat(dir);
  }

  /* ---------- pele: a mesma silhueta serve às duas vistas ---------- */
  var METADE = [
    [300, 34], [276, 38], [259, 58], [255, 90], [258, 118], [266, 140],            // cabeça
    [274, 160], [273, 182],                                                       // pescoço
    [258, 196], [226, 206], [198, 214], [178, 228], [166, 254], [162, 290],       // ombro
    [156, 340], [150, 400], [144, 450], [138, 480],                               // braço, por fora
    [128, 520], [118, 580], [112, 640], [108, 668],                               // antebraço, por fora
    [100, 692], [92, 730], [96, 766], [108, 786], [122, 784], [132, 760], [134, 720], [136, 690],   // mão
    [136, 668], [146, 620], [160, 540], [168, 492], [172, 470],                   // antebraço, por dentro
    [180, 420], [190, 350], [196, 316], [200, 300, 'c'],                          // braço, por dentro, e axila
    [204, 340], [210, 400], [218, 460], [222, 510], [218, 560], [208, 610], [200, 660], [196, 700],   // tronco e quadril
    [196, 760], [202, 850], [212, 930], [216, 975], [214, 1010],                  // coxa, por fora, e joelho
    [206, 1060], [204, 1110], [210, 1180], [224, 1250], [230, 1290], [230, 1312], // perna, por fora
    [218, 1338], [204, 1356], [210, 1370], [240, 1374], [266, 1366], [270, 1346], // pé
    [264, 1312], [262, 1288], [272, 1200], [276, 1110], [272, 1050],              // perna, por dentro
    [270, 1005], [274, 975], [284, 900], [293, 810], [298, 750], [300, 728, 'c']  // coxa, por dentro
  ];
  var PELE = { id: 'pele', side: 'meio', shapes: [blob(inteiro(METADE), 1)] };

  /* ---------- esqueleto (quase igual nas duas vistas) ---------- */
  function costelas() {
    var meia = [58, 70, 78, 84, 88, 90, 88, 82, 70], linhas = [];
    meia.forEach(function (hw, i) {
      var y = 232 + i * 24, pts = [[292, y], [300 - hw * 0.6, y - 4], [300 - hw, y + 10], [300 - hw * 0.85, y + 26], [300 - hw * 0.35, y + 34]];
      if (i < 7) pts.push([294, y + 28]);
      linhas.push(traco(pts, 5, 1));
    });
    return linhas;
  }
  function esqueleto(vista) {
    var itens = [
      { id: 'escapula', z: -2, shapes: [blob([[250, 226], [206, 220], [212, 262], [236, 316], [250, 280]], 0.8)] },
      { id: 'costelas', z: -1, lines: costelas() },
      { id: 'cranio', side: 'meio', shapes: [elipse([300, 84], 43, 50), blob([[264, 118], [270, 150], [288, 166], [312, 166], [330, 150], [336, 118], [318, 134], [282, 134]], 0.9)] },
      { id: 'coluna-cervical', side: 'meio', shapes: [blob([[292, 150], [308, 150], [310, 206], [290, 206]], 0.4)], lines: [traco([[292, 170], [308, 170]]), traco([[291, 188], [309, 188]])] },
      { id: 'coluna-toracica', side: 'meio', shapes: [blob([[289, 206], [311, 206], [313, 440], [287, 440]], 0.4)], lines: [246, 286, 326, 366, 404].map(function (y) { return traco([[289, y], [311, y]]); }) },
      { id: 'coluna-lombar', side: 'meio', shapes: [blob([[286, 440], [314, 440], [318, 600], [282, 600]], 0.4)], lines: [472, 504, 536, 568].map(function (y) { return traco([[286, y], [314, y]]); }) },
      { id: 'sacro', side: 'meio', z: 1, shapes: [blob([[280, 600], [320, 600], [312, 660], [300, 692], [288, 660]], 0.7)] },
      { id: 'clavicula', z: 1, shapes: [fuso([292, 216], [200, 214], 9, { ta: 6, tb: 6 })] },
      { id: 'umero', shapes: [blob([[186, 226], [202, 232], [203, 254], [193, 290], [172, 440], [176, 462], [160, 474], [148, 462], [158, 440], [178, 286], [176, 250]], 0.8)] },
      { id: 'radio', shapes: [fuso([152, 476], [120, 664], 9, { ta: 7, tb: 8 })] },
      { id: 'ulna', shapes: [fuso([168, 474], [132, 664], 8, { ta: 8, tb: 5 })] },
      { id: 'ossos-da-mao', shapes: [blob([[108, 670], [134, 670], [132, 720], [126, 770], [108, 776], [100, 730]], 0.9)], lines: [traco([[110, 712], [108, 772]]), traco([[118, 712], [118, 778]]), traco([[126, 712], [127, 770]])] },
      { id: 'osso-do-quadril', shapes: [blob([[290, 612], [268, 580], [232, 566], [208, 584], [204, 616], [222, 650], [232, 690], [252, 716], [280, 722], [294, 704], [284, 670]], 1)] },
      { id: 'femur', z: 1, shapes: [blob([[222, 664], [240, 650], [256, 660], [256, 682], [246, 700], [248, 930], [262, 968], [258, 998], [240, 1004], [222, 996], [220, 966], [234, 930], [234, 704], [222, 690]], 0.8)] },
      { id: 'tibia', shapes: [blob([[222, 1010], [260, 1010], [262, 1036], [254, 1066], [254, 1270], [262, 1300], [248, 1312], [240, 1300], [242, 1270], [240, 1066], [224, 1040]], 0.8)] },
      { id: 'fibula', shapes: [fuso([220, 1030], [232, 1308], 8, { ta: 7, tb: 7 })] },
      { id: 'ossos-do-pe', shapes: [blob([[232, 1312], [264, 1312], [268, 1350], [262, 1368], [212, 1370], [208, 1354], [226, 1336]], 0.9)] }
    ];
    if (vista === 'anterior') {
      itens.push({ id: 'esterno', side: 'meio', z: 2, shapes: [blob([[292, 222], [308, 222], [306, 330], [300, 348], [294, 330]], 0.6)] });
      itens.push({ id: 'patela', z: 2, shapes: [elipse([240, 984], 14, 16)] });
    } else {
      itens.push({ id: 'calcaneo', z: 2, shapes: [blob([[236, 1318], [258, 1318], [262, 1352], [250, 1368], [236, 1362]], 0.9)] });
    }
    return itens;
  }

  /* ---------- peças comuns às duas vistas ---------- */
  var DELTOIDE = { id: 'deltoide', z: 2, fibers: { fan: [180, 340] }, shapes: [blob([[226, 207], [200, 212], [178, 226], [165, 254], [163, 290], [170, 322], [182, 338], [192, 316], [202, 280], [214, 240]], 1)] };
  var TRATO = { id: 'trato-iliotibial', z: 1, shapes: [blob([[200, 716], [210, 718], [214, 850], [220, 970], [222, 1004], [214, 1006], [210, 960], [203, 850]], 0.8)] };
  var GRACIL = { id: 'gracil', fibers: { angle: 94 }, shapes: [fuso([294, 744], [274, 1000], 9, { ta: 4, tb: 3 })] };
  var DEDOS = { id: 'detalhe-dedos', lines: [traco([[106, 740], [108, 774]]), traco([[114, 742], [117, 782]]), traco([[123, 740], [126, 776]]), traco([[216, 1352], [218, 1370]]), traco([[228, 1352], [230, 1372]]), traco([[242, 1352], [243, 1372]])] };

  /* ================= VISTA ANTERIOR ================= */
  geo.add('anterior', [PELE].concat(esqueleto('anterior'), [
    /* profundos */
    { id: 'peitoral-menor', fibers: { fan: [226, 236] }, shapes: [blob([[228, 232], [264, 292], [252, 318], [236, 304], [220, 262]], 0.9)] },
    { id: 'psoas-maior', fibers: { angle: 98 }, shapes: [fuso([286, 460], [254, 704], 24, { tb: 6, ta: 8 })] },
    { id: 'iliaco', z: -1, fibers: { fan: [254, 708] }, shapes: [blob([[268, 566], [234, 560], [214, 590], [216, 630], [240, 676], [254, 702], [262, 640]], 1)] },
    { id: 'vasto-intermedio', fibers: { angle: 90 }, shapes: [fuso([236, 700], [240, 952], 50, { peak: 0.5, ta: 14, tb: 16 })] },

    /* artérias e nervos (só traços) */
    { id: 'aorta', side: 'meio', lines: [traco([[300, 250], [296, 300], [298, 420], [300, 560]], 8)] },
    { id: 'arteria-femoral', lines: [traco([[298, 560], [280, 620], [262, 700], [258, 800], [262, 900], [266, 990]], 4)] },
    { id: 'arteria-braquial', lines: [traco([[212, 290], [188, 388], [170, 468]], 3)] },
    { id: 'plexo-braquial', lines: [traco([[282, 192], [240, 236], [200, 290]], 3.5), traco([[284, 204], [244, 246]], 2)] },
    { id: 'nervo-mediano', lines: [traco([[200, 290], [182, 390], [166, 470], [148, 570], [134, 672]], 2.5)] },
    { id: 'nervo-femoral', lines: [traco([[282, 560], [262, 650], [250, 720], [246, 830]], 3), traco([[250, 720], [262, 800], [266, 900]], 2)] },

    /* músculos superficiais */
    { id: 'esternocleidomastoideo', fibers: { angle: 66 }, shapes: [fuso([268, 150], [292, 204], 13, { ta: 5, tb: 4 })] },
    { id: 'trapezio-descendente', fibers: { angle: 148 }, shapes: [blob([[272, 172], [256, 194], [226, 205], [204, 214], [238, 214], [270, 206]], 0.9)] },
    { id: 'peitoral-maior', z: 1, fibers: { fan: [196, 296] }, shapes: [blob([[297, 222, 'c'], [262, 214], [230, 214], [214, 240], [202, 280], [200, 300], [214, 318], [240, 332], [272, 334], [297, 326, 'c']], 1)] },
    DELTOIDE,
    { id: 'biceps-braquial', fibers: { angle: 100 }, shapes: [fuso([186, 306], [156, 468], 26, { peak: 0.5, ta: 6, tb: 4 })] },
    { id: 'braquiorradial', z: 1, fibers: { angle: 100 }, shapes: [fuso([150, 440], [116, 640], 16, { peak: 0.35, tb: 3 })] },
    { id: 'flexores-do-antebraco', fibers: { angle: 101 }, shapes: [fuso([162, 482], [128, 660], 22, { peak: 0.35, ta: 6, tb: 8 })] },
    { id: 'reto-do-abdome', z: 1, fibers: { angle: 90 }, shapes: [blob([[298, 338, 'c'], [268, 340], [260, 372], [258, 440], [260, 520], [266, 600], [280, 660], [298, 694, 'c']], 0.8)],
      lines: [traco([[262, 398], [298, 396]], 1.5), traco([[259, 458], [298, 456]], 1.5), traco([[260, 520], [298, 520]], 1.5)] },
    { id: 'obliquo-externo', fibers: { angle: 55 }, shapes: [blob([[262, 344], [230, 338], [206, 332], [208, 380], [214, 440], [221, 505], [217, 560], [212, 598], [236, 622], [268, 606], [260, 520], [257, 440], [259, 372]], 0.9)] },
    { id: 'tensor-da-fascia-lata', fibers: { angle: 94 }, shapes: [fuso([214, 614], [206, 716], 16, { ta: 6, tb: 6 })] },
    { id: 'vasto-lateral', z: 1, fibers: { angle: 76 }, shapes: [blob([[214, 720], [206, 790], [207, 870], [214, 940], [226, 972], [234, 960], [226, 900], [220, 820], [220, 740]], 1)] },
    { id: 'reto-femoral', z: 2, fibers: { angle: 90 }, shapes: [fuso([232, 640], [240, 958], 46, { peak: 0.42, ta: 8, tb: 14 })] },
    { id: 'vasto-medial', z: 1, fibers: { angle: 118 }, shapes: [blob([[262, 850], [251, 900], [248, 945], [256, 975], [268, 972], [276, 940], [279, 895], [272, 855]], 1)] },
    { id: 'adutor-longo', fibers: { angle: 112 }, shapes: [blob([[296, 740, 'c'], [270, 712], [254, 720], [262, 790], [280, 860], [288, 880], [294, 830]], 0.9)] },
    GRACIL,
    { id: 'sartorio', z: 3, fibers: { angle: 82 }, shapes: [fuso([216, 618], [270, 1004], 13, { ta: 5, tb: 5 })] },
    { id: 'fibulares', fibers: { angle: 86 }, shapes: [fuso([210, 1046], [226, 1280], 12, { tb: 3 })] },
    { id: 'extensores-longos-dos-dedos', fibers: { angle: 86 }, shapes: [fuso([220, 1050], [236, 1290], 14, { peak: 0.4, tb: 4 })] },
    { id: 'tibial-anterior', z: 1, fibers: { angle: 87 }, shapes: [fuso([232, 1042], [246, 1290], 22, { peak: 0.32, tb: 5 })] },
    { id: 'gastrocnemio', fibers: { angle: 90 }, shapes: [blob([[262, 1044], [272, 1070], [275, 1120], [270, 1180], [260, 1215], [252, 1150], [252, 1080]], 1)] },

    /* conectivo */
    TRATO,
    { id: 'bainha-do-reto', side: 'meio', z: 2, shapes: [blob([[298, 336], [302, 336], [303, 520], [302, 694], [298, 694], [297, 520]], 0.4)] },
    { id: 'ligamento-da-patela', z: 3, shapes: [blob([[226, 956], [254, 956], [256, 985], [250, 1012], [246, 1044], [238, 1044], [234, 1012], [228, 985]], 0.9)] },

    /* detalhe */
    { id: 'detalhe-rosto', lines: [traco([[281, 97], [288, 93], [295, 97]]), traco([[283, 82], [292, 80]])] },
    { id: 'detalhe-nariz-boca', side: 'meio', lines: [traco([[300, 98], [297, 116], [303, 118]]), traco([[289, 134], [300, 137], [311, 134]])] },
    { id: 'detalhe-umbigo', side: 'meio', lines: [traco([[296, 566], [300, 571], [304, 566]])] },
    DEDOS
  ]));

  /* ================= VISTA POSTERIOR ================= */
  geo.add('posterior', [PELE].concat(esqueleto('posterior'), [
    /* profundos */
    { id: 'eretores-da-espinha', fibers: { angle: 90 }, shapes: [blob([[297, 170, 'c'], [286, 180], [276, 300], [272, 440], [274, 560], [282, 640], [297, 664, 'c']], 0.8)] },
    { id: 'romboides', z: 1, fibers: { angle: 150 }, shapes: [blob([[296, 226], [296, 300], [252, 318], [248, 244]], 0.6)] },
    { id: 'quadrado-do-lombo', z: -1, fibers: { angle: 80 }, shapes: [blob([[290, 500], [262, 510], [254, 580], [264, 600], [290, 596]], 0.7)] },
    { id: 'piriforme', fibers: { angle: 168 }, shapes: [fuso([290, 666], [210, 694], 22, { ta: 10, tb: 4 })] },

    /* artérias e nervos */
    { id: 'arteria-poplitea', lines: [traco([[254, 960], [250, 1010], [248, 1060]], 4)] },
    { id: 'arterias-tibiais', lines: [traco([[248, 1060], [252, 1180], [256, 1300]], 3)] },
    { id: 'nervo-isquiatico', lines: [traco([[282, 668], [256, 720], [248, 800], [246, 900], [246, 990]], 4.5)] },
    { id: 'nervo-tibial', lines: [traco([[246, 990], [244, 1100], [248, 1290]], 3)] },
    { id: 'nervo-fibular-comum', lines: [traco([[246, 990], [226, 1020], [214, 1052]], 2.5)] },

    /* músculos superficiais */
    { id: 'trapezio-descendente', z: 1, fibers: { angle: 150 }, shapes: [blob([[298, 152, 'c'], [284, 160], [274, 180], [256, 196], [226, 206], [204, 214], [236, 220], [272, 218], [298, 236, 'c']], 0.9)] },
    { id: 'trapezio-transverso', z: 1, fibers: { angle: 174 }, shapes: [blob([[298, 236, 'c'], [272, 218], [236, 220], [204, 214], [202, 232], [232, 252], [268, 268], [298, 276, 'c']], 0.9)] },
    { id: 'trapezio-ascendente', z: 1, fibers: { angle: 68 }, shapes: [blob([[298, 276, 'c'], [268, 268], [240, 256], [236, 272], [262, 350], [284, 420], [298, 446, 'c']], 0.9)] },
    DELTOIDE,
    { id: 'infraespinal', fibers: { fan: [196, 262] }, shapes: [blob([[244, 262], [212, 240], [200, 268], [206, 300], [226, 312], [248, 296]], 1)] },
    { id: 'redondo-maior', fibers: { angle: 158 }, shapes: [fuso([244, 330], [196, 306], 18, { ta: 8, tb: 4 })] },
    { id: 'latissimo-do-dorso', z: -1, fibers: { fan: [198, 304] }, shapes: [blob([[298, 446, 'c'], [284, 420], [262, 350], [244, 322], [214, 318], [200, 304], [206, 360], [212, 430], [220, 500], [226, 560], [250, 604], [298, 620, 'c']], 0.9)] },
    { id: 'triceps-braquial', fibers: { angle: 100 }, shapes: [fuso([186, 300], [152, 470], 30, { peak: 0.45, ta: 8, tb: 6 })] },
    { id: 'extensores-do-antebraco', fibers: { angle: 100 }, shapes: [fuso([156, 478], [124, 662], 28, { peak: 0.35, ta: 6, tb: 8 })] },
    { id: 'gluteo-medio', z: 1, fibers: { fan: [204, 676] }, shapes: [blob([[268, 584], [236, 570], [210, 588], [202, 630], [206, 668], [226, 640], [252, 620]], 1)] },
    { id: 'gluteo-maximo', z: 2, fibers: { fan: [204, 740] }, shapes: [blob([[296, 650], [282, 620], [252, 620], [226, 640], [206, 668], [200, 720], [214, 760], [252, 772], [288, 756], [297, 720]], 1)] },
    { id: 'adutor-magno', z: -1, fibers: { angle: 100 }, shapes: [blob([[296, 742, 'c'], [282, 760], [276, 800], [282, 880], [290, 900], [294, 830]], 0.9)] },
    GRACIL,
    { id: 'vasto-lateral', fibers: { angle: 80 }, shapes: [blob([[212, 760], [204, 820], [206, 890], [214, 950], [222, 985], [224, 930], [218, 860], [216, 790]], 1)] },
    { id: 'semimembranaceo', fibers: { angle: 90 }, shapes: [fuso([270, 790], [272, 1000], 24, { ta: 6, tb: 6 })] },
    { id: 'biceps-femoral', z: 1, fibers: { angle: 96 }, shapes: [fuso([246, 768], [222, 1004], 30, { ta: 6, tb: 6 })] },
    { id: 'semitendineo', z: 1, fibers: { angle: 88 }, shapes: [fuso([258, 768], [268, 1004], 22, { ta: 6, tb: 5 })] },
    { id: 'soleo', z: -1, fibers: { angle: 90 }, shapes: [blob([[208, 1100], [210, 1180], [222, 1236], [240, 1262], [258, 1240], [270, 1190], [274, 1110], [244, 1140]], 1)] },
    { id: 'fibulares', z: -2, fibers: { angle: 86 }, shapes: [fuso([210, 1060], [226, 1290], 10, { tb: 3 })] },
    { id: 'gastrocnemio', fibers: { angle: 90 }, shapes: [fuso([228, 1000], [232, 1190], 34, { peak: 0.4, ta: 10 }), fuso([256, 1000], [254, 1200], 36, { peak: 0.42, ta: 10 })] },

    /* conectivo */
    TRATO,
    { id: 'fascia-toracolombar', side: 'meio', z: 2, shapes: [blob([[300, 452], [274, 520], [262, 580], [272, 632], [300, 672], [328, 632], [338, 580], [326, 520]], 0.9)] },
    { id: 'tendao-calcaneo', z: 2, shapes: [blob([[230, 1196], [256, 1200], [252, 1250], [250, 1320], [240, 1322], [238, 1250]], 0.9)] },

    /* detalhe */
    { id: 'detalhe-coluna', side: 'meio', lines: [traco([[300, 170], [300, 440]])] },
    { id: 'detalhe-prega-glutea', lines: [traco([[214, 776], [250, 788], [290, 772]])] },
    DEDOS
  ]));
})(window.CinesiAtlas);
