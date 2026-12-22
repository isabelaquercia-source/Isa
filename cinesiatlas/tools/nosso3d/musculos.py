"""Nosso corpo 3D · músculos: cada contorno da NOSSA prancha vira uma peça com volume, assentada na superfície do corpo.

Frente da prancha -> metade da superfície que olha para a frente; costas -> a que olha para trás. Onde o mesmo músculo aparece nas
duas vistas e encosta na lateral, as duas metades são costuradas. O relevo é uma almofada (equação de Poisson na superfície): zero na
borda, cheia no meio; por isso os sulcos entre músculos vizinhos aparecem sozinhos. ALTO = quanto cada ventre salta (escolha nossa).
"""
import multiprocessing as mp, numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sla
from scipy import ndimage as ndi
from scipy.spatial import cKDTree
import fast_simplification as fs
from forma import une, dist, PX, Y1
import lateral as LT
import pacote as K

FORA = {'bainha-do-reto'}
ALTO = {'gluteo-maximo': 17, 'peitoral-maior': 13, 'deltoide': 14, 'gastrocnemio': 13, 'vasto-lateral': 11, 'vasto-medial': 13, 'reto-femoral': 11, 'biceps-braquial': 13, 'triceps-braquial': 11, 'latissimo-do-dorso': 8,
        'trapezio-descendente': 8, 'trapezio-transverso': 6, 'trapezio-ascendente': 5, 'obliquo-externo': 5, 'reto-do-abdome': 8, 'occipitofrontal': 2, 'serratil-anterior': 5, 'esternocleidomastoideo': 8, 'braquiorradial': 9,
        'biceps-femoral': 11, 'semitendineo': 10, 'semimembranaceo': 10, 'gluteo-medio': 9, 'tensor-da-fascia-lata': 8, 'sartorio': 6, 'tibial-anterior': 7, 'fibulares': 6, 'soleo': 7, 'musculos-tenares': 8, 'musculos-hipotenares': 6}
ALTO_F = {'aponeurose-epicranica': 1.2, 'fascia-toracolombar': 1.6, 'trato-iliotibial': 2.2, 'fascia-esternal': 1.2, 'tendao-calcaneo': 5, 'ligamento-da-patela': 4.5, 'fascia-plantar': 1}
AFUNDA = 4.5                 # a pele é o limite da prancha: a cama dos músculos desce isto para o ventre cheio voltar à silhueta

def amostra(m, X, y): return ndi.map_coordinates(m, [y * PX - .5, (300 - X) * PX - .5], order=1, mode='nearest')

def mapas(prancha, v, M):
    itens = [i for i in prancha['vistas'][v] if i['camada'] in ('musculos', 'conectivo') and i['id'] not in FORA]; itens.sort(key=lambda i: i['ordem'])
    lab = -np.ones(M.shape, int)
    for k, i in enumerate(itens): i['B'] = une(i['formas']); i['T'] = une(i['tendoes']); i['R'] = (i['B'] | i['T']); lab[i['R'] & M] = k
    # a faixa de pele da borda interna da prancha (lado de dentro do braço e da perna) pertence ao músculo mais perto dela
    yy, xx = np.mgrid[0:M.shape[0], 0:M.shape[1]] / PX; X = 300 - xx; pode = (yy > 215) & (yy < 1282) & ~((X > 165) & (yy > 690)) & ~((X < 150) & (yy > 1190))
    dn, ix = ndi.distance_transform_edt(lab < 0, return_indices=True); borda = ndi.distance_transform_edt(M) / PX
    faixa = (lab < 0) & (dn / PX < 13) & (borda < 9) & pode; ext = lab.copy(); ext[faixa] = lab[ix[0], ix[1]][faixa]
    for k, i in enumerate(itens):
        i['vis'] = ndi.binary_opening(ext == k, iterations=1); i['d'] = dist(i['R'] | i['vis']); i['dv'] = dist(i['vis']); i['dt'] = dist(i['T']) if i['tendoes'] else None
    return itens, dist(ext >= 0)

def mapas_lado(lista):
    itens = []; lab = -np.ones((Y1 * PX, 300 * PX), int)
    for k, (pid, c, ten) in enumerate(lista): R = une([[(z + 150, y) for z, y in c]]); lab[R] = k; itens.append(dict(id=pid, R=R, ten=ten, camada='conectivo' if pid in ALTO_F else 'musculos', fibras=LT.FIBRA.get(pid)))
    for k, i in enumerate(itens): i['d'] = dist(i['R']); i['dv'] = dist(lab == k)
    return itens, dist(lab >= 0)
def amostra_lado(m, z, y): return ndi.map_coordinates(m, [y * PX - .5, (z + 150) * PX - .5], order=1, mode='nearest')

def almofada(v, f, escondido, meio):
    """t = raiz(2u), u de Poisson na superfície; 0 na borda. Para uma faixa de meia-largura a, t vai de 0 a a num arco redondo"""
    n = len(v); a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]
    def cot(o, x, y): u, w = x - o, y - o; return np.clip(np.einsum('ij,ij->i', u, w) / np.maximum(np.linalg.norm(np.cross(u, w), axis=1), 1e-9), .02, 8) / 2
    I = np.r_[f[:, 1], f[:, 2], f[:, 0]]; J = np.r_[f[:, 2], f[:, 0], f[:, 1]]; W = np.r_[cot(a, b, c), cot(b, c, a), cot(c, a, b)]
    S = sp.coo_matrix((np.r_[W, W], (np.r_[I, J], np.r_[J, I])), (n, n)).tocsr(); ar = np.linalg.norm(np.cross(b - a, c - a), axis=1) / 6; m = np.zeros(n)
    for k in range(3): np.add.at(m, f[:, k], ar)
    e = np.sort(np.c_[I, J], 1); u, q = np.unique(e, axis=0, return_counts=True); u = u[q == 1]
    if meio: u = u[~((v[u[:, 0], 0] < .8) & (v[u[:, 1], 0] < .8))]
    fixo = np.zeros(n, bool); fixo[u.ravel()] = True; liv = ~fixo
    L = sp.diags(np.asarray(S.sum(1)).ravel() + m * escondido * .12) - S; r = np.zeros(n)
    if liv.any(): r[liv] = sla.spsolve(L[liv][:, liv].tocsc(), m[liv])
    return np.sqrt(2 * np.maximum(r, 0)), fixo

def risca(q, v, g, A, dentro, ar):
    """campo de direção das fibras (vetor 3D tangente à superfície): cada vista usa a fibra da sua prancha; sinais acertados na costura"""
    D = np.zeros((len(v), 3)); dono = -np.ones(len(v), int); feito = []
    for k, n_ in enumerate(q):
        i, s = n_['item'], n_['setor']; e = (n_['d'] < 1.5) & (dono < 0); F = i['fibras'] or ({'angle': 90} if s < 2 else {'dir': (0, 1)}); p = np.c_[300 - v[e, 0], v[e, 1]]
        if s < 2:
            u = (p - F['fan']) if 'fan' in F else np.tile([np.cos(np.deg2rad(F['angle'])), np.sin(np.deg2rad(F['angle']))], (e.sum(), 1)); d = np.c_[-u[:, 0], u[:, 1], np.zeros(len(u))]
        else:
            u = (np.c_[v[e, 2], v[e, 1]] - F['fan']) if 'fan' in F else np.tile(F['dir'], (e.sum(), 1)); d = np.c_[np.zeros(len(u)), u[:, 1], u[:, 0]]
        if i['id'] == 'trapezio-descendente' and s == 1: w = np.clip((v[e, 1] - 190) / 55, 0, 1); w = w * w * (3 - 2 * w); d = np.c_[.08 + w, 1 - .65 * w, 0 * w]     # desce pela nuca e abre para o acrômio
        d = d - g[e] * np.einsum('ij,ij->i', d, g[e])[:, None]; D[e] = d / np.maximum(np.linalg.norm(d, axis=1, keepdims=True), 1e-9); dono[e] = k
        m = ar[(dono[ar[:, 0]] == k) & (dono[ar[:, 1]] >= 0) & (dono[ar[:, 1]] != k)]; m2 = ar[(dono[ar[:, 1]] == k) & (dono[ar[:, 0]] >= 0) & (dono[ar[:, 0]] != k)][:, ::-1]; m = np.r_[m, m2]
        if len(m) and np.einsum('ij,ij->i', D[m[:, 0]], D[m[:, 1]]).sum() < 0: D[e] *= -1
    for _ in range(10): D = .3 * D + .7 * (A @ D); D -= g * np.einsum('ij,ij->i', D, g)[:, None]; D /= np.maximum(np.linalg.norm(D, axis=1, keepdims=True), 1e-9)
    return D

def penteia(P):
    """coordenadas da textura em mm (de través, 0, ao longo): gradiente mais próximo do campo de fibras"""
    v, f, n = len(P['v']), P['f'], P['n']; X = P['v'] * K.MM; a, b, c = X[f[:, 0]], X[f[:, 1]], X[f[:, 2]]; N = np.cross(b - a, c - a); dA = np.maximum(np.linalg.norm(N, axis=1), 1e-9); N /= dA[:, None]
    G = [np.cross(N, c - b) / dA[:, None], np.cross(N, a - c) / dA[:, None], np.cross(N, b - a) / dA[:, None]]; peso = dA / 2; d = P['dir'][f].sum(1); d /= np.maximum(np.linalg.norm(d, axis=1, keepdims=True), 1e-9); t = np.cross(N, d)
    I, J, W = [], [], []
    for i in range(3):
        for j in range(3): I.append(f[:, i]); J.append(f[:, j]); W.append(peso * np.einsum('ij,ij->i', G[i], G[j]))
    L = sp.coo_matrix((np.concatenate(W), (np.concatenate(I), np.concatenate(J))), (v, v)).tocsc() + sp.eye(v) * 1e-5; R = np.zeros((v, 2))
    for i in range(3): np.add.at(R[:, 0], f[:, i], peso * np.einsum('ij,ij->i', G[i], t)); np.add.at(R[:, 1], f[:, i], peso * np.einsum('ij,ij->i', G[i], d))
    s = sla.splu(L).solve(R); return np.c_[s[:, 0], np.zeros(v), s[:, 1]]

def reduz(p, alvo, ats):
    """reduz triângulos e traz os atributos e as normais da malha fina"""
    if len(p['f']) <= alvo: return p
    v, f = p['v'].astype('f4'), p['f'].astype('i4')
    for agg in (4, 7):
        if len(f) > alvo * 1.05: v, f = fs.simplify(v, f, target_count=int(alvo), agg=agg)
    v = v.astype(float); f = np.asarray(f); u, inv = np.unique(f, return_inverse=True); v, f = v[u], inv.reshape(-1, 3); n, _ = K.normais(v, f); q = {'v': v, 'f': f}
    d, j = cKDTree(p['v']).query(v, k=5); w = (np.einsum('ijk,ik->ij', p['n'][j], n) > .2) / (d + .15); w0 = 1 / (d + .15); w = np.where(w.sum(1, keepdims=True) > 0, w, w0); w /= w.sum(1, keepdims=True)
    for a in ats: x = p[a][j]; q[a] = (x * (w[..., None] if x.ndim == 3 else w)).sum(1)
    q['n'] /= np.maximum(np.linalg.norm(q['n'], axis=1, keepdims=True), 1e-9); return q

def faz(r): return UM(r)

def esculpe(prancha, corpo, dens=1.0):
    v, f = corpo; pele = [i for i in prancha['vistas']['anterior'] if i['camada'] == 'pele'][0]['formas']; M = une(pele); nv = len(v); X, y, z = v.T
    n, _ = K.normais(v, f); A = K.media(f, nv); g = n.copy()
    for _ in range(14): g = .4 * g + .6 * (A @ g)
    g /= np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-9)
    braco = LT.eh_braco(X, y) & (y > 240); lado = (g[:, 0] > 0) & (np.abs(g[:, 2]) < .68) & np.where(braco, (y < 692) & (g[:, 1] > -.75), ((y < 262) | (y > 355)) & (y < 1290))
    setor = np.where(lado, np.where(braco, 3, 2), np.where(g[:, 2] > 0, 0, 1))
    setor[(g[:, 0] < 0) & (np.abs(g[:, 2]) < .80) & (y > 1012) & (y < 1290)] = 4                    # face de dentro da perna
    nos, cob = [], np.full(nv, 50.0)
    for s, (itens, dc) in enumerate((mapas(prancha, 'anterior', M), mapas(prancha, 'posterior', M), mapas_lado(LT.CORPO), mapas_lado(LT.BRACO), mapas_lado(LT.DENTRO))):
        q = np.flatnonzero(setor == s); pega = (lambda m: amostra(m, X[q], y[q])) if s < 2 else (lambda m: amostra_lado(m, z[q], y[q])); cob[q] = pega(dc)
        for i in itens:
            d = np.full(nv, 4.0); dv = np.full(nv, 12.0); ten = np.zeros(nv); d[q] = np.clip(pega(i['d']), -4, 4); dv[q] = np.clip(pega(i['dv']), -4, 12)
            if s < 2 and i['dt'] is not None: ten[q] = np.clip(.5 - pega(i['dt']) / 1.6, 0, 1)
            if s > 1 and i['ten']: ten[q] = np.clip((y[q] - i['ten']) / 14 + .5, 0, 1)
            if (d < 0).sum() > 8: nos.append(dict(id=i['id'], d=d, dv=dv, ten=ten, setor=s, item=i, mus=i['camada'] == 'musculos'))
    cob = np.maximum(cob, np.where(y > 1284, np.clip((y - 1284) / 3, -9, 4), -99))          # no pé os tendões correm sobre a pele, sem rebaixo
    cob = np.maximum(cob, np.where((y > 255) & (y < 700), 2.4 - X, -99))
    # junta o mesmo músculo visto de lados diferentes quando as partes se encostam
    ar = np.unique(np.sort(np.r_[f[:, :2], f[:, 1:], f[:, ::2]], 1), axis=0); pai = list(range(len(nos)))
    def raiz(k):
        while pai[k] != k: k = pai[k]
        return k
    for a in range(len(nos)):
        for b in range(a):
            if nos[a]['id'] == nos[b]['id'] and nos[a]['setor'] != nos[b]['setor']:
                da, db = nos[a]['d'] < .5, nos[b]['d'] < .5
                if ((da[ar[:, 0]] & db[ar[:, 1]]) | (da[ar[:, 1]] & db[ar[:, 0]])).sum() > 5: pai[raiz(a)] = raiz(b)
    peso = np.clip(-cob / 6 + .5, 0, 1)
    for _ in range(14): peso = .4 * peso + .6 * (A @ peso)
    cama = v - g * (AFUNDA * peso)[:, None]; grupos = {r: [n_ for k, n_ in enumerate(nos) if raiz(k) == r] for r in sorted({raiz(k) for k in range(len(nos))})}
    global UM
    def UM(r):
        q = grupos[r]; pid = q[0]['id']; mus = q[0]['mus']; H = ALTO.get(pid, 8) if mus else ALTO_F.get(pid, 2)
        d = np.min([n_['d'] for n_ in q], 0); dv = np.min([n_['dv'] for n_ in q], 0); ten = np.max([n_['ten'] for n_ in q], 0)
        for _ in range(9): d = .5 * d + .5 * (A @ d); dv = .5 * dv + .5 * (A @ dv)
        ten = .6 * ten + .4 * (A @ ten)
        if mus: d = np.maximum(d, 1.9 - X)                                              # linha do meio sempre limpa (linha alba, sulco da coluna)
        D = risca(q, cama, g, A, d < 2, ar)
        if pid == 'reto-do-abdome':
            for y0 in (437, 497, 552): ten = np.maximum(ten, .85 * np.exp(-((y - y0 - 2.2 * np.sin(X * .3)) / 3.6) ** 2))        # as três interseções da nossa prancha
        if pid.startswith('trapezio'): ten = np.maximum(ten, np.clip(1.6 - 1.3 * np.hypot(X / 17, (y - 240) / 40), 0, 1) * (g[:, 2] < 0))   # losango tendíneo em C7
        ten = np.where((y > 1225) & ~braco, 1.0, ten)                                    # do tornozelo para baixo só passa tendão
        if pid == 'ligamento-da-patela' or not mus: ten = np.zeros(nv)
        perto = d < 6; F = f[perto[f].all(1)]; u, inv = np.unique(F, return_inverse=True); P = dict(v=cama[u], n=g[u], dv=dv[u], ten=ten[u], dir=D[u], f=inv.reshape(-1, 3)); P, _ = K.recorta(P, d[u] + 1e-6, ['v', 'n', 'dv', 'ten', 'dir'])
        if len(P['f']) < 30: return None
        gr = sp.coo_matrix((np.ones(2 * len(P['f'])), (P['f'][:, :2].T.ravel(), P['f'][:, 1:].T.ravel())), (len(P['v']),) * 2); comp = sp.csgraph.connected_components(gr, False)[1]; tam = np.bincount(comp[P['f'][:, 0]], minlength=comp.max() + 1); my = np.bincount(comp, P['v'][:, 1]) / np.bincount(comp); P['f'] = P['f'][tam[comp[P['f'][:, 0]]] > np.where(my > 1285, .2, .03)[comp[P['f'][:, 0]]] * tam.max() + 20]
        u, inv = np.unique(P['f'], return_inverse=True); P = {**{k: P[k][u] for k in ('v', 'n', 'dv', 'ten', 'dir')}, 'f': inv.reshape(-1, 3)}
        meio = (P['v'][:, 0] < .8).sum() > 4; esc = np.clip((P['dv'] - .3) / 1.2, 0, 1)
        t, bord = almofada(P['v'], P['f'], esc, meio); tt, _ = almofada(P['v'], P['f'], np.zeros(len(esc)), meio)
        B = H * np.tanh(t * .62 / H) + .05 * t; B *= 1 - (.85 if pid.startswith('trapezio') else .45) * P['ten']; sob = np.clip(P['dv'] / 7, 0, 1); sob = sob * sob * (3 - 2 * sob); cheio = H * np.tanh(tt * .62 / H)
        fora = B - sob * (2.2 + .5 * cheio); esp = np.clip(cheio * (1.25 if mus else .5) + np.minimum(tt * .2, 2), 0, None); esp[bord] = 0; fora[bord & (sob < .05)] = 0
        vf = P['v'] + P['n'] * fora[:, None]; vd = vf - P['n'] * esp[:, None]; m = len(vf); mapa = np.where(bord, np.arange(m), np.arange(m) + m)
        ff = np.r_[P['f'], mapa[P['f'][:, ::-1]]]; V = np.r_[vf, vd]; u, inv = np.unique(ff, return_inverse=True); ff = inv.reshape(-1, 3); V = V[u]; dup = lambda a: np.concatenate([a, a])[u]
        Q = dict(v=K.alisa(V, ff, 2, fixo=V[:, 0] < .8), f=ff, ten=dup(P['ten']), fib=dup(penteia(P)), livre=np.r_[(P['dv'] < 1).astype(float), np.zeros(m)][u]); Q['v'][V[:, 0] < .8, 0] = 0
        Q['n'], area = K.normais(Q['v'], ff); Q = reduz(Q, max(140, area.sum() * K.MM ** 2 / 100 * (6.5 if mus else 3.5) * dens), ['n', 'ten', 'fib', 'livre'])
        Q['fib'][:, 2] += (sum(map(ord, pid)) % 97) * 9 + r * 37.0; Q.update(id=pid, c='S' if mus else 'F'); return Q
    with mp.get_context('fork').Pool(4) as pool: pecas = [p for p in pool.map(faz, list(grupos), chunksize=1) if p]
    # a pele inteira continua por baixo (evita buraco nos sulcos); sob o músculo ela desce um pouco e fica escura
    baixo = np.clip(-cob / 3, 0, 1)
    for _ in range(3): baixo = .5 * baixo + .5 * (A @ baixo)
    P = dict(v=cama - g * (1.8 * baixo)[:, None], f=f, ten=np.clip(baixo * 1.6 - .5, 0, 1)); P['n'], _ = K.normais(P['v'], f); pl = reduz(P, 34000 * dens, ['n', 'ten']); pl.update(id='x-pele', c='C', nome='Pele', livre=np.ones(len(pl['v']))); pecas.append(pl)
    return pecas
