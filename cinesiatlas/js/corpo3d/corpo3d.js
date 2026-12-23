/* CinesiAtlas · corpo 3D: monta as malhas de js/corpo3d/malhas.js numa cena que gira com o dedo.
   Uso: var c = CA.Corpo3d.create(container, { traco: 'desenho' });   sem traco: acabamento com luz e brilho
     c.setVista('frente'|'lado'|'costas')   gira a câmera até a vista
     c.setCamada('musculos'|'profundos'|'ossos')
     c.select(id | null)   c.isolar(true|false)   c.zoom(fator)   c.enquadrar()
     c.on('select', function (e) { e.id, e.nome })   c.resize()   c.destroy()
   SIMETRIA: cada peça existe uma vez (metade direita); o lado esquerdo é a mesma malha com escala x = -1.
   Os ids são os mesmos do registro (js/data/registry.js), então ficha, 2D e 3D falam da mesma estrutura.
   Proveniência: forma e posição vêm do BodyParts3D; fibras e tendões são calculados (ver tools/corpo3d/2_fibras.py). */
(function () {
  var CA = window.CinesiAtlas, THREE = window.THREE;
  var CAMADAS = { musculos: 'OPSFC', profundos: 'OPC', ossos: 'O' };
  var FORA = { 'bainha-do-reto': true };   // cobre o reto do abdome inteiro: fica fora para o músculo aparecer, como na prancha 2D
  var AZIMUTE = { frente: 0, lado: -Math.PI / 2, costas: Math.PI, diagonal: -0.72 };

  var VERT = [
    'attribute vec4 aFib; attribute vec2 aExt;',
    'varying vec3 vN; varying vec3 vP; varying vec3 vF; varying vec2 vX;',
    'uniform float uFibra;',
    /* RIG: cada ponto segue até 4 juntas por quatérnios duplos (não murcha na dobra como a mistura de matrizes); uJun = 2 vec4 por junta */
    '#ifdef RIG',
    'attribute vec4 aJun, aPeso; uniform vec4 uJun[RIG]; uniform float uEscala;',
    'vec3 vira(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }',
    '#endif',
    'void main() {',
    '  vec3 pos = position, nor = normal;',
    '#ifdef RIG',
    '  int a = int(aJun.x + 0.5) * 2, b = int(aJun.y + 0.5) * 2, c = int(aJun.z + 0.5) * 2, d = int(aJun.w + 0.5) * 2; vec4 q0 = uJun[a], w = aPeso;',
    '  if (dot(uJun[b], q0) < 0.0) w.y = -w.y; if (dot(uJun[c], q0) < 0.0) w.z = -w.z; if (dot(uJun[d], q0) < 0.0) w.w = -w.w;',
    '  vec4 re = q0 * w.x + uJun[b] * w.y + uJun[c] * w.z + uJun[d] * w.w, du = uJun[a + 1] * w.x + uJun[b + 1] * w.y + uJun[c + 1] * w.z + uJun[d + 1] * w.w;',
    '  float t = 1.0 / length(re); re *= t; du *= t;',
    '  pos = (vira(re, position / uEscala) + 2.0 * (re.w * du.xyz - du.w * re.xyz + cross(re.xyz, du.xyz))) * uEscala; nor = vira(re, normal);',
    '#endif',
    '  vF = aFib.xyz / uFibra; vX = aExt; vN = normalize(normalMatrix * nor);',
    '  vec4 mv = modelViewMatrix * vec4(pos, 1.0); vP = mv.xyz; gl_Position = projectionMatrix * mv;',
    '}'].join('\n');
  var FRAG = [
    'varying vec3 vN; varying vec3 vP; varying vec3 vF; varying vec2 vX;',
    'uniform vec3 uClaro, uMeio, uEscuro, uFio, uTendao, uTendaoSombra, uMarca; uniform float uRisco, uMarcado, uApagado;',
    'float hh(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }',
    'float ruido(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(mix(hh(i), hh(i + vec3(1,0,0)), f.x), mix(hh(i + vec3(0,1,0)), hh(i + vec3(1,1,0)), f.x), f.y),',
    '             mix(mix(hh(i + vec3(0,0,1)), hh(i + vec3(1,0,1)), f.x), mix(hh(i + vec3(0,1,1)), hh(i + vec3(1,1,1)), f.x), f.y), f.z); }',
    'float fios(float passo) { vec3 q = vec3(vF.xy / passo, vF.z / (passo * 26.0)); float w = max(length(fwidth(q.xy)), 0.0001);',
    '  return (ruido(q) - 0.5) * (1.0 - smoothstep(0.35, 1.0, w)); }',
    'void main() {',
    '  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;',
    '  vec3 v = normalize(-vP); float ndv = clamp(dot(n, v), 0.0, 1.0);',
    '  float f1 = fios(5.5), f2 = fios(2.4), f3 = fios(1.1);',
    '  float risco = (f1 * 0.75 + f2 * 0.95 + f3 * 0.6) * uRisco;',
    '  float ten = smoothstep(0.28, 0.72, vX.x + (f1 + f2) * 0.55 * step(0.02, vX.x));',
    '  vec3 chave = normalize(vec3(-0.42, 0.62, 0.78)), contra = normalize(vec3(0.85, 0.1, 0.35));',
    '  float d = dot(n, chave) * 0.5 + 0.5; d = d * d; float c = clamp(dot(n, contra), 0.0, 1.0);',
    '  float ao = mix(0.30, 1.0, smoothstep(0.05, 0.85, vX.y));',
    '  float luz = clamp((d * 0.92 + c * 0.20 + 0.10) * ao, 0.0, 1.15);',
    '  luz += risco * 0.34 * (1.0 - ten * 0.7);',
    '  vec3 corM = luz < 0.5 ? mix(uEscuro, uMeio, clamp(luz * 2.0, 0.0, 1.0)) : mix(uMeio, uClaro, clamp((luz - 0.5) * 1.7, 0.0, 1.0));',
    '  corM = mix(corM, uFio, clamp(-risco, 0.0, 1.0) * 0.55);',
    '  vec3 corT = mix(uTendaoSombra, uTendao, clamp(luz * 1.12, 0.0, 1.0));',
    '  vec3 cor = mix(corM, corT, ten);',
    '  cor = mix(cor, cor * mix(vec3(1.0), uEscuro * 0.9, 0.75), pow(1.0 - ndv, 3.0) * 0.8);',
    '  vec3 h = normalize(chave + v); float bri = pow(clamp(dot(n, h), 0.0, 1.0), 26.0) * ao;',
    '  cor += bri * mix(0.13, 0.17, ten);',
    '  float cinza = dot(cor, vec3(0.3, 0.55, 0.15));',
    '  cor = mix(cor, mix(vec3(cinza), vec3(0.93), 0.55), uApagado);',
    '  cor = mix(cor, uMarca * (0.42 + cinza * 0.85), uMarcado);',
    '  gl_FragColor = vec4(cor, 1.0);',
    '}'].join('\n');

  /* ---------- traço 'desenho': como a prancha 2D. Cor limpa em poucos tons, fibra em traço fino, contorno riscado, sem brilho ---------- */
  var FRAG_DES = [
    'varying vec3 vN; varying vec3 vP; varying vec3 vF; varying vec2 vX;',
    'uniform vec3 uClaro, uMeio, uEscuro, uFio, uTendao, uTendaoSombra, uMarca; uniform float uRisco, uMarcado, uApagado;',
    'float h1(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }',
    'float onda(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1,0)), f.x), mix(h1(i + vec2(0,1)), h1(i + vec2(1,1)), f.x), f.y); }',
    /* traços ao longo da fibra: distância até a linha mais próxima, medida em pontos da tela, com começo e fim irregulares */
    'float tracos(float passo, float grosso) { float s = vF.x / passo + (onda(vec2(vF.x / passo * 0.4, vF.z / 45.0)) - 0.5) * 0.5; float k = floor(s + 0.5), w = max(fwidth(s), 0.00001);',
    '  float l = 1.0 - smoothstep(grosso - 0.5, grosso + 0.5, abs(s - k) / w); float corta = smoothstep(0.30, 0.52, onda(vec2(k * 7.3, vF.z / 38.0))); return l * corta * (1.0 - smoothstep(0.16, 0.34, w)); }',
    'void main() {',
    '  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; float ndv = clamp(dot(n, normalize(-vP)), 0.0, 1.0);',
    '  float l = dot(n, normalize(vec3(-0.35, 0.50, 0.80))) * 0.5 + 0.5; float ao = smoothstep(0.10, 0.62, vX.y);',
    '  float tom = smoothstep(0.30, 0.80, l) * 0.62 + smoothstep(0.35, 0.95, ndv) * 0.38; tom *= mix(0.62, 1.0, ao);',
    '  float ten = smoothstep(0.42, 0.58, vX.x);',
    '  vec3 cM = tom < 0.6 ? mix(uEscuro, uMeio, smoothstep(0.08, 0.60, tom)) : mix(uMeio, uClaro, smoothstep(0.72, 1.06, tom));',
    '  vec3 cT = mix(uTendaoSombra, uTendao, smoothstep(0.10, 0.85, tom)); vec3 cor = mix(cM, cT, ten);',
    '  float tr = max(tracos(11.0, 0.55), tracos(5.5, 0.45) * 0.8) * uRisco; cor = mix(cor, uFio, tr * mix(0.62, 0.22, ten));',
    '  float cinza = dot(cor, vec3(0.3, 0.55, 0.15)); cor = mix(cor, mix(vec3(cinza), vec3(0.96), 0.66), uApagado); cor = mix(cor, uMarca * (0.52 + cinza * 0.72), uMarcado);',
    '  gl_FragColor = vec4(cor, 1.0);',
    '}'].join('\n');
  var FRAG_ID = ['varying vec3 vP; uniform float uId, uClasse, uPerto, uLonge;',
    'void main() { float z = clamp((-vP.z - uPerto) / (uLonge - uPerto), 0.0, 0.9999) * 255.0; gl_FragColor = vec4(uId / 255.0, uClasse / 255.0, floor(z) / 255.0, fract(z)); }'].join('\n');
  /* contorno: risca onde muda a peça (ou onde a profundidade dá um salto na mesma peça, como dedos e orelha) */
  var FRAG_CON = ['uniform sampler2D tId; uniform vec2 uPonto; uniform float uGrosso, uFaixa, uSalto; varying vec2 vUv;',
    'float prof(vec4 a) { return a.r < 0.002 ? 1.0 : (floor(a.b * 255.0 + 0.5) + a.a) / 255.0; }',
    'void main() {',
    '  vec4 c = texture2D(tId, vUv); float dif = 0.0, sal = 0.0, cl = c.g, zc = prof(c), sol = c.g > 0.49 ? 1.0 : 0.0, tem = c.r;',
    '  for (int i = 0; i < 8; i++) { float o = float(i) * 0.392699; vec2 d = vec2(cos(o), sin(o)) * uPonto * uGrosso; float m = mod(float(i), 2.0) < 0.5 ? 1.0 : 0.55;',
    '    vec4 a = texture2D(tId, vUv + d * m), b = texture2D(tId, vUv - d * m); dif += step(0.002, abs(a.r - c.r)) + step(0.002, abs(b.r - c.r)); tem = max(tem, max(a.r, b.r));',
    '    float ga = a.g > 0.49 ? a.g - 0.502 : a.g, gb = b.g > 0.49 ? b.g - 0.502 : b.g; sol = max(sol, max(step(0.49, a.g), step(0.49, b.g))); cl = max(cl > 0.49 ? cl - 0.502 : cl, max(ga, gb));',
    '    if (m > 0.9 && abs(a.r - c.r) < 0.002 && abs(b.r - c.r) < 0.002) sal = max(sal, abs(prof(a) + prof(b) - 2.0 * zc) * uFaixa); }',
    '  if (tem < 0.002) discard;',
    '  float r = max(smoothstep(0.06, 0.42, dif / 16.0), smoothstep(uSalto, uSalto * 2.2, sal) * 0.8);',
    '  float k = floor(cl * 255.0 + 0.5); vec3 cor = k > 25.0 ? vec3(0.545, 0.275, 0.227) : k > 15.0 ? vec3(0.58, 0.50, 0.37) : vec3(0.73, 0.61, 0.54);',
    '  gl_FragColor = vec4(cor, r * (uApaga > 0.5 && sol < 0.5 ? 0.42 : 1.0));',
    '}'].join('\n').replace('uSalto; varying', 'uSalto, uApaga; varying');
  var TINTA_DES = {
    S: { claro: '#f1cbc1', meio: '#dd9a8b', escuro: '#b56a5b', fio: '#a3574a', risco: 1, tendao: '#f4efe1', tendaoSombra: '#cfc6b0' },
    F: { claro: '#f8f4e8', meio: '#ebe5d3', escuro: '#c9c0a8', fio: '#c2b89d', risco: 0.7 },
    O: { claro: '#fdf9ee', meio: '#f1e9d3', escuro: '#cdc09d', fio: '#b5a888', risco: 0, tendao: '#dfeaea', tendaoSombra: '#a9bdc0' },
    C: { claro: '#fdf4ee', meio: '#f5e5db', escuro: '#cfae9d', fio: '#c9b3a4', risco: 0, tendao: '#c98577', tendaoSombra: '#a3574a' }
  }; TINTA_DES.P = TINTA_DES.S; var TINTA_DES_ID = { 'x-rosto': { claro: '#8d5a49', meio: '#7d4c3d', escuro: '#6b3e31', fio: '#6b3e31', risco: 0, tendao: '#7d4c3d', tendaoSombra: '#6b3e31' } };

  function rgb(hex) { var c = new THREE.Color(hex); return new THREE.Vector3(c.r, c.g, c.b); }
  var TINTA = {
    S: { claro: '#f3c4b5', meio: '#c9705c', escuro: '#64251d', fio: '#8a3a2e', risco: 1 },
    P: { claro: '#e9b3a3', meio: '#b8604e', escuro: '#57211a', fio: '#7d3329', risco: 0.9 },
    F: { claro: '#fbf7ec', meio: '#ddd2ba', escuro: '#82745a', fio: '#b9ad92', risco: 0.35 },
    O: { claro: '#fbf5e6', meio: '#dccfae', escuro: '#6d5c3f', fio: '#b5a888', risco: 0, tendao: '#cfe0e2', tendaoSombra: '#56737a' },
    C: { claro: '#f6f0e2', meio: '#dcd2bd', escuro: '#6f6552', fio: '#b5a888', risco: 0 }
  };
  var TINTA_ID = {
    'x-pele': { claro: '#fbf1e8', meio: '#e3cdbd', escuro: '#8a6a5a', fio: '#c9b3a4', risco: 0, tendao: '#a4564a', tendaoSombra: '#5a241c' },
    'x-olhos': { claro: '#ffffff', meio: '#dfe3e2', escuro: '#6d7a80', fio: '#a9aca0', risco: 0, tendao: '#5d6f74', tendaoSombra: '#0f1c22' },
    'x-gengiva': { claro: '#eeb3aa', meio: '#c4776e', escuro: '#5c2a26', fio: '#8a3a2e', risco: 0 },
    'x-dentes': { claro: '#ffffff', meio: '#e8e2d0', escuro: '#7d7460', fio: '#b5a888', risco: 0 }
  };

  function suportado() {
    try { var c = document.createElement('canvas'); return !!(THREE && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; }
  }

  function bytes() {
    var M = CA.corpo3dMalhas, s = atob(M.b64), n = s.length, a = new Uint8Array(n), i;
    for (i = 0; i < n; i++) a[i] = s.charCodeAt(i);
    M.b64 = null; return a.buffer;
  }
  /* 3 componentes -> 4, para o passo do vértice cair em múltiplo de 4 bytes (exigência das placas de celular) */
  function com4(T, buf, off, n) {
    var a = new T(buf, off, n * 3), b = new T(n * 4), i, j;
    for (i = 0, j = 0; i < n * 3; i += 3, j += 4) { b[j] = a[i]; b[j + 1] = a[i + 1]; b[j + 2] = a[i + 2]; }
    return b;
  }

  function create(caixa, op) {
    var ouvintes = {}, api = {};
    function emitir(t, e) { (ouvintes[t] || []).forEach(function (f) { f(e); }); }
    api.on = function (t, f) { (ouvintes[t] = ouvintes[t] || []).push(f); return api; };
    if (!CA.corpo3dMalhas || !suportado()) { api.semWebGL = true; return api; }

    var r = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    r.outputEncoding = THREE.LinearEncoding;   // o sombreador já escreve a cor final da tela
    r.setClearColor(0, 0);
    var tela = r.domElement; tela.className = 'c3-tela'; tela.setAttribute('role', 'img');
    tela.setAttribute('aria-label', 'Corpo humano em 3D com músculos e ossos. Arraste para girar, toque em um músculo para ver o nome.');
    caixa.appendChild(tela);

    var cena = new THREE.Scene(), corpo = new THREE.Group(), cam = new THREE.PerspectiveCamera(22, 1, 1, 200);
    corpo.scale.setScalar(0.01); cena.add(corpo);

    var des = !!(op && op.traco === 'desenho'), uPerto = { value: 1 }, uLonge = { value: 100 };
    var M = CA.corpo3dMalhas, buf = bytes(), pecas = {}, lista = [], malhas = [], porCor = {};   // pecas[id] = primeira malha da estrutura; lista = todas
    /* rig (opcional): op.rig = CA.nossoRig. Guarda o repouso intacto; cada pose é recalculada a partir dele */
    var R = op && op.rig, jun = R ? { D: { value: new Float32Array(R.NJ * 8) }, E: { value: new Float32Array(R.NJ * 8) } } : null, atual = null;
    M.pecas.forEach(function (p) {
      if (FORA[p.id]) return;
      var g = new THREE.BufferGeometry(), t = des ? TINTA_DES_ID[p.id] || TINTA_DES[p.c] : TINTA_ID[p.id] || TINTA[p.c];
      g.setAttribute('position', new THREE.BufferAttribute(com4(Int16Array, buf, p.p, p.v), 4));
      g.setAttribute('normal', new THREE.BufferAttribute(com4(Int8Array, buf, p.n, p.v), 4, true));
      g.setAttribute('aFib', new THREE.BufferAttribute(com4(Int16Array, buf, p.f, p.v), 4));
      g.setAttribute('aExt', new THREE.BufferAttribute(new Uint8Array(buf, p.x, p.v * 2), 2, true));
      g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, p.i, p.t * 3), 1));
      g.computeBoundingSphere(); g.computeBoundingBox();
      if (R) { var w = R.pesos(p.id, p.c === 'O', g.attributes.position.array, p.v, g.index.array, M.escala); g.setAttribute('aJun', new THREE.BufferAttribute(w.j, 4)); g.setAttribute('aPeso', new THREE.BufferAttribute(w.p, 4, true)); }
      function comRig(u, s) { if (R) { u.uJun = s > 0 ? jun.D : jun.E; u.uEscala = { value: M.escala }; } return u; }
      var mat = new THREE.ShaderMaterial({
        vertexShader: VERT, fragmentShader: des ? FRAG_DES : FRAG, side: p.d ? THREE.DoubleSide : THREE.FrontSide, extensions: { derivatives: true }, defines: R ? { RIG: R.NJ * 2 } : {},
        uniforms: comRig({
          uFibra: { value: M.fibra }, uClaro: { value: rgb(t.claro) }, uMeio: { value: rgb(t.meio) }, uEscuro: { value: rgb(t.escuro) }, uFio: { value: rgb(t.fio) },
          uTendao: { value: rgb(t.tendao || '#f8f2e4') }, uTendaoSombra: { value: rgb(t.tendaoSombra || '#7d6a58') }, uMarca: { value: rgb('#22b8b2') },
          uRisco: { value: t.risco }, uMarcado: { value: 0 }, uApagado: { value: 0 }
        }, 1)
      }), matE = mat;
      if (R) matE = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: mat.fragmentShader, side: mat.side, extensions: { derivatives: true }, defines: { RIG: R.NJ * 2 }, uniforms: comRig(Object.assign({}, mat.uniforms), -1) });   // mesmo material, juntas do outro lado
      var numero = 0, par = [1, -1].map(function (s) {
        var m = new THREE.Mesh(g, s > 0 ? mat : matE); if (R) m.frustumCulled = false; m.scale.set(s / M.escala, 1 / M.escala, 1 / M.escala); m.userData.id = p.id; m.matrixAutoUpdate = false; m.updateMatrix();
        corpo.add(m); malhas.push(m);
        var num = p.c === 'S' || p.c === 'P' ? malhas.length : malhas.length - (s < 0 ? 1 : 0); if (p.id === 'x-rosto' && pecas['x-pele'] && des) num = pecas['x-pele'].num; else porCor[num] = p.id; numero = num;   // o traço do rosto conta como pele: não ganha contorno próprio nem atrapalha o toque
        if (des) m.userData.trocas = [m.material, new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG_ID, side: mat.side, blending: THREE.NoBlending, defines: R ? { RIG: R.NJ * 2 } : {}, uniforms: comRig({
          uFibra: { value: 1 }, uId: { value: num }, uClasse: { value: { S: 30, P: 30, O: 20 }[p.c] || 10 }, uPerto: uPerto, uLonge: uLonge }, s) })];
        return m;
      });
      var peca = { id: p.id, camada: p.c, so: p.so || null, nome: p.nome || null, par: par, num: numero, mat: mat, matE: matE, geo: g };
      lista.push(peca); if (!pecas[p.id] || pecas[p.id].so) pecas[p.id] = peca;
    });

    /* contorno do traço 'desenho': pinta cada peça com o seu número numa imagem escondida e risca as divisas por cima da cena */
    var idT, cenaCon, camCon, conMat;
    if (des) {
      idT = new THREE.WebGLRenderTarget(4, 4, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); cenaCon = new THREE.Scene(); camCon = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      conMat = new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, fragmentShader: FRAG_CON, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
        uniforms: { tId: { value: idT.texture }, uPonto: { value: new THREE.Vector2(1, 1) }, uGrosso: { value: 1 }, uFaixa: { value: 24 }, uSalto: { value: 0.1 }, uApaga: { value: 0 } } });
      var q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), conMat); q.frustumCulled = false; cenaCon.add(q);
    }
    function pintar() {
      if (!des) { r.render(cena, cam); return; }
      var d = cam.position.distanceTo(ctl.target), tinha = chao.visible, i; uPerto.value = Math.max(0.5, d - 12); uLonge.value = uPerto.value + 24;
      conMat.uniforms.uSalto.value = Math.max(0.035, d * 0.0024);
      for (i = 0; i < malhas.length; i++) malhas[i].material = malhas[i].userData.trocas[1];
      chao.visible = false; r.setRenderTarget(idT); r.clear(); r.render(cena, cam); r.setRenderTarget(null);
      for (i = 0; i < malhas.length; i++) malhas[i].material = malhas[i].userData.trocas[0];
      chao.visible = tinha; r.render(cena, cam); r.autoClear = false; r.render(cenaCon, camCon); r.autoClear = true;
    }

    /* sombra no chão */
    var cs = document.createElement('canvas'); cs.width = cs.height = 128; var cx = cs.getContext('2d'), gr = cx.createRadialGradient(64, 64, 4, 64, 64, 64);
    gr.addColorStop(0, 'rgba(15,36,48,0.34)'); gr.addColorStop(0.5, 'rgba(15,36,48,0.13)'); gr.addColorStop(1, 'rgba(15,36,48,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 128, 128);
    var chao = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cs), transparent: true, depthWrite: false }));
    chao.rotation.x = -Math.PI / 2; chao.position.set(0, -8.29, 0.9); cena.add(chao);

    /* ---------- câmera ---------- */
    var ctl = new THREE.OrbitControls(cam, tela);
    ctl.enableDamping = true; ctl.dampingFactor = 0.12; ctl.rotateSpeed = 0.9; ctl.minPolarAngle = 0.25; ctl.maxPolarAngle = Math.PI - 0.45; ctl.screenSpacePanning = true;
    var TODO = { alvo: new THREE.Vector3(0, -0.05, 0.8), meiaAlt: 8.55, meiaLarg: 3.5 };
    var calmo = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var larg = 0, alt = 0, sujo = true, vivo = true, raf = 0, viagem = null, enquadre = TODO, mexeu = false;
    var estado = { camada: 'musculos', sel: null, so: false };

    function distancia(q) { var t = Math.tan(cam.fov * Math.PI / 360); return Math.max(q.meiaAlt / t, q.meiaLarg / (t * cam.aspect)) * 1.03; }
    function limites() { var d = distancia(TODO); ctl.minDistance = d * 0.1; ctl.maxDistance = d * 1.25; }
    function esfera() { return new THREE.Spherical().setFromVector3(cam.position.clone().sub(ctl.target)); }
    function por(alvo, d, az, pol) { ctl.target.copy(alvo); cam.position.setFromSpherical(new THREE.Spherical(d, pol, az)).add(alvo); cam.lookAt(alvo); }
    function viajar(alvo, d, az, pol) {
      var s = esfera(), da = az - s.theta; da = Math.atan2(Math.sin(da), Math.cos(da));
      if (calmo || !larg) { por(alvo, d, az, pol); sujar(); return; }
      viagem = { t: 0, a0: ctl.target.clone(), a1: alvo.clone(), d0: s.radius, d1: d, z0: s.theta, z1: s.theta + da, p0: s.phi, p1: pol }; sujar();
    }
    function sujar() { sujo = true; if (!raf && vivo) raf = requestAnimationFrame(quadro); }
    var antes = 0;
    function quadro(agora) {
      raf = 0; if (!vivo) return;
      var dt = antes ? Math.min(0.05, (agora - antes) / 1000) : 0.016; antes = agora; sujo = false;
      if (viagem) {
        var v = viagem; v.t = Math.min(1, v.t + dt / 0.65); var k = 1 - Math.pow(1 - v.t, 3);
        por(v.a0.clone().lerp(v.a1, k), v.d0 + (v.d1 - v.d0) * k, v.z0 + (v.z1 - v.z0) * k, v.p0 + (v.p1 - v.p0) * k);
        if (v.t >= 1) viagem = null; sujo = true;
      }
      if (viagemP) { var w = viagemP; w.t = Math.min(1, w.t + dt / w.s); vestir(w.t >= 1 ? w.b : R.mistura(w.a, w.b, w.t * w.t * (3 - 2 * w.t))); if (w.t >= 1) { viagemP = null; w.fim && w.fim(); } sujo = true; }
      ctl.update();
      chao.visible = cam.position.y > chao.position.y + 0.2;
      pintar();
      if (sujo) sujar(); else antes = 0;
    }
    ctl.addEventListener('change', function () { sujar(); });
    ctl.addEventListener('start', function () { viagem = null; mexeu = true; emitir('mexer', {}); });

    /* ---------- o que aparece ---------- */
    function aplicar() {
      var ver = CAMADAS[estado.camada], sel = estado.sel;
      lista.forEach(function (p) {
        var id = p.id, on = ver.indexOf(p.camada) >= 0 || id === sel;
        if (sel && estado.so) on = id === sel || p.camada === 'O';
        else if (p.so) on = on && estado.camada === 'profundos';
        p.par[0].visible = p.par[1].visible = on;
        p.mat.uniforms.uMarcado.value = id === sel && !(estado.so && p.camada !== 'O') ? 0.82 : 0;
        if (des) p.par.forEach(function (m) { var u = m.userData.trocas[1].uniforms.uClasse, b = u.value % 128; u.value = b + (id === sel ? 128 : 0); }); if (des) conMat.uniforms.uApaga.value = sel ? 1 : 0;
        p.mat.uniforms.uApagado.value = sel && id !== sel ? (estado.so ? 0.62 : 0.5) : 0;
      });
      sujar();
    }
    function caixaDe(id) {
      if (R) {
        var a = pecas[id].geo.attributes, n = a.position.count, mi = [1e9, 1e9, 1e9], ma = [-1e9, -1e9, -1e9];
        ['D', 'E'].forEach(function (l) { for (var i = 0; i < n; i += 3) { var q = R.pele(jun[l].value, a.aJun.array, a.aPeso.array, i, [a.position.array[i * 4] / M.escala, a.position.array[i * 4 + 1] / M.escala, a.position.array[i * 4 + 2] / M.escala]); if (l === 'E') q[0] = -q[0]; for (var e = 0; e < 3; e++) { mi[e] = Math.min(mi[e], q[e] / 100); ma[e] = Math.max(ma[e], q[e] / 100); } } });
        return { alvo: new THREE.Vector3((mi[0] + ma[0]) / 2, (mi[1] + ma[1]) / 2, (mi[2] + ma[2]) / 2), meiaAlt: Math.max((ma[1] - mi[1]) / 2 * 1.35, 1.3), meiaLarg: Math.max(ma[0] - mi[0], ma[2] - mi[2]) / 2 * 1.12 };
      }
      var b = pecas[id].geo.boundingBox, k = 0.01 / M.escala, c = new THREE.Vector3(), t = new THREE.Vector3();
      c.set(0, (b.min.y + b.max.y) / 2 * k, (b.min.z + b.max.z) / 2 * k); t.set(Math.max(-b.min.x, b.max.x) * k, (b.max.y - b.min.y) / 2 * k, (b.max.z - b.min.z) / 2 * k);
      return { alvo: c, meiaAlt: Math.max(t.y * 1.35, 1.3), meiaLarg: Math.max(t.x, t.z) * 1.12 };
    }
    function enquadrar(q, manter) { enquadre = q; mexeu = false; var s = esfera(); viajar(q.alvo, distancia(q), s.theta, manter ? s.phi : Math.PI / 2 - 0.03); }

    /* ---------- toque curto = escolher ---------- */
    var raio = new THREE.Raycaster(), p0 = null, dedos = 0;
    function escolher(x, y) {
      var b = tela.getBoundingClientRect();
      if (R && des) {   // com pose, o toque lê a imagem de números já desenhada: vale para o corpo dobrado
        var px = new Uint8Array(4); r.readRenderTargetPixels(idT, Math.floor((x - b.left) / b.width * idT.width), Math.floor((1 - (y - b.top) / b.height) * idT.height), 1, 1, px); return porCor[px[0]] || null;
      }
      raio.setFromCamera({ x: (x - b.left) / b.width * 2 - 1, y: 1 - (y - b.top) / b.height * 2 }, cam);
      var a = raio.intersectObjects(malhas.filter(function (m) { return m.visible; }), false);
      return a.length ? a[0].object.userData.id : null;
    }
    function desce(e) { dedos++; p0 = dedos === 1 ? { x: e.clientX, y: e.clientY, t: e.timeStamp } : null; }
    function sobe(e) {
      dedos = Math.max(0, dedos - 1);
      if (p0 && Math.hypot(e.clientX - p0.x, e.clientY - p0.y) < 8 && e.timeStamp - p0.t < 600) api.select(escolher(e.clientX, e.clientY));
      p0 = null;
    }
    function cancela() { dedos = 0; p0 = null; }
    tela.addEventListener('pointerdown', desce); window.addEventListener('pointerup', sobe); window.addEventListener('pointercancel', cancela);

    /* ---------- pose ---------- */
    var viagemP = null, PONTAS = R ? [[R.J.cabeca, [0, 822, 0]], [R.J.falanges, [-272, -118, 24]], [R.J.ponta, [-88, -812, 150]], [R.J.perna, [-70, -340, 50]], [R.J.pelve, [-60, 60, -150]]] : [];
    function moldura() {   // enquadra o corpo inteiro: só cresce quando a pose sai do quadro (braços ao alto, abertos)
      var alto = 8.5, lados = 3.5, frente = 3.5; ['D', 'E'].forEach(function (l) { var g = R.globais(atual, l); PONTAS.forEach(function (a) { var q = R.leva(g[a[0]], a[1]); alto = Math.max(alto, q[1] / 100 + 0.35); lados = Math.max(lados, Math.abs(q[0]) / 100 + 0.4); frente = Math.max(frente, Math.abs(q[2] / 100 - 0.8) + 0.4); }); });
      return { alvo: new THREE.Vector3(0, (alto - 8.6) / 2, 0.8), meiaAlt: (alto + 8.6) / 2, meiaLarg: Math.max(lados, frente) };
    }
    function vestir(e) {
      var foco = estado.so && estado.sel ? caixaDe(estado.sel).alvo : null; atual = e; R.duplos(e, 'D', jun.D.value); R.duplos(e, 'E', jun.E.value); TODO = moldura();
      if (foco && larg) { var d = caixaDe(estado.sel).alvo.sub(foco); ctl.target.add(d); cam.position.add(d); }        // isolado: a câmera acompanha o músculo
      else if (larg && !mexeu && !estado.so && !viagem) { var s = esfera(); enquadre = TODO; por(TODO.alvo, distancia(TODO), s.theta, s.phi); }
      if (larg) limites(); sujar();
    }
    if (R) {
      api.pose = function (e) { viagemP = null; vestir(e); return api; };                                              // já
      api.irPara = function (e, seg, fim) { if (calmo || !seg) { api.pose(e); fim && fim(); } else { viagemP = { a: atual, b: e, t: 0, s: seg, fim: fim }; sujar(); } return api; };   // com transição
      api.poseAtual = function () { return atual; };
    }

    api.ids = Object.keys(pecas);
    api.nome = function (id) { return pecas[id] ? pecas[id].nome : null; };
    api.camadaDe = function (id) { return pecas[id] ? pecas[id].camada : null; };
    api.estado = function () { return { camada: estado.camada, sel: estado.sel, so: estado.so }; };
    api.select = function (id) {
      if (id && !pecas[id]) id = null;
      var tinha = estado.so; estado.sel = id || null; if (!estado.sel) estado.so = false;
      aplicar(); if (tinha && !estado.so) enquadrar(TODO);
      emitir('select', { id: estado.sel, so: estado.so }); return api;
    };
    api.isolar = function (v) {
      estado.so = !!v && !!estado.sel; aplicar(); enquadrar(estado.so ? caixaDe(estado.sel) : TODO, estado.so);
      emitir('select', { id: estado.sel, so: estado.so }); return api;
    };
    api.setCamada = function (c) {
      if (!CAMADAS[c]) return api; estado.camada = c;
      if (estado.sel && CAMADAS[c].indexOf(pecas[estado.sel].camada) < 0) api.select(null); else aplicar();
      return api;
    };
    api.setVista = function (v) { var d = mexeu ? esfera().radius : distancia(enquadre); viajar(mexeu ? ctl.target.clone() : enquadre.alvo, d, AZIMUTE[v] || 0, Math.PI / 2 - 0.03); return api; };
    api.zoom = function (f) { var s = esfera(); mexeu = true; viajar(ctl.target.clone(), Math.min(ctl.maxDistance, Math.max(ctl.minDistance, s.radius / f)), s.theta, s.phi); return api; };
    api.enquadrar = function () { enquadrar(estado.so ? caixaDe(estado.sel) : TODO); return api; };
    api.olhar = function (az, pol, alvo, d) { viagem = null; mexeu = true; por(new THREE.Vector3().fromArray(alvo || [0, 0, 0]), d || distancia(TODO), az, pol || Math.PI / 2); sujar(); return api; };   // para as capturas de conferência
    api.resize = function () {
      var w = caixa.clientWidth, h = caixa.clientHeight; if (!w || !h) return api;
      var primeira = !larg, k = primeira ? 1 : esfera().radius / distancia(enquadre); larg = w; alt = h;
      r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); r.setSize(w, h, false); if (des) { var pr = r.getPixelRatio(); idT.setSize(Math.round(w * pr), Math.round(h * pr)); conMat.uniforms.uPonto.value.set(1 / Math.round(w * pr), 1 / Math.round(h * pr)); conMat.uniforms.uGrosso.value = Math.max(1, pr * 0.62); } cam.aspect = w / h; cam.updateProjectionMatrix(); limites();
      if (primeira) por(TODO.alvo, distancia(TODO), 0, Math.PI / 2 - 0.03);
      else { var s = esfera(); por(ctl.target.clone(), distancia(enquadre) * k, s.theta, s.phi); }
      sujar(); return api;
    };
    api.camera = function () { var s = esfera(); return { az: s.theta, pol: s.phi, d: s.radius }; };
    api.naTela = function (x, y, z) {   // ponto do corpo -> ponto da tela (usado pelos testes e para prender rótulos)
      var v = new THREE.Vector3(x, y, z == null ? 0.8 : z).project(cam), b = tela.getBoundingClientRect(); return { x: b.left + (v.x + 1) / 2 * b.width, y: b.top + (1 - v.y) / 2 * b.height };
    };
    api.visiveis = function () {   // quantos pontos da tela cada estrutura ocupa agora (teste: nenhum osso pode furar a pele numa pose)
      if (!des) return null; pintar(); var n = idT.width * idT.height * 4, a = new Uint8Array(n), o = {}, i; r.readRenderTargetPixels(idT, 0, 0, idT.width, idT.height, a);
      for (i = 0; i < n; i += 4) if (a[i]) o[porCor[a[i]]] = (o[porCor[a[i]]] || 0) + 1; return o;
    };
    api.medidas = function () { return { quadros: r.info.render.calls, triangulos: r.info.render.triangles }; };
    api.destroy = function () {
      vivo = false; if (raf) cancelAnimationFrame(raf); window.removeEventListener('pointerup', sobe); window.removeEventListener('pointercancel', cancela); obs && obs.disconnect();
      ctl.dispose(); lista.forEach(function (p) { p.geo.dispose(); p.mat.dispose(); p.matE.dispose(); }); if (des) { malhas.forEach(function (m) { m.userData.trocas[1].dispose(); }); idT.dispose(); conMat.dispose(); } r.dispose(); caixa.removeChild(tela); return api;
    };
    tela.addEventListener('webglcontextlost', function (e) { e.preventDefault(); }); tela.addEventListener('webglcontextrestored', sujar);
    var obs = window.ResizeObserver ? new ResizeObserver(function () { api.resize(); }) : null; if (obs) obs.observe(caixa);
    if (R) vestir(R.livre(R.neutra())); aplicar(); api.resize(); return api;
  }
  CA.Corpo3d = { create: create, suportado: suportado };
})();
