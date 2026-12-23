/* CinesiAtlas · rig do nosso corpo 3D: juntas, quanto cada ponto obedece a cada junta, limites e agachamento.
   Só matemática (não usa three.js): o visor (js/corpo3d/corpo3d.js) aplica o resultado na placa de vídeo.
   ESPAÇO: milímetros da metade direita guardada em malhas.js (x negativo = lado direito, y para cima, z para a frente).
     O lado esquerdo é calculado no mesmo espaço, espelhado; por isso pose igual dos dois lados é simétrica por construção.
   PROVENIÊNCIA: posições das juntas = marcos e ossos da nossa prancha; ritmo do ombro (1/3 da elevação na escápula) e massas dos
     segmentos = valores usuais de livro; pesos de deformação e limites = escolhas nossas de trabalho. É cinemática, não mede força
     nem ativação, e os limites não são a amplitude de uma pessoa. */
(function (raiz) {
  var CA = raiz.CinesiAtlas = raiz.CinesiAtlas || {}, U = 1.25, MEIO = 699, G = Math.PI / 180;
  function P(X, y, z) { return [-X * U, (MEIO - y) * U, z * U]; }
  /* nome, pai, eixo de giro (unidades da prancha) */
  var JUNTAS = [['pelve', -1, P(0, 640, -20)], ['lombar', 0, P(0, 590, -22)], ['torax', 1, P(0, 500, -18)], ['pescoco', 2, P(0, 240, -14)], ['cabeca', 3, P(0, 172, -6)],
    ['clavicula', 2, P(14, 274, 29)], ['escapula', 5, P(126, 272, -16)], ['braco', 6, P(128, 292, -14)], ['antebraco', 7, P(184, 505, -9)], ['giro', 8, P(198, 516, -4)], ['mao', 9, P(217, 697, 11)], ['dedos', 10, P(225, 756, 15)], ['falanges', 11, P(227, 787, 19)],
    ['coxa', 0, P(57, 671, 0)], ['perna', 13, P(56, 968, -8)], ['pe', 14, P(60, 1290, -5)], ['ponta', 15, P(71, 1338, 80)], ['patela', 13, P(60, 966, 8)]];
  var PATELA = 0.58;   // a patela gira pouco mais da metade do joelho, em torno de um eixo mais à frente: por isso desliza junto ao fêmur
  var J = {}, NJ = JUNTAS.length; JUNTAS.forEach(function (j, i) { J[j[0]] = i; });
  var CHAO = (MEIO - 1351) * U, SOLA = [[J.pe, P(64, 1351, -40)], [J.pe, P(50, 1351, 84)], [J.pe, P(92, 1351, 60)], [J.ponta, P(52, 1351, 112)]], APOIO = SOLA.concat([[J.perna, P(57, 1012, 30)], [J.coxa, P(57, 1006, 4)], [J.patela, P(60, 973, 57)], [J.ponta, P(53, 1342, 121)], [J.pelve, P(48, 748, -52)], [J.pelve, P(48, 700, -78)]]);   // o que pode encostar no chão: pé, joelho (ajoelhado), quadril (sentado)

  /* ---------- vetores e quatérnios ---------- */
  function som(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; } function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; } function vez(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function esc(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function cruz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function tam(a) { return Math.sqrt(esc(a, a)); } function uni(a) { return vez(a, 1 / (tam(a) || 1)); }
  function qm(a, b) { return [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]]; }
  function qi(a) { return [-a[0], -a[1], -a[2], a[3]]; }
  function qv(q, v) { var u = [q[0], q[1], q[2]], t = vez(cruz(u, v), 2); return som(som(v, vez(t, q[3])), cruz(u, t)); }
  function gira(eixo, graus) { var h = graus * G / 2, e = uni(eixo), s = Math.sin(h); return [e[0] * s, e[1] * s, e[2] * s, Math.cos(h)]; }
  function balanco(v) { var a = tam(v); return a < 1e-9 ? [0, 0, 0, 1] : gira(v, a); }             // vetor de rotação em graus
  function mistQ(a, b, k) { var c = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], s = c < 0 ? -1 : 1; c = Math.min(1, Math.abs(c)); var o = Math.acos(c), w0, w1; if (o < 1e-4) { w0 = 1 - k; w1 = k; } else { w0 = Math.sin((1 - k) * o) / Math.sin(o); w1 = Math.sin(k * o) / Math.sin(o); }
    var q = [0, 1, 2, 3].map(function (i) { return a[i] * w0 + s * b[i] * w1; }), n = Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3]); return q.map(function (x) { return x / n; }); }
  function base(dir, dobra) {   // quatérnio que leva (x, y, z) para (dobra, -dir, dobra x -dir)
    var y = vez(uni(dir), -1), x = uni(sub(dobra, vez(y, esc(dobra, y)))), z = cruz(x, y), m00 = x[0], m10 = x[1], m20 = x[2], m01 = y[0], m11 = y[1], m21 = y[2], m02 = z[0], m12 = z[1], m22 = z[2], t = m00 + m11 + m22, s;
    if (t > 0) { s = Math.sqrt(t + 1) * 2; return [(m21 - m12) / s, (m02 - m20) / s, (m10 - m01) / s, s / 4]; }
    if (m00 > m11 && m00 > m22) { s = Math.sqrt(1 + m00 - m11 - m22) * 2; return [s / 4, (m01 + m10) / s, (m02 + m20) / s, (m21 - m12) / s]; }
    if (m11 > m22) { s = Math.sqrt(1 + m11 - m00 - m22) * 2; return [(m01 + m10) / s, s / 4, (m12 + m21) / s, (m02 - m20) / s]; }
    s = Math.sqrt(1 + m22 - m00 - m11) * 2; return [(m02 + m20) / s, (m12 + m21) / s, s / 4, (m10 - m01) / s];
  }
  function lado(q, s) { return s === 'E' ? [q[0], -q[1], -q[2], q[3]] : q; }                        // rotação do corpo vista no espaço espelhado

  /* ---------- pose -> rotação de cada junta ---------- */
  var I = [0, 0, 0, 1], EIXO_BRACO = uni(sub(JUNTAS[J.antebraco][2], JUNTAS[J.braco][2])), EIXO_COXA = uni(sub(JUNTAS[J.perna][2], JUNTAS[J.coxa][2])), DOBRA_COTOVELO = uni(sub(P(203, 498.6, -9), P(163.7, 510.3, -9))),
    EIXO_GIRO = uni(sub(P(206, 694, 9), P(198, 516, -4))), DOBRA_DEDOS = uni(sub(P(244, 757, 15), P(206, 754, 15))), ESCAPULA = uni([-0.3, 0, -0.95]);
  var MOVIMENTOS = {   // [chave, nome, mínimo, máximo]  mínimo = nome do lado negativo entre parênteses na página
    pescoco: { nome: 'Pescoço', eixos: [['flex', 'Dobrar', -45, 45], ['giro', 'Virar', -70, 70], ['lado', 'Inclinar', -35, 35]] },
    tronco: { nome: 'Tronco', eixos: [['flex', 'Dobrar', -20, 55], ['giro', 'Virar', -35, 35], ['lado', 'Inclinar', -28, 28]] },
    ombro: { nome: 'Ombro', par: 1, eixos: [['flex', 'À frente', -40, 165], ['abd', 'Ao lado', 0, 160], ['giro', 'Rodar', -60, 60]] },
    cotovelo: { nome: 'Cotovelo', par: 1, eixos: [['flex', 'Dobrar', 0, 140], ['prono', 'Virar a palma', 0, 150]] },
    mao: { nome: 'Mão', par: 1, eixos: [['punho', 'Punho', -55, 65], ['fecha', 'Fechar', 0, 85]] },
    quadril: { nome: 'Quadril', par: 1, eixos: [['flex', 'À frente', -20, 115], ['abd', 'Ao lado', -12, 45], ['giro', 'Rodar', -30, 40]] },
    joelho: { nome: 'Joelho', par: 1, eixos: [['flex', 'Dobrar', 0, 135]] },
    tornozelo: { nome: 'Tornozelo', par: 1, eixos: [['flex', 'Pé para cima', -45, 30]] }
  };
  function neutra() { var p = {}; ['D', 'E'].forEach(function (s) { for (var a in MOVIMENTOS) MOVIMENTOS[a].eixos.forEach(function (e) { p[a + '.' + e[0] + (MOVIMENTOS[a].par ? '.' + s : '')] = 0; }); }); return p; }
  function tronco(l, s, flex, giro, incl, pf, pg, pl) {   // coluna: divide entre lombar, torácica, pescoço e cabeça
    l[J.lombar] = lado(balanco([flex * 0.5, giro * 0.25, incl * 0.5]), s); l[J.torax] = lado(balanco([flex * 0.5, giro * 0.75, incl * 0.5]), s);
    l[J.pescoco] = lado(balanco([pf * 0.55, pg * 0.45, pl * 0.6]), s); l[J.cabeca] = lado(balanco([pf * 0.45, pg * 0.55, pl * 0.4]), s);
  }
  function braco(l, flex, abd, giro, cot, prono, punho, fecha, junta) {   // junta = fecha o braço para o meio antes de subir (em repouso ele já nasce aberto uns 15 graus)
    var v = [-flex, 0, -abd], total = qm(balanco(v), qm(gira([0, 0, 1], junta || 0), gira(EIXO_BRACO, giro))), el = tam([Math.max(0, flex), 0, abd]), esca = Math.max(0, el - 30) / 3.6; esca = esca * esca / (esca + 4);
    l[J.clavicula] = gira(ESCAPULA, esca * 0.45); l[J.escapula] = gira(ESCAPULA, esca * 0.55); l[J.braco] = qm(gira(ESCAPULA, -esca), total);
    l[J.antebraco] = gira(DOBRA_COTOVELO, cot); l[J.giro] = gira(EIXO_GIRO, -prono); l[J.mao] = gira([-1, 0, 0], punho); l[J.dedos] = gira(DOBRA_DEDOS, fecha); l[J.falanges] = gira(DOBRA_DEDOS, fecha * 1.15);
  }
  function livre(p) {
    var e = { D: [], E: [], raiz: { q: I, t: [0, 0, 0] } };
    ['D', 'E'].forEach(function (s) {
      var l = e[s], g = function (k) { return p[k + '.' + s] || 0; }; l[J.pelve] = I; tronco(l, s, p['tronco.flex'] || 0, p['tronco.giro'] || 0, p['tronco.lado'] || 0, p['pescoco.flex'] || 0, p['pescoco.giro'] || 0, p['pescoco.lado'] || 0);
      braco(l, g('ombro.flex'), g('ombro.abd'), g('ombro.giro'), g('cotovelo.flex'), g('cotovelo.prono'), g('mao.punho'), g('mao.fecha'), 13 * sm(5, 70, g('ombro.flex')) * (1 - sm(0, 60, g('ombro.abd'))));
      l[J.coxa] = qm(balanco([-g('quadril.flex'), 0, -g('quadril.abd')]), gira(EIXO_COXA, g('quadril.giro'))); l[J.perna] = gira([1, 0, 0], g('joelho.flex')); l[J.pe] = gira([-1, 0, 0], g('tornozelo.flex')); l[J.ponta] = gira([-1, 0, 0], Math.max(0, -g('tornozelo.flex')));   // na ponta do pé os dedos continuam apoiados no chão
      l[J.patela] = gira([1, 0, 0], g('joelho.flex') * PATELA);
    });
    var baixo = Math.min(menor(e, 'D'), menor(e, 'E')); e.raiz.t = [0, CHAO - baixo, 0]; return e;     // o ponto mais baixo do pé fica no chão
  }
  function menor(e, s) { var g = globais(e, s); return Math.min.apply(null, APOIO.map(function (a) { return leva(g[a[0]], a[1])[1]; })); }
  function leva(g, p) { return som(qv(g.q, p), g.t); }
  function globais(e, s) {
    var g = [], i, t = s === 'E' ? [-e.raiz.t[0], e.raiz.t[1], e.raiz.t[2]] : e.raiz.t, rq = lado(e.raiz.q, s);
    for (i = 0; i < NJ; i++) { var pai = JUNTAS[i][1] < 0 ? { q: rq, t: t } : g[JUNTAS[i][1]], piv = JUNTAS[i][2], q = e[s][i] || I; g[i] = { q: qm(pai.q, q), t: som(qv(pai.q, sub(piv, qv(q, piv))), pai.t) }; }
    return g;
  }
  function mistura(a, b, k) {
    var o = { D: [], E: [], raiz: { q: mistQ(a.raiz.q, b.raiz.q, k), t: som(vez(a.raiz.t, 1 - k), vez(b.raiz.t, k)) }, medidas: b.medidas };
    ['D', 'E'].forEach(function (s) { for (var i = 0; i < NJ; i++) o[s][i] = mistQ(a[s][i] || I, b[s][i] || I, k); }); return o;
  }
  /* quatérnios duplos (rotação + deslocamento) no formato do sombreador */
  function duplos(e, s, out) {
    var g = globais(e, s), i; out = out || new Float32Array(NJ * 8);
    for (i = 0; i < NJ; i++) { var q = g[i].q, t = g[i].t, d = qm([t[0], t[1], t[2], 0], q), k = i * 8; out[k] = q[0]; out[k + 1] = q[1]; out[k + 2] = q[2]; out[k + 3] = q[3]; out[k + 4] = d[0] / 2; out[k + 5] = d[1] / 2; out[k + 6] = d[2] / 2; out[k + 7] = d[3] / 2; }
    return out;
  }

  /* ---------- centro de massa: fração da massa e ponto de cada segmento (médias usuais de livro) ---------- */
  var MASSA = [[J.cabeca, 0.081, P(0, 130, 2)], [J.torax, 0.216, P(0, 370, -10)], [J.lombar, 0.139, P(0, 530, -2)], [J.pelve, 0.142, P(0, 650, -8)], [J.braco, 0.056, P(152, 385, -11)], [J.giro, 0.032, P(198, 586, 2)], [J.mao, 0.012, P(224, 750, 14)], [J.coxa, 0.2, P(57, 799, 0)], [J.perna, 0.093, P(57, 1107, -7)], [J.pe, 0.029, P(64, 1330, 22)]];
  function centro(e) { var c = [0, 0, 0], m = 0; ['D', 'E'].forEach(function (s) { var g = globais(e, s); MASSA.forEach(function (a) { var p = leva(g[a[0]], a[2]); c = som(c, vez([s === 'E' ? -p[0] : p[0], p[1], p[2]], a[1] / 2)); m += a[1] / 2; }); }); return vez(c, 1 / m); }

  /* ---------- agachamento: s = 0 (em pé, pronto) a 1 (coxa na horizontal). Pés fixos no chão; o tronco inclina o quanto for preciso
     para o centro de massa ficar sobre o meio do pé (é isso que decide a inclinação, não um número escolhido) ---------- */
  var AG = { coxa: 86, canela: 28, fora: 27, tornozelo: 126 }, H0 = JUNTAS[J.coxa][2], K0 = JUNTAS[J.perna][2], A0 = JUNTAS[J.pe][2], L1 = tam(sub(K0, H0)), L2 = tam(sub(A0, K0)), zPe = JUNTAS[J.pe][2][2] + 42, zPronto = null;
  var B1 = qi(base(sub(K0, H0), [1, 0, 0])), B2 = qi(base(sub(A0, K0), [1, 0, 0]));
  function comTronco(s, incl) {
    var T = AG.coxa * s * G, S = AG.canela * s * G, A = [-AG.tornozelo * U, A0[1], A0[2]], dx = A[0] - H0[0], dz = (L2 * Math.sin(S) - L1 * Math.sin(T)) * Math.cos(AG.fora * G), dy = L1 * Math.cos(T) + L2 * Math.cos(S), max = 0.9985 * (L1 + L2);
    dy = Math.min(dy, Math.sqrt(max * max - dx * dx - dz * dz)); var H = [H0[0], A[1] + dy, A[2] + dz], qp = gira([1, 0, 0], incl);
    var e = { D: [], E: [], raiz: { q: qp, t: sub([0, H[1], H[2]], qv(qp, [0, H0[1], H0[2]])) } }, d = sub(A, H), n = tam(d), u = uni(d), a = (L1 * L1 - L2 * L2 + n * n) / (2 * n), h = Math.sqrt(Math.max(0, L1 * L1 - a * a)), f = [-Math.sin(AG.fora * G), 0, Math.cos(AG.fora * G)], fr = uni(sub(f, vez(u, esc(f, u)))), K = som(H, som(vez(u, a), vez(fr, h))), dobra = cruz(fr, u);
    var q1 = qm(base(sub(K, H), dobra), B1), q2 = qm(base(sub(A, K), dobra), B2), qf = gira([0, 1, 0], -AG.fora);
    ['D', 'E'].forEach(function (l) {
      var o = e[l]; o[J.pelve] = I; tronco(o, l, -incl * 0.12, 0, 0, -incl * 0.62, 0, 0); braco(o, 82 * s + incl * 0.9, 0, 0, 8 + 4 * s, 65 + 65 * s, 0, 12, 13 * Math.min(1, s * 2.5));
      o[J.coxa] = qm(qi(qp), q1); o[J.perna] = qm(qi(q1), q2); o[J.pe] = qm(qi(q2), qf); o[J.ponta] = I; o[J.patela] = mistQ(I, o[J.perna], PATELA);
    });
    e.medidas = { quadril: Math.round(Math.acos(Math.max(-1, Math.min(1, esc(uni(sub(K, H)), qv(qp, EIXO_COXA))))) / G), joelho: Math.round(Math.acos(Math.max(-1, Math.min(1, esc(uni(sub(K, H)), uni(sub(A, K)))))) / G), tornozelo: Math.round(Math.atan2(K[2] - A[2], K[1] - A[1]) / G), tronco: Math.round(incl) };
    return e;
  }
  function agachar(s) {
    s = Math.max(0, Math.min(1, s)); if (zPronto === null) zPronto = centro(comTronco(0, 0))[2];
    var alvo = zPronto + (zPe - zPronto) * s, a = -5, b = 80, i, m; for (i = 0; i < 22; i++) { m = (a + b) / 2; if (centro(comTronco(s, m))[2] < alvo) a = m; else b = m; }
    return comTronco(s, (a + b) / 2);
  }

  /* ---------- pesos: quanto cada ponto obedece a cada junta. É uma função contínua do lugar no corpo, igual para pele, músculo e
     tendão: camadas que estão juntas continuam juntas quando dobram ---------- */
  function sm(a, b, x) { var t = (x - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }
  function rampa(a, b, x) { var t = (x - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return 0.6 * t + 0.4 * t * t * (3 - 2 * t); }   // quase reta: espalha o esticamento por igual onde a dobra é grande
  function lin(x, xs, ys) { if (x <= xs[0]) return ys[0]; for (var i = 1; i < xs.length; i++) if (x <= xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[ys.length - 1]; }
  function teto(x, a, b) { return x < a ? a : x > b ? b : x; }
  var DIV_Y = [240, 262, 300, 340, 376, 420, 470, 510, 560, 620, 900], DIV_X = [156, 152, 143, 133, 124, 125, 127, 128, 133, 145, 150];
  function campo(X, y, z, w) {
    var i; for (i = 0; i < NJ; i++) w[i] = 0; X = Math.abs(X);
    var tras = sm(8, -22, z), xd = lin(y, DIV_Y, DIV_X), wb = y < 235 ? 0 : rampa(-40, 22, X - xd) * sm(238, 262, y); if (y > 370) { var k = 1 - rampa(0, X > xd ? 46 : 64, y - 370); wb = (X > xd ? 1 : 0) * (1 - k) + wb * k; }
    if (wb > 0) {
      var sE = (X - 184) * 0.24 + (y - 505) * 0.97, wE = sm(-32, 30, sE), wG = teto((sE - 14) / 150, 0, 1), wM = sm(-15, 15, (X - 217) * 0.17 + (y - 697) * 0.985), dedao = X > 257.5 + (y - 757) * 0.1, wD = dedao ? 0 : sm(-8, 8, y - 756 - (X - 225) * 0.05), wF = dedao ? 0 : sm(-6, 6, y - 782 - (X - 201) * 0.13);
      w[J.braco] = wb * (1 - wE); w[J.antebraco] = wb * wE * (1 - wG); w[J.giro] = wb * wE * wG * (1 - wM); w[J.mao] = wb * wM * (1 - wD); w[J.dedos] = wb * wM * wD * (1 - wF); w[J.falanges] = wb * wM * wD * wF;
    }
    var r = 1 - wb; if (r <= 0) return w;
    /* cintura escapular: na frente e em cima acompanha a clavícula; atrás e na lateral, a escápula (é ela que leva a axila junto quando o braço sobe) */
    var cint = sm(15, 105, X) * sm(228, 264, y) * (1 - sm(300, 440, y) * (0.55 + 0.45 * sm(-20, 10, z))) * (1 - sm(400, 500, y)), atr = Math.max(sm(25, -15, z), sm(300, 352, y)); w[J.escapula] = r * cint * atr; w[J.clavicula] = r * cint * (1 - atr); r *= 1 - cint;
    var larg = 40 + 46 * tras, ref = lin(X, [0, 16, 57, 84, 112], [738, 715, 676, 655, 650]) + 14 * tras, wC = rampa(-larg, larg, y - ref) * rampa(0, 24, X + Math.max(0, y - 722) * 0.75);
    if (wC > 0) {
      var wK = sm(-(52 - 12 * tras), 52 - 12 * tras, y - 968), wA = sm(-24, 24, y - 1288 + teto(z - 20, 0, 60) * 0.5), wT = y > 1300 ? sm(-9, 9, z - 83 + (X - 50) * 0.5) : 0;
      w[J.coxa] = r * wC * (1 - wK); w[J.perna] = r * wC * wK * (1 - wA); w[J.pe] = r * wC * wA * (1 - wT); w[J.ponta] = r * wC * wA * wT; r *= 1 - wC;
    }
    var cab = 1 - sm(163, 200, y - teto(z, 0, 60) * 0.7), pes = 1 - sm(205, 258, y + teto(X - 38, 0, 60)), tor = 1 - sm(455, 545, y), lom = 1 - sm(560, 655, y);
    w[J.cabeca] = r * pes * cab; w[J.pescoco] = r * pes * (1 - cab); w[J.torax] = r * tor * (1 - pes); w[J.lombar] = r * lom * (1 - tor); w[J.pelve] += r * (1 - lom); return w;
  }
  var RIGIDO = { cranio: 'cabeca', mandibula: 'cabeca', clavicula: 'clavicula', escapula: 'escapula', umero: 'braco', ulna: 'antebraco', radio: 'giro', esterno: 'torax', costelas: 'torax', sacro: 'pelve', 'osso-do-quadril': 'pelve', femur: 'coxa', tibia: 'perna', fibula: 'perna', calcaneo: 'pe', patela: 'patela' };
  /* pos: posições guardadas (4 por ponto, em 1/escala mm); idx: triângulos. Devolve { j, p }: 4 juntas e 4 pesos por ponto (0 a 255) */
  function pesos(id, osso, pos, n, idx, escala) {
    var j = new Uint8Array(n * 4), p = new Uint8Array(n * 4), w = new Float64Array(NJ), i, k;
    function poe(i) {
      var o = [0, 1, 2, 3], u = [], s = 0, a; for (a = 0; a < NJ; a++) if (w[a] > 0.004) u.push(a); u.sort(function (a, b) { return w[b] - w[a]; }); u = u.slice(0, 4); u.forEach(function (a) { s += w[a]; });
      var resto = 255; o.forEach(function (k) { if (k >= u.length) return; var v = Math.round(w[u[k]] / s * 255); j[i * 4 + k] = u[k]; p[i * 4 + k] = v; resto -= v; }); p[i * 4] += resto;
    }
    if (osso && RIGIDO[id]) { for (i = 0; i < n; i++) { j[i * 4] = J[RIGIDO[id]]; p[i * 4] = 255; } return { j: j, p: p }; }
    function de(i) { return [-pos[i * 4] / escala / U, MEIO - pos[i * 4 + 1] / escala / U, pos[i * 4 + 2] / escala / U]; }
    if (!osso) { for (i = 0; i < n; i++) { var q = de(i); campo(q[0], q[1], q[2], w); poe(i); } return { j: j, p: p }; }
    /* vértebras, mão e pé: cada osso solto (componente da malha) é rígido, com os pesos do próprio centro */
    var pai = new Int32Array(n); for (i = 0; i < n; i++) pai[i] = i; function r(a) { while (pai[a] !== a) a = pai[a] = pai[pai[a]]; return a; }
    for (i = 0; i < idx.length; i += 3) { pai[r(idx[i + 1])] = r(idx[i]); pai[r(idx[i + 2])] = r(idx[i]); }
    var c = {}; for (i = 0; i < n; i++) { k = r(i); var v = de(i), o = c[k] || (c[k] = { s: [0, 0, 0], n: 0, l: [] }); o.s = som(o.s, v); o.n++; o.l.push(i); }
    for (k in c) {
      var m = vez(c[k].s, 1 / c[k].n), col = id.slice(0, 6) === 'coluna'; campo(col ? 0 : m[0], m[1], col ? -14 : m[2], w);
      if (!col) { var g = 0; for (i = 1; i < NJ; i++) if (w[i] > w[g]) g = i; for (i = 0; i < NJ; i++) w[i] = i === g ? 1 : 0; }
      c[k].l.forEach(poe);
    }
    return { j: j, p: p };
  }
  /* leva um ponto guardado com os mesmos quatérnios duplos do sombreador (para medir e para enquadrar) */
  function pele(dq, js, ps, i, p) {
    var r = [0, 0, 0, 0], d = [0, 0, 0, 0], k, a, b0 = js[i * 4] * 8; for (k = 0; k < 4; k++) { var f = ps[i * 4 + k] / 255; if (!f) continue; var b = js[i * 4 + k] * 8; if (dq[b] * dq[b0] + dq[b + 1] * dq[b0 + 1] + dq[b + 2] * dq[b0 + 2] + dq[b + 3] * dq[b0 + 3] < 0) f = -f; for (a = 0; a < 4; a++) { r[a] += dq[b + a] * f; d[a] += dq[b + 4 + a] * f; } }
    var n = Math.sqrt(r[0] * r[0] + r[1] * r[1] + r[2] * r[2] + r[3] * r[3]); r = r.map(function (x) { return x / n; }); d = d.map(function (x) { return x / n; });
    return som(qv(r, p), vez(som(sub(vez([d[0], d[1], d[2]], r[3]), vez([r[0], r[1], r[2]], d[3])), cruz(r, d)), 2));
  }
  CA.nossoRig = { agacha: AG, juntas: JUNTAS, J: J, NJ: NJ, chao: CHAO, movimentos: MOVIMENTOS, neutra: neutra, livre: livre, agachar: agachar, mistura: mistura, globais: globais, duplos: duplos, centro: centro, campo: campo, pesos: pesos, pele: pele, leva: leva, sola: SOLA };
})(typeof window !== 'undefined' ? window : globalThis);
