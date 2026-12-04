/* CinesiAtlas · boneco 3D: biblioteca de movimentos (cada movimento do registro com o padrão ideal e todas as
   suas compensações). Carrega depois de js/rig/rig.js e registra tudo em CA.RigMovs. O formato de pose, de guias
   e de registro está documentado no cabeçalho de rig.js.

   ESTADO: pronto, o agachamento com bastão acima da cabeça (ideal e as 6 compensações). FALTAM os outros 8
   movimentos do registro: dobrar-quadril, afundo, prancha, flexao-de-braco, postura-em-pe, elevacao-dos-bracos,
   apoio-unipodal e ponte-de-gluteo. As ajudas deste arquivo (modelo, guias, pintura) já servem a eles.
   ATENÇÃO ao escrever guias: os marcos 'eiasD' e 'eiasE' quebram o núcleo (o curinga 'eias*' procura o nó
   'pelveD', que não existe); enquanto rig.js não for corrigido, não use esses dois marcos.

   Como cada movimento é escrito
   - pose(t, comp, p) é paramétrica: `params` traz o valor de cada parâmetro no padrão ideal e `compensacoes` traz o
     preset de cada compensação. O núcleo mistura os dois pela intensidade, então toda compensação cresce de forma
     contínua de 0 a 1.
   - vistas: { '<compensação>': vista } diz em que vista AQUELA compensação se vê melhor. A tela de comparação lê
     def.vistas[variante] || def.vista e usa a mesma vista nos dois bonecos.
   - repousos: { '<compensação>': fase } é a fase mais informativa daquela variante quando ela não é a do movimento
     (só o topo do "dobrar o quadril" precisa). Quem monta a comparação lê def.repousos[variante] ?? def.repouso.
   - guias(variante) marca os pontos da lista de conferência da ficha (js/data/movimentos-*.js); cada guia pode
     trazer `vista` para só aparecer na vista em que faz sentido.
   - pintura(variante): no ideal, os grupos de ideal.ativacao.principais; na compensação, sobrecarga, presos e
     fracos. As listas de estruturas são as das fichas e viram almofadas por CA.Rig.ESTRUTURA_GRUPOS.

   Para os pontos caírem exatamente onde a ficha manda (bastão sobre o meio do pé, tronco paralelo à canela, peso
   rente às pernas, antebraço inteiro no chão, cabeça apoiada), este arquivo traz um pequeno MODELO do manequim:
   uma réplica da cinemática direta do núcleo para poses simétricas, usada para resolver os ângulos de cada quadro. */
(function (CA) {
  'use strict';
  var Rig = CA && CA.Rig;
  if (!Rig) return;
  var U = Rig.util, M = Rig.MEDIDAS, MOV = (CA.RigMovs = CA.RigMovs || {});
  var ciclo = U.ciclo, onda = U.onda, suave = U.suave, mix = U.mix, clamp = U.clamp;
  var RAD = Math.PI / 180, PI2 = Math.PI * 2;
  function sen(g) { return Math.sin(g * RAD); }
  function cos(g) { return Math.cos(g * RAD); }
  function atan2(a, b) { return Math.atan2(a, b) / RAD; }
  function asen(v) { return Math.asin(clamp(v, -1, 1)) / RAD; }
  function acos(v) { return Math.acos(clamp(v, -1, 1)) / RAD; }
  /* 0 fora de [a, b], sobe e desce suave dentro (um "morro" contínuo) */
  function morro(t, a, b) { return t <= a || t >= b ? 0 : Math.pow(Math.sin(Math.PI * (t - a) / (b - a)), 2); }
  /* rampa suave de 0 a 1 entre a e b */
  function rampa(x, a, b) { return suave((x - a) / (b - a)); }

  /* =====================================================================================
     MODELO: vetores [x, y, z] e rotações em graus, com as mesmas convenções do núcleo
     (y para cima, z para a frente, x para a esquerda do boneco; lado s: +1 esquerdo, -1 direito)
     ===================================================================================== */
  function rx(v, g) { var c = cos(g), s = sen(g); return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c]; }
  function ry(v, g) { var c = cos(g), s = sen(g); return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c]; }
  function rz(v, g) { var c = cos(g), s = sen(g); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]]; }
  function soma(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function esc(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function norma(a) { return Math.sqrt(dot(a, a)); }
  function unit(a) { var n = norma(a) || 1; return [a[0] / n, a[1] / n, a[2] / n]; }

  var ALT_PE = M.tornozelo - M.antepeAlt;        // do tornozelo até a altura da articulação dos dedos
  var PEGADA = [-0.012, -0.078, 0.004];          // ponto da mão esquerda por onde passa o bastão (modo 'maos')

  /* Perna plantada montada de baixo para cima, como o núcleo faz: tornozelo (A), joelho (K) e quadril (H). */
  function pernaPlantada(s, pr) {
    var ab = s * (pr.abertura == null ? 6 : pr.abertura), calc = pr.calcanhar || 0;
    var A = ry([0, M.antepeAlt, M.antepe], ab);
    A[0] += s * (pr.afasta == null ? M.afasta : pr.afasta); A[2] += pr.frente || 0;
    A = soma(A, ry(rx([0, ALT_PE, -M.antepe], calc), ab));
    var dentro = pr.joelhoDentro || 0, dentroF = asen(M.perna * sen(dentro) / M.coxa), incl = calc + (pr.tornozelo || 0);
    var K = soma(A, ry(rz(rx([0, M.perna, 0], incl), s * dentro), ab));
    var H = soma(K, ry(rz(rx([0, M.coxa, 0], incl - (pr.joelho || 0)), -s * dentroF), ab));
    return { A: A, K: K, H: H };
  }
  /* Onde fica o tornozelo de um pé que gira sobre o antepé (calcanhar no ar), em relação ao tornozelo do pé plano. */
  function tornozeloNoAr(calc) { var v = rx([0, ALT_PE, -M.antepe], calc); return [0, M.antepeAlt + v[1] - M.tornozelo, M.antepe + v[2]]; }
  /* Perna no plano sagital: do tornozelo até um quadril que está dz à frente e dy acima dele.
     Devolve a inclinação da canela (a partir da vertical, + = à frente) e a flexão do joelho. */
  function pernaAte(dz, dy) {
    var p = M.perna, c = M.coxa, d = clamp(Math.sqrt(dz * dz + dy * dy), Math.abs(p - c) + 1e-4, p + c - 1e-4);
    var alfa = atan2(dz, dy), beta = acos((p * p + d * d - c * c) / (2 * p * d));
    return { canela: alfa + beta, joelho: 180 - acos((p * p + c * c - d * d) / (2 * p * c)) };
  }

  /* Tronco só com flexões (plano sagital). a = anteversão da pelve, l e th = flexão lombar e torácica.
     Devolve a base da torácica em relação à origem da pelve e a inclinação acumulada do tórax. */
  function tronco(a, l, th) {
    return { base: soma(rx(M.lombarBase, a), rx([0, M.lombar, 0], a + l)), incl: a + l + th };
  }
  function doTorax(tr, p) { return soma(tr.base, rx(p, tr.incl)); }           // ponto do tórax -> referencial da pelve
  function paraTorax(tr, p) { return rx(sub(p, tr.base), -tr.incl); }         // e o caminho de volta
  /* Centro do ombro no referencial do tórax (e = elevação e p = protração da escápula). */
  function ombroNoTorax(s, e, p) {
    return soma([s * M.clavicula[0], M.clavicula[1], M.clavicula[2]], rz(ry([s * M.ombro[0], M.ombro[1], M.ombro[2]], -s * (p || 0)), s * (e || 0)));
  }
  /* Vetor do braço (do ombro até um ponto h da mão; sem h, até o punho), no referencial do tórax.
     br = { e, p, flexao, abducao, rotacao, cotovelo, punho } em graus. */
  function vetorBraco(s, br, h) {
    var v = h ? rz(h, -s * (br.punho || 0)) : [0, 0, 0];
    v = soma([0, -M.antebraco, 0], v);
    v = soma([0, -M.braco, 0], rx(v, -(br.cotovelo || 0)));
    v = rx(rz(ry(v, -s * (br.rotacao || 0)), s * (br.abducao || 0)), -(br.flexao || 0));
    return rz(ry(v, -s * (br.p || 0)), s * (br.e || 0));
  }
  /* Inverso: ângulos do ombro e do cotovelo para o punho chegar a `alvo` (referencial do tórax), com o cotovelo
     apontando para `polo`. Devolve { flexao, abducao, rotacao, cotovelo } com a flexão entre -90 e 270. */
  function bracoPara(s, e, p, alvo, polo) {
    var S = ombroNoTorax(s, e, p), d = sub(alvo, S), l1 = M.braco, l2 = M.antebraco;
    var dist = clamp(norma(d), Math.abs(l1 - l2) + 1e-4, l1 + l2 - 1e-4), dn = unit(d);
    var x = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
    var pp = sub(polo, esc(dn, dot(polo, dn)));
    pp = norma(pp) < 1e-6 ? [0, 0, -1] : unit(pp);
    var E = soma(soma(S, esc(dn, x)), esc(pp, h)), W = soma(S, esc(dn, dist));
    function paraClav(v) { return ry(rz(v, -s * (e || 0)), s * (p || 0)); }
    var u = paraClav(esc(sub(E, S), 1 / l1));
    var abd = asen(s * u[0]), fl = atan2(u[2], -u[1]);
    if (fl < -90) fl += 360;
    var w = rz(rx(paraClav(esc(sub(W, E), 1 / l2)), fl), -s * abd);
    var cot = acos(-w[1]), rot = cot < 0.5 ? 0 : atan2(-s * w[0], w[2]);
    return { flexao: fl, abducao: abd, rotacao: rot, cotovelo: cot };
  }
  /* Raiz de f(x) = 0 pelo método da secante, a partir de dois palpites. */
  function raiz(f, x0, x1) {
    var f0 = f(x0), f1, i, x2;
    for (i = 0; i < 8; i++) {
      f1 = f(x1);
      if (Math.abs(f1) < 1e-5 || f1 === f0) break;
      x2 = x1 - f1 * (x1 - x0) / (f1 - f0); x0 = x1; f0 = f1; x1 = x2;
    }
    return x1;
  }

  /* =====================================================================================
     GUIAS E PINTURA: ajudas
     ===================================================================================== */
  var LAT = ['lateral', 'tres-quartos'], FRO = ['frontal', 'posterior'];
  function com(g, extra) { if (extra) Object.keys(extra).forEach(function (k) { g[k] = extra[k]; }); return g; }
  function linha(de, ate, estilo, extra) { return com({ tipo: 'linha', de: de, ate: ate, estilo: estilo }, extra); }
  function prumo(em, de, ate, estilo, extra) { return com({ tipo: 'prumo', em: em, de: de, ate: ate, estilo: estilo }, extra); }
  function trilha(ponto, estilo, extra) { return com({ tipo: 'trilha', ponto: ponto, estilo: estilo }, extra); }
  function angulo(vertice, a, b, estilo, extra) { return com({ tipo: 'angulo', vertice: vertice, a: a, b: b, estilo: estilo }, extra); }
  function certo(em, extra) { return com({ tipo: 'marcador', em: em, sinal: 'certo' }, extra); }
  function falha(em, extra) { return com({ tipo: 'marcador', em: em, sinal: 'falha' }, extra); }
  /* contorno das costas em três trechos: sacro, lombar, torácica e C7 */
  function costas(estilo, extra) {
    return [linha('sacro', 'lombar', estilo, extra), linha('lombar', 'toracica', estilo, extra), linha('toracica', 'c7', estilo, extra)];
  }
  /* projeção de um marco no plano sagital que passa pelo lado direito (para ângulos lidos de lado) */
  function sag(nome) { return { em: nome, x: -0.2 }; }

  /* Pintura a partir das listas de estruturas da ficha. Quando dois papéis caem na mesma almofada, vence o papel
     que tem mais estruturas nela; no empate, o de maior prioridade (sobrecarga > preso > fraco > ideal). */
  function pintar(papeis) {
    var votos = {}, mapa = {};
    Object.keys(papeis).forEach(function (papel) {
      (papeis[papel] || []).forEach(function (id) {
        (Rig.ESTRUTURA_GRUPOS[id] || []).forEach(function (g) { votos[g] = votos[g] || {}; votos[g][papel] = (votos[g][papel] || 0) + 1; });
      });
    });
    Object.keys(votos).forEach(function (g) {
      var melhor = null;
      Object.keys(votos[g]).forEach(function (papel) {
        if (!melhor || votos[g][papel] > votos[g][melhor] || (votos[g][papel] === votos[g][melhor] && Rig.PAPEIS.indexOf(papel) > Rig.PAPEIS.indexOf(melhor))) melhor = papel;
      });
      mapa[g] = melhor;
    });
    return mapa;
  }
  /* tabela = { ideal: [estruturas], '<compensação>': { sobrecarga: [...], preso: [...], fraco: [...] } } */
  function pinturaDe(tabela) {
    return function (variante) {
      var c = variante && variante !== 'ideal' ? tabela[variante] : null;
      return c ? pintar(c) : pintar({ ideal: tabela.ideal });
    };
  }

  /* =====================================================================================
     1. AGACHAMENTO COM BASTÃO ACIMA DA CABEÇA
     -------------------------------------------------------------------------------------
     Parâmetros: profundidade (0..1); tornozelo (mobilidade: 1 = livre, 0 = travado); tronco (inclinação a mais);
     valgo (joelhos para dentro); calcanhar (quanto descola); arqueia (lombar em extensão); enrola (pelve em
     retroversão no fundo); bracos (bastão cai à frente).
     Em todo quadro o modelo resolve dois pontos da ficha: a linha quadril-ombro paralela à canela e o bastão
     na vertical do meio do pé.
     ===================================================================================== */
  var AG = { afasta: 0.17, abducao: 27, a: 0.04, b: 0.45, c: 0.58, d: 0.96 };
  function agachamento(t, p) {
    var u = ciclo(t, AG.a, AG.b, AG.c, AG.d) * p.profundidade;
    var kc = p.calcanhar * rampa(u, 0.3, 0.92);                  // o calcanhar descola na segunda metade da descida
    var abertura = 12 + 5 * p.valgo + 8 * kc;                    // os pés giram um pouco para fora quando o calcanhar sobe
    var calc = 25 * kc, dorsi = u * mix(15, 36, p.tornozelo);
    var joelho = u * (mix(103, 127, p.tornozelo) + 22 * p.calcanhar);
    /* girar o pé sobre o antepé (e não sobre o calcanhar): o antepé fica onde estava */
    var afasta = AG.afasta + M.antepe * (sen(12 + 5 * p.valgo) - sen(abertura)), frente = M.antepe * (cos(12 + 5 * p.valgo) - cos(abertura));
    /* pior no fundo e no começo da subida */
    var valgo = 21 * p.valgo * clamp(Math.pow(u, 1.3) * (1 + 0.28 * morro(t, 0.5, 0.8)), 0, 1.3);
    var perna = { afasta: afasta, frente: frente, abertura: abertura, calcanhar: calc, tornozelo: dorsi, joelho: joelho, joelhoDentro: valgo };
    var L = pernaPlantada(-1, perna);
    var canela = atan2(L.K[2] - L.A[2], L.K[1] - L.A[1]);          // inclinação da canela vista de lado

    var ka = p.arqueia * (0.55 + 0.45 * u), w = p.enrola * rampa(u, 0.66, 1), kb = p.bracos * (0.3 + 0.7 * u);
    var lombar = 2 * u - 23 * ka + 30 * w, toracica = -7 * u - 5 * ka + 4 * w + 15 * kb;
    var elev = 7 + 11 * kb, prot = 17 * kb;
    /* tronco: a linha quadril-ombro fica paralela à canela (mais a inclinação que a compensação pede) */
    var alvoTronco = canela * (1 - 0.42 * kc) + 35 * p.tronco * u + 4 * w - 3 * ka + 3 * kb;
    var tr0 = tronco(0, lombar, toracica), o0 = doTorax(tr0, ombroNoTorax(-1, elev, prot));
    var antev = alvoTronco - atan2(o0[2], o0[1] + 0.045);
    var tr = tronco(antev, lombar, toracica), pelveZ = L.H[2] + 0.045 * sen(antev);
    /* braços: flexão que deixa o bastão na vertical do meio do pé (ou do antepé, quando o calcanhar sobe) */
    var zMeio = L.A[2] + 0.04 * cos(abertura), zAlvo = zMeio + kc * 0.075 + 0.012 * p.calcanhar * u * Math.sin(PI2 * 2 * t);
    var abd = AG.abducao + (elev - 7), cot = 4 + 26 * kb;
    function zBastao(fl) {
      return pelveZ + doTorax(tr, soma(ombroNoTorax(-1, elev, prot), vetorBraco(-1, { e: elev, p: prot, flexao: fl, abducao: abd, cotovelo: cot }, [-PEGADA[0], PEGADA[1], PEGADA[2]])))[2] - zAlvo;
    }
    var flexao = raiz(zBastao, 180 + tr.incl, 186 + tr.incl);
    flexao = mix(flexao, 180 + 13, p.tronco * (0.25 + 0.75 * u));    // tronco tomba: os braços vão junto com ele
    flexao -= 46 * kb;                                               // braços caem: o ombro perde a flexão
    var olhar = tr.incl * (1 - 0.25 * p.tronco) + 6 * kb;
    return {
      pelve: { anteversao: antev },
      lombar: { flexao: lombar }, toracica: { flexao: toracica },
      cervical: { flexao: -olhar * 0.5 + 12 * kb }, cabeca: { flexao: -olhar * 0.42 - 8 * kb },
      braco: { escapula: { elevacao: elev, protracao: prot }, ombro: { flexao: flexao, abducao: abd, rotacao: 10 * kb }, cotovelo: cot },
      perna: perna,
      bastao: { modo: 'maos' }
    };
  }
  MOV['agachamento-overhead'] = {
    duracao: 6.5, vista: 'lateral', adereco: 'bastao', repouso: 0.5,
    enquadre: { centro: [0, 1.06, 0.12], altura: 2.36, largura: 1.9 },
    params: { profundidade: 1, tornozelo: 1, tronco: 0, valgo: 0, calcanhar: 0, arqueia: 0, enrola: 0, bracos: 0 },
    compensacoes: {
      'tronco-inclina': { tornozelo: 0.12, tronco: 1 },
      'joelhos-para-dentro': { valgo: 1 },
      'calcanhar-sobe': { tornozelo: 0.35, calcanhar: 1 },
      'lombar-arqueia': { arqueia: 1 },
      'lombar-arredonda': { enrola: 1 },
      'bracos-caem': { bracos: 1 }
    },
    vistas: { 'tronco-inclina': 'lateral', 'joelhos-para-dentro': 'frontal', 'calcanhar-sobe': 'lateral', 'lombar-arqueia': 'lateral', 'lombar-arredonda': 'lateral', 'bracos-caem': 'lateral' },
    pose: function (t, comp, p) { return agachamento(t, p); },
    guias: function (v) {
      var fundo = [0.3, 0.74], g;
      if (v === 'ideal') {
        return [
          prumo('meioPeD', 0, 2.2, 'ideal', { vista: LAT }), trilha('bastao', 'ideal', { vista: LAT }),
          linha('quadrilD', 'ombroD', 'ideal', { estender: [0.1, 0.26], vista: LAT }),
          linha('tornozeloD', 'joelhoD', 'ideal', { estender: [0, 0.34], vista: LAT }),
          angulo(sag('quadrilD'), sag('ombroD'), 'vertical', 'ideal', { vista: LAT }),
          angulo(sag('tornozeloD'), sag('joelhoD'), 'vertical', 'ideal', { vista: LAT }),
          certo('bastao', { vista: LAT }), certo('lombar', { vista: LAT }), certo('calcanharD', { vista: LAT }),
          linha('patelaD', 'pontaD', 'ideal', { estender: [0.16, 0.02], vista: FRO }), linha('patelaE', 'pontaE', 'ideal', { estender: [0.16, 0.02], vista: FRO }),
          certo('patelaD', { vista: FRO }), certo('patelaE', { vista: FRO })
        ];
      }
      if (v === 'tronco-inclina') {
        return [
          prumo('meioPeD', 0, 2.2, 'neutro', { vista: LAT }), trilha('bastao', 'falha', { vista: LAT }),
          linha('quadrilD', 'ombroD', 'falha', { estender: [0.1, 0.26], vista: LAT }),
          linha('tornozeloD', 'joelhoD', 'falha', { estender: [0, 0.34], vista: LAT }),
          angulo(sag('quadrilD'), sag('ombroD'), 'vertical', 'falha', { vista: LAT }),
          angulo(sag('tornozeloD'), sag('joelhoD'), 'vertical', 'falha', { vista: LAT }),
          falha('bastao', { fase: fundo, vista: LAT }), falha('quadrilD', { fase: fundo, vista: LAT }), falha('esterno', { fase: fundo, vista: LAT })
        ];
      }
      if (v === 'joelhos-para-dentro') {
        return [
          prumo('pontaD', 0, 0.62, 'neutro', { vista: FRO }), prumo('pontaE', 0, 0.62, 'neutro', { vista: FRO }),
          linha('quadrilD', 'patelaD', 'falha', { vista: FRO }), linha('patelaD', 'tornozeloD', 'falha', { vista: FRO }),
          linha('quadrilE', 'patelaE', 'falha', { vista: FRO }), linha('patelaE', 'tornozeloE', 'falha', { vista: FRO }),
          falha('patelaD', { fase: [0.28, 0.8], vista: FRO }), falha('patelaE', { fase: [0.28, 0.8], vista: FRO }),
          prumo('meioPeD', 0, 2.2, 'neutro', { vista: LAT }), trilha('bastao', 'neutro', { vista: LAT })
        ];
      }
      if (v === 'calcanhar-sobe') {
        return [
          prumo('antepeD', 0, 2.2, 'neutro', { vista: LAT }), trilha('bastao', 'falha', { vista: LAT }),
          trilha('calcanharD', 'falha', { vista: LAT }),
          linha('calcanharD', { em: 'calcanharD', y: 0 }, 'falha', { solida: true, fase: fundo }),
          falha('calcanharD', { fase: fundo }), falha('antepeD', { fase: fundo, vista: LAT }),
          linha('tornozeloD', 'joelhoD', 'falha', { estender: [0, 0.3], vista: LAT })
        ];
      }
      if (v === 'lombar-arqueia') {
        g = costas('falha', { vista: LAT });
        return g.concat([
          prumo('meioPeD', 0, 2.2, 'neutro', { vista: LAT }),
          linha('sacro', 'pubis', 'falha', { estender: [0.05, 0.05], vista: LAT }),
          falha('lombar', { vista: LAT }), falha('costelas', { vista: LAT })
        ]);
      }
      if (v === 'lombar-arredonda') {
        g = costas('falha', { vista: LAT });
        return g.concat([
          prumo('meioPeD', 0, 2.2, 'neutro', { vista: LAT }),
          linha('sacro', 'pubis', 'falha', { estender: [0.05, 0.05], vista: LAT }),
          falha('lombar', { fase: [0.36, 0.66], vista: LAT }), falha('sacro', { fase: [0.36, 0.66], vista: LAT })
        ]);
      }
      if (v === 'bracos-caem') {
        return [
          prumo('meioPeD', 0, 2.2, 'neutro', { vista: LAT }), trilha('bastao', 'falha', { vista: LAT }),
          linha('ombroD', 'punhoD', 'falha', { estender: [0, 0.12], vista: LAT }),
          linha('toracica', 'c7', 'falha', { estender: [0.1, 0.06], vista: LAT }),
          falha('bastao', { fase: fundo, vista: LAT }), falha('cotoveloD', { fase: fundo, vista: LAT }), falha('acromioD', { fase: fundo, vista: LAT })
        ];
      }
      return [];
    },
    pintura: pinturaDe({
      ideal: ['gluteo-maximo', 'vasto-lateral', 'vasto-medial', 'vasto-intermedio', 'reto-femoral', 'adutor-magno'],
      'tronco-inclina': { preso: ['gastrocnemio', 'soleo', 'psoas-maior', 'iliaco'], fraco: ['gluteo-maximo', 'transverso-do-abdome'], sobrecarga: ['eretores-da-espinha'] },
      'joelhos-para-dentro': { preso: ['adutor-longo', 'adutor-curto', 'tensor-da-fascia-lata', 'soleo', 'gastrocnemio'], fraco: ['gluteo-medio', 'gluteo-maximo', 'rotadores-profundos-do-quadril', 'intrinsecos-do-pe'], sobrecarga: ['ligamento-da-patela', 'trato-iliotibial', 'tibial-posterior'] },
      'calcanhar-sobe': { preso: ['soleo', 'gastrocnemio'], fraco: ['tibial-anterior'], sobrecarga: ['ligamento-da-patela', 'fascia-plantar', 'flexores-longos-dos-dedos'] },
      'lombar-arqueia': { preso: ['latissimo-do-dorso', 'psoas-maior', 'iliaco', 'reto-femoral'], fraco: ['transverso-do-abdome', 'obliquo-externo', 'reto-do-abdome', 'gluteo-maximo'], sobrecarga: ['eretores-da-espinha', 'quadrado-do-lombo'] },
      'lombar-arredonda': { preso: ['adutor-magno', 'piriforme', 'rotadores-profundos-do-quadril', 'soleo'], fraco: ['multifidos', 'transverso-do-abdome'], sobrecarga: ['fascia-toracolombar', 'eretores-da-espinha'] },
      'bracos-caem': { preso: ['latissimo-do-dorso', 'redondo-maior', 'peitoral-maior', 'peitoral-menor'], fraco: ['trapezio-transverso', 'trapezio-ascendente', 'serratil-anterior'], sobrecarga: ['trapezio-descendente', 'levantador-da-escapula'] }
    })
  };

  /* modelo exposto para conferência no laboratório (não é API do app) */
  Rig._modelo = { pernaPlantada: pernaPlantada, tronco: tronco, doTorax: doTorax, ombroNoTorax: ombroNoTorax, vetorBraco: vetorBraco, bracoPara: bracoPara, pintar: pintar };
})(window.CinesiAtlas);
