/* CinesiAtlas · geometria: geo-anterior-superior · músculos e fáscias SUPERFICIAIS da metade de cima do corpo, vista anterior.
   Desenha 18 estruturas (o que se vê de frente com a pele retirada):
     cabeça e pescoço : occipitofrontal (ventre frontal), aponeurose-epicranica, esternocleidomastoideo
     ombro            : trapezio-descendente, deltoide, peitoral-maior, serratil-anterior
     braço e mão      : biceps-braquial, braquial, braquiorradial, pronador-redondo, flexores-do-antebraco, musculos-tenares, musculos-hipotenares
     tronco           : reto-do-abdome, bainha-do-reto (linha alba e linha semilunar), fascia-esternal, obliquo-externo
   O tronco termina na crista ilíaca e no ligamento inguinal (L.cristaIliaca -> L.eias -> L.tuberculoPubico).
   Ficam sem músculo, de propósito: o rosto abaixo da testa, o trígono lateral do pescoço (escalenos, camada profunda), a clavícula e o acrômio
   (subcutâneos), a palma fora das eminências e os dedos.

   COMO OS PONTOS SÃO MARCADOS
     - Origens e inserções saem de CA.atlasGeo.landmarks (L), pelo nome, com pequenos deslocamentos explícitos.
     - Braço, antebraço e mão usam coordenadas do próprio segmento: B(t, s), F(t, s) e M(t, s), onde t é a fração do eixo
       (0 na articulação de cima, 1 na de baixo; eixos de geo.guides.eixos) e s é o afastamento perpendicular ao eixo, em unidades
       (positivo = lado medial/ulnar, negativo = lado lateral/radial).
     - Bordas que acompanham a pele são tiradas do próprio contorno (geo.silhueta.anterior), com margem de 2,5 a 3,5 unidades:
       pele(x, y, m) leva um ponto aproximado para m unidades da pele; B.lat(t, m), F.med(t, m)... fazem o mesmo num nível do segmento.
     - Vizinhos que se encostam usam a MESMA lista de pontos na borda comum (com canto 'c' nas duas pontas, a curva sai idêntica).
   Tudo é 'par' (só a metade esquerda da prancha, x <= 300; o espelho é automático) ou 'meio' (metade + espelho, por simetrico()).
   Ângulo das fibras: atan2(dy, dx) nas coordenadas da prancha (y cresce para baixo), como o motor desenha; ang(p, q) calcula a partir
   de dois pontos ao longo da fibra. */
(function (CA) {
  'use strict';
  var geo = CA.atlasGeo, L = geo.landmarks, G = geo.guides, MID = 300;

  /* ---------------- utilidades ---------------- */
  function r1(n) { return Math.round(n * 10) / 10; }
  function esp(p) { return p[2] ? [600 - p[0], p[1], p[2]] : [600 - p[0], p[1]]; }
  /* forma da linha média: a metade começa e termina em x = 300 */
  function simetrico(metade) { return metade.concat(metade.slice(1, -1).reverse().map(esp)); }
  function inv(pts) { return pts.slice().reverse(); }
  /* direção de uma fibra que vai de p a q, em graus, de 0 a 180 (convenção do motor) */
  /* fita fina (tendão) ao longo de uma linha central [[x, y], ...], com largura w */
  function fita(c, w) {
    var a = [], b = [], i, p, q, dx, dy, n, h = w / 2, u = c.length - 1;
    for (i = 0; i <= u; i++) {
      p = c[Math.max(0, i - 1)]; q = c[Math.min(u, i + 1)];
      dx = q[0] - p[0]; dy = q[1] - p[1]; n = Math.sqrt(dx * dx + dy * dy) || 1;
      a.push([r1(c[i][0] + dy / n * h), r1(c[i][1] - dx / n * h)]);
      b.push([r1(c[i][0] - dy / n * h), r1(c[i][1] + dx / n * h)]);
    }
    return { blob: a.concat(b.reverse()), smooth: 0.8 };
  }
  function ang(p, q) { var a = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI; if (a < 0) a += 180; if (a >= 180) a -= 180; return r1(a); }
  function linha(pts, w) { return { pts: pts, w: w || 0.8 }; }

  /* contorno da pele, amostrado com a mesma curva que o motor desenha (Catmull-Rom, smooth 1) */
  var PELE = (function () {
    var pts = geo.silhueta.anterior, n = pts.length, out = [], i, k;
    function at(j) { return pts[(j + n) % n]; }
    for (i = 0; i < n; i++) {
      var p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
      var c1 = p1[2] ? p1 : [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      var c2 = p2[2] ? p2 : [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      for (k = 0; k < 8; k++) {
        var t = k / 8, u = 1 - t;
        out.push([u * u * u * p1[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p2[0],
          u * u * u * p1[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p2[1]]);
      }
    }
    return out;
  })();
  /* ponto da pele mais próximo de q */
  function naPele(q) {
    var best = null, bd = Infinity, n = PELE.length;
    for (var i = 0; i < n; i++) {
      var a = PELE[i], b = PELE[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy;
      var t = l2 ? ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / l2 : 0; t = Math.max(0, Math.min(1, t));
      var x = a[0] + t * dx, y = a[1] + t * dy, d = (q[0] - x) * (q[0] - x) + (q[1] - y) * (q[1] - y);
      if (d < bd) { bd = d; best = [x, y]; }
    }
    return best;
  }
  /* leva o ponto aproximado [x, y] (dentro do corpo, perto da pele) para exatamente m unidades da pele */
  function pele(x, y, m, canto) {
    var s = naPele([x, y]), dx = x - s[0], dy = y - s[1], d = Math.sqrt(dx * dx + dy * dy) || 1;
    var p = [r1(s[0] + dx / d * m), r1(s[1] + dy / d * m)];
    if (canto) p.push('c');
    return p;
  }
  /* distância de p até a pele, andando na direção d (vetor unitário) */
  function raio(p, d) {
    var best = Infinity, n = PELE.length;
    for (var i = 0; i < n; i++) {
      var a = PELE[i], b = PELE[(i + 1) % n], ex = b[0] - a[0], ey = b[1] - a[1], cross = d[0] * ey - d[1] * ex;
      if (Math.abs(cross) < 1e-9) continue;
      var wx = a[0] - p[0], wy = a[1] - p[1], t = (wx * ey - wy * ex) / cross, u = (wx * d[1] - wy * d[0]) / cross;
      if (t > 0 && u >= 0 && u < 1 && t < best) best = t;
    }
    return best;
  }
  /* coordenadas de um segmento do membro: f(t, s) -> [x, y]; f.lat(t, m) e f.med(t, m) -> ponto a m unidades da pele, do lado lateral ou medial */
  function segmento(a, b) {
    var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy), nx = dy / len, ny = -dx / len;   // n aponta para o lado medial
    function f(t, s, canto) {
      var p = [r1(a[0] + dx * t + nx * (s || 0)), r1(a[1] + dy * t + ny * (s || 0))];
      if (canto) p.push('c');
      return p;
    }
    f.lat = function (t, m, canto) { return f(t, -(raio([a[0] + dx * t, a[1] + dy * t], [-nx, -ny]) - m), canto); };
    f.med = function (t, m, canto) { return f(t, raio([a[0] + dx * t, a[1] + dy * t], [nx, ny]) - m, canto); };
    return f;
  }
  var B = segmento(L.ombro, L.cotovelo);            // braço (eixo a 15 graus)
  var F = segmento(L.cotovelo, L.punho);            // antebraço (eixo a 10,5 graus)
  var M = segmento(L.punho, L.pontaDoDedoMedio);    // mão (eixo a 8,1 graus)

  /* ---------------- pontos extras (não existem em geo.landmarks) ---------------- */
  /* eixo da clavícula: o mesmo traço que o geo-base desenha na pele (detalhe-claviculas), da extremidade esternal à acromial */
  var CLAVICULA = [[290, 273.5], [275, 275.5], [257, 274.5], [236, 271], [213, 270], [193, 271.5], [177.5, 272.5]];
  function clavY(x) {
    for (var i = 0; i + 1 < CLAVICULA.length; i++) {
      var a = CLAVICULA[i], b = CLAVICULA[i + 1];
      if (x <= a[0] && x >= b[0]) return a[1] + (b[1] - a[1]) * (a[0] - x) / (a[0] - b[0]);
    }
    return x > CLAVICULA[0][0] ? CLAVICULA[0][1] : CLAVICULA[CLAVICULA.length - 1][1];
  }
  var MEIA_CLAVICULA = 3.5;                          // meia espessura da clavícula: os músculos param nas margens do osso
  function sobClavicula(x, canto) { var p = [x, r1(clavY(x) + MEIA_CLAVICULA)]; if (canto) p.push('c'); return p; }      // margem inferior (anterior)
  function sobreClavicula(x, canto) { var p = [x, r1(clavY(x) - MEIA_CLAVICULA)]; if (canto) p.push('c'); return p; }   // margem superior (posterior)
  var extremidadeAcromial = CLAVICULA[CLAVICULA.length - 1];            // articulação acromioclavicular
  var esternoclavicular = L.articulacaoEsternoclavicular;
  /* limites dos terços da clavícula (entre a articulação esternoclavicular e a extremidade acromial) */
  var xTercoLateral = r1(extremidadeAcromial[0] + (esternoclavicular[0] - extremidadeAcromial[0]) / 3);       // 214: o deltoide e o trapézio vão daqui para fora
  var xMeioDaClavicula = r1((extremidadeAcromial[0] + esternoclavicular[0]) / 2);                              // 232.3: a parte clavicular do peitoral vai daqui para dentro
  var xTercoMedial = r1(esternoclavicular[0] - (esternoclavicular[0] - extremidadeAcromial[0]) / 3);          // 250.5: a cabeça clavicular do ECM fica daqui para dentro
  /* crista do tubérculo maior do úmero (lábio lateral do sulco intertubercular), onde o peitoral maior se insere: terço proximal do úmero */
  var cristaDoTuberculoMaior = [B(0.10, -5.5), B(0.20, -6.5), B(0.30, -7.5)];
  /* ápice do V do deltoide, logo abaixo da tuberosidade para o músculo deltoide (L.tuberosidadeDeltoidea = B(0.5, -12)) */
  var apiceDoDeltoide = B(0.515, -12.2, 'c');
  /* tuberosidade do rádio (tendão do bíceps) e tuberosidade da ulna (braquial), logo abaixo da prega do cotovelo */
  var tuberosidadeDoRadio = F(0.145, -3.8);
  var tuberosidadeDaUlna = F(0.13, 5.5);
  /* meio da face lateral do rádio, onde o pronador redondo se insere (por baixo do braquiorradial) */
  var meioDoRadio = F(0.44, -14.2);
  /* linha semilunar (borda lateral do reto e da sua bainha): na altura do umbigo fica a meio caminho entre a linha alba e a cintura */
  var xSemilunarNoUmbigo = r1(MID - (MID - G.cintura.x) / 2);          // 250.5

  /* =====================================================================================================================
     CABEÇA E PESCOÇO
     ===================================================================================================================== */
  var gl = L.glabela, vt = L.vertex, mast = L.processoMastoide, ij = L.incisuraJugular;

  /* limite entre o ventre frontal e a aponeurose epicrânica: margem lateral (linha temporal), de cima (perto da sutura coronal) e medial do ventre */
  var limiteFrontal = [
    [250.2, gl[1] - 19.5, 'c'], [252, gl[1] - 31], [257.8, gl[1] - 42.5], [267.5, gl[1] - 49], [279.5, gl[1] - 51.2], [289.5, gl[1] - 47.5],
    [295.2, gl[1] - 37], [298, gl[1] - 24], [298.6, gl[1] - 13, 'c']
  ];
  var FRONTAL = {
    id: 'occipitofrontal', side: 'par', z: 0, fibers: { angle: ang([276, gl[1] - 3], [272, gl[1] - 50]) }, label: [274, gl[1] - 27],
    shapes: [{ blob: limiteFrontal.concat([
      /* desce junto da linha média até a raiz do nariz e volta pela pele do supercílio, onde o ventre termina (sem fixação em osso) */
      [298.8, gl[1] - 5.5], [297.8, gl[1] + 0.2], [293, gl[1] - 0.4], [289, gl[1] - 1.8], [279, gl[1] - 5], [269.5, gl[1] - 4.2], [262.6, gl[1] - 0.6],
      [256.5, gl[1] + 1], [252.4, gl[1] - 2.5], [250.4, gl[1] - 10.5]
    ]), smooth: 1 }]
  };
  var GALEA = {
    id: 'aponeurose-epicranica', side: 'meio', z: 0, fibers: null, label: [MID, vt[1] + 13],
    shapes: [{ blob: simetrico([
      [MID, vt[1] + 2.6], pele(284, 50, 3), pele(270, 55, 3), pele(259.5, 63, 3.1), pele(252, 73, 3.2), pele(248.3, 84, 3.2), pele(246, 93, 3.2), [247.6, gl[1] - 20.4]
    ].concat(limiteFrontal, [[MID, gl[1] - 11.2, 'c']])), smooth: 1 }]
  };

  /* esternocleidomastóideo: do processo mastoide, em diagonal, ao manúbrio (cabeça esternal, tendão arredondado ao lado da incisura jugular)
     e ao terço medial da clavícula (cabeça clavicular, larga); entre as duas cabeças fica a fossa supraclavicular menor */
  var ECM = {
    id: 'esternocleidomastoideo', side: 'par', z: 3, fibers: { angle: ang(mast, [ij[0] - 10, ij[1] + 2]) }, label: [272, 228],
    shapes: [{ blob: [
      [mast[0] - 3.6, mast[1] + 2], [mast[0] - 1.5, mast[1] - 2.5], [mast[0] + 2.5, mast[1] - 3.2], [mast[0] + 4.5, mast[1] + 0.5],
      /* margem anterior */
      [262.5, 181], [270, 197], [277.5, 214], [284, 231], [288.6, 248], [291.6, 262], [ij[0] - 5.4, ij[1] - 0.4],
      /* tendão da cabeça esternal, sobre o manúbrio (cruza a articulação esternoclavicular) */
      [ij[0] - 3.5, ij[1] + 6.5], [ij[0] - 5, ij[1] + 11.6], [ij[0] - 9, ij[1] + 8.6], [esternoclavicular[0], esternoclavicular[1] - 2.5], [282.8, 262],
      /* fossa entre as duas cabeças e cabeça clavicular, na margem superior do terço medial da clavícula */
      [278.8, 252.5, 'c'], [279.8, 262], sobreClavicula(280.6, true), sobreClavicula(271), sobreClavicula(261.5, true),
      /* margem posterior */
      [262.8, 262], [263.8, 248], [264.2, 230], [263.5, 216], [261.6, 206], [258.5, 197], [254.2, 187.5], [251, 179]
    ], smooth: 1 }]
  };

  /* =====================================================================================================================
     OMBRO E TÓRAX
     ===================================================================================================================== */
  /* trapézio, parte descendente: de frente só aparece a rampa do pescoço ao acrômio, por trás da clavícula;
     insere-se na margem posterior do terço lateral da clavícula e no acrômio */
  var TRAPEZIO = {
    id: 'trapezio-descendente', side: 'par', z: 0, fibers: { angle: ang([258, 226], [186, 264]) }, label: [226, 255.5],
    shapes: [{ blob: [
      [262.2, 211, 'c'],
      /* margem de fora: a pele, do pescoço ao acrômio */
      pele(260.8, 216, 2.8), pele(260, 224, 2.8), pele(255.5, 233, 2.8), pele(246, 242, 2.8), pele(232, 249.5, 2.8), pele(214, 255, 2.8),
      pele(195.5, 259.5, 2.8), pele(180, 263, 2.8), pele(169, 265.8, 2.8),
      /* inserção: acrômio e margem superior do terço lateral da clavícula */
      [L.acromio[0] + 1.8, L.acromio[1] - 3.6], [L.acromio[0] + 6.5, L.acromio[1] - 1.4], sobreClavicula(180), sobreClavicula(195), sobreClavicula(xTercoLateral - 0.5, true),
      /* margem anterior (livre), que limita o trígono lateral do pescoço */
      [228.5, 261], [243.5, 254], [255, 246], [261.6, 236.5], [263.4, 226], [262.8, 216.5]
    ], smooth: 1 }]
  };

  /* deltoide: terço lateral da clavícula e acrômio -> tuberosidade para o músculo deltoide. A margem anterior é o sulco deltopeitoral
     (passa logo por dentro do processo coracoide). */
  var margemAnteriorDoDeltoide = [[139, 391.5], [148.7, 377.5], [161.3, 357], [175, 334], [187, 312], [L.processoCoracoide[0] + 6, L.processoCoracoide[1] + 6.5], [205, 283]];
  var DELTOIDE = {
    id: 'deltoide', side: 'par', z: 4, fibers: { fan: B(0.56, -12) }, label: B(0.2, -18),
    shapes: [{ blob: [
      sobClavicula(xTercoLateral + 0.5, true), sobClavicula(202), sobClavicula(189), sobClavicula(extremidadeAcromial[0]),
      /* contorna o acrômio por baixo e por fora */
      [L.acromio[0] + 5, L.acromio[1] + 4.4], [L.acromio[0] - 3.5, L.acromio[1] + 2.4], [L.acromio[0] - 9.5, L.acromio[1] + 1.8],
      /* contorno do ombro, pela pele */
      B.lat(-0.045, 3.5), B.lat(0, 3.3), B.lat(0.05, 3), B.lat(0.12, 3), B.lat(0.19, 3), B.lat(0.27, 3), B.lat(0.34, 3.2),
      /* afila para a inserção */
      B(0.40, -28.3), B(0.45, -23), B(0.49, -16.5), apiceDoDeltoide
    ].concat(margemAnteriorDoDeltoide), smooth: 1 }],
    lines: [linha([[L.acromio[0] + 13, L.acromio[1] + 7], [165, 310], [150.5, 350], [137.5, 388]], 0.8)]   // entre a parte clavicular e a acromial
  };

  /* fáscia esternal x peitoral maior: borda comum, do manúbrio ao fim do corpo do esterno */
  var bordaEsternalDoPeitoral = [[291.5, ij[1] + 14.5, 'c'], [293, ij[1] + 25], [294, L.anguloDoEsterno[1]], [294.6, 330], [294.6, 360], [294.2, 385], [293.5, L.processoXifoide[1] - 16.5, 'c']];
  /* peitoral maior: metade medial da clavícula (parte clavicular), esterno e cartilagens costais (parte esternocostal) e bainha do reto
     (parte abdominal) -> crista do tubérculo maior do úmero. A margem inferior forma a prega axilar anterior. */
  var margemInferiorDoPeitoral = [[154, 362.5], [161, 369.5], [169.5, 379], [178, 388.5], [188, 396.5], [200, 404.5], [214.5, 411], [231, 414.5], [248, 414], [266, 410], [281, 404.5]];
  var PEITORAL = {
    id: 'peitoral-maior', side: 'par', z: 2, fibers: { fan: B(0.2, -15) }, label: [L.mamilo[0] + 6, L.mamilo[1] - 38],
    shapes: [{ blob: [
      [287.2, r1(clavY(287.2) + 3.8)], sobClavicula(275), sobClavicula(257), sobClavicula(240), sobClavicula(227, true),
      /* margem súpero-lateral: trígono clavipeitoral e sulco deltopeitoral; depois passa por baixo do deltoide */
      [213, 286.5], [198.5, 298.5], [186, 307.5], [172, 312.5]
    ].concat(cristaDoTuberculoMaior, margemInferiorDoPeitoral, inv(bordaEsternalDoPeitoral), [[290.4, ij[1] + 10.6]]), smooth: 1 }],
    lines: [linha([[286, 285.5], [262, 297], [232, 311], [200, 324.5], [172, 333]], 0.8)]   // entre a parte clavicular e a esternocostal
  };
  var FASCIA_ESTERNAL = {
    id: 'fascia-esternal', side: 'meio', z: 0, fibers: null, label: [MID, 340],
    shapes: [{ blob: simetrico([
      [MID, ij[1] + 3.2], [297.7, ij[1] + 6], [297.6, ij[1] + 11], [295.8, ij[1] + 13.7]
    ].concat(bordaEsternalDoPeitoral, [[295.6, L.processoXifoide[1] - 8.5], [298.2, L.processoXifoide[1] - 2.4], [MID, L.processoXifoide[1]]])), smooth: 1 }]
  };

  /* serrátil anterior x oblíquo externo: as digitações se encaixam em dente de serra, das costelas V a IX */
  var dentes = [[226.5, 411.5, 'c'], [211.5, 422.5, 'c'], [222.5, 433], [208, 438.5, 'c'], [218.5, 449], [204, 454.5, 'c'], [214, 465], [200, 470, 'c'], [207.5, 480.5, 'c']];
  var fimDosDentes = pele(198, 487, 3, true);
  var SERRATIL = {
    id: 'serratil-anterior', side: 'par', z: 0, fibers: { fan: [L.axila[0] - 1, L.axila[1] - 2] }, label: [199, 428],
    shapes: [{ blob: dentes.concat([
      fimDosDentes, pele(194.5, 472, 3), pele(191.8, 457, 3), pele(188, 440, 3), pele(184.8, 425, 3), pele(182.3, 412, 3), pele(180.8, 402, 3),
      /* por baixo do peitoral maior, em direção à axila */
      [183.5, 392], [187.5, 381], [196, 375], [207.5, 378], [218, 390], [224, 404]
    ]), smooth: 1 }],
    lines: [
      linha([[211.5, 422.5], [202, 417.5], [193.5, 411]], 0.7), linha([[208, 438.5], [199.5, 433.5], [191.5, 427]], 0.7),
      linha([[204, 454.5], [197.5, 450], [192, 444.5]], 0.7), linha([[200, 470], [197, 466.5], [194.8, 463]], 0.7)
    ]
  };

  /* =====================================================================================================================
     TRONCO
     ===================================================================================================================== */
  var xif = L.processoXifoide, umb = L.umbigo, sinf = L.sinfisePubica, tub = L.tuberculoPubico, eias = L.eias, crista = L.cristaIliaca;

  /* linha alba x reto do abdome: borda comum (a linha alba é mais larga acima do umbigo e quase um fio perto do púbis) */
  var bordaDaLinhaAlba = [
    [296.6, xif[1] + 3, 'c'], [296.5, 450], [296.5, 500], [296.2, umb[1] - 16], [295.4, umb[1]], [296.6, umb[1] + 16], [297.6, 620], [298.2, 665], [298.6, sinf[1] - 6, 'c']
  ];
  /* linha semilunar: borda lateral do reto e da bainha, da cartilagem da 5ª costela ao tubérculo púbico. É a borda comum com a aponeurose do oblíquo externo. */
  var linhaSemilunar = [
    [248.8, 408, 'c'], [247.6, 440], [247.4, 480], [248.2, 520], [xSemilunarNoUmbigo, umb[1]], [254, 592], [259.5, 626], [267.5, 660], [276.5, 683], [tub[0] - 0.5, tub[1] - 1, 'c']
  ];
  var RETO = {
    id: 'reto-do-abdome', side: 'par', z: 0, fibers: { angle: 90 }, label: [273, 520],
    shapes: [{ blob: [
      /* em cima: processo xifoide e cartilagens da 5ª à 7ª costela (por baixo do peitoral maior) */
      [296.6, xif[1] - 11.5, 'c'], [288, 399.5], [276, 395.5], [263, 393.5], [253.5, 396]
    ].concat(linhaSemilunar, [
      /* embaixo: crista púbica, do tubérculo à sínfise */
      [291.5, sinf[1] + 0.2], [298.4, sinf[1] + 0.3, 'c']
    ], inv(bordaDaLinhaAlba)), smooth: 1 }],
    lines: [   // interseções tendíneas: perto da ponta do xifoide, a meio caminho e na altura do umbigo
      linha([[296.5, 438], [286, 435.5], [274, 438.5], [261, 435.8], [247.8, 438.5]], 1),
      linha([[296.5, 497.5], [285, 495], [272, 498], [260, 495.5], [247.9, 498.5]], 1),
      linha([[295.7, umb[1] - 3], [285, umb[1] - 4.5], [272, umb[1] - 2], [261, umb[1] - 4], [250.6, umb[1] - 1.5]], 1)
    ]
  };
  var linhaAlbaMetade = [[MID, xif[1]]].concat(bordaDaLinhaAlba, [[MID, sinf[1]]]);
  var semilunarTraco = linhaSemilunar.map(function (p) { return [p[0], p[1]]; });
  var BAINHA = {
    id: 'bainha-do-reto', side: 'meio', z: 1, fibers: null, label: [MID, 478],
    shapes: [{ blob: simetrico(linhaAlbaMetade), smooth: 1 }],
    lines: [linha(semilunarTraco, 1.2), linha(semilunarTraco.map(esp), 1.2)]
  };

  /* oblíquo externo: costelas V a XII (digitações) -> linha alba (pela aponeurose), crista ilíaca e ligamento inguinal.
     Duas peças com o mesmo id: a parte carnosa (com fibras) e a aponeurose (sem fibras), que termina na linha semilunar e no ligamento inguinal. */
  var eiasCanto = [eias[0] + 0.5, eias[1] + 0.5, 'c'];
  var limiteCarneAponeurose = [eiasCanto, [226, 611.5], [233.5, 592], [237, 562], [238.5, 524], [240, 484], [242, 448], [243, 410, 'c']];
  var OBLIQUO = {
    id: 'obliquo-externo', side: 'par', z: 0, fibers: { angle: ang([205, 460], [240, 520]) }, label: [221, 520],
    shapes: [{ blob: [[236, 409.5], [228, 410.5]].concat(dentes, [
      fimDosDentes,
      /* flanco, pela pele, até a crista ilíaca */
      pele(200.9, 500, 3), pele(203.2, 514, 3), pele(204, 530, 3), pele(203.3, 547, 3), pele(202.3, 558, 3.2), [crista[0] + 0.5, crista[1] + 1.5, 'c'],
      /* metade anterior da crista ilíaca, até a espinha ilíaca anterossuperior */
      [205.8, 582], [209.8, 603]
    ], limiteCarneAponeurose), smooth: 1 }],
    /* aponeurose (parte clara, sem fibras): da linha semilunar ao ligamento inguinal */
    tendons: [{ blob: linhaSemilunar.concat([
      /* ligamento inguinal: do tubérculo púbico à espinha ilíaca anterossuperior */
      [267, 679.5], [250, 661.5], [233, 642.5]
    ], limiteCarneAponeurose), smooth: 1 }]
  };

  /* =====================================================================================================================
     BRAÇO, ANTEBRAÇO E MÃO
     ===================================================================================================================== */
  /* braquial: metade distal da face anterior do úmero (abraça a inserção do deltoide com duas pontas) -> tuberosidade da ulna.
     Fica por baixo do bíceps; aparece nas duas bordas dele e no assoalho da fossa cubital. */
  var BRAQUIAL = {
    id: 'braquial', side: 'par', z: 0, fibers: { angle: ang(L.ombro, L.cotovelo) }, label: B(0.76, 21),
    shapes: [{ blob: [
      B(0.435, -26.5), B(0.48, -19), B(0.53, -11.5, 'c'), B(0.49, -8), B(0.455, -4),
      /* borda medial */
      B(0.50, 6), B(0.58, 15), B(0.66, 21.5), B.med(0.74, 3.2), B.med(0.80, 3.2), B.med(0.88, 3.4), B(0.95, 17), B(1.0, 11.5), F(0.06, 8.5), tuberosidadeDaUlna,
      /* assoalho da fossa cubital e borda lateral, de volta */
      F(0.175, 0.5), F(0.14, -3), F(0.06, -4.5), B(0.99, -9.5), B(0.92, -15), B(0.84, -20), B.lat(0.75, 3.2), B.lat(0.65, 3.2), B.lat(0.56, 3.2), B.lat(0.48, 3.4)
    ], smooth: 1 }]
  };

  /* bíceps braquial: cabeça curta (processo coracoide) e cabeça longa (tendão que desce pelo sulco intertubercular) -> tuberosidade do rádio.
     As duas cabeças saem por baixo do peitoral maior e do deltoide. */
  var BICEPS = {
    id: 'biceps-braquial', side: 'par', z: 1, fibers: { angle: ang(L.ombro, L.cotovelo) }, label: B(0.66, 2),
    shapes: [{ blob: [
      [L.processoCoracoide[0] + 0.5, L.processoCoracoide[1] - 1.6],
      /* borda medial (cabeça curta) */
      B(0.0, 19.8), B(0.10, 22), B(0.22, 23.5), B(0.34, 24.3), B(0.45, 24.5), B(0.56, 23.5), B(0.66, 21.5), B(0.76, 18), B(0.84, 12.5), B(0.90, 7.5), B(0.95, 4.8),
      /* tendão, na prega do cotovelo */
      B(1.0, 3.4), F(0.06, 0.8), F(0.11, -1.6), tuberosidadeDoRadio, F(0.11, -5.4), F(0.05, -5.2), B(1.0, -4),
      /* borda lateral (cabeça longa); até o ápice do deltoide fica por baixo dele */
      B(0.96, -4.6), B(0.92, -5.8), B(0.87, -8), B(0.81, -11.5), B(0.73, -14.6), B(0.65, -15.6), B(0.57, -14.6), B(0.50, -12.5), B(0.40, -10), B(0.28, -8),
      B(0.16, -6.2), B(0.05, -5), B(-0.03, -4), B(-0.03, -0.5), B(0.06, -1), B(0.17, 0),
      /* entre as duas cabeças */
      B(0.26, 4, 'c'), B(0.16, 9.5), B(0.05, 12)
    ], smooth: 1 }],
    lines: [linha([B(0.27, 4.5), B(0.42, 5.2), B(0.58, 4.4), B(0.74, 2.6)], 0.8)]   // sulco entre as cabeças
  };
  /* pronador redondo x flexores: borda comum, do epicôndilo medial ao meio do rádio */
  var bordaPronadorFlexores = [F(0.0, 24.2, 'c'), F(0.06, 20.5), F(0.13, 15.5), F(0.20, 10), F(0.27, 4.5), F(0.33, -1), F(0.37, -5.5, 'c')];
  var PRONADOR = {
    id: 'pronador-redondo', side: 'par', z: 2, fibers: { angle: ang(L.epicondiloMedial, meioDoRadio) }, label: F(0.16, 7),
    shapes: [{ blob: [
      F(-0.07, 16), F(-0.03, 12), F(0.05, 6), F(0.13, 0.5), F(0.21, -5), F(0.29, -9.5), F(0.37, -12.8), meioDoRadio, F(0.42, -10.5)
    ].concat(inv(bordaPronadorFlexores), [F(-0.05, 24.3), F(-0.085, 21.5)]), smooth: 1 }]
  };
  /* flexores do punho e dos dedos: epicôndilo medial (tendão comum) -> tendões no punho (flexor radial do carpo, palmar longo,
     flexor superficial dos dedos e flexor ulnar do carpo, este no pisiforme) */
  var FLEXORES = {
    id: 'flexores-do-antebraco', side: 'par', z: 1, fibers: { angle: ang(L.cotovelo, L.punho) }, label: F(0.36, 13),
    shapes: [{ blob: bordaPronadorFlexores.concat([
      /* margem lateral: desce ao lado do braquiorradial */
      F(0.46, -8.3), F(0.56, -9.8), F(0.63, -9.2),
      /* fim dos ventres, em três lobos: flexor radial do carpo, flexor superficial dos dedos, flexor ulnar do carpo */
      F(0.69, -6.2), F(0.665, -2.6), F(0.72, 1.2), F(0.765, 4.8), F(0.725, 8.4), F(0.80, 11.4), F(0.835, 13),
      /* margem medial (ulnar), pela pele */
      F.med(0.78, 2.9), F.med(0.72, 3), F.med(0.58, 3), F.med(0.44, 3), F.med(0.30, 3), F.med(0.17, 3), F.med(0.07, 3)
    ]), smooth: 1 }],
    /* tendões até o punho: flexor radial do carpo, palmar longo, flexor superficial dos dedos, flexor ulnar do carpo */
    tendons: [
      fita([F(0.665, -5.6), F(0.83, -5.9), F(1.02, -5.7)], 2.6),
      fita([F(0.64, -0.9), F(0.83, -0.8), F(1.03, -0.5)], 1.8),
      fita([F(0.735, 4.6), F(0.87, 4.7), F(1.02, 4.9)], 4),
      fita([F(0.80, 11.6), F(0.92, 11.5), F(1.012, 11.3)], 2.8)
    ],
    lines: [
      linha([F(0.04, 21), F(0.25, 9), F(0.5, 1), F(0.655, -2.2)], 0.7),                  // entre o flexor radial do carpo e o palmar longo
      linha([F(0.04, 23), F(0.25, 16), F(0.5, 10.5), F(0.715, 8.6)], 0.7)                // entre o flexor superficial dos dedos e o flexor ulnar do carpo
    ]
  };
  /* braquiorradial: crista supraepicondilar lateral do úmero -> base do processo estiloide do rádio. Forma a borda lateral do antebraço. */
  var BRAQUIORRADIAL = {
    id: 'braquiorradial', side: 'par', z: 3, fibers: { angle: ang(B(0.8, -20), F(0.5, -17)) }, label: F(0.22, -17),
    shapes: [{ blob: [
      B(0.71, -23.2, 'c'),
      /* borda lateral, pela pele */
      B.lat(0.78, 3), B.lat(0.87, 3), B.lat(0.96, 3), F.lat(0.07, 3), F.lat(0.17, 3), F.lat(0.29, 3), F.lat(0.42, 3), F.lat(0.52, 3.2),
      /* fim do ventre, no meio do antebraço */
      F(0.63, -15.4, 'c'),
      /* borda medial; no braço ela corre junto da crista supracondilar lateral do úmero, que é a ORIGEM
         (conferido por tools/check-fixacoes.mjs) */
      F(0.54, -12.6), F(0.44, -10.2), F(0.32, -6.2), F(0.20, -3.6), F(0.15, -3.4), F(0.09, -5.2), B(0.98, -10), B(0.92, -12.4), B(0.85, -14.6), B(0.78, -17)
    ], smooth: 1 }],
    /* tendão chato até a base do processo estiloide do rádio */
    tendons: [fita([F(0.60, -15.2), F(0.74, -15.3), F(0.88, -14.6), [L.estiloideDoRadio[0] + 0.5, L.estiloideDoRadio[1] + 0.2]], 2.6)]
  };

  /* eminência tenar: retináculo dos flexores, escafoide e trapézio -> base da falange proximal do polegar. Limite medial: a prega tenar. */
  var bp = L.baseDoPolegar;
  var TENARES = {
    id: 'musculos-tenares', side: 'par', z: 0, fibers: { angle: ang([68, 705], [38, 737]) }, label: [54.5, 722],
    shapes: [{ blob: [
      [bp[0] + 8.4, bp[1] - 1.3], [bp[0] + 2.6, bp[1] - 5], pele(59.6, 704, 3), pele(55.4, 709.2, 3), pele(48.4, 718.3, 3), pele(41.5, 727, 3), pele(37.3, 733.4, 3),
      [38.4, 739.6], [44.4, 742.2], [50, 740.8], [59.9, 732.6], [67.6, 719.8]
    ], smooth: 1 }]
  };
  /* eminência hipotenar: pisiforme e hâmulo do hamato -> base da falange proximal do dedo mínimo, pela borda ulnar da mão */
  var pis = L.pisiforme, mc5 = L.cabecaDoQuintoMetacarpo;
  var HIPOTENARES = {
    id: 'musculos-hipotenares', side: 'par', z: 0, fibers: { angle: ang(pis, [mc5[0] + 4, mc5[1] + 5]) }, label: [95.5, 728],
    shapes: [{ blob: [
      [pis[0] - 1.5, pis[1] - 1], [pis[0] + 2.5, pis[1] - 0.8], pele(99, 710, 2.8), pele(101.5, 723.4, 2.8), pele(102.4, 738.3, 2.8), pele(101.4, 750.5, 2.8),
      [mc5[0] + 5, mc5[1] + 5.5], [mc5[0] + 1, mc5[1] + 2.5], [90.5, 745.5], [87.2, 731], [85.8, 717], [87.5, 706.5]
    ], smooth: 1 }]
  };

  geo.add('anterior', [
    FRONTAL, GALEA, ECM, TRAPEZIO, DELTOIDE, PEITORAL, FASCIA_ESTERNAL, SERRATIL,
    RETO, BAINHA, OBLIQUO,
    BRAQUIAL, BICEPS, PRONADOR, FLEXORES, BRAQUIORRADIAL, TENARES, HIPOTENARES
  ]);
})(window.CinesiAtlas);
