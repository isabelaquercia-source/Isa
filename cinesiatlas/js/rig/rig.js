/* CinesiAtlas · boneco 3D (núcleo): manequim articulado, poses, apoios, câmera, guias e pintura.
   Depende de three.js r147 (global THREE). Registra CA.Rig, CA.RigMovs e CA.RigDemos.

   EIXOS (em metros): Y para cima, o boneco olha para +Z, a ESQUERDA dele é +X. Chão em y = 0.
   Sufixos de lado: D = direito do boneco, E = esquerdo. Na vista 'lateral' a câmera fica do lado direito
   dele (em -X) e a figura olha para a direita da tela.

   ------------------------------------------------------------------------------------------------
   FORMATO DE POSE (tudo opcional; ângulos em GRAUS, distâncias em metros; o que faltar vale o neutro)
   ------------------------------------------------------------------------------------------------
   {
     base: 'em-pe' | 'prono' | 'supino',     // em pé; de bruços (cabeça para +Z); de costas (cabeça para -Z)
     apoio: ['pes'],                         // só para 'prono' e 'supino': grupos que tocam o chão, o 1o é o pivô.
                                             // grupos: 'pes' 'maos' 'antebracos' 'joelhos' 'costas' 'gluteos' 'cabeca'
     pelve:    { anteversao, inclinacao, rotacao, dx, dy, dz },  // + = tomba à frente; + = lado direito desce
                                                                // (tronco pende à direita); + = gira à esquerda
     lombar:   { flexao, inclinacao, rotacao },    // + = flexão (dobra à frente), negativo = extensão (arqueia)
     toracica: { flexao, inclinacao, rotacao },    // inclinacao + = para a direita; rotacao + = para a esquerda
     cervical: { flexao, inclinacao, rotacao },
     cabeca:   { flexao, inclinacao, rotacao },
     braco: { ... } vale para os dois; bracoD / bracoE sobrepõem um lado:
       { escapula: { elevacao, protracao },        // ombro sobe; ombro vai à frente
         ombro: { flexao, abducao, rotacao },      // flexao 180 = braço acima da cabeça; rotacao + = interna
         cotovelo, punho,                          // flexão (punho negativo = extensão)
         mao: 'aberta' | 'fechada',                // por padrão fecha sozinha quando segura o bastão
         alvo: null | 'chao' | 'bastao',           // cinemática inversa: mão ancorada no chão ou segurando o bastão
         pega: 0.3,                                // com alvo 'bastao': distância do centro do bastão (m); a mão
                                                   // esquerda vai para o lado + do eixo do bastão e a direita para o lado -
         abre: 0 }                                 // com alvo: quanto o cotovelo abre para fora (graus)
     perna: { ... } vale para as duas; pernaD / pernaE sobrepõem um lado:
       { modo: 'chao' | 'livre',
         // 'chao' (pé plantado; só na base 'em-pe'): a perna é montada de BAIXO PARA CIMA e a pelve sai dela
         afasta: 0.10, frente: 0,                  // posição do tornozelo: distância da linha média e avanço
         abertura: 6,                              // ponta do pé para fora
         calcanhar: 0,                             // calcanhar sobe girando sobre o antepé
         tornozelo: 0,                             // dorsiflexão: quanto a canela inclina à frente
         joelho: 0,                                // flexão
         joelhoDentro: 0,                          // joelho cai para dentro (valgo); negativo = para fora
         // 'livre' (perna no ar, ou qualquer perna nas bases 'prono' e 'supino'): ângulos a partir do quadril
         quadril: { flexao, abducao, rotacao }, joelho, tornozelo, antepe,
         plantado: false }                         // 'prono'/'supino': pé ancorado no chão por cinemática inversa
     bastao: null | { modo: 'maos' }               // passa pelas duas mãos (braços por ângulos)
                  | { modo: 'costas' }             // encostado na coluna, do sacro à nuca
                  | { modo: 'livre', centro: [x, y, z], dir: [x, y, z] }
   }
   Apoio: em pé, os pés plantados ficam onde a pose manda e a altura da pelve é resolvida a partir deles
   (o boneco não flutua nem afunda). Em 'prono' e 'supino' o corpo é montado por ângulos e depois "pousado"
   como um corpo rígido sobre os grupos de apoio; mãos com alvo 'chao' e pés com plantado ficam ancorados
   onde estavam na fase t = 0 do movimento.

   ------------------------------------------------------------------------------------------------
   COMO REGISTRAR UM MOVIMENTO (js/rig/movimentos.js)
   ------------------------------------------------------------------------------------------------
   CA.RigMovs['<id do registro>'] = {
     duracao: 6,                    // segundos de um ciclo completo (descer e subir)
     vista: 'lateral',              // vista padrão
     adereco: 'bastao',             // 'bastao' | 'colchonete' | ['bastao', 'colchonete'] | null
     enquadre: { centro: [0, 1.0, 0.1], altura: 2.3, largura: 1.5 },   // o que a câmera precisa mostrar
     repouso: 0.5,                  // fase mostrada quando o sistema pede menos movimento
     repousos: { '<compensação>': 0.97 },   // opcional: fase de repouso própria de uma variante (senão vale `repouso`)
     vistas: { '<compensação>': 'frontal' }, // opcional: vista em que cada compensação se vê melhor (senão vale `vista`);
                                    // quem monta a comparação lê def.vistas[variante] || def.vista para os dois bonecos
     params: { tornozelo: 1 },      // parâmetros livres com o valor do padrão ideal (laboratório)
     compensacoes: {                // presets: valores dos parâmetros com a compensação completa
       'tronco-inclina': { tornozelo: 0.3, tronco: 1 }
     },
     pose: function (t, comp, p) { return { ... }; },
         // t em [0, 1); comp = { id: 'ideal' | '<compensação>', k: intensidade 0..1 };
         // p = parâmetros já misturados (ideal -> preset conforme k, mais o que veio de rig.setParametros)
     guias: function (variante) { return [ ... ]; },      // guias da sobreposição (ver abaixo)
     pintura: function (variante) { return { quadriceps: 'ideal' }; }  // opcional: pintura padrão por almofada
   };
   CA.RigDemos['<id>'] tem o mesmo formato (demos das cadeias).
   Ajudas: CA.Rig.util.ciclo(t) (0 em pé, 1 no fundo, 0 de novo, com pausas), .suave(x), .mix(a, b, k),
   .misturar(poseA, poseB, k), .onda(t) e CA.Rig.MEDIDAS (comprimentos do manequim).

   GUIAS. Um ponto é o nome de um marco ('ombroD', 'joelhoE', 'bastao'...; lista em PONTOS abaixo), um
   [x, y, z] do mundo, ou { em: 'tornozeloD', y: 2 } (copia o marco e fixa x, y ou z; dx, dy, dz somam).
     { tipo: 'linha', de, ate, estender: [antes, depois], estilo }     // estilo: 'ideal' | 'falha' | 'neutro'
     { tipo: 'prumo', em, de: 0, ate: 2.1, estilo }                    // vertical que passa pelo ponto
     { tipo: 'trilha', ponto: 'bastao', estilo }                       // trajetória do ponto ao longo do ciclo
     { tipo: 'marcador', em, sinal: 'certo' | 'falha' | 'ponto' }
     { tipo: 'angulo', vertice, a, b, estilo }                         // b: ponto ou 'vertical' | 'horizontal'
   Qualquer guia aceita fase: [t0, t1] (só aparece nesse trecho do ciclo), solida: true (linha contínua) e
   vista: 'frontal' ou ['frontal', 'posterior'] (só aparece quando o boneco está nessa vista nomeada).

   EXTENSÕES (js/rig/cadeias3d.js): CA.Rig.plugin(function (rig, interno) { ... }) roda a cada boneco criado.
   interno = { THREE, cena, nos, cores, ponto(nome), local(no, [x, y, z]), aposPose: [fn], aoDestruir: [fn],
   sujar() }. O plugin pode trocar rig.mostrarCadeia. */
(function (CA) {
  'use strict';
  var THREE = window.THREE;
  var RAD = Math.PI / 180;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function mix(a, b, k) { return a + (b - a) * k; }
  function suave(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }

  /* ================= medidas do manequim (adulto de 1,75 m) ================= */
  var M = {
    tornozelo: 0.075,                 // altura do centro do tornozelo com o pé plano
    calcanhar: 0.055, antepe: 0.125, dedos: 0.07, antepeAlt: 0.013,
    perna: 0.405, coxa: 0.425,
    quadril: [0.092, -0.045, 0],      // centro do quadril em relação à pelve (lado esquerdo)
    lombarBase: [0, 0.055, -0.012], lombar: 0.165, toracica: 0.275,
    cranio: [0, 0.093, 0.018],        // base do crânio em relação à base do pescoço
    clavicula: [0.03, 0.245, 0], ombro: [0.162, -0.012, -0.005],
    braco: 0.29, antebraco: 0.255, mao: 0.175,
    afasta: 0.10, bastao: 1.3
  };
  M.pelveY = M.tornozelo + M.perna + M.coxa - M.quadril[1];

  /* ================= almofadas musculares -> estruturas do registro ================= */
  var GRUPOS = {
    'cranio': { rotulo: 'Couro cabeludo', estruturas: ['occipitofrontal', 'aponeurose-epicranica'] },
    'pescoco': { rotulo: 'Pescoço (frente)', estruturas: ['esternocleidomastoideo', 'escalenos', 'longo-do-pescoco'] },
    'nuca': { rotulo: 'Nuca', estruturas: ['esplenios', 'suboccipitais', 'levantador-da-escapula'] },
    'trapezio-superior': { rotulo: 'Trapézio superior', estruturas: ['trapezio-descendente', 'levantador-da-escapula'] },
    'trapezio-medio-inferior': { rotulo: 'Trapézio médio e inferior', estruturas: ['trapezio-transverso', 'trapezio-ascendente', 'romboides'] },
    'deltoide': { rotulo: 'Deltoide', estruturas: ['deltoide'] },
    'manguito': { rotulo: 'Manguito rotador', estruturas: ['supraespinal', 'infraespinal', 'redondo-menor', 'subescapular'] },
    'peitoral': { rotulo: 'Peitoral', estruturas: ['peitoral-maior', 'peitoral-menor', 'fascia-esternal'] },
    'serratil': { rotulo: 'Serrátil anterior', estruturas: ['serratil-anterior', 'intercostais'] },
    'latissimo': { rotulo: 'Latíssimo do dorso', estruturas: ['latissimo-do-dorso', 'redondo-maior'] },
    'biceps': { rotulo: 'Bíceps', estruturas: ['biceps-braquial', 'braquial'] },
    'triceps': { rotulo: 'Tríceps', estruturas: ['triceps-braquial'] },
    'antebraco-flexores': { rotulo: 'Antebraço (flexores)', estruturas: ['flexores-do-antebraco', 'pronador-redondo'] },
    'antebraco-extensores': { rotulo: 'Antebraço (extensores)', estruturas: ['extensores-do-antebraco', 'braquiorradial'] },
    'mao': { rotulo: 'Mão', estruturas: ['musculos-tenares', 'musculos-hipotenares'] },
    'abdome': { rotulo: 'Abdome', estruturas: ['reto-do-abdome', 'bainha-do-reto', 'transverso-do-abdome', 'diafragma', 'assoalho-pelvico'] },
    'obliquos': { rotulo: 'Oblíquos', estruturas: ['obliquo-externo', 'obliquo-interno', 'transverso-do-abdome'] },
    'eretores-lombares': { rotulo: 'Eretores lombares', estruturas: ['eretores-da-espinha', 'multifidos', 'quadrado-do-lombo', 'fascia-toracolombar'] },
    'gluteo-maximo': { rotulo: 'Glúteo máximo', estruturas: ['gluteo-maximo', 'piriforme', 'rotadores-profundos-do-quadril', 'ligamento-sacrotuberal'] },
    'gluteo-medio': { rotulo: 'Glúteo médio', estruturas: ['gluteo-medio', 'gluteo-minimo'] },
    'flexores-do-quadril': { rotulo: 'Flexores do quadril', estruturas: ['psoas-maior', 'iliaco', 'sartorio'] },
    'tensor-da-fascia-lata': { rotulo: 'Tensor da fáscia lata', estruturas: ['tensor-da-fascia-lata'] },
    'quadriceps': { rotulo: 'Quadríceps', estruturas: ['reto-femoral', 'vasto-lateral', 'vasto-medial', 'vasto-intermedio', 'ligamento-da-patela'] },
    'adutores': { rotulo: 'Adutores', estruturas: ['adutor-longo', 'adutor-curto', 'adutor-magno', 'gracil', 'pectineo'] },
    'posteriores-de-coxa': { rotulo: 'Posteriores de coxa', estruturas: ['biceps-femoral', 'semitendineo', 'semimembranaceo'] },
    'lateral-da-coxa': { rotulo: 'Trato iliotibial', estruturas: ['trato-iliotibial'] },
    'panturrilha': { rotulo: 'Panturrilha', estruturas: ['gastrocnemio', 'soleo', 'popliteo', 'tibial-posterior', 'flexores-longos-dos-dedos', 'tendao-calcaneo'] },
    'tibial-anterior': { rotulo: 'Tibial anterior', estruturas: ['tibial-anterior', 'extensores-longos-dos-dedos'] },
    'fibulares': { rotulo: 'Fibulares', estruturas: ['fibulares'] },
    'pe': { rotulo: 'Planta do pé', estruturas: ['fascia-plantar', 'intrinsecos-do-pe'] }
  };
  /* índice inverso: estrutura -> almofadas */
  var ESTRUTURA_GRUPOS = {};
  Object.keys(GRUPOS).forEach(function (g) {
    GRUPOS[g].estruturas.forEach(function (e) { (ESTRUTURA_GRUPOS[e] = ESTRUTURA_GRUPOS[e] || []).push(g); });
  });
  /* quando dois papéis caem na mesma almofada, vence o de maior prioridade */
  var PAPEIS = ['secundaria', 'ativa', 'ideal', 'fraco', 'preso', 'sobrecarga'];

  /* =====================================================================================
     CONSTRUÇÃO DO MANEQUIM
     ===================================================================================== */
  /* Sólido de seção elíptica: estações [y, rx, rz, cx, cz] de baixo para cima, suavizadas por Catmull-Rom,
     com pontas arredondadas. É o "torneado" do boneco, só que aceita seção oval e eixo deslocado. */
  function solido(est, o) {
    o = o || {};
    var N = o.lados || 20, sub = o.sub || 4, capA = o.capA == null ? 0.6 : o.capA, capB = o.capB == null ? 0.6 : o.capB;
    function E(i) { var e = est[clamp(i, 0, est.length - 1)]; return [e[0], e[1], e[2], e[3] || 0, e[4] || 0]; }
    function cr(a, b, c, d, t) { var t2 = t * t, t3 = t2 * t; return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3); }
    var aneis = [], i, j, k;
    for (i = 0; i < est.length - 1; i++) {
      for (k = 0; k < sub; k++) {
        var a = E(i - 1), b = E(i), c = E(i + 1), d = E(i + 2), r = [];
        for (j = 0; j < 5; j++) r.push(cr(a[j], b[j], c[j], d[j], k / sub));
        aneis.push(r);
      }
    }
    aneis.push(E(est.length - 1));
    /* cúpulas: anéis que encolhem até um polo */
    function cupula(base, altura, sinal) {
      var out = [], m = 4;
      for (var q = 1; q <= m; q++) {
        var ang = (q / (m + 1)) * Math.PI / 2, f = Math.cos(ang);
        out.push([base[0] + sinal * altura * Math.sin(ang), base[1] * f, base[2] * f, base[3], base[4]]);
      }
      return out;
    }
    var p0 = aneis[0], p1 = aneis[aneis.length - 1];
    var hA = Math.min(p0[1], p0[2]) * capA, hB = Math.min(p1[1], p1[2]) * capB;
    var baixo = cupula(p0, hA, -1).reverse(), cima = cupula(p1, hB, 1);
    var todos = baixo.concat(aneis, cima), R = todos.length;
    var pos = new Float32Array((R * N + 2) * 3), idx = [], v = 0;
    for (i = 0; i < R; i++) {
      for (j = 0; j < N; j++) {
        var ph = (j / N) * Math.PI * 2, an = todos[i];
        pos[v++] = an[3] + an[1] * Math.cos(ph); pos[v++] = an[0]; pos[v++] = an[4] + an[2] * Math.sin(ph);
      }
    }
    var poloA = R * N, poloB = R * N + 1;
    pos[v++] = p0[3]; pos[v++] = p0[0] - hA; pos[v++] = p0[4];
    pos[v++] = p1[3]; pos[v++] = p1[0] + hB; pos[v++] = p1[4];
    for (i = 0; i < R - 1; i++) {
      for (j = 0; j < N; j++) {
        var j2 = (j + 1) % N, A = i * N + j, B = i * N + j2, C = (i + 1) * N + j2, D = (i + 1) * N + j;
        idx.push(A, D, C, A, C, B);
      }
    }
    for (j = 0; j < N; j++) {
      var jn = (j + 1) % N;
      idx.push(poloA, j, jn);
      idx.push((R - 1) * N + j, poloB, (R - 1) * N + jn);
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setIndex(idx);
    if (o.deitar) g.rotateX(Math.PI / 2);          // eixo do sólido passa a ser +Z (pés)
    if (o.piso != null) {                          // achata a sola
      var p = g.attributes.position;
      for (i = 0; i < p.count; i++) if (p.getY(i) < o.piso) p.setY(i, o.piso);
    }
    g.computeVertexNormals();
    return g;
  }

  /* Anel (seção) de um sólido na altura y, interpolando as estações. */
  function anelEm(est, y) {
    var n = est.length; y = clamp(y, est[0][0], est[n - 1][0]);
    var i = 0; while (i < n - 2 && est[i + 1][0] < y) i++;
    function E(k) { var e = est[clamp(k, 0, n - 1)]; return [e[0], e[1], e[2], e[3] || 0, e[4] || 0]; }
    function cr(a, b, c, d, t) { var t2 = t * t, t3 = t2 * t; return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3); }
    var a = E(i - 1), b = E(i), c = E(i + 1), d = E(i + 2), lo = 0, hi = 1, t = 0.5;
    for (var k = 0; k < 16; k++) { t = (lo + hi) / 2; if (cr(a[0], b[0], c[0], d[0], t) < y) lo = t; else hi = t; }
    return [y, cr(a[1], b[1], c[1], d[1], t), cr(a[2], b[2], c[2], d[2], t), cr(a[3], b[3], c[3], d[3], t), cr(a[4], b[4], c[4], d[4], t)];
  }
  /* Almofada em casca: uma placa que acompanha a superfície do sólido dentro de uma região oval
     (centro fi/y, meias medidas dfi/dy) e se eleva como uma cúpula suave de altura h.
     fi em graus: 0 = lateral esquerda (+X), 90 = frente, 180 = medial, 270 = costas. */
  function casca(est, o) {
    var R = 7, S = 32, n = o.n || 2.5, eps = 0.0016, pos = [], idx = [];
    var p = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), nrm = new THREE.Vector3();
    var cr = Math.cos((o.rot || 0) * RAD), sr = Math.sin((o.rot || 0) * RAD);
    function P(fi, y, out) { var an = anelEm(est, y), r = fi * RAD; return out.set(an[3] + an[1] * Math.cos(r), an[0], an[4] + an[2] * Math.sin(r)); }
    function vert(u, v, alt) {
      var u2 = u * cr - v * sr, v2 = u * sr + v * cr, fi = o.fi + u2 * o.dfi, y = o.y + v2 * o.dy;
      P(fi, y, p); a.subVectors(P(fi + 1, y, a), P(fi - 1, y, b)); b.subVectors(P(fi, y + 0.003, b), P(fi, y - 0.003, nrm));
      nrm.crossVectors(b, a); if (nrm.lengthSq() < 1e-14) nrm.set(Math.cos(fi * RAD), 0, Math.sin(fi * RAD)); nrm.normalize();
      p.addScaledVector(nrm, alt);
      pos.push(o.espelho ? -p.x : p.x, p.y, p.z);
    }
    vert(0, 0, eps + o.h);
    for (var i = 1; i <= R; i++) {
      var r = i / R, alt = eps + o.h * Math.pow(1 - r * r, 0.7);
      for (var j = 0; j < S; j++) {
        var th = (j / S) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th);
        vert(r * (c < 0 ? -1 : 1) * Math.pow(Math.abs(c), 2 / n), r * (s < 0 ? -1 : 1) * Math.pow(Math.abs(s), 2 / n), alt);
      }
    }
    function tri(x, y, z) { if (o.espelho) idx.push(x, y, z); else idx.push(x, z, y); }
    for (j = 0; j < S; j++) {
      var j2 = (j + 1) % S;
      tri(0, 1 + j, 1 + j2);
      for (i = 0; i < R - 1; i++) { var A = 1 + i * S + j, B = 1 + i * S + j2, C = 1 + (i + 1) * S + j2, D = 1 + (i + 1) * S + j; tri(A, D, C); tri(A, C, B); }
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setIndex(idx); g.computeVertexNormals();
    return g;
  }

  /* Formas de cada segmento. Membros: origem na articulação de cima, osso ao longo de -Y. */
  var FORMAS = {
    pelve: [[-0.1, 0.092, 0.078, 0, 0.002], [-0.055, 0.156, 0.104, 0, -0.004], [-0.005, 0.168, 0.112, 0, -0.008], [0.045, 0.15, 0.1, 0, -0.006], [0.1, 0.124, 0.086, 0, -0.004]],
    lombar: [[-0.045, 0.146, 0.098, 0, 0.006], [0.04, 0.132, 0.092, 0, 0.008], [0.11, 0.133, 0.094, 0, 0.008], [0.2, 0.134, 0.094, 0, 0.008]],
    toracica: [[-0.05, 0.124, 0.088, 0, 0.006], [0.045, 0.15, 0.106, 0, 0.008], [0.13, 0.164, 0.116, 0, 0.012], [0.195, 0.17, 0.11, 0, 0.006], [0.24, 0.152, 0.09, 0, -0.004], [0.272, 0.086, 0.066, 0, -0.01]],
    cervical: [[-0.03, 0.062, 0.06, 0, -0.004], [0.03, 0.054, 0.055, 0, 0.004], [0.11, 0.053, 0.056, 0, 0.02]],
    cabeca: [[-0.01, 0.046, 0.05, 0, 0.034], [0.02, 0.064, 0.072, 0, 0.024], [0.06, 0.076, 0.09, 0, 0.012], [0.105, 0.08, 0.098, 0, 0.004], [0.135, 0.076, 0.092, 0, 0], [0.155, 0.064, 0.078, 0, -0.002]],
    braco: [[-0.29, 0.037, 0.04], [-0.2, 0.043, 0.047], [-0.1, 0.048, 0.053, 0, 0.002], [-0.02, 0.05, 0.054], [0.02, 0.048, 0.052]],
    antebraco: [[-0.255, 0.026, 0.031], [-0.17, 0.033, 0.038], [-0.07, 0.042, 0.045], [0, 0.038, 0.041]],
    mao: [[-0.175, 0.008, 0.02], [-0.125, 0.012, 0.036], [-0.07, 0.016, 0.042], [-0.02, 0.016, 0.034], [0.005, 0.017, 0.028]],
    coxa: [[-0.425, 0.05, 0.054], [-0.36, 0.054, 0.058, 0, 0.002], [-0.25, 0.068, 0.074, 0, 0.004], [-0.13, 0.08, 0.086, 0, 0.004], [-0.03, 0.086, 0.09], [0.03, 0.08, 0.084]],
    perna: [[-0.405, 0.033, 0.037], [-0.33, 0.036, 0.042, 0, -0.002], [-0.22, 0.05, 0.058, 0, -0.009], [-0.12, 0.057, 0.065, 0, -0.013], [-0.04, 0.052, 0.056, 0, -0.004], [0, 0.051, 0.055]],
    /* pé e dedos: estações ao longo de z; [z, meia largura, meia altura, cx, -yCentro] */
    pe: [[-0.058, 0.026, 0.03, 0, 0.045], [-0.03, 0.034, 0.042, 0, 0.035], [0.03, 0.038, 0.04, 0, 0.037], [0.08, 0.044, 0.028, 0, 0.049], [0.125, 0.047, 0.02, 0, 0.056]],
    dedos: [[-0.012, 0.047, 0.019, 0, -0.006], [0.03, 0.045, 0.015, 0, -0.002], [0.066, 0.036, 0.011, 0, 0]]
  };

  /* Almofadas. Casca:     [nome, nó, 'C', fi, y, dfi, dy, altura, par?, expoente, rotação]  (lado esquerdo)
                Elipsoide: [nome, nó, 'E', [x, y, z], [rx, ry, rz], par?]
     A casca usa a forma do próprio nó. Uma almofada pode ter várias partes (mesmo nome). */
  var ALMOFADAS = [
    ['cranio', 'cabeca', 'C', 270, 0.105, 118, 0.055, 0.004, false, 2.2],
    ['pescoco', 'cervical', 'C', 52, 0.04, 40, 0.055, 0.004, true],
    ['nuca', 'cervical', 'C', 270, 0.04, 62, 0.06, 0.005, false],
    ['trapezio-superior', 'toracica', 'C', 316, 0.238, 42, 0.03, 0.007, true, 2.2],
    ['trapezio-medio-inferior', 'toracica', 'C', 270, 0.105, 33, 0.105, 0.005, false, 1.5],
    ['manguito', 'toracica', 'C', 322, 0.165, 17, 0.042, 0.005, true],
    ['latissimo', 'toracica', 'C', 328, 0.04, 30, 0.075, 0.006, true, 2.2, 12],
    ['peitoral', 'toracica', 'C', 61, 0.168, 27, 0.05, 0.009, true, 2.3, -8],
    ['serratil', 'toracica', 'C', 10, 0.075, 20, 0.055, 0.004, true],
    ['deltoide', 'braco', 'C', 0, -0.045, 105, 0.066, 0.007, true, 2.2],
    ['biceps', 'braco', 'C', 92, -0.175, 60, 0.085, 0.007, true],
    ['triceps', 'braco', 'C', 268, -0.17, 60, 0.095, 0.006, true],
    ['antebraco-flexores', 'antebraco', 'C', 135, -0.1, 62, 0.085, 0.004, true],
    ['antebraco-extensores', 'antebraco', 'C', 315, -0.1, 62, 0.085, 0.004, true],
    ['mao', 'mao', 'E', [-0.004, -0.062, 0.006], [0.017, 0.042, 0.034], true],
    ['abdome', 'lombar', 'C', 90, 0.085, 27, 0.105, 0.005, false, 4],
    ['abdome', 'pelve', 'C', 90, 0.005, 24, 0.07, 0.005, false, 3],
    ['obliquos', 'lombar', 'C', 28, 0.075, 30, 0.09, 0.004, true],
    ['eretores-lombares', 'lombar', 'C', 288, 0.08, 13, 0.105, 0.007, true, 3],
    ['gluteo-maximo', 'pelve', 'C', 300, -0.025, 29, 0.072, 0.022, true, 2.4],
    ['gluteo-medio', 'pelve', 'C', 347, 0.05, 20, 0.042, 0.006, true],
    ['flexores-do-quadril', 'pelve', 'C', 60, -0.02, 19, 0.06, 0.004, true, 2.5, -18],
    ['tensor-da-fascia-lata', 'coxa', 'C', 40, -0.055, 24, 0.06, 0.006, true],
    ['quadriceps', 'coxa', 'C', 86, -0.215, 57, 0.165, 0.008, true, 2.6],
    ['posteriores-de-coxa', 'coxa', 'C', 268, -0.225, 51, 0.16, 0.007, true, 2.6],
    ['adutores', 'coxa', 'C', 180, -0.16, 32, 0.12, 0.004, true],
    ['lateral-da-coxa', 'coxa', 'C', 0, -0.225, 19, 0.17, 0.003, true, 3],
    ['panturrilha', 'perna', 'C', 270, -0.15, 66, 0.115, 0.007, true, 2.3],
    ['tibial-anterior', 'perna', 'C', 62, -0.17, 22, 0.125, 0.003, true, 3],
    ['fibulares', 'perna', 'C', 6, -0.2, 18, 0.125, 0.003, true, 3],
    ['pe', 'pe', 'E', [0, -0.058, 0.035], [0.042, 0.018, 0.1], true]
  ];

  /* Marcos anatômicos (guias e cadeias): nome -> [nó, [x, y, z]]; os que terminam em * existem em D e E. */
  var PONTOS = {
    'topo': ['cabeca', [0, 0.2, 0]], 'cabeca': ['cabeca', [0, 0.085, 0.005]], 'orelha*': ['cabeca', [0.078, 0.07, 0]],
    'nariz': ['cabeca', [0, 0.056, 0.116]], 'queixo': ['cabeca', [0, -0.03, 0.07]], 'nuca': ['cabeca', [0, 0.02, -0.06]],
    'c7': ['cervical', [0, 0, -0.045]], 'pescoco': ['cervical', [0, 0, 0]], 'esterno': ['toracica', [0, 0.17, 0.118]],
    't12': ['toracica', [0, 0, -0.09]], 'toracica': ['toracica', [0, 0.14, -0.105]], 'costelas': ['toracica', [0, 0.02, 0.105]],
    'lombar': ['lombar', [0, 0.07, -0.085]], 'umbigo': ['lombar', [0, 0.05, 0.1]], 'l5': ['lombar', [0, 0, 0]],
    'pelve': ['pelve', [0, 0, 0]], 'sacro': ['pelve', [0, -0.01, -0.105]], 'pubis': ['pelve', [0, -0.07, 0.085]],
    'eias*': ['pelve', [0.115, 0.06, 0.075]], 'quadril*': ['coxa', [0, 0, 0]], 'trocanter*': ['coxa', [0.085, -0.02, 0]],
    'joelho*': ['perna', [0, 0, 0]], 'patela*': ['perna', [0, 0.005, 0.055]], 'tornozelo*': ['pe', [0, 0, 0]],
    'calcanhar*': ['pe', [0, -0.07, -0.06]], 'meioPe*': ['pe', [0, -0.07, 0.04]], 'antepe*': ['dedos', [0, -0.012, 0]],
    'ponta*': ['dedos', [0, -0.008, 0.07]], 'ombro*': ['braco', [0, 0, 0]], 'acromio*': ['braco', [0.03, 0.045, 0]],
    'cotovelo*': ['antebraco', [0, 0, 0]], 'punho*': ['mao', [0, 0, 0]], 'mao*': ['mao', [0, -0.085, 0]],
    'dedosMao*': ['mao', [0, -0.175, 0]]
  };

  /* ---------- cores: sempre dos tokens CSS ---------- */
  function cor(estilo, nome, reserva) {
    var c = new THREE.Color(), v = (estilo.getPropertyValue(nome) || '').trim() || reserva;
    try { c.setStyle(v); } catch (e) { c.setStyle(reserva); }
    return c.convertSRGBToLinear();
  }
  function lerCores(el) {
    var cs = getComputedStyle(el);
    var fundo = cor(cs, '--surface', '#ffffff'), tinta = cor(cs, '--ink', '#0f2430');
    var escuro = fundo.r + fundo.g + fundo.b < tinta.r + tinta.g + tinta.b;
    var pele = cor(cs, '--tissue-skin', '#f6ece4'), musculo = cor(cs, '--tissue-muscle', '#e9cfc4');
    /* no tema escuro a pele do token é quase a cor do fundo: clareia um pouco para o volume aparecer */
    if (escuro) { pele.lerp(cor(cs, '--ink-3', '#86a0a8'), 0.42); musculo.lerp(pele, 0.25); }
    var c = {
      escuro: escuro, pele: pele, musculo: pele.clone().lerp(musculo, escuro ? 0.4 : 0.4),
      tinta: tinta, linha: cor(cs, '--line-strong', '#b9c9ce'), fundo: fundo,
      madeira: cor(cs, '--tissue-bone', '#f3eddc').lerp(cor(cs, '--tissue-bone-line', '#b5a888'), 0.55),
      colchonete: cor(cs, '--brand-soft', '#dff2f1').lerp(cor(cs, '--brand', '#0b7f7c'), escuro ? 0.25 : 0.12),
      papeis: {}
    };
    PAPEIS.forEach(function (p) { c.papeis[p] = cor(cs, '--role-' + p, '#1aa5a0'); });
    return c;
  }

  /* textura radial (branca, alfa decrescente) para o disco de chão e as sombras de contato */
  function texRadial(paradas) {
    var cv = document.createElement('canvas'); cv.width = cv.height = 128;
    var g = cv.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    paradas.forEach(function (p) { gr.addColorStop(p[0], 'rgba(255,255,255,' + p[1] + ')'); });
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    var t = new THREE.CanvasTexture(cv); return t;
  }

  var GEO = null;   // geometrias compartilhadas por todos os bonecos
  function geometrias() {
    if (GEO) return GEO;
    GEO = { esfera: new THREE.SphereGeometry(1, 20, 14), disco: new THREE.CircleGeometry(1, 40) };
    Object.keys(FORMAS).forEach(function (k) {
      var o = { lados: k === 'mao' || k === 'dedos' ? 16 : 24, sub: 5 };
      if (k === 'pe') { o.deitar = true; o.piso = -M.tornozelo; o.capA = 0.9; o.capB = 0.3; }
      if (k === 'dedos') { o.deitar = true; o.piso = -M.antepeAlt; o.capA = 0.3; o.capB = 1; }
      if (k === 'mao') { o.capA = 1.2; }
      if (k === 'pelve') { o.capA = 0.5; o.capB = 0.3; }
      if (k === 'cabeca') { o.capA = 0.55; o.capB = 0.72; o.lados = 28; }
      if (k === 'lombar' || k === 'toracica' || k === 'cervical') { o.capA = 0.3; o.capB = 0.3; o.lados = 28; }
      GEO[k] = solido(FORMAS[k], o);
    });
    GEO.bastao = new THREE.CylinderGeometry(0.0125, 0.0125, M.bastao, 12);
    var s = new THREE.Shape(), w = 0.33, l = 0.95, r = 0.05;
    s.moveTo(-w + r, -l); s.lineTo(w - r, -l); s.quadraticCurveTo(w, -l, w, -l + r); s.lineTo(w, l - r); s.quadraticCurveTo(w, l, w - r, l);
    s.lineTo(-w + r, l); s.quadraticCurveTo(-w, l, -w, l - r); s.lineTo(-w, -l + r); s.quadraticCurveTo(-w, -l, -w + r, -l);
    GEO.colchonete = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false, curveSegments: 6 });
    GEO.colchonete.rotateX(-Math.PI / 2);          // deitado no chão, comprido ao longo de z
    return GEO;
  }

  /* Monta a árvore de nós e as malhas. Devolve { cena, raiz, nos, mats, ... }. */
  function construir(cores) {
    var G = geometrias(), cena = new THREE.Scene(), nos = {}, corpo = [];
    var mats = {
      corpo: new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0 }),
      almofadas: {},
      bastao: new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0 }),
      colchonete: new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0 }),
      chao: new THREE.MeshBasicMaterial({ map: texRadial([[0, 0.5], [0.55, 0.34], [0.82, 0.12], [1, 0]]), transparent: true, depthWrite: false }),
      sombra: new THREE.MeshBasicMaterial({ map: texRadial([[0, 1], [0.35, 0.62], [0.7, 0.18], [1, 0]]), transparent: true, depthWrite: false, color: 0x000000 })
    };
    function no(nome, pai, p) { var o = new THREE.Group(); o.name = nome; if (p) o.position.set(p[0], p[1], p[2]); pai.add(o); nos[nome] = o; return o; }
    function peca(pai, geo, mat, p, e, rz) {
      var m = new THREE.Mesh(geo, mat);
      if (p) m.position.set(p[0], p[1], p[2]);
      if (e) m.scale.set(e[0], e[1], e[2]);
      if (rz) m.rotation.z = rz * RAD;
      pai.add(m); if (mat === mats.corpo) corpo.push(m); return m;
    }
    var raiz = no('raiz', cena), pelve = no('pelve', raiz, [0, M.pelveY, 0]);
    peca(pelve, G.pelve, mats.corpo);
    var lombar = no('lombar', pelve, M.lombarBase); peca(lombar, G.lombar, mats.corpo);
    var toracica = no('toracica', lombar, [0, M.lombar, 0]); peca(toracica, G.toracica, mats.corpo);
    var cervical = no('cervical', toracica, [0, M.toracica, -0.01]); peca(cervical, G.cervical, mats.corpo);
    var cabeca = no('cabeca', cervical, M.cranio); peca(cabeca, G.cabeca, mats.corpo);
    peca(cabeca, G.esfera, mats.corpo, [0, 0.056, 0.101], [0.012, 0.021, 0.017]);                     // nariz
    [['E', 1], ['D', -1]].forEach(function (L) {
      var l = L[0], s = L[1];
      var clav = no('clavicula' + l, toracica, [s * M.clavicula[0], M.clavicula[1], M.clavicula[2]]);
      peca(clav, G.esfera, mats.corpo, [s * M.ombro[0], M.ombro[1], M.ombro[2]], [0.05, 0.05, 0.052]);
      var braco = no('braco' + l, clav, [s * M.ombro[0], M.ombro[1], M.ombro[2]]); peca(braco, G.braco, mats.corpo);
      var ante = no('antebraco' + l, braco, [0, -M.braco, 0]); peca(ante, G.antebraco, mats.corpo);
      peca(ante, G.esfera, mats.corpo, null, [0.037, 0.038, 0.04]);                                 // cotovelo
      var mao = no('mao' + l, ante, [0, -M.antebraco, 0]); peca(mao, G.mao, mats.corpo);
      peca(mao, G.esfera, mats.corpo, null, [0.022, 0.022, 0.028]);                                 // punho
      var pol = peca(mao, G.esfera, mats.corpo, [-s * 0.004, -0.056, 0.04], [0.011, 0.034, 0.012]); pol.rotation.x = -0.35;
      var fechada = peca(mao, G.esfera, mats.corpo, [-s * 0.006, -0.066, 0.004], [0.028, 0.046, 0.043]); fechada.visible = false;
      mao.userData.aberta = [mao.children[0], pol]; mao.userData.fechada = fechada;
      var coxa = no('coxa' + l, pelve, [s * M.quadril[0], M.quadril[1], M.quadril[2]]); peca(coxa, G.coxa, mats.corpo);
      var perna = no('perna' + l, coxa, [0, -M.coxa, 0]); peca(perna, G.perna, mats.corpo);
      peca(perna, G.esfera, mats.corpo, [0, 0, 0.004], [0.051, 0.054, 0.056]);                      // joelho
      var pe = no('pe' + l, perna, [0, -M.perna, 0]); peca(pe, G.pe, mats.corpo);
      peca(pe, G.esfera, mats.corpo, null, [0.035, 0.034, 0.038]);                                  // tornozelo
      var dedos = no('dedos' + l, pe, [0, -(M.tornozelo - M.antepeAlt), M.antepe]); peca(dedos, G.dedos, mats.corpo);
    });
    /* almofadas musculares */
    var almofadas = {};
    ALMOFADAS.forEach(function (a, ia) {
      var nome = a[0], mat = mats.almofadas[nome] || (mats.almofadas[nome] = new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0 }));
      var reg = almofadas[nome] || (almofadas[nome] = { mat: mat, malhas: [], papel: null, de: null, k: -1 });
      var par = a[2] === 'C' ? a[8] : a[5];
      (par ? [['E', 1], ['D', -1]] : [['', 1]]).forEach(function (L) {
        var alvo = nos[a[1] + L[0]] || nos[a[1]], chave = 'almofada' + ia + (L[1] < 0 ? 'D' : 'E');
        if (a[2] === 'C') {
          if (!G[chave]) G[chave] = casca(FORMAS[a[1]], { fi: a[3], y: a[4], dfi: a[5], dy: a[6], h: a[7], n: a[9], rot: a[10], espelho: L[1] < 0 });
          reg.malhas.push(peca(alvo, G[chave], mat));
        } else reg.malhas.push(peca(alvo, G.esfera, mat, [a[3][0] * L[1], a[3][1], a[3][2]], a[4]));
      });
    });
    /* adereços */
    var bastao = new THREE.Group(); bastao.visible = false; cena.add(bastao);
    peca(bastao, G.bastao, mats.bastao);
    peca(bastao, G.esfera, mats.bastao, [0, M.bastao / 2, 0], [0.0125, 0.0125, 0.0125]);
    peca(bastao, G.esfera, mats.bastao, [0, -M.bastao / 2, 0], [0.0125, 0.0125, 0.0125]);
    var colchonete = peca(cena, G.colchonete, mats.colchonete); colchonete.visible = false;
    /* chão e sombras de contato */
    var chao = peca(cena, G.disco, mats.chao, [0, -0.002, 0], [1.25, 1.25, 1]); chao.rotation.x = -Math.PI / 2; chao.renderOrder = -3;
    var sombras = ['peD', 'peE', 'maoD', 'maoE', 'pelve', 'toracica', 'cabeca'].map(function (n, i) {
      var m = new THREE.Mesh(G.disco, mats.sombra.clone()); m.rotation.x = -Math.PI / 2; m.renderOrder = -2; cena.add(m);
      return { no: nos[n], malha: m, raio: [0.12, 0.12, 0.085, 0.085, 0.27, 0.25, 0.15][i], forca: [1, 1, 0.9, 0.9, 0.8, 0.8, 0.6][i] };
    });
    /* luzes presas à câmera: o sombreamento fica igual em qualquer vista */
    var luzes = { hemi: new THREE.HemisphereLight(0xffffff, 0x888888, 0.78), chave: new THREE.DirectionalLight(0xffffff, 0.72), contra: new THREE.DirectionalLight(0xffffff, 0.22) };
    cena.add(luzes.hemi);
    return { cena: cena, raiz: raiz, nos: nos, mats: mats, corpo: corpo, almofadas: almofadas, bastao: bastao, colchonete: colchonete, chao: chao, sombras: sombras, luzes: luzes };
  }

  /* =====================================================================================
     ESQUELETO E POSES
     ===================================================================================== */
  function eixo3() { return { flexao: 0, inclinacao: 0, rotacao: 0 }; }
  function bracoNeutro() { return { escapula: { elevacao: 0, protracao: 0 }, ombro: { flexao: 0, abducao: 7, rotacao: 0 }, cotovelo: 8, punho: 0, alvo: null, pega: 0.3 }; }
  function pernaNeutra() { return { modo: 'chao', afasta: M.afasta, frente: 0, abertura: 6, calcanhar: 0, tornozelo: 0, joelho: 0, joelhoDentro: 0, quadril: { flexao: 0, abducao: 0, rotacao: 0 }, antepe: 0, plantado: false }; }
  function neutra() {
    return { base: 'em-pe', apoio: ['pes'], pelve: { anteversao: 0, inclinacao: 0, rotacao: 0, dx: 0, dy: 0, dz: 0 },
      lombar: eixo3(), toracica: eixo3(), cervical: eixo3(), cabeca: eixo3(),
      bracoD: bracoNeutro(), bracoE: bracoNeutro(), pernaD: pernaNeutra(), pernaE: pernaNeutra(), bastao: null };
  }
  function fundir(dst, src) {
    if (!src) return dst;
    Object.keys(src).forEach(function (k) {
      var v = src[k];
      if (v && typeof v === 'object' && !Array.isArray(v) && dst[k] && typeof dst[k] === 'object' && !Array.isArray(dst[k])) fundir(dst[k], v);
      else if (v !== undefined) dst[k] = v && typeof v === 'object' && !Array.isArray(v) ? fundir({}, v) : v;
    });
    return dst;
  }
  /* Preenche o que falta com o neutro e espalha braco/perna para os dois lados. */
  function completar(pose) {
    if (pose && pose._completa) return pose;
    var p = neutra(); pose = pose || {};
    Object.keys(pose).forEach(function (k) {
      if (/^(braco|perna)[DE]?$/.test(k)) return;
      if (p[k] && typeof p[k] === 'object' && !Array.isArray(p[k])) fundir(p[k], pose[k]); else p[k] = pose[k];
    });
    ['braco', 'perna'].forEach(function (m) {
      fundir(p[m + 'D'], pose[m]); fundir(p[m + 'E'], pose[m]);
      fundir(p[m + 'D'], pose[m + 'D']); fundir(p[m + 'E'], pose[m + 'E']);
    });
    p._completa = true; return p;
  }
  /* Interpolação entre duas poses: números misturam, o resto troca na metade. */
  function misturar(a, b, k) {
    a = completar(a); b = completar(b);
    if (k <= 0) return a; if (k >= 1) return b;
    function rec(x, y) {
      if (typeof x === 'number' && typeof y === 'number') return x + (y - x) * k;
      if (x && y && typeof x === 'object' && typeof y === 'object' && !Array.isArray(x) && !Array.isArray(y)) {
        var o = {}; Object.keys(y).forEach(function (key) { o[key] = key in x ? rec(x[key], y[key]) : y[key]; }); return o;
      }
      return k < 0.5 ? x : y;
    }
    var r = rec(a, b); r._completa = true; return r;
  }

  /* =====================================================================================
     CINEMÁTICA
     ===================================================================================== */
  var _e = new THREE.Euler(), _m4 = new THREE.Matrix4();
  var _bx = new THREE.Vector3(), _bz = new THREE.Vector3();
  function V() { return new THREE.Vector3(); }
  function Q() { return new THREE.Quaternion(); }
  var _d = V(), _pp = V(), _meio = V(), _fim = V(), _f = V(), _y = V(), _a = V(), _b = V(), _c = V(), _k = V(), _h = V(), _t = V();
  var _qa = Q(), _qb = Q(), _qi = Q(), _qp = Q(), _qy = Q(), _qr = Q(), _qm = Q();
  var LADOS = [['E', 1], ['D', -1]];

  function qGraus(q, x, y, z, ordem) { _e.set(x * RAD, y * RAD, z * RAD, ordem || 'YZX'); return q.setFromEuler(_e); }
  /* orientação de um osso: y = eixo do osso (aponta para a articulação de cima), f = para onde a dobra olha */
  function qBase(q, y, f) {
    _bx.crossVectors(y, f); if (_bx.lengthSq() < 1e-10) _bx.set(1, 0, 0); _bx.normalize();
    _bz.crossVectors(_bx, y); _m4.makeBasis(_bx, y, _bz); return q.setFromRotationMatrix(_m4);
  }
  /* Cinemática inversa de dois ossos: de `a` até `c`, com a dobra apontando para `polo`.
     Escreve a articulação do meio e a ponta realmente alcançada; devolve a direção da dobra. */
  function ik2(a, c, l1, l2, polo, meio, fim) {
    var d = _d.subVectors(c, a), dist = d.length(), alc = clamp(dist, Math.abs(l1 - l2) + 1e-4, l1 + l2 - 1e-4);
    if (dist < 1e-6) d.set(0, -1, 0); else d.multiplyScalar(1 / dist);
    var x = (l1 * l1 - l2 * l2 + alc * alc) / (2 * alc), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
    _pp.copy(polo).addScaledVector(d, -polo.dot(d));
    if (_pp.lengthSq() < 1e-8) { _pp.set(0, 0, 1).addScaledVector(d, -d.z); if (_pp.lengthSq() < 1e-8) _pp.set(1, 0, 0); }
    _pp.normalize();
    meio.copy(a).addScaledVector(d, x).addScaledVector(_pp, h);
    fim.copy(a).addScaledVector(d, alc);
    return _pp;
  }
  /* Orienta dois ossos para ir de `a` ao `alvo`. qPai = orientação de mundo do pai do primeiro osso.
     sentido: +1 perna (o joelho aponta para o polo), -1 braço (o cotovelo aponta para o polo).
     Em qOut fica a orientação de mundo do segundo osso (para acertar pé ou mão depois). */
  function membroIK(prox, med, a, alvo, l1, l2, polo, qPai, sentido, qOut) {
    var pp = ik2(a, alvo, l1, l2, polo, _meio, _fim);
    _f.copy(pp).multiplyScalar(sentido);
    qBase(_qa, _y.subVectors(a, _meio).normalize(), _f);
    prox.quaternion.copy(_qi.copy(qPai).invert()).multiply(_qa);
    qBase(qOut, _y.subVectors(_meio, _fim).normalize(), _f);
    med.quaternion.copy(_qi.copy(_qa).invert()).multiply(qOut);
  }

  /* pontos de contato de cada grupo de apoio: [nó (* = D e E), ponto local, raio] */
  var CONTATOS = {
    pes: [['pe*', [0, -M.tornozelo, -0.05], 0], ['dedos*', [0, -M.antepeAlt, 0], 0], ['dedos*', [0, -0.01, 0.066], 0]],
    maos: [['mao*', [0, 0, 0], 0.03]],
    antebracos: [['antebraco*', [0, 0, 0], 0.04], ['mao*', [0, 0, 0], 0.028]],
    joelhos: [['perna*', [0, 0, 0.01], 0.056]],
    costas: [['toracica', [0, 0.14, 0], 0.113], ['toracica', [0, 0.2, 0], 0.104]],
    gluteos: [['pelve', [0.078, -0.034, -0.072], 0.064], ['pelve', [-0.078, -0.034, -0.072], 0.064]],
    cabeca: [['cabeca', [0, 0.09, 0], 0.097]]
  };
  var ANCORA_Z = { pes: -0.8, joelhos: -0.35, gluteos: 0, costas: 0.42, maos: 0.45, antebracos: 0.42, cabeca: 0.75 };
  function menorContato(B, grupo, out) {
    var lista = CONTATOS[grupo] || CONTATOS.pes, menor = Infinity;
    for (var i = 0; i < lista.length; i++) {
      var c = lista[i], par = c[0].charAt(c[0].length - 1) === '*', base = par ? c[0].slice(0, -1) : c[0];
      for (var j = 0; j < (par ? 2 : 1); j++) {
        var no = B.nos[par ? base + LADOS[j][0] : base];
        _t.set(c[1][0] * (par ? LADOS[j][1] : 1), c[1][1], c[1][2]).applyMatrix4(no.matrixWorld);
        if (_t.y - c[2] < menor) { menor = _t.y - c[2]; out.set(_t.x, _t.y - c[2], _t.z); }
      }
    }
    return out;
  }
  /* Pousa o corpo (já montado por ângulos) sobre um ou dois grupos de apoio, como um corpo rígido. */
  function pousar(B, grupos, sinal) {
    var raiz = B.nos.raiz, a = _a, b = _b;
    for (var it = 0; it < 5; it++) {
      raiz.updateMatrixWorld(true);
      menorContato(B, grupos[0], a);
      if (grupos[1]) {
        menorContato(B, grupos[1], b);
        var vy = b.y - a.y, vz = b.z - a.z;
        if (Math.abs(vz) > 1e-4) {
          var alfa = vz > 0 ? Math.atan2(vy, vz) : Math.atan2(-vy, -vz);
          _qr.setFromAxisAngle(_bx.set(1, 0, 0), alfa);
          raiz.quaternion.premultiply(_qr);
          raiz.position.sub(a).applyQuaternion(_qr).add(a);
          raiz.updateMatrixWorld(true); menorContato(B, grupos[0], a);
        }
      }
      raiz.position.y -= a.y;
    }
    raiz.position.z += sinal * (ANCORA_Z[grupos[0]] || 0) - a.z;
    raiz.position.x = 0;
    raiz.updateMatrixWorld(true);
  }

  /* Resolve uma pose completa no boneco B. anc = âncoras de mãos e pés (ou null para não ancorar). */
  function resolver(B, p, anc) {
    var n = B.nos, emPe = p.base !== 'prono' && p.base !== 'supino', i, l, s, pr, br;
    /* tronco e braços por ângulos */
    qGraus(n.lombar.quaternion, p.lombar.flexao, p.lombar.rotacao, p.lombar.inclinacao);
    qGraus(n.toracica.quaternion, p.toracica.flexao, p.toracica.rotacao, p.toracica.inclinacao);
    qGraus(n.cervical.quaternion, p.cervical.flexao, p.cervical.rotacao, p.cervical.inclinacao);
    qGraus(n.cabeca.quaternion, p.cabeca.flexao, p.cabeca.rotacao, p.cabeca.inclinacao);
    for (i = 0; i < 2; i++) {
      l = LADOS[i][0]; s = LADOS[i][1]; br = p['braco' + l];
      qGraus(n['clavicula' + l].quaternion, 0, -s * br.escapula.protracao, s * br.escapula.elevacao, 'ZYX');
      qGraus(n['braco' + l].quaternion, -br.ombro.flexao, -s * br.ombro.rotacao, s * br.ombro.abducao, 'XZY');
      qGraus(n['antebraco' + l].quaternion, -br.cotovelo, 0, 0);
      qGraus(n['mao' + l].quaternion, 0, 0, -s * br.punho);
    }
    qGraus(_qp, p.pelve.anteversao, p.pelve.rotacao, p.pelve.inclinacao);
    var plantada = [false, false];
    if (emPe) {
      /* pernas plantadas, de baixo para cima: tornozelo -> joelho -> quadril; a pelve é a média dos quadris */
      n.raiz.position.set(0, 0, 0); n.raiz.quaternion.identity();
      var soma = _c.set(0, 0, 0), cont = 0, A = B._A, K = B._K;
      for (i = 0; i < 2; i++) {
        l = LADOS[i][0]; s = LADOS[i][1]; pr = p['perna' + l];
        if (pr.modo !== 'chao') continue;
        plantada[i] = true; cont++;
        qGraus(_qy, 0, s * pr.abertura, 0);
        var alt = M.tornozelo - M.antepeAlt;
        A[i].set(0, M.antepeAlt, M.antepe).applyQuaternion(_qy);
        A[i].x += s * pr.afasta; A[i].z += pr.frente;
        A[i].add(_t.set(0, alt, -M.antepe).applyQuaternion(_qb.copy(_qy).multiply(qGraus(_qm, pr.calcanhar, 0, 0))));
        var dentro = pr.joelhoDentro, dentroF = Math.asin(clamp(M.perna * Math.sin(dentro * RAD) / M.coxa, -1, 1)) / RAD;
        _t.set(0, M.perna, 0).applyQuaternion(_qb.copy(_qy).multiply(qGraus(_qm, pr.calcanhar + pr.tornozelo, 0, s * dentro, 'ZXY')));
        K[i].copy(A[i]).add(_t);
        _t.set(0, M.coxa, 0).applyQuaternion(_qb.copy(_qy).multiply(qGraus(_qm, pr.calcanhar + pr.tornozelo - pr.joelho, 0, -s * dentroF, 'ZXY')));
        _h.copy(K[i]).add(_t);
        /* direção para onde o joelho aponta: parte de (K - A) perpendicular à linha tornozelo-quadril */
        _t.subVectors(_h, A[i]).normalize(); K[i].sub(A[i]); K[i].addScaledVector(_t, -K[i].dot(_t));
        if (K[i].lengthSq() < 1e-7) K[i].set(Math.sin(-s * dentro * RAD), 0, Math.cos(dentro * RAD)).applyQuaternion(_qy);
        K[i].normalize();
        soma.add(_h).sub(_t.set(s * M.quadril[0], M.quadril[1], M.quadril[2]).applyQuaternion(_qp));
      }
      if (cont) soma.multiplyScalar(1 / cont); else soma.set(0, M.pelveY, 0);
      soma.x += p.pelve.dx; soma.y += p.pelve.dy; soma.z += p.pelve.dz;
      var Lmax = (M.coxa + M.perna) * 0.9995;
      for (i = 0; i < 2; i++) {          // se a pelve ficou alta demais para alguma perna plantada, desce
        if (!plantada[i]) continue;
        _h.set(LADOS[i][1] * M.quadril[0], M.quadril[1], M.quadril[2]).applyQuaternion(_qp).add(soma);
        var dh2 = (_h.x - A[i].x) * (_h.x - A[i].x) + (_h.z - A[i].z) * (_h.z - A[i].z);
        var yMax = A[i].y + Math.sqrt(Math.max(0, Lmax * Lmax - dh2));
        if (_h.y > yMax) soma.y -= _h.y - yMax;
      }
      n.pelve.position.copy(soma); n.pelve.quaternion.copy(_qp);
    } else {
      var sinal = p.base === 'prono' ? 1 : -1;
      n.raiz.position.set(0, 0.6, 0); n.raiz.quaternion.setFromAxisAngle(_bx.set(1, 0, 0), sinal * Math.PI / 2);
      n.pelve.position.set(0, 0, 0); n.pelve.quaternion.copy(_qp);
    }
    /* pernas por ângulos (no ar, ou qualquer perna deitada) */
    for (i = 0; i < 2; i++) {
      if (plantada[i]) continue;
      l = LADOS[i][0]; s = LADOS[i][1]; pr = p['perna' + l];
      qGraus(n['coxa' + l].quaternion, -pr.quadril.flexao, -s * pr.quadril.rotacao, s * pr.quadril.abducao, 'XZY');
      qGraus(n['perna' + l].quaternion, pr.joelho, 0, 0);
      qGraus(n['pe' + l].quaternion, -pr.tornozelo, 0, 0);
      qGraus(n['dedos' + l].quaternion, -pr.antepe, 0, 0);
    }
    if (emPe) {
      /* pernas plantadas: cinemática inversa do quadril real até o tornozelo, joelho apontando para K */
      for (i = 0; i < 2; i++) {
        if (!plantada[i]) continue;
        l = LADOS[i][0]; s = LADOS[i][1]; pr = p['perna' + l];
        _h.set(s * M.quadril[0], M.quadril[1], M.quadril[2]).applyQuaternion(_qp).add(n.pelve.position);
        _k.copy(B._K[i]);
        qGraus(_qy, 0, s * pr.abertura, 0);
        membroIK(n['coxa' + l], n['perna' + l], _h, B._A[i], M.coxa, M.perna, _k, _qp, 1, _qb);
        n['pe' + l].quaternion.copy(_qi.copy(_qb).invert()).multiply(_qy).multiply(qGraus(_qm, pr.calcanhar, 0, 0));
        qGraus(n['dedos' + l].quaternion, -pr.calcanhar, 0, 0);
      }
      n.raiz.updateMatrixWorld(true);
    } else {
      pousar(B, p.apoio && p.apoio.length ? p.apoio : ['pes'], p.base === 'prono' ? 1 : -1);
      /* pés ancorados (ponte): tornozelo no lugar, pé plano, joelho no plano que os ângulos deram */
      for (i = 0; i < 2; i++) {
        l = LADOS[i][0]; pr = p['perna' + l];
        if (!pr.plantado) continue;
        _a.setFromMatrixPosition(n['pe' + l].matrixWorld);
        if (anc && anc['pe' + l]) { _a.x = anc['pe' + l].x; _a.z = anc['pe' + l].z; }
        _a.y = M.tornozelo;
        _h.setFromMatrixPosition(n['coxa' + l].matrixWorld);
        _k.setFromMatrixPosition(n['perna' + l].matrixWorld).sub(_h);
        n.pelve.getWorldQuaternion(_qy);
        membroIK(n['coxa' + l], n['perna' + l], _h, _a, M.coxa, M.perna, _k, _qy, 1, _qb);
        n['pe' + l].quaternion.copy(_qb).invert();          // pé plano, apontando para +Z
        n['dedos' + l].quaternion.identity();
      }
      n.raiz.updateMatrixWorld(true);
    }
    /* bastão que não depende das mãos */
    var bs = p.bastao, bt = B.bastao;
    if (bs && bs.modo === 'costas') {
      _a.set(0, -0.01, -0.12).applyMatrix4(n.pelve.matrixWorld); _b.set(0, 0.08, -0.108).applyMatrix4(n.cabeca.matrixWorld);
      _c.subVectors(_b, _a).normalize(); bt.position.copy(_a).addScaledVector(_c, M.bastao / 2 - 0.14);
      bt.quaternion.setFromUnitVectors(_y.set(0, 1, 0), _c);
    } else if (bs && bs.modo === 'livre') {
      bt.position.fromArray(bs.centro || [0, 1, 0.3]);
      bt.quaternion.setFromUnitVectors(_y.set(0, 1, 0), _c.fromArray(bs.dir || [1, 0, 0]).normalize());
    }
    /* braços com alvo: mão no chão (ancorada) ou no bastão; os ângulos dados servem de palpite para o cotovelo */
    var mexeu = false;
    for (i = 0; i < 2; i++) {
      l = LADOS[i][0]; s = LADOS[i][1]; br = p['braco' + l];
      if (!br.alvo || (br.alvo === 'bastao' && !(bs && bs.modo !== 'maos'))) continue;
      var comp2 = M.antebraco;
      if (br.alvo === 'chao') {
        _a.setFromMatrixPosition(n['mao' + l].matrixWorld);
        if (anc && anc['mao' + l]) { _a.x = anc['mao' + l].x; _a.z = anc['mao' + l].z; }
        _a.y = 0.03;
      } else {
        _a.set(0, s * br.pega, 0).applyQuaternion(bt.quaternion).add(bt.position); comp2 += 0.07;   // E no lado +, D no lado -
      }
      _h.setFromMatrixPosition(n['braco' + l].matrixWorld);
      _k.setFromMatrixPosition(n['antebraco' + l].matrixWorld).sub(_h);
      _t.subVectors(_a, _h).normalize(); _k.addScaledVector(_t, -_k.dot(_t));
      if (_k.lengthSq() < 1e-5) _k.set(0, 0, -1).transformDirection(n['braco' + l].matrixWorld);
      n['clavicula' + l].getWorldQuaternion(_qy);
      membroIK(n['braco' + l], n['antebraco' + l], _h, _a, M.braco, comp2, _k, _qy, -1, _qb);
      if (br.alvo === 'chao') {
        /* palma no chão, dedos para a frente do tronco */
        _c.set(0, emPe ? 0 : 1, emPe ? 1 : 0).transformDirection(n.toracica.matrixWorld); _c.y = 0;
        if (_c.lengthSq() < 1e-6) _c.set(0, 0, 1); _c.normalize().negate();
        _bx.set(0, s, 0); _bz.crossVectors(_bx, _c); _m4.makeBasis(_bx, _c, _bz);
        n['mao' + l].quaternion.copy(_qb).invert().multiply(_qm.setFromRotationMatrix(_m4));
      }
      mexeu = true;
    }
    if (mexeu) n.raiz.updateMatrixWorld(true);
    if (bs && bs.modo === 'maos') {
      _a.set(-0.012, -0.078, 0.004).applyMatrix4(n.maoE.matrixWorld); _b.set(0.012, -0.078, 0.004).applyMatrix4(n.maoD.matrixWorld);
      _c.subVectors(_a, _b); bt.position.addVectors(_a, _b).multiplyScalar(0.5);
      if (_c.lengthSq() > 1e-8) bt.quaternion.setFromUnitVectors(_y.set(0, 1, 0), _c.normalize());
    }
    bt.visible = !!bs && B.aderecos.bastao !== false;
    for (i = 0; i < 2; i++) {            // mão fechada quando segura o bastão (ou se a pose pedir mao: 'fechada')
      l = LADOS[i][0]; br = p['braco' + l];
      var fecha = br.mao === 'fechada' || (br.mao !== 'aberta' && bt.visible && (bs.modo === 'maos' || br.alvo === 'bastao')), ud = n['mao' + l].userData;
      if (ud.fechada.visible !== fecha) { ud.fechada.visible = fecha; ud.aberta[0].visible = ud.aberta[1].visible = !fecha; B.almofadas.mao.malhas[i].visible = !fecha; }
    }
    bt.updateMatrixWorld(true);
  }

  /* Marco anatômico no mundo. Aceita também 'bastao', 'bastaoD' e 'bastaoE'. */
  var _cachePontos = {};
  function marco(B, nome, out) {
    var c = _cachePontos[nome];
    if (c === undefined) {
      c = null;
      var l = nome.charAt(nome.length - 1), base = nome.slice(0, -1);
      if (nome === 'bastao') c = ['@bastao', [0, 0, 0]];
      else if (nome === 'bastaoE') c = ['@bastao', [0, M.bastao / 2, 0]];
      else if (nome === 'bastaoD') c = ['@bastao', [0, -M.bastao / 2, 0]];
      else if (PONTOS[nome]) c = PONTOS[nome];
      else if ((l === 'D' || l === 'E') && PONTOS[base + '*']) c = [PONTOS[base + '*'][0] + l, [PONTOS[base + '*'][1][0] * (l === 'D' ? -1 : 1), PONTOS[base + '*'][1][1], PONTOS[base + '*'][1][2]]];
      _cachePontos[nome] = c;
    }
    if (!c) return null;
    var no = c[0] === '@bastao' ? B.bastao : B.nos[c[0]];
    return out.fromArray(c[1]).applyMatrix4(no.matrixWorld);
  }

  /* =====================================================================================
     O BONECO (uma instância por container)
     ===================================================================================== */
  var VISTAS = { 'lateral': [-90, 3], 'frontal': [0, 3], 'posterior': [180, 3], 'tres-quartos': [-38, 10], 'superior': [-90, 78] };
  var ENQUADRE = { centro: [0, 0.9, 0], altura: 1.98, largura: 1.15 };
  var RIGS = [], PLUGINS = [], raf = 0, ultimo = 0, numQuadro = 0;
  var SVGNS = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs, pai) {
    var el = document.createElementNS(SVGNS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    if (pai) pai.appendChild(el); return el;
  }
  function agendar() { if (!raf) raf = requestAnimationFrame(quadro); }
  function quadro(agora) {
    raf = 0; numQuadro++;
    var dt = ultimo ? Math.min(0.1, (agora - ultimo) / 1000) : 0, mais = false;
    ultimo = agora;
    for (var i = 0; i < RIGS.length; i++) if (RIGS[i]._quadro(dt)) mais = true;
    if (mais) agendar(); else ultimo = 0;
  }
  function suportado() {
    if (suportado.v != null) return suportado.v;
    try {
      var c = document.createElement('canvas');
      suportado.v = !!(THREE && window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) { suportado.v = false; }
    return suportado.v;
  }
  var METODOS = ['setMovimento', 'setDemo', 'setIntensidade', 'setParametros', 'play', 'pause', 'toggle', 'seek', 'setVelocidade', 'setVista',
    'setSobreposicao', 'pintarEstruturas', 'pintarGrupos', 'mostrarCadeia', 'on', 'off', 'resize', 'destroy', 'setOrbita', 'setTom'];
  /* Sem WebGL: mesmo contrato, nada acontece, e o container explica o motivo. */
  function rigVazio(container, motivo) {
    var r = { semWebGL: true };
    METODOS.forEach(function (m) { r[m] = function () { return r; }; });
    r.isPlaying = function () { return false; };
    r.getTempo = function () { return { t: 0, segundos: 0, duracao: 0 }; };
    r.ponto = function () { return null; };
    if (container) {
      var aviso = document.createElement('div'); aviso.className = 'rig rig--sem-webgl';
      var p = document.createElement('p'); p.textContent = motivo || 'Este navegador não conseguiu abrir a visualização 3D. O texto ao lado descreve o movimento.';
      aviso.appendChild(p); container.appendChild(aviso);
      r.destroy = function () { if (aviso.parentNode) aviso.parentNode.removeChild(aviso); return r; };
    }
    return r;
  }

  function criar(container, opts) {
    opts = opts || {};
    if (!container || !suportado()) return rigVazio(container);
    var renderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' }); }
    catch (e) { suportado.v = false; return rigVazio(container); }
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.setClearColor(0x000000, 0);
    renderer.autoClear = false;

    /* ---------- DOM ---------- */
    var caixa = document.createElement('div'); caixa.className = 'rig';
    var canvas = renderer.domElement; canvas.className = 'rig__canvas'; canvas.setAttribute('aria-hidden', 'true');
    var sobre = svg('svg', { 'class': 'rig__svg', 'aria-hidden': 'true', focusable: 'false' });
    caixa.appendChild(canvas); caixa.appendChild(sobre); container.appendChild(caixa);

    /* ---------- cena ---------- */
    var cores = lerCores(caixa), B = construir(cores);
    B._A = [V(), V()]; B._K = [V(), V()]; B.aderecos = {};
    var cam = new THREE.PerspectiveCamera(24, 1, 0.1, 40);
    B.cena.add(cam);
    B.luzes.chave.position.set(-1.6, 2.4, 3); B.luzes.contra.position.set(2.2, 0.6, 1.2);
    cam.add(B.luzes.chave); cam.add(B.luzes.contra); cam.add(B.luzes.chave.target); cam.add(B.luzes.contra.target);
    B.luzes.chave.target.position.set(0, 0, -6); B.luzes.contra.target.position.set(0, 0, -6);
    /* camadas: 0 = corpo e adereços, 1 = só profundidade do corpo (modo translúcido), 2 = chão e sombras */
    B.corpo.forEach(function (m) { m.layers.enable(1); });
    Object.keys(B.almofadas).forEach(function (k) { B.almofadas[k].malhas.forEach(function (m) { m.layers.enable(1); }); });
    B.chao.layers.set(2); B.sombras.forEach(function (s) { s.malha.layers.set(2); });
    [B.luzes.hemi, B.luzes.chave, B.luzes.contra].forEach(function (l) { l.layers.enableAll(); });
    var matProf = new THREE.MeshBasicMaterial({ colorWrite: false });

    /* ---------- estado ---------- */
    var rig = {}, ouvintes = {}, vivo = true, sujo = true, visivel = true, larg = 0, alt = 0;
    var relogio = { t: 0, tocando: false, vel: 1, quadro: -1 };
    var def = null, defId = null, ehDemo = false, variante = 'ideal', intensidade = 1, paramsExtra = {}, versao = 0;
    var meuT = -1, poseAnt = null, poseAtual = null, transicao = 0, ancoras = null, ancorasVersao = -1;
    var tom = opts.tom || 'neutro', orbita = opts.orbita !== false, vistaNome = VISTAS[opts.vista] ? opts.vista : 'lateral';
    var camE = { az: VISTAS[vistaNome][0], el: VISTAS[vistaNome][1], zoom: 1, centro: V().fromArray(ENQUADRE.centro), altura: ENQUADRE.altura, largura: ENQUADRE.largura };
    var enq = { centro: V().fromArray(ENQUADRE.centro), altura: ENQUADRE.altura, largura: ENQUADRE.largura };
    var camAnim = null, sobrepor = { linhas: true, marcadores: true, angulos: false }, guias = [], pintando = false;
    var interno = { THREE: THREE, cena: B.cena, nos: B.nos, cores: cores, boneco: B, aposPose: [], aoDestruir: [],
      ponto: function (nome, out) { return marco(B, nome, out || V()); },
      local: function (no, p, out) { return (out || V()).fromArray(p).applyMatrix4((typeof no === 'string' ? B.nos[no] : no).matrixWorld); },
      sujar: function () { sujo = true; agendar(); }, camera: cam, relogio: function () { return relogio; } };

    function emitir(evt, dado) { (ouvintes[evt] || []).slice().forEach(function (f) { try { f(dado); } catch (e) { if (window.console) console.error(e); } }); }
    function tempo() { var d = def ? def.duracao || 4 : 4; return { t: relogio.t, segundos: relogio.t * d, duracao: d }; }

    /* ---------- tema ---------- */
    function aplicarTema() {
      var c = lerCores(caixa); Object.keys(c).forEach(function (k) { cores[k] = c[k]; });
      B.mats.corpo.color.copy(cores.pele);
      B.mats.bastao.color.copy(cores.madeira); B.mats.colchonete.color.copy(cores.colchonete);
      B.mats.chao.color.copy(cores.linha); B.mats.chao.opacity = cores.escuro ? 0.5 : 0.75;
      B.luzes.hemi.color.set(0xffffff); B.luzes.hemi.groundColor.copy(cores.escuro ? cores.fundo : cores.pele).multiplyScalar(cores.escuro ? 1.4 : 0.45);
      B.luzes.hemi.intensity = cores.escuro ? 0.5 : 0.46; B.luzes.chave.intensity = cores.escuro ? 0.7 : 0.5; B.luzes.contra.intensity = cores.escuro ? 0.2 : 0.1;
      Object.keys(B.almofadas).forEach(function (k) { var a = B.almofadas[k]; a.k = -1; });
      aplicarTom(); pintando = true; sujo = true; agendar();
    }
    function aplicarTom() {
      var tr = tom === 'translucido', lista = [B.mats.corpo];
      Object.keys(B.almofadas).forEach(function (k) { lista.push(B.almofadas[k].mat); });
      lista.forEach(function (m) { m.transparent = tr; m.depthWrite = !tr; m.opacity = tr ? (m === B.mats.corpo ? 0.38 : 0.5) : 1; m.needsUpdate = true; });
    }

    /* =================================================================================
       CÂMERA E ÓRBITA
       ================================================================================= */
    function posicionarCamera() {
      var f = Math.tan(cam.fov * RAD / 2), asp = larg / Math.max(1, alt);
      var d = Math.max(camE.altura / 2 / f, camE.largura / 2 / (f * asp)) * 1.05 / camE.zoom;
      var az = camE.az * RAD, el = camE.el * RAD;
      cam.position.set(camE.centro.x + d * Math.sin(az) * Math.cos(el), camE.centro.y + d * Math.sin(el), camE.centro.z + d * Math.cos(az) * Math.cos(el));
      cam.lookAt(camE.centro); cam.updateMatrixWorld(true);
    }
    function enquadreDe(d) {
      var e = (d && d.enquadre) || ENQUADRE;
      return { centro: e.centro || ENQUADRE.centro, altura: e.altura || ENQUADRE.altura, largura: e.largura || ENQUADRE.largura };
    }
    function irPara(alvo, animar) {
      /* alvo: { az, el, zoom } (só o que mudar); o enquadre (centro, altura, largura) vem sempre de `enq` */
      var para = { az: alvo.az != null ? alvo.az : camE.az, el: alvo.el != null ? alvo.el : camE.el, zoom: alvo.zoom != null ? alvo.zoom : camE.zoom,
        centro: enq.centro.clone(), altura: enq.altura, largura: enq.largura };
      para.az = camE.az + ((((para.az - camE.az) % 360) + 540) % 360 - 180);     // caminho mais curto
      if (!animar || CA.util && CA.util.reducedMotion && CA.util.reducedMotion()) {
        camE.az = para.az; camE.el = para.el; camE.zoom = para.zoom; camE.centro.copy(para.centro); camE.altura = para.altura; camE.largura = para.largura; camAnim = null;
      } else camAnim = { de: { az: camE.az, el: camE.el, zoom: camE.zoom, centro: camE.centro.clone(), altura: camE.altura, largura: camE.largura }, para: para, k: 0 };
      sujo = true; agendar();
    }
    function passoCamera(dt) {
      if (!camAnim) return false;
      camAnim.k = Math.min(1, camAnim.k + dt / 0.55);
      var k = suave(camAnim.k), a = camAnim.de, b = camAnim.para;
      camE.az = mix(a.az, b.az, k); camE.el = mix(a.el, b.el, k); camE.zoom = mix(a.zoom, b.zoom, k);
      camE.altura = mix(a.altura, b.altura, k); camE.largura = mix(a.largura, b.largura, k); camE.centro.lerpVectors(a.centro, b.centro, k);
      if (camAnim.k >= 1) camAnim = null;
      return true;
    }
    function espelharOrbita() {
      (rig._pares || []).forEach(function (o) { if (o !== rig && o._orbitaDe) o._orbitaDe(camE.az, camE.el, camE.zoom); });
    }
    rig._orbitaDe = function (az, el, zoom) { camAnim = null; camE.az = az; camE.el = el; camE.zoom = zoom; sujo = true; agendar(); };
    /* controle de órbita próprio: arrastar gira, roda ou pinça dá zoom, duplo clique ou duplo toque volta */
    var dedos = {}, nDedos = 0, pincaIni = 0, zoomIni = 1, ultimoToque = 0;
    function voltarVista() { var v = VISTAS[vistaNome]; irPara({ az: v[0], el: v[1], zoom: 1 }, true); (rig._pares || []).forEach(function (o) { if (o !== rig) o.setVista(vistaNome, { animar: true, _eco: true }); }); }
    function distDedos() { var ks = Object.keys(dedos); if (ks.length < 2) return 0; var a = dedos[ks[0]], b = dedos[ks[1]]; return Math.hypot(a.x - b.x, a.y - b.y); }
    function aoBaixar(e) {
      if (!orbita) return;
      dedos[e.pointerId] = { x: e.clientX, y: e.clientY }; nDedos = Object.keys(dedos).length;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* segue */ }
      if (nDedos === 2) { pincaIni = distDedos(); zoomIni = camE.zoom; }
      if (e.pointerType === 'touch' && nDedos === 1) { var ag = Date.now(); if (ag - ultimoToque < 320) voltarVista(); ultimoToque = ag; }
      caixa.classList.add('rig--arrastando'); camAnim = null;
    }
    function aoMover(e) {
      var p = dedos[e.pointerId]; if (!p || !orbita) return;
      var dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      if (nDedos >= 2) { var d = distDedos(); if (pincaIni > 0 && d > 0) camE.zoom = clamp(zoomIni * d / pincaIni, 0.7, 2.4); }
      else { camE.az -= dx * 0.42; camE.el = clamp(camE.el + dy * 0.3, -6, 80); }
      sujo = true; agendar(); espelharOrbita();
    }
    function aoSoltar(e) {
      if (dedos[e.pointerId]) delete dedos[e.pointerId];
      nDedos = Object.keys(dedos).length; if (!nDedos) caixa.classList.remove('rig--arrastando');
    }
    function aoRolar(e) {
      if (!orbita) return;
      e.preventDefault(); camAnim = null;
      camE.zoom = clamp(camE.zoom * Math.exp(-e.deltaY * 0.0012), 0.7, 2.4); sujo = true; agendar(); espelharOrbita();
    }
    canvas.addEventListener('pointerdown', aoBaixar); canvas.addEventListener('pointermove', aoMover);
    canvas.addEventListener('pointerup', aoSoltar); canvas.addEventListener('pointercancel', aoSoltar);
    canvas.addEventListener('wheel', aoRolar, { passive: false });
    canvas.addEventListener('dblclick', function () { if (orbita) voltarVista(); });
    function aplicarOrbita() { caixa.classList.toggle('rig--orbita', orbita); }

    /* =================================================================================
       SOBREPOSIÇÃO (guias em SVG por cima do canvas)
       ================================================================================= */
    var gLinhas = svg('g', { 'class': 'rig__linhas' }, sobre), gAngulos = svg('g', { 'class': 'rig__angulos' }, sobre), gMarcas = svg('g', { 'class': 'rig__marcas' }, sobre);
    var _g1 = V(), _g2 = V(), _g3 = V(), _pr = V(), s1 = { x: 0, y: 0 }, s2 = { x: 0, y: 0 }, s3 = { x: 0, y: 0 };
    function ponto3(spec, out) {
      if (typeof spec === 'string') return marco(B, spec, out);
      if (Array.isArray(spec)) return out.fromArray(spec);
      if (spec && spec.em != null) {
        if (!ponto3(spec.em, out)) return null;
        if (spec.x != null) out.x = spec.x; if (spec.y != null) out.y = spec.y; if (spec.z != null) out.z = spec.z;
        out.x += spec.dx || 0; out.y += spec.dy || 0; out.z += spec.dz || 0; return out;
      }
      return null;
    }
    function projetar(v, o) { _pr.copy(v).project(cam); o.x = (_pr.x * 0.5 + 0.5) * larg; o.y = (-_pr.y * 0.5 + 0.5) * alt; return o; }
    function n1(v) { return Math.round(v * 10) / 10; }
    function montarGuias() {
      [gLinhas, gAngulos, gMarcas].forEach(function (g) { while (g.firstChild) g.removeChild(g.firstChild); });
      guias = [];
      var lista = [];
      try { lista = (def && def.guias && def.guias(variante, { id: variante, k: intensidade })) || []; } catch (e) { if (window.console) console.error(e); }
      lista.forEach(function (g) {
        var estilo = g.estilo || (variante === 'ideal' ? 'ideal' : 'falha'), it = { g: g, visivel: true };
        var cls = 'rig-guia rig-guia--' + estilo + (g.solida ? ' rig-guia--solida' : '');
        if (g.tipo === 'linha' || g.tipo === 'prumo') { it.cat = 'linhas'; it.el = svg('line', { 'class': cls }, gLinhas); }
        else if (g.tipo === 'trilha') { it.cat = 'linhas'; it.el = svg('polyline', { 'class': cls + ' rig-guia--trilha' }, gLinhas); it.versao = -1; it.amostras = []; }
        else if (g.tipo === 'marcador') {
          var sinal = g.sinal || (variante === 'ideal' ? 'certo' : 'falha');
          it.cat = 'marcadores'; it.el = svg('g', { 'class': 'rig-marca rig-marca--' + sinal }, gMarcas);
          if (sinal === 'certo') { svg('circle', { r: 8 }, it.el); svg('path', { d: 'M-3.6 0.3 L-1.1 2.8 L3.8 -2.5' }, it.el); }
          else if (sinal === 'falha') { svg('path', { 'class': 'rig-marca__halo', d: 'M-5 -5 L5 5 M5 -5 L-5 5' }, it.el); svg('path', { d: 'M-5 -5 L5 5 M5 -5 L-5 5' }, it.el); }
          else svg('circle', { r: 3.6 }, it.el);
        } else if (g.tipo === 'angulo') {
          it.cat = 'angulos'; it.el = svg('g', { 'class': 'rig-angulo rig-angulo--' + estilo }, gAngulos);
          it.arco = svg('path', null, it.el); it.halo = svg('text', { 'class': 'rig-angulo__halo' }, it.el); it.txt = svg('text', null, it.el);
        } else return;
        guias.push(it);
      });
    }
    /* trajetória de um marco ao longo do ciclo (amostrada uma vez por versão do movimento) */
    function garantirTrilhas() {
      for (var i = 0; i < guias.length; i++) {
        var it = guias[i];
        if (it.g.tipo !== 'trilha' || it.versao === versao) continue;
        it.versao = versao; it.amostras.length = 0;
        var N = it.g.amostras || 32, fechada = it.g.fechada !== false;
        for (var j = 0; j <= N; j++) {
          resolver(B, poseEm((fechada ? j / N : j / (N + 1)) % 1), ancoras);
          var p = marco(B, it.g.ponto, V()); if (p) it.amostras.push(p);
        }
      }
    }
    function atualizarGuias() {
      var t = relogio.t;
      for (var i = 0; i < guias.length; i++) {
        var it = guias[i], g = it.g, ver = !!sobrepor[it.cat] && (!g.fase || (t >= g.fase[0] && t <= g.fase[1])) && (!g.vista || g.vista === vistaNome || g.vista.indexOf(vistaNome) >= 0), a, b, c;
        if (ver && g.tipo === 'linha') {
          a = ponto3(g.de, _g1); b = ponto3(g.ate, _g2);
          if (a && b) {
            if (g.estender) { _g3.subVectors(b, a).normalize(); a.addScaledVector(_g3, -(g.estender[0] || 0)); b.addScaledVector(_g3, g.estender[1] || 0); }
            projetar(a, s1); projetar(b, s2);
            it.el.setAttribute('x1', n1(s1.x)); it.el.setAttribute('y1', n1(s1.y)); it.el.setAttribute('x2', n1(s2.x)); it.el.setAttribute('y2', n1(s2.y));
          } else ver = false;
        } else if (ver && g.tipo === 'prumo') {
          a = ponto3(g.em, _g1);
          if (a) {
            _g2.copy(a); a.y = g.de || 0; _g2.y = g.ate != null ? g.ate : _g2.y;
            projetar(a, s1); projetar(_g2, s2);
            it.el.setAttribute('x1', n1(s1.x)); it.el.setAttribute('y1', n1(s1.y)); it.el.setAttribute('x2', n1(s2.x)); it.el.setAttribute('y2', n1(s2.y));
          } else ver = false;
        } else if (ver && g.tipo === 'trilha') {
          var pts = '';
          for (var j = 0; j < it.amostras.length; j++) { projetar(it.amostras[j], s1); pts += n1(s1.x) + ',' + n1(s1.y) + ' '; }
          it.el.setAttribute('points', pts);
        } else if (ver && g.tipo === 'marcador') {
          a = ponto3(g.em, _g1);
          if (a) { projetar(a, s1); it.el.setAttribute('transform', 'translate(' + n1(s1.x) + ' ' + n1(s1.y) + ')'); } else ver = false;
        } else if (ver && g.tipo === 'angulo') {
          a = ponto3(g.a, _g1); c = ponto3(g.vertice, _g3);
          if (a && c) {
            if (g.b === 'vertical') b = _g2.copy(c).setY(c.y + 0.3);
            else if (g.b === 'horizontal') { b = _g2.subVectors(a, c).setY(0); if (b.lengthSq() < 1e-8) b.set(0, 0, 1); b.normalize().multiplyScalar(0.3).add(c); }
            else b = ponto3(g.b, _g2);
          }
          if (a && b && c) {
            var graus = Math.round(_pr.subVectors(a, c).angleTo(_d.subVectors(b, c)) / RAD);
            projetar(a, s1); projetar(b, s2); projetar(c, s3);
            var ta = Math.atan2(s1.y - s3.y, s1.x - s3.x), tb = Math.atan2(s2.y - s3.y, s2.x - s3.x), dl = tb - ta;
            while (dl > Math.PI) dl -= 2 * Math.PI; while (dl < -Math.PI) dl += 2 * Math.PI;
            var r = g.raio || 26, tm = ta + dl / 2, rt = r + 15;
            it.arco.setAttribute('d', 'M' + n1(s3.x + r * Math.cos(ta)) + ' ' + n1(s3.y + r * Math.sin(ta)) + ' A' + r + ' ' + r + ' 0 0 ' + (dl > 0 ? 1 : 0) + ' ' + n1(s3.x + r * Math.cos(tb)) + ' ' + n1(s3.y + r * Math.sin(tb)));
            [it.halo, it.txt].forEach(function (el) { el.setAttribute('x', n1(s3.x + rt * Math.cos(tm))); el.setAttribute('y', n1(s3.y + rt * Math.sin(tm))); el.textContent = graus + '°'; });
          } else ver = false;
        }
        if (ver !== it.visivel) { it.visivel = ver; it.el.style.display = ver ? '' : 'none'; }
      }
    }

    /* =================================================================================
       PINTURA (almofadas por papel)
       ================================================================================= */
    function passoPintura(dt) {
      var mais = false, tr = tom === 'translucido';
      Object.keys(B.almofadas).forEach(function (nome) {
        var a = B.almofadas[nome], alvo = a.papel ? cores.papeis[a.papel] : cores.musculo;
        if (a.k < 0 || !a.de) { a.mat.color.copy(alvo); a.k = 1; }
        else if (a.k < 1) { a.k = Math.min(1, a.k + dt / 0.28); a.mat.color.copy(a.de).lerp(alvo, suave(a.k)); if (a.k < 1) mais = true; }
        if (tr) a.mat.opacity = a.papel ? 0.92 : 0.5;
      });
      pintando = mais; return mais;
    }
    function pintarMapa(mapa) {
      Object.keys(B.almofadas).forEach(function (nome) {
        var a = B.almofadas[nome], novo = mapa && PAPEIS.indexOf(mapa[nome]) >= 0 ? mapa[nome] : null;
        if (novo !== a.papel) { a.de = a.mat.color.clone(); a.papel = novo; a.k = 0; }
      });
      pintando = true; sujo = true; agendar();
    }

    /* =================================================================================
       MOVIMENTO E LAÇO
       ================================================================================= */
    var pEf = {}, pEfVersao = -1, avisouErro = false;
    function paramsEfetivos() {
      if (pEfVersao === versao) return pEf;
      pEfVersao = versao; pEf = {};
      var base = (def && def.params) || {}, pre = (variante !== 'ideal' && def && def.compensacoes && def.compensacoes[variante]) || {};
      Object.keys(base).forEach(function (k) {
        var v0 = base[k], v1 = k in pre ? pre[k] : v0;
        pEf[k] = typeof v0 === 'number' && typeof v1 === 'number' ? mix(v0, v1, intensidade) : (intensidade > 0.5 ? v1 : v0);
      });
      Object.keys(pre).forEach(function (k) { if (!(k in pEf)) pEf[k] = typeof pre[k] === 'number' ? pre[k] * intensidade : pre[k]; });
      Object.keys(paramsExtra).forEach(function (k) { pEf[k] = paramsExtra[k]; });
      return pEf;
    }
    function poseEm(t) {
      try { return completar(def.pose(t, { id: variante, k: variante === 'ideal' ? 0 : intensidade }, paramsEfetivos())); }
      catch (e) { if (!avisouErro && window.console) { avisouErro = true; console.error('CA.Rig: erro na pose de "' + defId + '"', e); } return completar(null); }
    }
    /* mãos no chão e pés plantados (deitado) ficam onde estavam na fase de referência do movimento */
    function calcularAncoras() {
      if (ancorasVersao === versao) return;
      ancorasVersao = versao; ancoras = null;
      var p0 = poseEm(def.tAncora || 0), precisa = false;
      LADOS.forEach(function (L) { if (p0['braco' + L[0]].alvo === 'chao' || p0['perna' + L[0]].plantado) precisa = true; });
      if (!precisa) return;
      resolver(B, p0, null); ancoras = {};
      LADOS.forEach(function (L) {
        ['mao', 'pe'].forEach(function (m) { _a.setFromMatrixPosition(B.nos[m + L[0]].matrixWorld); ancoras[m + L[0]] = { x: _a.x, z: _a.z }; });
      });
    }
    function desenhar() {
      if (def) {
        calcularAncoras();
        if (sobrepor.linhas) garantirTrilhas();
        var p = poseEm(relogio.t);
        if (transicao > 0 && poseAnt && poseAnt.base === p.base) p = misturar(poseAnt, p, 1 - suave(transicao));
        poseAtual = p; resolver(B, p, ancoras);
      }
      /* sombras de contato: mais fortes e menores perto do chão */
      for (var i = 0; i < B.sombras.length; i++) {
        var s = B.sombras[i]; _a.setFromMatrixPosition(s.no.matrixWorld);
        var h = Math.max(0, _a.y - 0.05), k = clamp(1 - h / 1.6, 0, 1), r = s.raio * (1 + h * 0.5), pe = i < 2;
        if (pe) { _b.set(0, 0, 0.04).transformDirection(s.no.matrixWorld); _a.addScaledVector(_b, 0.045); }
        s.malha.position.set(_a.x, 0.0015, _a.z); s.malha.scale.set(r * (pe ? 0.72 : 1), r * (pe ? 1.3 : 1), 1);
        if (pe) s.malha.rotation.z = Math.atan2(_b.x, _b.z);
        s.malha.material.opacity = (cores.escuro ? 0.55 : 0.2) * s.forca * k * k * (tom === 'translucido' ? 0.6 : 1);
      }
      for (i = 0; i < interno.aposPose.length; i++) { try { interno.aposPose[i](relogio.t, poseAtual); } catch (e) { if (window.console) console.error(e); } }
      posicionarCamera(); atualizarGuias();
      renderer.clear();
      if (tom === 'translucido') {
        cam.layers.set(2); renderer.render(B.cena, cam);
        cam.layers.set(1); B.cena.overrideMaterial = matProf; renderer.render(B.cena, cam); B.cena.overrideMaterial = null;
        cam.layers.set(0); renderer.render(B.cena, cam);
      } else { cam.layers.set(0); cam.layers.enable(2); renderer.render(B.cena, cam); }
    }
    rig._quadro = function (dt) {
      if (!vivo || !visivel || !larg || !alt || document.hidden) return false;
      var mais = false, R = relogio;
      if (R.tocando) {
        if (R.quadro !== numQuadro) { R.quadro = numQuadro; R.t = (R.t + dt * R.vel / ((def && def.duracao) || 4)) % 1; }
        mais = true;
      }
      if (R.t !== meuT) { meuT = R.t; sujo = true; emitir('tempo', tempo()); }
      if (passoCamera(dt)) { sujo = true; mais = true; }
      if (transicao > 0) { transicao = Math.max(0, transicao - dt / 0.4); sujo = true; mais = true; }
      if (pintando) { if (passoPintura(dt)) mais = true; sujo = true; }
      if (sujo) { sujo = false; desenhar(); }
      return mais;
    };
    function medir(forcar) {
      var w = caixa.clientWidth, h = caixa.clientHeight;
      if (!forcar && w === larg && h === alt) return;
      larg = w; alt = h; if (!w || !h) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(w, h, false);
      cam.aspect = w / h; cam.updateProjectionMatrix(); sobre.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      sujo = true; agendar();
    }
    function avisarEstado() { RIGS.forEach(function (r) { if (r._relogio() === relogio) r._emitir('estado', { tocando: relogio.tocando }); }); }
    function definir(d, id, demo, varId) {
      var mudou = d !== def;
      poseAnt = poseAtual; transicao = poseAtual ? 1 : 0;
      def = d; defId = id; ehDemo = demo; avisouErro = false;
      variante = varId && varId !== 'ideal' && d.compensacoes && d.compensacoes[varId] ? varId : 'ideal';
      if (mudou) paramsExtra = {};
      versao++;
      var lista = [].concat(d.adereco || []), e = enquadreDe(d);
      B.aderecos.bastao = lista.indexOf('bastao') >= 0;
      B.colchonete.visible = lista.indexOf('colchonete') >= 0; B.colchonete.position.set(e.centro[0], 0, e.centro[2]);
      B.chao.position.set(e.centro[0], -0.002, e.centro[2]);
      var raioChao = Math.max(1.05, e.largura * 0.62); B.chao.scale.set(raioChao, raioChao, 1);
      if (mudou) {
        if (d.vista && VISTAS[d.vista] && !opts.vistaFixa) vistaNome = d.vista;
        enq.centro.fromArray(e.centro); enq.altura = e.altura; enq.largura = e.largura;
        irPara({ az: VISTAS[vistaNome][0], el: VISTAS[vistaNome][1], zoom: 1 }, !!poseAnt);
        if (CA.util && CA.util.reducedMotion && CA.util.reducedMotion()) { relogio.t = d.repousos && d.repousos[variante] != null ? d.repousos[variante] : (d.repouso != null ? d.repouso : 0.5); }
        if (opts.pintura === 'auto') pintarMapa(d.pintura ? d.pintura(variante) : null);
      }
      montarGuias(); sujo = true; agendar();
    }

    /* =================================================================================
       API PÚBLICA
       ================================================================================= */
    rig.setMovimento = function (id, varId) {
      var d = (CA.RigMovs || {})[id];
      if (!d) { if (window.console) console.warn('CA.Rig: movimento sem definição: ' + id); return rig.setDemo('parado'); }
      definir(d, id, false, varId); return rig;
    };
    rig.setDemo = function (id) {
      var d = (CA.RigDemos || {})[id] || (CA.RigDemos || {}).parado;
      if (d) definir(d, (CA.RigDemos || {})[id] ? id : 'parado', true, 'ideal'); return rig;
    };
    rig.setIntensidade = function (v) { v = clamp(Number(v) || 0, 0, 1); if (v !== intensidade) { intensidade = v; versao++; sujo = true; agendar(); } return rig; };
    rig.setParametros = function (o) { if (!o) paramsExtra = {}; else Object.keys(o).forEach(function (k) { if (o[k] == null) delete paramsExtra[k]; else paramsExtra[k] = o[k]; }); versao++; sujo = true; agendar(); return rig; };
    rig.play = function () { if (!relogio.tocando) { relogio.tocando = true; avisarEstado(); } agendar(); return rig; };
    rig.pause = function () { if (relogio.tocando) { relogio.tocando = false; avisarEstado(); } return rig; };
    rig.toggle = function () { return relogio.tocando ? rig.pause() : rig.play(); };
    rig.isPlaying = function () { return relogio.tocando; };
    rig.seek = function (t) { t = Number(t) || 0; relogio.t = ((t % 1) + 1) % 1; if (t >= 1) relogio.t = 0.9999; agendar(); return rig; };
    rig.getTempo = tempo;
    rig.setVelocidade = function (v) { relogio.vel = clamp(Number(v) || 1, 0.25, 2); return rig; };
    rig.setVista = function (nome, o) { if (!VISTAS[nome]) return rig; vistaNome = nome; irPara({ az: VISTAS[nome][0], el: VISTAS[nome][1], zoom: 1 }, !!(o && o.animar)); return rig; };
    rig.setSobreposicao = function (o) { if (o) ['linhas', 'marcadores', 'angulos'].forEach(function (k) { if (k in o) sobrepor[k] = !!o[k]; }); sujo = true; agendar(); return rig; };
    rig.pintarGrupos = function (mapa) { pintarMapa(mapa || null); return rig; };
    rig.pintarEstruturas = function (mapa) {
      if (!mapa) return rig.pintarGrupos(null);
      var g = {};
      Object.keys(mapa).forEach(function (id) {
        (ESTRUTURA_GRUPOS[id] || []).forEach(function (nome) { if (!g[nome] || PAPEIS.indexOf(mapa[id]) > PAPEIS.indexOf(g[nome])) g[nome] = mapa[id]; });
      });
      return rig.pintarGrupos(g);
    };
    rig.mostrarCadeia = function (id, o) { rig._cadeia = id ? { id: id, opcoes: o || {} } : null; return rig; };   // cadeias3d.js troca este método
    rig.setOrbita = function (v) { orbita = !!v; aplicarOrbita(); return rig; };
    rig.setTom = function (v) { tom = v === 'translucido' ? v : 'neutro'; aplicarTom(); pintando = true; sujo = true; agendar(); return rig; };
    rig.on = function (evt, fn) { (ouvintes[evt] = ouvintes[evt] || []).push(fn); return rig; };
    rig.off = function (evt, fn) { ouvintes[evt] = (ouvintes[evt] || []).filter(function (f) { return f !== fn; }); return rig; };
    rig.resize = function () { medir(true); return rig; };
    rig.ponto = function (nome) { return marco(B, nome, V()); };
    rig.atualizar = function () { if (vivo && larg && alt) { meuT = relogio.t; sujo = false; desenhar(); } return rig; };   // resolve e desenha já (sem esperar o próximo quadro)
    rig.estado = function () { return { movimento: ehDemo ? null : defId, demo: ehDemo ? defId : null, variante: variante, intensidade: intensidade, vista: vistaNome, params: paramsEfetivos(), tom: tom }; };
    rig.destroy = function () {
      if (!vivo) return rig; vivo = false;
      interno.aoDestruir.forEach(function (f) { try { f(); } catch (e) { /* segue */ } });
      RIGS.splice(RIGS.indexOf(rig), 1);
      if (ro) ro.disconnect(); if (io) io.disconnect();
      Object.keys(B.mats.almofadas).forEach(function (k) { B.mats.almofadas[k].dispose(); });
      B.mats.corpo.dispose(); B.mats.chao.map.dispose(); B.mats.sombra.map.dispose();
      renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { /* segue */ }
      if (caixa.parentNode) caixa.parentNode.removeChild(caixa);
      ouvintes = {}; return rig;
    };
    rig._relogio = function (novo) { if (novo) { relogio = novo; meuT = -1; sujo = true; agendar(); } return relogio; };
    rig._emitir = emitir; rig._tema = aplicarTema; rig._pares = null; rig._interno = interno; rig.el = caixa;

    /* ---------- observadores: tamanho e visibilidade ---------- */
    var ro = window.ResizeObserver ? new ResizeObserver(function () { medir(); }) : null;
    if (ro) ro.observe(caixa); else window.addEventListener('resize', function () { medir(); });
    var io = window.IntersectionObserver ? new IntersectionObserver(function (es) { visivel = es[es.length - 1].isIntersecting; if (visivel) { sujo = true; agendar(); } }) : null;
    if (io) io.observe(caixa);

    aplicarTema(); aplicarOrbita(); medir(true);
    RIGS.push(rig);
    PLUGINS.forEach(function (fn) { try { fn(rig, interno); } catch (e) { if (window.console) console.error(e); } });
    rig.setDemo('parado');
    if (opts.vista && VISTAS[opts.vista]) rig.setVista(opts.vista);
    if (opts.chao === false) { B.chao.visible = false; }
    if (opts.autoplay !== false && !(CA.util && CA.util.reducedMotion && CA.util.reducedMotion())) relogio.tocando = true;
    agendar();
    return rig;
  }

  /* Sincroniza reprodução (play, pause, seek, velocidade) e órbita entre bonecos. Devolve desfazer(). */
  function vincular(lista) {
    lista = (lista || []).filter(function (r) { return r && r._relogio; });
    if (lista.length < 2) return function () {};
    var R = lista[0]._relogio();
    lista.forEach(function (r) { r._relogio(R); r._pares = lista; });
    return function desfazer() {
      lista.forEach(function (r) { if (r._pares === lista) { r._pares = null; r._relogio({ t: R.t, tocando: R.tocando, vel: R.vel, quadro: -1 }); } });
    };
  }

  /* tema: reaplica as cores quando data-theme muda ou o sistema troca claro/escuro */
  function retematizar() { RIGS.forEach(function (r) { r._tema(); }); }
  if (window.MutationObserver) new MutationObserver(retematizar).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class', 'style'] });
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', retematizar); else if (mq.addListener) mq.addListener(retematizar);
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) agendar(); });

  /* ---------- ajudas para quem escreve movimentos ---------- */
  /* 0 em pé, sobe suave até 1 (fundo), segura, volta a 0. Pontos de virada ajustáveis. */
  function ciclo(t, a, b, c, d) {
    a = a == null ? 0.04 : a; b = b == null ? 0.42 : b; c = c == null ? 0.58 : c; d = d == null ? 0.96 : d;
    t = ((t % 1) + 1) % 1;
    if (t <= a) return 0; if (t < b) return suave((t - a) / (b - a)); if (t <= c) return 1; if (t < d) return 1 - suave((t - c) / (d - c)); return 0;
  }
  function onda(t) { return 0.5 - 0.5 * Math.cos(2 * Math.PI * t); }

  CA.Rig = {
    supported: suportado, create: criar, vincular: vincular,
    GRUPOS: GRUPOS, PAPEIS: PAPEIS, MEDIDAS: M, VISTAS: VISTAS, PONTOS: PONTOS, CONTATOS: CONTATOS, ESTRUTURA_GRUPOS: ESTRUTURA_GRUPOS,
    plugin: function (fn) { PLUGINS.push(fn); RIGS.forEach(function (r) { try { fn(r, r._interno); } catch (e) { if (window.console) console.error(e); } }); },
    util: { ciclo: ciclo, onda: onda, suave: suave, mix: mix, clamp: clamp, misturar: misturar, completar: completar, neutra: neutra }
  };
  CA.RigMovs = CA.RigMovs || {};
  CA.RigDemos = CA.RigDemos || {};

  /* =====================================================================================
     SEMENTES PROVISÓRIAS (a biblioteca definitiva fica em js/rig/movimentos.js, que pode sobrescrever)
     ===================================================================================== */
  CA.RigDemos.parado = {
    duracao: 5, repouso: 0,
    pose: function (t) {
      var r = onda(t);       // respiração discreta
      return { toracica: { flexao: -1.2 * r }, braco: { escapula: { elevacao: 1.2 * r } } };
    },
    guias: function () { return []; }
  };

  CA.RigMovs['agachamento-overhead'] = {
    duracao: 6, vista: 'lateral', adereco: 'bastao', repouso: 0.5,
    enquadre: { centro: [0, 1.04, 0.1], altura: 2.32, largura: 1.75 },
    /* profundidade: 0..1; tornozelo: mobilidade (1 = livre); tronco: inclinação extra; bracos: quanto caem à frente */
    params: { profundidade: 1, tornozelo: 1, tronco: 0, bracos: 0 },
    compensacoes: { 'tronco-inclina': { tornozelo: 0.3, tronco: 1, bracos: 0.55 } },
    pose: function (t, comp, p) {
      var u = ciclo(t) * p.profundidade;
      var dorsi = u * mix(12, 38, p.tornozelo);              // canela inclina o que o tornozelo deixa
      var joelho = u * mix(98, 130, p.tornozelo);
      var tronco = dorsi + u * 44 * p.tronco;                // ideal: tronco paralelo à canela
      var torax = tronco - 8 * u;                            // inclinação da caixa torácica (a torácica estende um pouco)
      return {
        pelve: { anteversao: tronco * 0.72 },
        lombar: { flexao: tronco * 0.16 },
        toracica: { flexao: tronco * 0.12 - 8 * u },
        cervical: { flexao: -torax * 0.3 }, cabeca: { flexao: -torax * 0.28 },
        braco: { escapula: { elevacao: 10 }, ombro: { flexao: 180 + torax * (1 - 1.3 * p.bracos), abducao: 24 }, cotovelo: 3 + 14 * p.bracos * u },
        perna: { afasta: 0.17, abertura: 12, tornozelo: dorsi, joelho: joelho },
        bastao: { modo: 'maos' }
      };
    },
    guias: function (variante) {
      var ideal = variante === 'ideal', e = ideal ? 'ideal' : 'falha';
      var g = [
        { tipo: 'prumo', em: 'meioPeD', de: 0, ate: 2.16, estilo: ideal ? 'ideal' : 'neutro' },
        { tipo: 'trilha', ponto: 'bastao', estilo: e },
        { tipo: 'linha', de: 'quadrilD', ate: 'ombroD', estender: [0.08, 0.22], estilo: e },
        { tipo: 'linha', de: 'tornozeloD', ate: 'joelhoD', estender: [0, 0.3], estilo: e },
        { tipo: 'angulo', vertice: 'quadrilD', a: 'ombroD', b: 'vertical', estilo: e },
        { tipo: 'angulo', vertice: 'tornozeloD', a: 'joelhoD', b: 'vertical', estilo: e }
      ];
      if (ideal) g.push({ tipo: 'marcador', em: 'bastao' }, { tipo: 'marcador', em: 'quadrilD' }, { tipo: 'marcador', em: 'joelhoD' }, { tipo: 'marcador', em: 'calcanharD' });
      else g.push({ tipo: 'marcador', em: 'bastao', fase: [0.2, 0.8] }, { tipo: 'marcador', em: 'lombar', fase: [0.2, 0.8] }, { tipo: 'marcador', em: 'tornozeloD', fase: [0.2, 0.8] });
      return g;
    },
    pintura: function (variante) {
      if (variante === 'tronco-inclina') return { 'eretores-lombares': 'sobrecarga', 'panturrilha': 'preso', 'flexores-do-quadril': 'preso', 'gluteo-maximo': 'fraco', 'abdome': 'fraco' };
      return { 'gluteo-maximo': 'ideal', 'quadriceps': 'ideal', 'adutores': 'ideal' };
    }
  };
})(window.CinesiAtlas);
