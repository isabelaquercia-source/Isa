/* CinesiAtlas · geometria: geo-base · silhueta do corpo (pele) nas duas vistas e pontos de referência.
   Tudo o que os outros arquivos de geometria desenham se apoia aqui: use CA.atlasGeo.landmarks e CA.atlasGeo.guides.

   FIGURA: adulto atlético de aparência neutra, de pé em posição anatômica, 8 cabeças de altura.
     Altura: vértex em y = 45, planta dos pés em y = 1355 (1310 unidades). Cabeça (vértex ao queixo) = 164 = 1/8 da altura.
     Grade de 8 cabeças (a cada 163,75): 45, 208.8, 372.5, 536.3, 700, 863.8, 1027.5, 1191.3, 1355
       0 vértex · 1 queixo · 2 mamilos (um pouco abaixo da linha) · 3 cintura (526.5) e umbigo (556) · 4 sínfise púbica (698; a virilha fecha em 722)
       5 meio da coxa e ponta dos dedos da mão · 6 logo abaixo do joelho (interlinha em 982 = 28,5% da altura) · 7 meio da perna · 8 planta dos pés
     Larguras (unidades): crânio 117 · pescoço 84 · biacromial 274 · ombros, de deltoide a deltoide em y = 320, 348
       tórax em y = 420 239 · cintura 198 · quadril nos trocânteres 229 · coxa 111 (alta) e 99 (meio) · joelho 73
       panturrilha 83 · tornozelo 48 · braço 59 · cotovelo 53 · antebraço 58 · punho 39 (membro superior: larguras perpendiculares ao eixo)
     Membro superior: braço abduzido 15 graus (ombro -> cotovelo), antebraço a 10,5 graus e eixo da mão a 8,1 graus da vertical; antebraço supinado
       (palma para a frente na vista anterior, polegar para fora). O punho (y = 695) fica na altura do trocânter maior (y = 684); a ponta do dedo médio, no meio da coxa.
     Membro inferior: pés afastados na largura do quadril (quadril, joelho e tornozelo quase na mesma vertical), pés rodados uns 10 graus para fora,
       vão visível entre as coxas logo abaixo da virilha.

   A silhueta é UMA forma só ('meio'), montada a partir da metade esquerda da prancha (x < 300) e do seu espelho, do topo da cabeça [300, 44.4] à virilha [300, 722]
   (a pele passa 0,6 acima do ponto vertex, para que ele fique dentro do contorno).
   As duas vistas usam o mesmo contorno; só muda a base do pé (dedos na vista anterior; calcanhar, na frente do hálux e do 2.º dedo, na posterior).
   Vista anterior: o lado esquerdo da prancha é o lado direito do corpo. Vista posterior: é o lado esquerdo do corpo. */
(function (CA) {
  'use strict';
  var geo = CA.atlasGeo;

  /* Pontos de referência. Coordenadas do lado ESQUERDO da prancha (x < 300) e da linha média; o espelho de um ponto [x, y] é [600 - x, y].
     Todos ficam dentro da silhueta. Os pontos do dorso (protuberanciaOccipital, c7, t7, t12, l3, l5, apiceDoSacro, coccix, espinhaDaEscapula,
     anguloInferiorDaEscapula, olecrano, eips, tuberIsquiatico, pregaGlutea, fossaPoplitea, calcanhar) valem para a vista posterior; os demais servem às duas vistas. */
  geo.landmarks = {
    /* linha média */
    vertex: [300, 45], queixo: [300, 209], incisuraJugular: [300, 270], processoXifoide: [300, 415], umbigo: [300, 556],
    sinfisePubica: [300, 698], protuberanciaOccipital: [300, 156], c7: [300, 236], t12: [300, 456], l5: [300, 584], apiceDoSacro: [300, 668],
    /* cabeça, ombro e tronco (lado esquerdo da prancha) */
    processoMastoide: [252, 168], acromio: [163, 271], ombro: [173, 292], axila: [186, 374], mamilo: [233, 388],
    anguloInferiorDaEscapula: [241.5, 377], espinhaDaEscapula: [256, 293], rebordoCostal: [211, 524], cristaIliaca: [204, 564], eias: [216, 622],
    eips: [265, 618],
    /* membro superior */
    cotovelo: [114.5, 510.3], epicondiloMedial: [136.3, 510.3], epicondiloLateral: [96.9, 498.6], olecrano: [118.3, 507.8], punho: [80.2, 695.2],
    baseDoPolegar: [62.4, 705.8], pontaDoDedoMedio: [61.4, 826.7],
    /* pelve e membro inferior */
    trocanterMaior: [191, 684], quadril: [241, 671], tuberIsquiatico: [257, 720], pregaGlutea: [241.2, 750], joelho: [239.6, 982],
    patela: [239.5, 961], fossaPoplitea: [239.7, 978], cabecaDaFibula: [209.3, 1006], tuberosidadeDaTibia: [238.6, 1012],
    tornozelo: [239.2, 1288], maleoloMedial: [261.6, 1285], maleoloLateral: [217.9, 1297], calcanhar: [241.2, 1342], pontaDoPe: [228.1, 1353],
    /* extras da linha média */
    glabela: [300, 119], anguloDoEsterno: [300, 303], t7: [300, 364], l3: [300, 540], coccix: [300, 690],
    /* extras do lado esquerdo da prancha */
    anguloDaMandibula: [254.5, 186], articulacaoEsternoclavicular: [287, 274], processoCoracoide: [191, 288], tuberculoMaiorDoUmero: [156, 288],
    tuberosidadeDeltoidea: [132.2, 398], cabecaDoRadio: [100.4, 515.3], estiloideDoRadio: [67.5, 689.9], estiloideDaUlna: [94.9, 693.1],
    pisiforme: [93.5, 703.5], cabecaDoSegundoMetacarpo: [55.9, 755.5], cabecaDoTerceiroMetacarpo: [68.5, 757.4],
    cabecaDoQuintoMetacarpo: [94.8, 752.3], pontaDoPolegar: [23.3, 765.7], pontaDoIndicador: [44, 817.4], pontaDoDedoAnelar: [80.7, 821.5],
    pontaDoDedoMinimo: [99.9, 804.8], eiai: [223, 647], tuberculoPubico: [284, 697], trocanterMenor: [228, 712],
    epicondiloLateralDoFemur: [209.8, 974], epicondiloMedialDoFemur: [271.8, 974], tuberculoDeGerdy: [219.3, 1002], pataDeGanso: [259.1, 1016],
    baseDoQuintoMetatarso: [209.5, 1325], cabecaDoPrimeiroMetatarso: [253.3, 1338]
  };

  /* Guias de largura, medidas no contorno (lado esquerdo da prancha; espelhe com 600 - x).
     Membros: corte horizontal no nível y, com a borda lateral (xLateral, de fora) e a medial (xMedial, de dentro); 'eixo' é o ponto do eixo do segmento
       nesse nível e 'largura' é a largura do segmento (no braço e no antebraço, que são inclinados, medida perpendicularmente ao eixo).
     Tronco, cabeça e pescoço: nível y e a borda do corpo em x (a meia-largura é 300 - x). */
  geo.guides = {
    bracoMeio: { y: 401.2, xLateral: 113.5, xMedial: 175.1, largura: 59.4, eixo: [143.8, 401.2] },
    antebracoMeio: { y: 602.8, xLateral: 72.7, xMedial: 123.1, largura: 49.6, eixo: [97.4, 602.8] },
    coxaMeio: { y: 826.5, xLateral: 190.4, xMedial: 289.4, largura: 99, eixo: [240.3, 826.5] },
    pernaMeio: { y: 1135, xLateral: 201.5, xMedial: 276.8, largura: 75.3, eixo: [239.4, 1135] },
    cintura: { y: 526.5, x: 201 },
    torax: { y: 420, x: 180.7 },
    /* extras */
    cabeca: { y: 105, x: 241.3 },
    pescoco: { y: 211, x: 258.2 },
    ombros: { y: 320, x: 126.1 },
    quadris: { y: 686.5, x: 185.4 },
    cotovelo: { y: 510.3, xLateral: 87.6, xMedial: 142.6, largura: 53.3, eixo: [114.5, 510.3] },
    antebracoLargo: { y: 544, xLateral: 78.2, xMedial: 137.2, largura: 58.1, eixo: [108.2, 544] },
    punho: { y: 695.2, xLateral: 60.6, xMedial: 99.4, largura: 38.7, eixo: [80.2, 695.2] },
    coxaAlta: { y: 745, xLateral: 186.4, xMedial: 297.1, largura: 110.7, eixo: [240.7, 745] },
    joelho: { y: 982, xLateral: 205.1, xMedial: 278.2, largura: 73.1, eixo: [239.6, 982] },
    panturrilha: { y: 1087, xLateral: 198.1, xMedial: 281.3, largura: 83.2, eixo: [239.5, 1087] },
    tornozelo: { y: 1251.5, xLateral: 214.4, xMedial: 262, largura: 47.6, eixo: [239.2, 1251.5] },
    pe: { y: 1338, xLateral: 197.2, xMedial: 260.3, largura: 63.1 },
    /* eixos dos segmentos (de -> até, nomes de geo.landmarks) e ângulo com a vertical, em graus (positivo = afasta-se da linha média para baixo) */
    eixos: {
      braco: { de: 'ombro', ate: 'cotovelo', angulo: 15 }, antebraco: { de: 'cotovelo', ate: 'punho', angulo: 10.5 }, mao: { de: 'punho', ate: 'pontaDoDedoMedio', angulo: 8.1 },
      coxa: { de: 'quadril', ate: 'joelho', angulo: 0.3 }, perna: { de: 'joelho', ate: 'tornozelo', angulo: 0.1 }
    },
    /* grade de 8 cabeças (topo da cabeça em y = 45, planta dos pés em y = 1355) */
    grade: { topo: 45, base: 1355, cabeca: 163.75, linhas: [45, 208.8, 372.5, 536.3, 700, 863.8, 1027.5, 1191.3, 1355] }
  };

  /* Contorno da pele: metade esquerda da prancha, no sentido vértex -> lado da cabeça -> ombro -> braço (por fora) -> mão -> braço (por dentro)
     -> tronco -> perna (por fora) -> pé -> perna (por dentro) -> virilha. 'c' marca canto vivo (entre os dedos, vão axilar, virilha). */
  var lateral = [
    /* cabeça: do vértex à têmpora */
    [300, 44.4], [282, 46.5], [265.5, 52.8], [253, 63.8], [245.3, 79.5], [241.8, 97.5], [241.4, 112], [242.5, 121.5],
    /* orelha */
    [238, 121], [234, 127], [233, 139], [234.8, 152], [238.5, 161.5], [243, 165],
    /* mandíbula e pescoço */
    [246, 174], [249.6, 184.5], [253.8, 192], [256.4, 199.5], [257.8, 207], [258.2, 215], [257.4, 223],
    /* trapézio e ombro (deltoide) */
    [253.6, 231], [245, 239.3], [231, 246.5], [213.1, 252], [194.7, 256.5], [179.5, 260], [167.5, 262.8], [157, 266.5], [147.5, 272.5], [140, 281],
    [134.5, 292.5], [129.6, 308], [125, 324], [121.2, 341], [118.6, 358],
    /* braço, borda lateral */
    [116.9, 376], [114.7, 394], [111.6, 411], [107.5, 430], [102.9, 449], [96.8, 475], [91.4, 497.2],
    /* antebraço, borda lateral (radial) */
    [85.1, 518.2], [79.7, 536.3], [76.1, 558.6], [74.1, 583.1], [72.2, 609.5], [69.9, 635.9], [67, 662.1], [63.8, 682.5],
    /* mão: eminência tenar e polegar */
    [59.4, 698.5], [53.2, 707.1], [46, 716.5], [38.7, 725.6], [24.7, 749.1], [19, 759.7], [18.8, 765.3], [21.5, 768.5], [25.7, 769.5], [30.5, 766.7],
    [37.4, 756.9], [43.2, 748], [46.2, 744.9],
    /* mão: indicador */
    [48.6, 747.6], [48.7, 754.9], [47.2, 765.8], [44.9, 780.4], [41.5, 799.4], [39.7, 812.3], [40.9, 817.9], [43.9, 819.9], [47.4, 819.1],
    [50.6, 814.3], [53.5, 801.6], [57.2, 782.7], [60, 772.3, 'c'],
    /* mão: dedo médio */
    [59.3, 784.5], [57.2, 806.5], [56.2, 820.9], [57.9, 827.1], [61.2, 829], [64.8, 827.8], [67.7, 822.1], [69.8, 807.8], [72.2, 785.9],
    [74.2, 773.9, 'c'],
    /* mão: anelar */
    [75.2, 783.8], [75, 803.6], [75.3, 816.9], [77.4, 822.4], [80.7, 824], [84, 822.5], [86.3, 817.1], [87.1, 803.8], [87.7, 784], [88.7, 769.5, 'c'],
    /* mão: mínimo e borda ulnar (hipotenar) */
    [91.4, 776.7], [93.1, 791.7], [94.7, 802.3], [97.1, 806.5], [100.2, 807.4], [103, 805.9], [104.6, 801.4], [104.2, 790.6], [102.9, 775.6],
    [102.2, 764.1], [104.2, 752.2], [105.3, 738.3], [104.4, 723.1], [101.5, 708.9],
    /* antebraço, borda medial (ulnar) */
    [99.5, 693], [103.7, 672.7], [110, 647.1], [117.3, 621.7], [125, 596.4], [131.8, 570.9], [136.7, 546.9], [139.5, 526.4],
    /* braço, borda medial até o vértice do vão axilar */
    [142.9, 508.6], [147.3, 486.3], [157, 456.2], [165.9, 430.5], [172.2, 408.8], [177, 397, 'c'],
    /* tronco: tórax, cintura e quadril */
    [179.3, 413], [183.4, 433], [188.8, 457], [194, 478], [198, 497], [200.2, 514], [201, 530], [200.3, 547], [198.3, 565], [195.4, 586], [192, 610],
    [188.9, 636], [186.6, 660], [185.5, 684],
    /* coxa e joelho, borda lateral */
    [185.5, 708], [186.2, 736], [187.3, 772], [189.3, 812], [192.8, 852], [197.6, 890], [202.4, 922], [205.2, 945], [205.8, 965], [205, 983],
    /* perna, borda lateral */
    [203.8, 1001], [201.8, 1020], [199.5, 1044], [198, 1070], [198.6, 1100], [201.2, 1132], [205, 1166], [209.3, 1202], [212.8, 1234], [214.6, 1256],
    [214.4, 1274]
  ];
  var peAnterior = [
    /* maléolo lateral, borda lateral do pé, dedos (do 5.º ao hálux), borda medial e maléolo medial */
    [212.9, 1285], [211.7, 1296], [212.3, 1306], [211, 1315], [207.5, 1323], [202.4, 1331], [196.8, 1338.5], [192.2, 1344.5], [190.1, 1349.5],
    [191.1, 1353.5], [194, 1355.5], [197.1, 1353.5], [198.7, 1347, 'c'], [200.1, 1354], [204, 1356.5], [208.1, 1354.5], [209.7, 1347.5, 'c'],
    [211, 1355], [215.5, 1357.5], [220, 1355], [221.7, 1347.5, 'c'], [223, 1355.5], [228, 1358], [232.5, 1355.5], [234.2, 1346, 'c'],
    [235.6, 1353.5], [241, 1358], [249, 1359], [255.5, 1356], [259.1, 1349.5], [260.3, 1340.5], [259.8, 1329], [261, 1316], [263.4, 1301.5],
    [266.6, 1287]
  ];
  var pePosterior = [
    /* igual ao pé anterior até o 3.º dedo; depois o calcanhar (na frente do 2.º dedo e do hálux) e a borda medial */
    [212.9, 1285], [211.7, 1296], [212.3, 1306], [211, 1315], [207.5, 1323], [202.4, 1331], [196.8, 1338.5], [192.2, 1344.5], [190.1, 1349.5],
    [191.1, 1353.5], [194, 1355.5], [197.1, 1353.5], [198.7, 1347, 'c'], [200.1, 1354], [204, 1356.5], [208.1, 1354.5], [209.7, 1347.5, 'c'],
    [211, 1355], [215.5, 1357.5], [220, 1355], [221.7, 1347.5, 'c'], [223.1, 1354.5], [228.5, 1357.8], [238, 1359], [249, 1359], [255.5, 1356],
    [259.1, 1349.5], [260.3, 1340.5], [259.8, 1329], [261, 1316], [263.4, 1301.5], [266.6, 1287]
  ];
  var medial = [
    /* perna, borda medial */
    [263.2, 1268], [261.8, 1244], [262.9, 1218], [266.4, 1190], [271.8, 1160], [277.3, 1132], [280.6, 1108], [281.3, 1088], [279.4, 1068],
    [276.6, 1048], [275, 1030], [275.3, 1014],
    /* joelho e coxa, borda medial até a virilha */
    [277.2, 998], [278.3, 980], [278.2, 962], [278.6, 944], [279.6, 924], [281.8, 896], [285.3, 862], [289.2, 828], [292.6, 796], [295.2, 768],
    [297.2, 744], [298.7, 729], [300, 722, 'c']
  ];
  function espelho(p) { return p[2] ? [600 - p[0], p[1], p[2]] : [600 - p[0], p[1]]; }
  /* corpo inteiro: metade esquerda + espelho (sem repetir o vértex e a virilha, que ficam na linha média) */
  function corpo(pe) {
    var metade = lateral.concat(pe, medial);
    return metade.concat(metade.slice(1, -1).reverse().map(espelho));
  }
  var contornoAnterior = corpo(peAnterior), contornoPosterior = corpo(pePosterior);
  /* contorno pronto de cada vista (lista de pontos do blob), para quem precisar recortar ou conferir limites */
  geo.silhueta = { anterior: contornoAnterior, posterior: contornoPosterior };

  geo.add('anterior', [
    { id: 'pele', side: 'meio', shapes: [{ blob: contornoAnterior, smooth: 1 }], fibers: null, label: [300, 470] },
    { id: 'detalhe-rosto', side: 'meio', lines: [
      { pts: [[293.5, 159.5], [295, 164.5], [300, 166.5], [305, 164.5], [306.5, 159.5]], w: 1.1 },   // base do nariz
      { pts: [[287.5, 181.5], [294, 180.5], [300, 181.5], [306, 180.5], [312.5, 181.5]], w: 1.2 },   // boca
      { pts: [[294.5, 189.5], [300, 190.6], [305.5, 189.5]], w: 0.8 },   // sulco abaixo do lábio
      { pts: [[255.3, 191.5], [262.5, 198.3], [273, 204.4], [286, 208.3], [300, 209.6], [314, 208.3], [327, 204.4], [337.5, 198.3], [344.7, 191.5]], w: 1.1 }   // mandíbula e queixo
    ] },
    { id: 'detalhe-olhos', side: 'par', lines: [
      { pts: [[262.5, 119], [269, 115.3], [279, 114.6], [289, 117.6]], w: 1.2 },   // sobrancelha
      { pts: [[266, 130.2], [271, 126.4], [277, 125.2], [283.5, 126.4], [288, 129.6]], w: 1.2 },   // pálpebra superior
      { pts: [[269, 132], [277, 133.8], [285, 132.2]], w: 0.7 },   // pálpebra inferior
      { pts: [[273.2, 126.6], [273.8, 130.6], [277.2, 132.4], [280.6, 130.6], [281.2, 126.6]], w: 0.8 },   // íris
      { pts: [[238, 128.5], [236.5, 138], [237.5, 150], [240, 157]], w: 0.9 }   // orelha
    ] },
    { id: 'detalhe-claviculas', side: 'par', lines: [
      { pts: [[290, 273.5], [275, 275.5], [257, 274.5], [236, 271], [213, 270], [193, 271.5], [177.5, 272.5]], w: 1.1 },   // clavícula
      { pts: [[290.5, 263], [294.5, 269], [300, 271.5]], w: 0.9 }   // incisura jugular
    ] },
    { id: 'detalhe-umbigo', side: 'meio', lines: [
      { pts: [[297, 552], [296.3, 556.5], [300, 560.5], [303.7, 556.5], [303, 552]], w: 1.2 }   // umbigo
    ] },
    { id: 'detalhe-torax', side: 'par', lines: [
      { pts: [[236, 388], [235.1, 390.1], [233, 391], [230.9, 390.1], [230, 388], [230.9, 385.9], [233, 385], [235.1, 385.9], [236, 388]], w: 0.9 },   // mamilo
      { pts: [[177.3, 395], [179.6, 385], [183, 373], [185.4, 361]], w: 0.9 }   // prega axilar anterior
    ] },
    { id: 'detalhe-virilha', side: 'par', lines: [
      { pts: [[227, 647], [240.5, 663], [255, 676.5]], w: 0.9 }   // prega inguinal
    ] },
    { id: 'detalhe-joelhos', side: 'par', lines: [
      { pts: [[227.5, 949], [225.6, 956.5], [227, 964.5], [231.5, 971.5], [236.3, 975.6], [239.6, 976.6], [242.9, 975.6], [247.7, 971.5], [252.2, 964.5], [253.6, 956.5], [251.7, 949]], w: 1 },   // patela: bordas e ápice (para baixo)
      { pts: [[231.5, 945.3], [239.6, 943.4], [247.7, 945.3]], w: 0.8 },   // patela: base
      { pts: [[233.6, 981.5], [235, 990.5], [236.4, 999]], w: 0.8 },   // ligamento da patela, borda lateral
      { pts: [[245.6, 981.5], [244.6, 990.5], [243.4, 999]], w: 0.8 }   // ligamento da patela, borda medial
    ] },
    { id: 'detalhe-cotovelos', side: 'par', lines: [
      { pts: [[102.6, 500.6], [110.3, 506.8], [118.7, 510.2], [128.5, 510.3]], w: 0.8 }   // prega do cotovelo
    ] },
    { id: 'detalhe-maos', side: 'par', lines: [
      { pts: [[49.4, 742.9], [61.2, 733.8], [69.2, 720.4], [72.6, 703.6]], w: 0.9 },   // prega tenar
      { pts: [[102.8, 753.1], [87.5, 755.9], [73.2, 759.8], [61.7, 764.9]], w: 0.9 },   // prega palmar distal
      { pts: [[64.2, 694.9], [80.1, 697.6], [96.1, 697.4]], w: 0.8 },   // prega do punho
      { pts: [[43.8, 788.1], [55.4, 790.3]], w: 0.8 },   // pregas dos dedos: indicador
      { pts: [[41.3, 804.1], [52.1, 806.1]], w: 0.8 },
      { pts: [[58.7, 793.8], [70.9, 795.1]], w: 0.8 },   // médio
      { pts: [[57.2, 811.7], [68.7, 812.9]], w: 0.8 },
      { pts: [[75.4, 791.8], [87.2, 792]], w: 0.8 },   // anelar
      { pts: [[75.5, 808.4], [86.5, 808.6]], w: 0.8 },
      { pts: [[92.3, 782.2], [103.1, 781.2]], w: 0.8 },   // mínimo
      { pts: [[94, 795.5], [103.9, 794.5]], w: 0.8 },
      { pts: [[25.5, 748.5], [37.6, 755.9]], w: 0.8 }   // polegar
    ] },
    { id: 'detalhe-pes', side: 'par', lines: [
      { pts: [[198.7, 1347], [200.3, 1340]], w: 0.8 },   // separação dos dedos
      { pts: [[209.7, 1347.5], [210.8, 1340]], w: 0.8 },
      { pts: [[221.7, 1347.5], [222.3, 1339.5]], w: 0.8 },
      { pts: [[234.2, 1346], [234.3, 1337]], w: 0.8 },
      { pts: [[240.6, 1353], [247.6, 1350.6], [254.6, 1353]], w: 0.8 }   // unha do hálux
    ] }
  ]);

  geo.add('posterior', [
    { id: 'pele', side: 'meio', shapes: [{ blob: contornoPosterior, smooth: 1 }], fibers: null, label: [300, 470] },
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
      { pts: [[177.3, 395], [179.6, 385], [183, 373], [185.4, 361]], w: 0.9 },   // prega axilar posterior
      { pts: [[263, 616], [265, 620], [267.5, 616.5]], w: 0.9 }   // fossa lombar (sobre a eips)
    ] },
    { id: 'detalhe-gluteos', side: 'par', lines: [
      { pts: [[296.4, 738], [282.3, 747.5], [263.2, 752.5], [243.2, 752], [227.3, 747]], w: 1.1 }   // prega glútea
    ] },
    { id: 'detalhe-cotovelos', side: 'par', lines: [
      { pts: [[113.3, 499.4], [107.2, 504.8], [109, 513.5], [115.6, 517.6], [123.7, 512.8], [124.6, 503.6]], w: 0.9 }   // olécrano
    ] },
    { id: 'detalhe-joelhos', side: 'par', lines: [
      { pts: [[223.7, 978], [233.7, 980.5], [245.7, 980.5], [256.7, 977.5]], w: 1 }   // prega poplítea
    ] },
    { id: 'detalhe-maos', side: 'par', lines: [
      { pts: [[51, 756.7], [55.9, 755], [59.9, 758.3]], w: 0.9 },   // nós dos dedos (cabeças dos metacarpos)
      { pts: [[63.7, 759.3], [68.7, 756.9], [73.2, 760.3]], w: 0.9 },
      { pts: [[77.3, 758.6], [81.9, 756], [86.3, 758.8]], w: 0.9 },
      { pts: [[91, 754.3], [94.8, 751.8], [99, 753.5]], w: 0.9 },
      { pts: [[43.5, 790.2], [54.9, 792.3]], w: 0.8 },   // articulações interfalângicas proximais
      { pts: [[58.6, 796.1], [70.5, 797.4]], w: 0.8 },
      { pts: [[75.4, 793.9], [87, 794.1]], w: 0.8 },
      { pts: [[92.6, 783.9], [103.1, 782.9]], w: 0.8 },
      { pts: [[41.3, 809.9], [41.5, 815.7], [47.7, 816.9], [49.9, 811.5]], w: 0.8 },   // unhas
      { pts: [[57.7, 818.2], [58.3, 824.7], [64.9, 825.4], [66.8, 819.1]], w: 0.8 },
      { pts: [[76.5, 814.3], [77.6, 820.2], [83.9, 820.3], [85.3, 814.4]], w: 0.8 },
      { pts: [[95.4, 799.2], [97, 804.3], [102.7, 803.7], [103.3, 798.5]], w: 0.8 },
      { pts: [[23.1, 756], [20.6, 762.9], [27, 766.8], [32, 761.4]], w: 0.8 }
    ] },
    { id: 'detalhe-pes', side: 'par', lines: [
      { pts: [[235.4, 1236], [235.6, 1258], [234.2, 1278], [230.4, 1297], [226.2, 1314], [223.4, 1330], [221.7, 1347.5]], w: 0.9 },   // tendão do calcâneo e calcanhar, lado lateral
      { pts: [[246.9, 1236], [247.1, 1258], [248.2, 1278], [252, 1296], [256.2, 1310]], w: 0.9 },   // tendão do calcâneo, lado medial
      { pts: [[198.7, 1347], [200.3, 1341]], w: 0.8 },   // separação dos dedos laterais
      { pts: [[209.7, 1347.5], [210.8, 1341]], w: 0.8 }
    ] }
  ]);
})(window.CinesiAtlas);
