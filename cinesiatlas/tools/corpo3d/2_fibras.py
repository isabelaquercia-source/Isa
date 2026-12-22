"""CinesiAtlas · corpo 3D · passo 2: direção das fibras, tendões, sombra de contato e pacote final.

Uso:  python 2_fibras.py <pasta de trabalho> <saida.js>

PROVENIÊNCIA
  forma e posição .... observadas no BodyParts3D (malha de referência), reduzidas em triângulos
  lado esquerdo ...... espelho exato do direito (decisão do projeto: corpo simétrico)
  fibras ............. RECONSTRUÍDAS: campo calculado entre as duas pontas de cada peça (equação de Laplace na superfície)
  tendão (tom claro) . INFERIDO: onde a peça afina perto das pontas; não é medida de tecido
"""
import base64, glob, json, os, sys, numpy as np
import scipy.sparse as sp, scipy.sparse.linalg as sla
from scipy.spatial import cKDTree
from collections import deque
from embreex import rtcore_scene as rtcs
from embreex.mesh_construction import TriangleMesh

TRAB, SAIDA = sys.argv[1], sys.argv[2]
AQUI = os.path.dirname(os.path.abspath(__file__))
PECAS = json.load(open(os.path.join(AQUI, 'pecas.json'), encoding='utf-8'))
rng = np.random.default_rng(7)

pecas = []
for a in sorted(glob.glob(os.path.join(TRAB, '*.npz'))):
    z = np.load(a); pecas.append(dict(id=os.path.basename(a).split('__')[0], v=z['v'], f=z['f'].astype(int), n=z['n'], grupo=str(z['grupo']), nome=str(z['nome'])))
OSSO = {}
for p in pecas:
    if p['grupo'].startswith('ossos'): OSSO.setdefault(p['id'], []).append(np.vstack([p['v'], p['v'][p['f']].mean(1)]))
OSSO = {k: cKDTree(np.vstack(v)) for k, v in OSSO.items()}

# ---------- onde cada ponta da fibra se prende (só nos músculos largos ou em leque; os outros usam o eixo mais longo) ----------
def osso(*ids): return lambda v: np.min([OSSO[i].query(v)[0] for i in ids], axis=0)
def meio(lim=10): return lambda v: np.maximum(-v[:, 0] - lim, 0)
def eixo(k, s): return lambda v: (v[:, k] * s - (v[:, k] * s).min()) * 0.35     # 0 na ponta mínima do eixo escolhido
def menor(*fs): return lambda v: np.min([g(v) for g in fs], axis=0)
PONTAS = [
    ('clavicular part of right pectoralis', osso('clavicula'), osso('umero')), ('sternocostal part', meio(35), osso('umero')), ('abdominal part of right pectoralis', meio(60), osso('umero')),
    ('clavicular part of right deltoid', osso('clavicula'), osso('umero')), ('acromial part', osso('escapula'), eixo(2, 1)), ('spinal part', osso('escapula'), eixo(2, 1)),
    ('descending part of right trapezius', menor(meio(6), osso('cranio')), osso('clavicula', 'escapula')), ('transverse part of right trapezius', meio(6), osso('escapula')), ('ascending part of right trapezius', meio(6), osso('escapula')),
    ('latissimus', menor(meio(12), osso('osso-do-quadril')), osso('umero')), ('teres major', osso('escapula'), osso('umero')), ('teres minor', osso('escapula'), osso('umero')),
    ('right infraspinatus', lambda v: osso('escapula')(v) + np.maximum(-v[:, 0] - 95, 0), osso('umero')), ('right supraspinatus', eixo(0, -1), osso('umero')), ('right subscapularis', eixo(0, -1), osso('umero')),
    ('rhomboid', meio(8), osso('escapula')), ('right serratus anterior', eixo(1, 1), eixo(1, -1)), ('pectoralis minor', osso('costelas'), eixo(2, -1)),
    ('external oblique', lambda v: osso('costelas')(v) + np.maximum(1010 - v[:, 2], 0) * .3, meio(6)), ('internal oblique', lambda v: osso('osso-do-quadril')(v) + np.maximum(-v[:, 1] - 150, 0), lambda v: np.maximum(1130 - v[:, 2], 0) * .3),
    ('transversus abdominis', eixo(1, -1), meio(6)),
    ('gluteus maximus', lambda v: osso('osso-do-quadril', 'sacro')(v) + np.maximum(-v[:, 0] - 70, 0), lambda v: osso('femur')(v) + np.maximum(v[:, 2] - 800, 0) * .4), ('gluteus medius', lambda v: osso('osso-do-quadril')(v) + np.maximum(840 - v[:, 2], 0) * .5, osso('femur')), ('gluteus minimus', lambda v: osso('osso-do-quadril')(v) + np.maximum(840 - v[:, 2], 0) * .5, osso('femur')),
    ('adductor longus', osso('osso-do-quadril'), osso('femur')), ('adductor brevis', osso('osso-do-quadril'), osso('femur')), ('adductor magnus', osso('osso-do-quadril'), osso('femur')), ('pectineus', osso('osso-do-quadril'), osso('femur')),
    ('right temporalis', eixo(2, -1), osso('mandibula')), ('masseter', osso('cranio'), osso('mandibula')), ('frontalis', eixo(2, 1), eixo(2, -1)), ('occipitalis', eixo(2, 1), eixo(2, -1)),
]
SEM_FIBRA = ('orbicularis', 'aponeurosis', 'diaphragm', 'costal', 'intercostal', 'tooth', 'eyeball', 'ear', 'cartilage', 'trachea', 'gingiva', 'retinaculum', 'ligament')
RETAS = ('rectus abdominis', 'right frontalis', 'right occipitalis', 'right pyramidalis')      # fibras verticais: a textura usa a própria posição
# altura (z da fonte, mm) abaixo da qual a peça já é tendão, e faixa de passagem: anatomia de livro posta à mão sobre a malha
TENDAO_ABAIXO = {'right palmaris longus': (945, 30), 'right brachioradialis': (935, 30), 'right flexor carpi radialis': (930, 30), 'right rectus femoris': (462, 40), 'right tibialis anterior': (150, 30),
                 'right extensor digitorum longus': (110, 30), 'right extensor hallucis longus': (100, 30), 'right fibularis longus': (170, 35), 'right fibularis brevis': (95, 30), 'right fibularis tertius': (80, 25),
                 'right tibialis posterior': (95, 30), 'right flexor digitorum longus': (90, 30), 'right flexor hallucis longus': (75, 25), 'right plantaris': (405, 15), 'right semitendinosus': (480, 40), 'right gracilis': (440, 40)}
TENDAO_GRUPO = {'flexores-do-antebraco': (850, 28), 'extensores-do-antebraco': (846, 28)}
INTERSECOES = (1122, 1049, 972)    # as três interseções tendíneas do reto do abdome, na altura dos sulcos que a malha já tem
TENDAO_MENOS = {'reto-do-abdome': .5, 'peitoral-maior': .55, 'deltoide': .5, 'gluteo-maximo': .5, 'trapezio-transverso': .6, 'trapezio-descendente': .4, 'trapezio-ascendente': .5, 'esternocleidomastoideo': .6, 'serratil-anterior': .4, 'latissimo-do-dorso': .7}

def campo(p):
    """h = 0..1 de uma ponta à outra; (c, s) = volta em torno do músculo; t = tendão"""
    v, f = p['v'], p['f']; nv = len(v)
    h = np.zeros(nv); cs = np.tile([1.0, 0.0], (nv, 1)); ten = np.zeros(nv); R = np.ones(nv); comp_len = 100.0
    if any(k in p['nome'] for k in RETAS): return -v[:, 2], v[:, :2].copy(), ten, comp_len
    if any(k in p['nome'] for k in SEM_FIBRA): return h, cs, ten, comp_len
    ad = sp.coo_matrix((np.ones(3 * len(f)), (f.ravel(), f[:, [1, 2, 0]].ravel())), (nv, nv))
    _, lab = sp.csgraph.connected_components(ad, False)
    pontas = next(((a, b) for k, a, b in PONTAS if k in p['nome']), None)
    for c in np.unique(lab):
        idx = np.where(lab == c)[0]
        if len(idx) < 12: continue
        mp = -np.ones(nv, int); mp[idx] = np.arange(len(idx)); F = mp[f[lab[f[:, 0]] == c]]; V = v[idx]; m = len(idx)
        q = V - V.mean(0); ax = np.linalg.svd(q, full_matrices=False)[2][0]; e = q @ ax
        if ax[2] > 0: e = -e                                      # começa em cima
        L = np.ptp(e); comp_len = max(comp_len, L)
        if pontas:
            da, db = pontas[0](V), pontas[1](V)
            A = da <= max(np.quantile(da, .03), da.min() + 3.0); B = (db <= max(np.quantile(db, .03), db.min() + 3.0)) & ~A
        else: A = e < e.min() + .035 * L; B = e > e.max() - .035 * L
        if not A.any() or not B.any(): continue
        a, b, d = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]
        def cot(o, x, y): u, w = x - o, y - o; return np.clip(np.einsum('ij,ij->i', u, w) / np.maximum(np.linalg.norm(np.cross(u, w), axis=1), 1e-9), .03, 12)
        W = [(1, 2, cot(a, b, d)), (2, 0, cot(b, d, a)), (0, 1, cot(d, a, b))]
        I = np.concatenate([F[:, i] for i, _, _ in W] + [F[:, j] for _, j, _ in W]); J = np.concatenate([F[:, j] for _, j, _ in W] + [F[:, i] for i, _, _ in W]); K = np.concatenate([w for *_, w in W] * 2) / 2
        S = sp.coo_matrix((K, (I, J)), (m, m)).tocsr(); Lp = sp.diags(np.asarray(S.sum(1)).ravel()) - S
        hh = np.where(B, 1.0, 0.0); livre = ~(A | B); fx = ~livre
        if livre.any(): hh[livre] = sla.spsolve(Lp[livre][:, livre].tocsc(), -Lp[livre][:, fx] @ hh[fx])
        # função conjugada nas faces: anda de face em face somando o fluxo que passa pela aresta
        fluxo = float((S[A][:, ~A].multiply(1.0)).dot(hh[~A]).sum()) or 1.0
        ar = {}; viz = [[] for _ in F]
        for t, (i, j, k) in enumerate(F):
            for x, y in ((i, j), (j, k), (k, i)):
                o = ar.pop((y, x), None)
                if o is None: ar[(x, y)] = t
                else:
                    du = S[x, y] * (hh[y] - hh[x]); viz[t].append((o, du)); viz[o].append((t, -du))
        u = np.full(len(F), np.nan)
        for s0 in range(len(F)):
            if u[s0] == u[s0]: continue
            u[s0] = 0; fila = deque([s0])
            while fila:
                t = fila.popleft()
                for o, du in viz[t]:
                    if u[o] != u[o]: u[o] = u[t] + du; fila.append(o)
        z = np.exp(2j * np.pi * u / fluxo); ac = np.zeros(m, complex)
        for k in range(3): np.add.at(ac, F[:, k], z)
        ac /= np.maximum(np.abs(ac), 1e-9)
        # quanto a fibra está apertada: gradiente de h
        g = np.zeros((len(F), 3)); N = np.cross(b - a, d - a); A2 = np.maximum(np.linalg.norm(N, axis=1), 1e-9); Nn = N / A2[:, None]
        for i, (o, x, y) in enumerate(((0, b, d), (1, d, a), (2, a, b))): g += hh[F[:, o]][:, None] * np.cross(Nn, y - x) / A2[:, None]
        gm = np.linalg.norm(g, axis=1); gv = np.zeros(m); aw = np.zeros(m)
        for k in range(3): np.add.at(gv, F[:, k], gm * A2); np.add.at(aw, F[:, k], A2)
        gv /= aw; med = ~(A | B) & (hh > .06) & (hh < .94)
        ref = np.quantile(gv[med], .25) if med.sum() > 8 else np.median(gv)
        viz_v = sp.diags(1 / np.maximum(np.asarray((S > 0).sum(1)).ravel(), 1)) @ (S > 0).astype(float)
        r = np.log(np.maximum(gv / max(ref, 1e-9), 1e-3)); r[A | B] = np.nan_to_num(r[A | B].max() if (A | B).any() else 0)
        for _ in range(4): r = .4 * r + .6 * (viz_v @ r)
        ponta = np.clip((np.abs(e / max(np.abs(e).max(), 1e-6)) - .28) / .25, 0, 1) if not pontas else 1.0
        tt = np.clip((r - .62) / .6, 0, 1) * ponta
        for _ in range(2): tt = .5 * tt + .5 * (viz_v @ tt)
        linhas = np.clip((A2.sum() / 2) / max(L, 1), 12, 420)
        cs[idx] = np.c_[ac.real, ac.imag] * (linhas / (2 * np.pi))[..., None]   # raio em mm (volta média = área / comprimento)
        h[idx] = hh * L; ten[idx] = tt
    return h, cs, ten * TENDAO_MENOS.get(p['id'], 1.0), comp_len

def recorte(P, s):
    """corta os triângulos na linha s = 0 (s interpolado); devolve (lado s < 0, lado s >= 0)"""
    f = P['f']; attrs = ['v', 'n', 'h', 'cs', 'ten']; novos = {k: [P[k]] for k in attrs}; nv = [len(P['v'])]; cache = {}
    def corta(i, j):
        k = (min(i, j), max(i, j))
        if k not in cache:
            t = s[i] / (s[i] - s[j])
            for a in attrs: novos[a].append((P[a][i] * (1 - t) + P[a][j] * t)[None])
            cache[k] = nv[0]; nv[0] += 1
        return cache[k]
    lados = [[], []]
    for t in f:
        g = [int(s[i] >= 0) for i in t]
        if g[0] == g[1] == g[2]: lados[g[0]].append(list(t)); continue
        k = next(i for i in range(3) if g[i] != g[(i + 1) % 3] and g[i] != g[(i + 2) % 3])
        a, b, c = t[k], t[(k + 1) % 3], t[(k + 2) % 3]; ab, ac = corta(a, b), corta(a, c)
        lados[g[k]].append([a, ab, ac]); lados[1 - g[k]] += [[ab, b, c], [ab, c, ac]]
    todos = {k: np.concatenate(x) for k, x in novos.items()}; out = []
    for l in lados:
        F = np.array(l, int).reshape(-1, 3); u, inv = np.unique(F, return_inverse=True)
        out.append({**P, **{k: todos[k][u] for k in attrs}, 'f': inv.reshape(-1, 3)})
    return out

reto = next(p for p in pecas if p['id'] == 'reto-do-abdome')['v']                 # borda lateral do reto, medida na malha a cada 20 mm (com 5 mm de sobra por cima)
RETO_Z = np.arange(815, 1200, 20.0); RETO_X = np.array([reto[np.abs(reto[:, 2] - z) < 14][:, 0].min() + 5 for z in RETO_Z]); RETO_X = np.convolve(np.pad(RETO_X, 1, 'edge'), [.25, .5, .25], 'valid')
final = []
for p in pecas:
    if p['grupo'].startswith('ossos'): m = len(p['v']); p.update(h=np.zeros(m), cs=np.tile([1., 0.], (m, 1)), ten=np.zeros(m))
    else: p['h'], p['cs'], p['ten'], _ = campo(p)
    v = p['v']
    a_t = TENDAO_ABAIXO.get(p['nome']) or TENDAO_GRUPO.get(p['id'])
    if a_t: p['ten'] = np.maximum(p['ten'], np.clip((a_t[0] + a_t[1] - v[:, 2]) / a_t[1], 0, 1))
    if p['id'] == 'reto-do-abdome':
        for z0 in INTERSECOES: p['ten'] = np.maximum(p['ten'], .8 * np.exp(-((v[:, 2] - z0 - 5 * np.sin(v[:, 0] * .16)) / 5.5) ** 2) * (v[:, 1] < -140))
    if p['id'] == 'x-olhos':                                                   # íris: calota da frente (o modelo não separa a íris)
        c = (v.min(0) + v.max(0)) / 2; u = v - c; u /= np.linalg.norm(u, axis=1, keepdims=True); p['ten'] = np.clip((-u[:, 1] - .84) / .06, 0, 1)
    if p['nome'] == 'right rectus femoris':                                    # do alto da patela para baixo é o tendão que o app chama de ligamento da patela
        b, a = recorte(p, v[:, 2] - 470); b['id'] = 'ligamento-da-patela'; b['ten'] = np.ones(len(b['v'])); final += [a, b]; continue
    if p['id'] in ('obliquo-externo', 'obliquo-interno', 'transverso-do-abdome'):
        # a parte da frente, da borda do reto até a linha média, é aponeurose. A do externo entra como lâmina anterior da bainha do reto;
        # a do interno e a do transverso ficam numa peça à parte ('so': 'P'), que só aparece na camada profunda (no superficial cobririam o reto)
        borda = lambda z: np.interp(z, RETO_Z, RETO_X)
        a, b = recorte(p, np.where(v[:, 1] < -95, v[:, 0] - borda(v[:, 2]), -30.0))
        a['ten'] = np.clip(1 + (a['v'][:, 0] - borda(a['v'][:, 2])) / 16, 0, 1) * (a['v'][:, 1] < -95)
        if p['id'] == 'obliquo-externo': b['id'] = 'bainha-do-reto'
        else: b['ten'] = np.ones(len(b['v'])); b['so'] = 'P'
        final += [a, b]; continue
    if p['id'] == 'latissimo-do-dorso':
        lim = np.interp(v[:, 2], [890, 930, 980, 1040, 1100, 1140], [-92, -80, -58, -36, -14, 6])
        a, b = recorte(p, v[:, 0] - lim)
        a['ten'] = np.clip(1 + (a['v'][:, 0] - np.interp(a['v'][:, 2], [890, 930, 980, 1040, 1100, 1140], [-92, -80, -58, -36, -14, 6])) / 14, 0, 1) + a['ten'] * (a['v'][:, 2] > 1200)
        a['ten'] = np.clip(a['ten'], 0, 1); b['id'] = 'fascia-toracolombar'; final += [a, b]; continue
    final.append(p)

# ---------- camadas ----------
import re
reg = open(os.path.join(AQUI, '../../js/data/registry.js'), encoding='utf-8').read()
CAM = {'x-face': 'S', 'x-boca': 'S', 'x-temporal': 'S', 'x-masseter': 'S', 'x-hioideos': 'S', 'x-coracobraquial': 'S', 'x-semiespinais': 'P', 'x-serratil-posterior': 'P', 'x-supinador': 'P', 'x-pronador-quadrado': 'P', 'x-subclavio': 'P', 'x-mao': 'P', 'x-piramidal': 'P', 'x-plantar': 'P', 'x-linha-alba': 'F', 'x-dentes': 'O', 'x-retinaculo-dos-flexores': 'F', 'x-ligamento-inguinal': 'F', 'x-ligamento-plantar': 'F', 'x-olhos': 'S', 'x-cartilagens': 'C', 'x-gengiva': 'S'}
CORTADAS = ('obliquo-externo', 'obliquo-interno', 'transverso-do-abdome', 'bainha-do-reto', 'latissimo-do-dorso', 'fascia-toracolombar', 'reto-femoral', 'ligamento-da-patela')   # malha aberta: precisa das duas faces
for l in reg.split('\n'):
    m = re.search(r"E\('([a-z-]+)', '[^']*', (\w), '[^']*', (\w)", l)
    if m: CAM[m[1]] = 'F' if m[2] != 'M' else ('P' if m[3] == 'D' else 'S')
def camada(p): return 'O' if p['grupo'].startswith('ossos') else CAM.get(p['id'], '?')
faltam = {p['id'] for p in final if camada(p) == '?'}
if faltam: raise SystemExit('sem camada: ' + str(faltam))

# ---------- sombra de contato (oclusão), com o corpo espelhado inteiro na cena ----------
def cena(ps):
    V, F, k = [], [], 0
    for p in ps:
        for s in (1, -1): V.append(p['v'] * [s, 1, 1]); F.append(p['f'] + k); k += len(p['v'])
    c = rtcs.EmbreeScene(); TriangleMesh(c, np.concatenate(V)[np.concatenate(F)].astype(np.float32)); return c
def oclusao(ps, contra, dist, raios=40):
    c = cena(contra)
    for p in ps:
        v, n = p['v'], p['n']; m = len(v)
        d = rng.normal(size=(raios, 3)); d /= np.linalg.norm(d, axis=1, keepdims=True)
        D = n[:, None] + d[None] * .98; D /= np.linalg.norm(D, axis=2, keepdims=True)
        O = np.repeat(v + n * .8, raios, 0).astype(np.float32)
        r = c.run(O, D.reshape(-1, 3).astype(np.float32), dists=np.full(m * raios, dist, np.float32), query='OCCLUDED')
        ao = 1 - (np.asarray(r).reshape(m, raios) >= 0).mean(1)
        A = sp.coo_matrix((np.ones(3 * len(p['f'])), (p['f'].ravel(), p['f'][:, [1, 2, 0]].ravel())), (m, m)).tocsr(); A = A + A.T; A = sp.diags(1 / np.maximum(np.asarray(A.sum(1)).ravel(), 1)) @ A
        for _ in range(2): ao = .45 * ao + .55 * (A @ ao)                       # tira os pontinhos escuros de vértices presos entre duas lâminas
        p['ao'] = ao
G = {k: [p for p in final if camada(p) == k] for k in 'SPFOC'}
opacos = [p for p in final if p['id'] != 'bainha-do-reto' and 'so' not in p]
oclusao(G['S'] + G['F'] + G['C'], opacos, 70); oclusao(G['P'], G['P'] + G['O'], 45); oclusao(G['O'], G['O'], 60)

# ---------- pacote ----------
blob, meta, off = [], [], 0
def por(a):
    global off
    b = a.tobytes(); b += b'\0' * (-len(b) % 4); blob.append(b); o = off; off += len(b); return o
ids = {}
for p in final: ids.setdefault((p['id'], p.get('so', '')), []).append(p)
ordem = {'O': 0, 'C': 1, 'P': 2, 'S': 3, 'F': 4}; q = lambda x, k, t, a, b: np.clip(np.round(x * k), a, b).astype(t)
for (i, so), ps in sorted(ids.items(), key=lambda t: (ordem[camada(t[1][0])], t[0])):
    k = 0; V, N, C, X, F = [], [], [], [], []
    for p in ps:
        z = sum(map(ord, p['nome'])) % 97 * 9.0          # deslocamento da textura: cada peça tem o seu desenho de fibra
        V.append(p['v'] * [1, 1, 1] - [0, 0, 820]); N.append(p['n']); C.append(np.c_[p['cs'], p['h'] + z]); X.append(np.c_[p['ten'], p['ao'] ** 1.0]); F.append(p['f'] + k); k += len(p['v'])
    V, N, C, X, F = map(np.concatenate, (V, N, C, X, F))
    assert k < 65536
    # do sistema da fonte (z para cima, y para trás) para o da página (y para cima, z para a frente)
    V = np.c_[V[:, 0], V[:, 2], -V[:, 1]]; N = np.c_[N[:, 0], N[:, 2], -N[:, 1]]
    m = dict(id=i, c=camada(ps[0]), v=k, t=len(F), p=por(q(V, 25, '<i2', -32767, 32767)), f=por(q(C, 16, '<i2', -32767, 32767)), i=por(F.astype('<u2')), n=por(q(N, 127, 'i1', -127, 127)), x=por(q(X, 255, 'u1', 0, 255)))
    if i in PECAS['nomes']: m['nome'] = PECAS['nomes'][i]
    if i in CORTADAS: m['d'] = 1
    if so: m['so'] = so
    meta.append(m)
dados = b''.join(blob)
cab = '/* CinesiAtlas · corpo 3D: malhas geradas por tools/corpo3d (não editar à mão).\n   Derivado de "BodyParts3D, (c) The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan".\n   Alterações: metade direita, triângulos reduzidos, fibras e tendões calculados, sombras de contato. Este arquivo segue a mesma licença (CC BY-SA 2.1 JP). */\n'
open(SAIDA, 'w', encoding='utf-8').write(cab + 'window.CinesiAtlas.corpo3dMalhas=' + json.dumps(dict(escala=25, fibra=16, pecas=meta), ensure_ascii=False, separators=(',', ':')) + ';\nwindow.CinesiAtlas.corpo3dMalhas.b64="' + base64.b64encode(dados).decode() + '";\n')
print(len(meta), 'peças;', sum(m['v'] for m in meta), 'vértices;', sum(m['t'] for m in meta), 'triângulos (metade);', round(os.path.getsize(SAIDA) / 1e6, 2), 'MB')
