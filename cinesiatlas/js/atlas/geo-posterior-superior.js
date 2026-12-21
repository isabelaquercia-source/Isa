/* CinesiAtlas · geometria: geo-posterior-superior · vista posterior, camada superficial da metade de cima do corpo.
   Desenha, de costas e com a pele retirada: o ventre occipital do occipitofrontal e a aponeurose epicrânica; o trapézio
   (partes descendente, transversa e ascendente, com a aponeurose em volta de C7); deltoide, infraespinal, redondo menor,
   redondo maior e latíssimo do dorso; tríceps braquial (cabeças longa, lateral e medial, o tendão e o ancôneo), braquiorradial
   (ventre e tendão até o estiloide do rádio), extensores do antebraço (ventres, lâmina de tendões no punho e fitas até os nós
   dos dedos), flexor ulnar do carpo visto de trás (id flexores-do-antebraco); e a fáscia toracolombar.
   Os tendões entram em `tendons` (tom claro, sem fibras). A margem posterior da ulna e o olécrano ficam sem músculo: são subcutâneos.

   Só a metade esquerda da prancha é desenhada (itens 'par', espelho automático); as duas peças da linha média (aponeurose
   epicrânica e fáscia toracolombar) são montadas com metade + espelho. Na vista posterior, a metade esquerda da prancha é o
   lado esquerdo do corpo.

   COMO OS PONTOS FORAM MARCADOS
     Origens e inserções saem de CA.atlasGeo.landmarks, pelo nome. O braço e o antebraço são inclinados; por isso os pontos
     desses segmentos são dados em coordenadas do próprio segmento: BR(t, d) e AB(t, d), em que t vai de 0 (início do eixo) a
     1 (fim do eixo) e d é a distância ao eixo, em unidades, positiva para o lado lateral (de fora). A espinha da escápula usa
     o mesmo recurso: ES(k, d), da raiz (k = 0) ao acrômio (k = 1), com d positivo para cima.
     Vizinhos que se tocam usam a MESMA borda (uma lista de pontos com canto vivo nas pontas), percorrida num sentido por um
     e no sentido contrário pelo outro: assim as duas formas coincidem exatamente, sem vão e sem sobreposição.

   ORDEM (z) NA CAMADA DOS MÚSCULOS, de baixo para cima
     redondo maior (1) < latíssimo do dorso e infraespinal (2) < ancôneo (2,5) < tríceps, braquiorradial, extensores e flexor ulnar (3) < redondo menor (4)
     < trapézio (5) < deltoide (6). O latíssimo passa por cima do ângulo inferior da escápula e da borda de baixo do redondo
     maior; a cabeça longa do tríceps desce entre o redondo menor (atrás dela) e o redondo maior (na frente dela).

   FIBRAS: no motor, { angle } é o ângulo do traço medido no sistema da prancha (x para a direita, y para BAIXO): 0 é
     horizontal, 90 é vertical, entre 0 e 90 o traço desce para a direita (na metade esquerda, desce em direção à linha
     média) e entre 90 e 180 desce para a esquerda (para fora). */
(function (CA) {
  'use strict';
  var geo = CA.atlasGeo, L = geo.landmarks, G = geo.guides, X = CA.geom.MID;

  /* ---------------- utilitários ---------------- */
  function r(n) { return Math.round(n * 10) / 10; }
  function esp(p) { return p[2] ? [2 * X - p[0], p[1], p[2]] : [2 * X - p[0], p[1]]; }
  /* forma da linha média: a metade começa e termina em x = 300 */
  function simetrico(metade) { return metade.concat(metade.slice(1, -1).reverse().map(esp)); }
  /* borda: trecho de contorno com canto vivo nas duas pontas. A curva de uma borda só depende dos pontos dela, então dois
     vizinhos que usam a mesma borda ficam com o limite idêntico. */
  function borda(pts) {
    var b = pts.map(function (p) { return [p[0], p[1]]; });
    b[0].push('c'); b[b.length - 1].push('c');
    return b;
  }
  function inv(b) { return b.slice().reverse(); }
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
  /* contorno fechado: emenda bordas (o fim de uma é o começo da seguinte) sem repetir o ponto da emenda */
  function contorno() {
    var out = [];
    function igual(a, b) { return Math.abs(a[0] - b[0]) < 0.01 && Math.abs(a[1] - b[1]) < 0.01; }
    for (var i = 0; i < arguments.length; i++) {
      arguments[i].forEach(function (p) {
        if (out.length && igual(out[out.length - 1], p)) { if (p[2]) out[out.length - 1] = p; return; }
        out.push(p);
      });
    }
    if (out.length > 1 && igual(out[0], out[out.length - 1])) out.pop();
    return out;
  }
  /* coordenadas de um segmento: t ao longo do eixo a -> b (0 a 1), d para o lado esquerdo de quem percorre o eixo de a para b.
     No braço e no antebraço (eixo que desce), d positivo é lateral; na espinha da escápula (da raiz ao acrômio), é para cima. */
  function eixo(a, b) {
    var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy), ux = dx / len, uy = dy / len;
    return function (t, d) { d = d || 0; return [r(a[0] + dx * t - uy * d), r(a[1] + dy * t + ux * d)]; };
  }

  /* ---------------- pontos de referência usados ---------------- */
  var oc = L.protuberanciaOccipital, mast = L.processoMastoide, c7 = L.c7, t7 = L.t7, t12 = L.t12, sacro = L.apiceDoSacro;
  var acr = L.acromio, raiz = L.espinhaDaEscapula, angInf = L.anguloInferiorDaEscapula, ombro = L.ombro, tubMaior = L.tuberculoMaiorDoUmero;
  var tubDelt = L.tuberosidadeDeltoidea, olec = L.olecrano, epiLat = L.epicondiloLateral, epiMed = L.epicondiloMedial;
  var crista = L.cristaIliaca, eips = L.eips;
  var BR = eixo(L[G.eixos.braco.de], L[G.eixos.braco.ate]);           // braço: do ombro ao cotovelo
  var AB = eixo(L[G.eixos.antebraco.de], L[G.eixos.antebraco.ate]);   // antebraço: do cotovelo ao punho
  var ES = eixo(raiz, acr);                                           // espinha da escápula: da raiz ao acrômio

  /* ---------------- pontos extras (não existem em geo.landmarks; todos derivam de pontos de lá) ---------------- */
  /* y do processo espinhoso de uma vértebra torácica, por interpolação entre C7, T7 e T12 (n = 0 é C7; aceita frações) */
  function torac(n) { return r(n <= 7 ? c7[1] + (t7[1] - c7[1]) * n / 7 : t7[1] + (t12[1] - t7[1]) * (n - 7) / 5); }
  var limiteT3T4 = [X, torac(3.5)];                    // entre T3 e T4: limite entre as partes transversa e ascendente do trapézio
  var tuberculoDaEspinha = ES(0.225, 0);               // tubérculo da espinha da escápula, onde acabam as fibras ascendentes do trapézio
  var apiceDoTrapezio = ES(0.225, 1);                  // o mesmo ponto, no lábio superior da espinha
  var deltoideNaEspinha = ES(0.31, -2.4);              // lábio inferior da espinha, um pouco lateral ao tubérculo: começo da origem do deltoide
  var acromioMedial = [acr[0] + 8.5, acr[1] - 5.7];    // margem medial do acrômio no contorno do ombro (junto à articulação acromioclavicular)
  var acromioTrapezio = [acr[0] + 11, acr[1] - 1.5];   // margem medial do acrômio, onde se separam as partes descendente e transversa
  var acromioLateral = [acr[0] - 8.5, acr[1] + 1.3];   // margem lateral do acrômio: começo das fibras médias do deltoide
  var tuberculoInfraglenoidal = [ombro[0] + 20, ombro[1] + 9];   // origem da cabeça longa do tríceps, logo abaixo da cavidade glenoidal
  var nucalLateral = [mast[0] + 3, mast[1] - 3.5];     // fim lateral da linha nucal superior, junto ao processo mastoide
  var nucalMedial = [oc[0] - 12, oc[1]];               // limite entre o terço medial (trapézio) e os dois terços laterais (ventre occipital) da linha nucal
  /* crista ilíaca vista por trás: a linha reta de L.cristaIliaca (t = 0) a L.eips (t = 1), que é a fronteira com o quadril
     (os glúteos, desenhados em geo-posterior-inferior.js, começam 1 unidade abaixo dela) */
  function cristaPosterior(t) { return [r(crista[0] + (eips[0] - crista[0]) * t), r(crista[1] + (eips[1] - crista[1]) * t)]; }
  var cristaLatissimo = cristaPosterior(0.17);         // fim lateral da origem do latíssimo na crista ilíaca
  var cristaFascia = cristaPosterior(0.64);            // ponto da crista onde a aponeurose (fáscia toracolombar) dá lugar às fibras carnosas

  /* =====================================================================================================
     CABEÇA: ventre occipital e aponeurose epicrânica
     ===================================================================================================== */
  /* limite entre o ventre occipital e a aponeurose: borda de cima e borda medial do ventre */
  var bOccipitalGalea = borda([[248.5, 134], [255, 129], [266, 127], [277, 128.3], [284.5, 132.5], [287.8, 143.5], nucalMedial]);
  var occipital = contorno(
    bOccipitalGalea,
    borda([nucalMedial, [276.5, oc[1] - 0.5], [265, oc[1] + 2.5], nucalLateral]),   // linha nucal superior, dois terços laterais
    borda([nucalLateral, [249.3, 154], [247.4, 143.5], [248.5, 134]])                  // borda lateral, atrás da orelha
  );
  /* aponeurose epicrânica: touca do vértex até os ventres occipitais; entre os dois ventres, desce até a protuberância occipital */
  var galeaMetade = [[X, L.vertex[1] + 3], [283, 50], [267.5, 56], [256, 66.5], [248.8, 81], [245.4, 98], [245, 112], [245.8, 124, 'c']]
    .concat(bOccipitalGalea, [[X, oc[1] - 1]]);

  /* =====================================================================================================
     TRAPÉZIO: três partes e a aponeurose em volta de C7
     ===================================================================================================== */
  var trapTopo = [X, oc[1] + 1];                       // protuberância occipital externa
  var trapNucal = [oc[0] - 16, oc[1] + 2.5];         // fim da origem no terço medial da linha nucal superior
  var apoTopo = [X, c7[1] - 22];                       // aponeurose de C7: começa perto de C6...
  var apoC7 = [c7[0] - 12.2, c7[1] + 3];               // ...é mais larga na altura de C7 e T1...
  var apoBase = [X, torac(2) + 8.4];                   // ...e acaba entre T2 e T3
  var juncaoLatissimo = [285.2, torac(10)];            // ponto da borda do trapézio onde aparece a borda carnosa do latíssimo (altura de T10)

  var bApoCima = borda([apoTopo, [295, 221], [290.5, 230], apoC7]);                       // aponeurose | parte descendente
  var bApoBaixo = borda([apoC7, [288.2, 250], [291.5, 262], [296.5, 273.5], apoBase]);    // aponeurose | parte transversa
  var bDescTransv = borda([apoC7, [265, 247.5], [240, 256], [215, 263], [192, 267.5], acromioTrapezio]);   // de C7 ao acrômio
  var bTransvAsc = borda([limiteT3T4, [281, 297.5], [261, 293.5], apiceDoTrapezio]);                       // de T3-T4 ao tubérculo da espinha
  /* borda lateral da parte descendente: desce pela nuca e acompanha o contorno do ombro (3 de margem) até o acrômio */
  var bNuca = borda([trapNucal, [280.5, 171], [275.5, 186], [270, 200], [264.5, 214], [260, 225.5], [255.8, 233], [246.7, 241.8],
    [232.1, 249.3], [213.9, 254.9], [195.4, 259.4], [180.2, 262.9], acromioMedial]);
  /* inserção da parte transversa: margem medial do acrômio e lábio superior da espinha da escápula */
  var bInsercaoTransv = borda([acromioTrapezio, ES(0.82, 1.3), ES(0.6, 1.3), ES(0.4, 1.3), apiceDoTrapezio]);
  /* borda inferolateral da parte ascendente: do tubérculo da espinha a T12 */
  var bAscLateral = borda([apiceDoTrapezio, [240.6, 302.5], [247, 321], [257, 348], [267.8, 376], [277.5, 400.5], juncaoLatissimo]);
  var bAscPonta = borda([juncaoLatissimo, t12]);       // trecho final, vizinho da fáscia toracolombar

  var trapDescendente = contorno(borda([trapTopo, trapNucal]), bNuca, borda([acromioMedial, acromioTrapezio]), inv(bDescTransv), inv(bApoCima), borda([apoTopo, trapTopo]));
  var trapTransverso = contorno(bDescTransv, bInsercaoTransv, inv(bTransvAsc), borda([limiteT3T4, apoBase]), inv(bApoBaixo));
  var trapAponeurose = contorno(bApoCima, bApoBaixo, borda([apoBase, apoTopo]));
  var trapAscendente = contorno(bTransvAsc, bAscLateral, bAscPonta, borda([t12, limiteT3T4]));

  /* =====================================================================================================
     OMBRO: deltoide, infraespinal, redondo menor, redondo maior
     ===================================================================================================== */
  var deltApice = [tubDelt[0] - 0.4, tubDelt[1] + 4.5];   // ponta do V de inserção, na tuberosidade deltóidea
  /* origem (lábio inferior da espinha e acrômio) e contorno lateral do ombro (3 de margem da pele), até a tuberosidade */
  var bDeltSuperior = borda([deltoideNaEspinha, ES(0.45, -2.4), ES(0.62, -2.4), ES(0.8, -2.6), [acr[0] + 8, acr[1] + 5], [acr[0] - 1, acr[1] + 3.3],
    acromioLateral, [148.7, 275.3], [142.6, 282.8], [137.4, 293.8], [132.6, 308.9], [128, 324.8], [124.2, 341.6], [121.6, 358.4], [119.9, 376.3],
    [120.3, 386.5], [124.3, 396], deltApice]);
  /* borda posterior: da tuberosidade ao tubérculo da espinha, levemente abaulada */
  var bDeltPosterior = borda([deltApice, [138.5, 396], [148.3, 386.5], [160.8, 374], [174, 360.5], [188, 345.5], [201, 329.5], [213, 312.5],
    [221.5, 298], deltoideNaEspinha]);
  var deltoide = contorno(bDeltSuperior, bDeltPosterior);

  var infraRaiz = [raiz[0] - 2, raiz[1] + 5];             // canto de cima da fossa infraespinal, logo abaixo da raiz da espinha
  var infraPonta = [angInf[0] + 3, angInf[1] - 12];       // ponta de baixo do infraespinal, na margem medial, acima do ângulo inferior
  var redondos = [231.5, 346.5];                          // ponto da margem lateral da escápula onde se separam redondo menor (acima) e redondo maior (abaixo)
  var infraInsercao = [tubMaior[0] + 5, tubMaior[1] + 3]; // limite entre as facetas média e inferior do tubérculo maior
  /* infraespinal | redondo menor: paralela à margem lateral da escápula, 7 para dentro, até o tubérculo maior */
  var bInfraMenor = borda([redondos, [222, 332], [211, 319], [198, 307.5], [183, 298.5], [170, 293.5], infraInsercao]);
  /* infraespinal | redondo maior: parte de baixo da face posterior da escápula */
  var bInfraMaior = borda([redondos, [238.5, 356.5], infraPonta]);
  var infraespinal = contorno(
    borda([infraRaiz, ES(0.12, -3.5), ES(0.225, -2.8), ES(0.31, -2.6), ES(0.45, -4), ES(0.62, -5), [183, 281], [171, 281.3], [tubMaior[0] + 5, tubMaior[1] - 3.5]]),   // por baixo da espinha
    borda([[tubMaior[0] + 5, tubMaior[1] - 3.5], [tubMaior[0] + 1.5, tubMaior[1]], infraInsercao]),                                // faceta média do tubérculo maior
    inv(bInfraMenor), bInfraMaior,
    borda([infraPonta, [247.8, 355], [250.6, 338], [252.5, 318], infraRaiz])                                                       // margem medial da escápula
  );
  var redondoMenor = contorno(
    bInfraMenor,
    borda([infraInsercao, [tubMaior[0] + 2, tubMaior[1] + 7.5], [tubMaior[0] + 4.5, tubMaior[1] + 12]]),                            // faceta inferior do tubérculo maior
    borda([[tubMaior[0] + 4.5, tubMaior[1] + 12], [175, 306.5], [190, 317], [204, 329.5], [216, 341.5], [224, 350.5], [228.5, 352.5], redondos])
  );
  var maiorPonta = [angInf[0] + 1, angInf[1] + 0.2];      // ângulo inferior da escápula
  var redondoMaior = contorno(
    bInfraMaior,
    borda([infraPonta, [244.6, 371], maiorPonta]),                                                 // margem medial, junto ao ângulo inferior
    borda([maiorPonta, [236, 374.5], [224, 371], [211, 366], [199, 361], [190, 357.5], [186, 356]]),   // borda de baixo (o latíssimo passa por cima)
    borda([[186, 356], [186.5, 348], [188.5, 337], [191.5, 328.5]]),                               // some na frente da cabeça longa do tríceps
    borda([[191.5, 328.5], [199, 328.8], [210, 334.5], [221, 341.3], redondos])                        // borda de cima
  );

  /* =====================================================================================================
     DORSO: latíssimo do dorso e fáscia toracolombar
     ===================================================================================================== */
  /* latíssimo | fáscia: linha onde as fibras carnosas nascem da aponeurose, da borda do trapézio à crista ilíaca */
  var bLatFascia = borda([juncaoLatissimo, [283.8, 438], [280.5, 458], [275.5, 480], [269.5, 503], [263, 526], [256.3, 548], [250.5, 568], [246.2, 585], cristaFascia]);
  var latissimo = contorno(
    /* borda de cima: de T7, quase horizontal, por cima do ângulo inferior da escápula, até a axila */
    borda([t7, [283, 366.5], [264, 369.5], [248, 371.5], [234, 370.5], [220.5, 367], [207, 361.5], [195, 356.5], [187, 353.5]]),
    /* prega axilar posterior e borda lateral: contorno do tronco (3 de margem) e depois a borda livre até a crista ilíaca */
    borda([[187, 353.5], [184.5, 363], [182, 376], [180.5, 388], [181.2, 399], [182.3, 412.5], [186.4, 432.4], [191.8, 456.3], [197, 477.3],
      [200.5, 492], [204, 508], [207.5, 526], [210.5, 545], [212.8, 560], cristaLatissimo]),
    borda([cristaLatissimo, cristaPosterior(0.4), cristaFascia]),               // crista ilíaca
    inv(bLatFascia),
    borda([juncaoLatissimo, [291.5, 405], [X, torac(8.6)]]),                    // por baixo da ponta do trapézio
    borda([[X, torac(8.6)], t7])                                               // linha média, de T8-T9 a T7
  );
  /* fáscia toracolombar: losango da ponta do trapézio (T12) ao ápice do sacro; de lado, vai até o latíssimo e a crista ilíaca */
  var fasciaMetade = [[t12[0], t12[1], 'c']].concat(
    bLatFascia,
    [cristaPosterior(0.82), [eips[0], eips[1], 'c'], [274, 631.5], [283.5, 646], [292.5, 659], [sacro[0], sacro[1], 'c']]   // crista ilíaca até a eips e borda do sacro
  );

  /* =====================================================================================================
     BRAÇO: tríceps braquial (três cabeças e tendão)
     ===================================================================================================== */
  var tricApice = BR(0.5, 1.5);               // ponta de cima do tendão, onde se encontram as cabeças longa e lateral
  var tricTopo = BR(0.14, -7);                // as duas cabeças se separam aqui, por baixo do deltoide
  var tricLateralFim = BR(0.78, 11);          // fim da cabeça lateral na margem lateral do tendão
  var tricLongaFim = BR(0.76, -13.5);         // fim da cabeça longa na margem medial do tendão
  var tricContornoMedial = BR(0.66, -25);     // onde a cabeça medial aparece no contorno medial do braço
  var brTopo = BR(0.705, 23);                 // ponta de cima do braquiorradial, onde ele aparece no contorno lateral do braço
  var septo = BR(0.755, 15.5);                // septo intermuscular lateral: aqui se encontram cabeça lateral, cabeça medial e braquiorradial
  var extTopo = BR(0.935, 20.5);              // crista supraepicondilar, logo acima do epicôndilo lateral: ponta de cima dos extensores
  var tendaoLat = BR(0.955, 7.5), tendaoMed = BR(0.955, -10.5);   // cantos do tendão sobre o olécrano

  var bLongaLateral = borda([tricApice, BR(0.41, 0), BR(0.31, -2.5), BR(0.21, -5), tricTopo]);          // cabeça longa | cabeça lateral
  var bTendaoLateralCima = borda([tricApice, BR(0.58, 7.5), BR(0.68, 10.5), tricLateralFim]);           // tendão | cabeça lateral
  var bTendaoLateralBaixo = borda([tricLateralFim, BR(0.88, 9.8), tendaoLat]);                          // tendão | cabeça medial (lado lateral)
  var bTendaoMedialCima = borda([tricApice, BR(0.54, -2.5), BR(0.6, -7), BR(0.68, -11), tricLongaFim]); // tendão | cabeça longa
  var bTendaoMedialBaixo = borda([tricLongaFim, BR(0.88, -13), tendaoMed]);                             // tendão | cabeça medial (lado medial)
  var bLongaMedial = borda([tricContornoMedial, BR(0.71, -19.5), tricLongaFim]);                        // cabeça longa | cabeça medial
  var bLateralMedial = borda([septo, BR(0.77, 13.2), tricLateralFim]);                                  // cabeça lateral | cabeça medial
  var bBraquiorradialCima = borda([brTopo, BR(0.73, 19.2), septo]);                                     // braquiorradial | cabeça lateral
  /* braquiorradial | cabeça medial: corre junto da crista supracondilar lateral do úmero, que é a ORIGEM do braquiorradial
     (conferido por tools/check-fixacoes.mjs: a borda fica a menos de 8 unidades da margem lateral do úmero desenhado) */
  var bBraquiorradialBraco = borda([septo, BR(0.82, 13.5), BR(0.89, 15.5), extTopo]);

  var tricLonga = contorno(
    /* do tubérculo infraglenoidal, pela prega axilar posterior e pelo contorno medial do braço (3 de margem) */
    borda([tuberculoInfraglenoidal, [196.5, 306], [194.5, 321], [191, 338], [187.6, 354], [184.6, 367], [181.2, 379], [177.3, 390], [172.8, 400],
      BR(0.5, -26.5), BR(0.6, -26), tricContornoMedial]),
    bLongaMedial, inv(bTendaoMedialCima), bLongaLateral,
    borda([tricTopo, BR(0.07, -13), tuberculoInfraglenoidal])
  );
  var tricLateral = contorno(
    /* da face posterior do úmero (por baixo do deltoide) pelo contorno lateral do braço */
    borda([tricTopo, BR(0.13, 2), BR(0.17, 10), BR(0.25, 16), BR(0.34, 20.5), BR(0.43, 23.8), BR(0.51, 25.6), BR(0.59, 25.3), BR(0.66, 24.4), brTopo]),
    bBraquiorradialCima, bLateralMedial, inv(bTendaoLateralCima), bLongaLateral
  );
  var tricMedialMedial = contorno(
    bLongaMedial, bTendaoMedialBaixo,
    borda([tendaoMed, BR(0.972, -14.5), [epiMed[0] - 2.3, epiMed[1] - 2.5]]),                           // até o epicôndilo medial
    borda([[epiMed[0] - 2.3, epiMed[1] - 2.5], BR(0.93, -22.5), BR(0.86, -22.5), BR(0.76, -23.8), tricContornoMedial])
  );
  var tricMedialLateral = contorno(
    inv(bLateralMedial), bBraquiorradialBraco,
    borda([extTopo, BR(0.957, 14), tendaoLat]),
    inv(bTendaoLateralBaixo)
  );
  var tricTendao = contorno(
    bTendaoLateralCima, bTendaoLateralBaixo,
    borda([tendaoLat, BR(0.975, 3.5), olec, BR(0.975, -8.3), tendaoMed]),                               // inserção no olécrano
    inv(bTendaoMedialBaixo), inv(bTendaoMedialCima)
  );

  /* =====================================================================================================
     ANTEBRAÇO: braquiorradial e extensores
     ===================================================================================================== */
  var brFim = AB(0.56, 20.8);                 // fim do ventre do braquiorradial (daí em diante é tendão, até o estiloide do rádio)
  var extLat = AB(0.87, 12.8), extMed = AB(0.85, -11);   // fim dos ventres dos extensores, dos dois lados
  var punhoLat = AB(0.975, 11.4), punhoMed = AB(0.975, -12.4);   // tendões no dorso do punho, do estiloide do rádio à cabeça da ulna
  /* braquiorradial | extensores: passa pelo epicôndilo lateral */
  var bBraquiorradialExt = borda([extTopo, epiLat, AB(0.07, 18.8), AB(0.17, 18.8), AB(0.29, 18.3), AB(0.42, 18.3), brFim]);
  var braquiorradial = contorno(
    /* contorno lateral do cotovelo e do antebraço (2,5 de margem) */
    borda([brTopo, BR(0.78, 24.4), BR(0.87, 23.7), BR(0.97, 23.3), AB(0.07, 25), AB(0.17, 27), AB(0.29, 26.4), AB(0.42, 23.9), AB(0.5, 22.2), brFim]),
    inv(bBraquiorradialExt), inv(bBraquiorradialBraco), inv(bBraquiorradialCima)
  );
  /* tendão do braquiorradial: fita clara pela margem lateral do antebraço até o processo estiloide do rádio (INSERÇÃO).
     A margem de dentro da fita é a borda lateral dos extensores e dos tendões deles. */
  var brEstiloide = AB(0.99, 14.6), brEstiloideDentro = AB(0.99, 11.2);
  var bBrTendaoExt = borda([brFim, AB(0.6, 17.4), AB(0.7, 15), extLat]);              // tendão do braquiorradial | ventres dos extensores
  var bBrTendaoTend = borda([extLat, AB(0.92, 12.2), punhoLat]);                      // tendão do braquiorradial | tendões dos extensores
  var brTendao = contorno(
    borda([brFim, AB(0.7, 18), AB(0.87, 15.8), AB(0.92, 15.3), AB(0.975, 14.6), brEstiloide]),   // contorno lateral (2,5 de margem)
    borda([brEstiloide, brEstiloideDentro]),
    borda([brEstiloideDentro, punhoLat]),
    inv(bBrTendaoTend), inv(bBrTendaoExt)
  );
  /* ventres | tendões dos extensores: os tendões sobem em ponta entre os ventres */
  var bExtTendoes = borda([extLat, AB(0.79, 10.6), AB(0.72, 6.5), AB(0.695, 2), AB(0.725, -3), AB(0.79, -7.6), extMed]);
  /* extensores | ancôneo: do epicôndilo lateral, em diagonal, até a margem posterior da ulna */
  var anconeoTopo = [epiLat[0] + 5.6, epiLat[1] + 1.4], anconeoPonta = AB(0.3, -4.8);
  var bExtAnconeo = borda([anconeoPonta, AB(0.22, -0.5), AB(0.14, 5), AB(0.07, 10.5), anconeoTopo]);
  var extVentres = contorno(
    bBraquiorradialExt,
    bBrTendaoExt,                                                                                       // margem lateral, por dentro do tendão do braquiorradial
    bExtTendoes,
    borda([extMed, AB(0.7, -9.4), AB(0.56, -7.8), AB(0.42, -6.3), anconeoPonta]),                       // margem posterior da ulna (subcutânea)
    bExtAnconeo,
    borda([anconeoTopo, extTopo])
  );
  var extTendoes = contorno(
    inv(bExtTendoes),
    bBrTendaoTend,
    borda([punhoLat, AB(0.985, 1), punhoMed]),
    borda([punhoMed, AB(0.92, -11.8), extMed])
  );
  /* ancôneo: triângulo do epicôndilo lateral ao olécrano e ao quarto de cima da ulna. Entra no desenho como parte do tríceps
     (decisão de modelagem: ele continua a cabeça medial e também estende o cotovelo); passa por baixo do tendão (z menor). */
  var anconeo = contorno(
    inv(bExtAnconeo),
    borda([anconeoTopo, BR(0.95, 12), BR(0.95, 4), [olec[0] - 3, olec[1] - 1.5]]),                      // some por baixo do tríceps
    borda([[olec[0] - 3, olec[1] - 1.5], AB(0.04, -1.8), AB(0.12, -4.6), AB(0.21, -5.8), anconeoPonta]) // margem lateral do olécrano e da ulna
  );
  /* flexor ulnar do carpo, visto de trás: ocupa a margem medial do antebraço, do epicôndilo medial e do olécrano (ORIGEM)
     até o pisiforme (INSERÇÃO). Entre ele e os extensores fica a margem posterior da ulna, que é subcutânea (sem músculo). */
  var fcuTopo = [epiMed[0] - 2.3, epiMed[1] - 2.5], fcuFimFora = AB(0.62, -19.9), fcuFimDentro = AB(0.6, -15);
  var fcuPunhoFora = AB(1.0, -16.6), fcuPunhoDentro = AB(1.0, -13.6);
  var bFcuTendao = borda([fcuFimFora, AB(0.61, -17.4), fcuFimDentro]);                                  // ventre | tendão
  var flexorUlnar = contorno(
    borda([fcuTopo, AB(0.03, -24.3), AB(0.07, -25.1), AB(0.15, -25.9), AB(0.25, -25.9), AB(0.35, -25), AB(0.45, -23.3), AB(0.56, -21), fcuFimFora]),   // contorno medial (2,5 de margem)
    bFcuTendao,
    borda([fcuFimDentro, AB(0.5, -12.8), AB(0.4, -11.8), AB(0.3, -11.2), AB(0.2, -10.8), AB(0.1, -10), AB(0.025, -8.6)]),   // ao lado da margem posterior da ulna
    borda([AB(0.025, -8.6), AB(0.0, -14), fcuTopo])                                                     // do olécrano ao epicôndilo medial
  );
  var flexorUlnarTendao = contorno(
    inv(bFcuTendao),
    borda([fcuFimFora, AB(0.7, -18.3), AB(0.8, -17.1), AB(0.87, -16.4), AB(0.92, -15.9), AB(0.975, -16), fcuPunhoFora]),
    borda([fcuPunhoFora, fcuPunhoDentro]),
    borda([fcuPunhoDentro, AB(0.92, -13.4), AB(0.8, -14.2), AB(0.7, -14.8), fcuFimDentro])
  );
  /* tendões no dorso da mão: saem do punho e vão às cabeças dos metacarpos (nós dos dedos) e ao polegar */
  var no2 = L.cabecaDoSegundoMetacarpo, no3 = L.cabecaDoTerceiroMetacarpo, no5 = L.cabecaDoQuintoMetacarpo;
  var no4 = [r((no3[0] + no5[0]) / 2 + 0.3), r((no3[1] + no5[1]) / 2 + 1.2)];   // cabeça do 4.º metacarpo: entre a do 3.º e a do 5.º

  /* =====================================================================================================
     REGISTRO
     ===================================================================================================== */
  geo.add('posterior', [
    /* ---- cabeça ---- */
    { id: 'occipitofrontal', side: 'par', z: 1, shapes: [{ blob: occipital }], fibers: { angle: 82 }, label: [268, 141] },
    { id: 'aponeurose-epicranica', side: 'meio', shapes: [{ blob: simetrico(galeaMetade) }], fibers: null, label: [X, 88] },

    /* ---- dorso: latíssimo e fáscia ---- */
    { id: 'latissimo-do-dorso', side: 'par', z: 2, shapes: [{ blob: latissimo }], fibers: { fan: [ombro[0] - 1, ombro[1] + 46] }, label: [228, 452] },
    { id: 'fascia-toracolombar', side: 'meio', shapes: [{ blob: simetrico(fasciaMetade) }], fibers: null, label: [X, 560] },

    /* ---- escápula ---- */
    { id: 'redondo-maior', side: 'par', z: 1, shapes: [{ blob: redondoMaior }], fibers: { angle: 28 }, label: [212, 351] },
    { id: 'infraespinal', side: 'par', z: 2, shapes: [{ blob: infraespinal }], fibers: { fan: [tubMaior[0] - 6, tubMaior[1] - 1] }, label: [236, 328] },
    { id: 'redondo-menor', side: 'par', z: 4, shapes: [{ blob: redondoMenor }], fibers: { angle: 40 }, label: [218, 335] },

    /* ---- trapézio ---- */
    { id: 'trapezio-descendente', side: 'par', z: 5, shapes: [{ blob: trapDescendente }], fibers: { fan: [acr[0] - 13, acr[1] + 19] }, label: [277, 214] },
    { id: 'trapezio-transverso', side: 'par', z: 5, shapes: [{ blob: trapTransverso }], fibers: { fan: [acr[0] - 43, acr[1] + 12] }, label: [246, 270] },
    { id: 'trapezio-transverso', side: 'par', z: 5, shapes: [{ blob: trapAponeurose }], fibers: null, label: [294, 248] },   // aponeurose em volta de C7
    { id: 'trapezio-ascendente', side: 'par', z: 5, shapes: [{ blob: trapAscendente }], fibers: { fan: [tuberculoDaEspinha[0] + 2, tuberculoDaEspinha[1] - 6] }, label: [280, 352] },

    /* ---- deltoide ---- */
    { id: 'deltoide', side: 'par', z: 6, shapes: [{ blob: deltoide }], fibers: { fan: [tubDelt[0] - 3, tubDelt[1] + 16] }, label: [150, 328],
      lines: [{ pts: [[acr[0] + 14, acr[1] + 7.5], [166, 310], [151, 350], [138, 386], [tubDelt[0] + 0.3, tubDelt[1] + 1]], w: 0.8 }] },   // limite entre a parte acromial (média) e a espinal (posterior)

    /* ---- tríceps braquial ---- */
    { id: 'triceps-braquial', side: 'par', z: 2.5, shapes: [{ blob: anconeo }], fibers: { fan: [epiLat[0] - 4, epiLat[1] - 3] }, label: AB(0.1, 3) },   // ancôneo (ver nota acima)
    { id: 'triceps-braquial', side: 'par', z: 3, shapes: [{ blob: tricLonga }], tendons: [{ blob: tricTendao }], fibers: { angle: 105 }, label: BR(0.42, -14) },   // cabeça longa + tendão (claro)
    { id: 'triceps-braquial', side: 'par', z: 3, shapes: [{ blob: tricLateral }], fibers: { angle: 96 }, label: BR(0.6, 15) },           // cabeça lateral
    { id: 'triceps-braquial', side: 'par', z: 3, shapes: [{ blob: tricMedialMedial }], fibers: { angle: 118 }, label: BR(0.84, -18) },   // cabeça medial, lado medial
    { id: 'triceps-braquial', side: 'par', z: 3, shapes: [{ blob: tricMedialLateral }], fibers: { angle: 92 }, label: BR(0.88, 14.5) },  // cabeça medial, lado lateral

    /* ---- antebraço ---- */
    { id: 'braquiorradial', side: 'par', z: 3, shapes: [{ blob: braquiorradial }], tendons: [{ blob: brTendao }], fibers: { angle: 101 }, label: AB(0.2, 22.8) },
    { id: 'flexores-do-antebraco', side: 'par', z: 3, shapes: [{ blob: flexorUlnar }], tendons: [{ blob: flexorUlnarTendao }], fibers: { angle: 99 }, label: AB(0.3, -18.5) },   // flexor ulnar do carpo, visto de trás
    { id: 'extensores-do-antebraco', side: 'par', z: 3, shapes: [{ blob: extVentres }],
      /* tendões (claros): a lâmina no dorso do punho e, daí, uma fita para cada dedo, até os nós, e uma para o polegar */
      tendons: [
        { blob: extTendoes },
        fita([AB(0.975, 3.5), [no2[0] + 0.5, no2[1] - 3.5]], 2.2),                         // extensor dos dedos: indicador
        fita([AB(0.975, 1.2), [no3[0] + 0.2, no3[1] - 3.5]], 2.2),                         // dedo médio
        fita([AB(0.975, -1.2), [no4[0], no4[1] - 3.5]], 2.2),                              // anelar
        fita([AB(0.975, -4.5), [no5[0] - 0.3, no5[1] - 3.5]], 2),                          // extensor do dedo mínimo
        fita([AB(0.975, 7.5), [57, 715], [45, 731.5], [35.5, 748.5]], 2)                   // extensor longo do polegar
      ],
      fibers: { fan: [epiLat[0] + 1.5, epiLat[1] - 26] }, label: AB(0.42, 6),
      lines: [
        { pts: [AB(0.1, 14.5), AB(0.3, 13), AB(0.55, 12), AB(0.79, 10.6)], w: 0.8 },     // entre os extensores radiais do carpo e o extensor dos dedos
        { pts: [AB(0.12, 9.5), AB(0.3, 2.5), AB(0.55, -1.8), AB(0.725, -3)], w: 0.8 },   // entre o extensor dos dedos e o extensor ulnar do carpo
        /* divisão dos tendões dentro da lâmina, do fim dos ventres ao punho */
        { pts: [AB(0.77, 8), AB(0.975, 3.5)], w: 0.7 },
        { pts: [AB(0.72, 4.5), AB(0.975, 1.2)], w: 0.7 },
        { pts: [AB(0.72, 2.5), AB(0.975, -1.2)], w: 0.7 },
        { pts: [AB(0.76, -3.5), AB(0.975, -4.5)], w: 0.7 },
        { pts: [AB(0.87, 9.5), AB(0.975, 7.5)], w: 0.7 }
      ] }
  ]);
})(window.CinesiAtlas);
