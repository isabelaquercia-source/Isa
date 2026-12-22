"""Nosso corpo 3D · ferramentas de malha e gravação no formato lido por js/corpo3d/corpo3d.js"""
import base64, json, os, numpy as np, scipy.sparse as sp
from embreex import rtcore_scene as rtcs
from embreex.mesh_construction import TriangleMesh
MM = 1.25; MEIO_Y = 699.0
def normais(v, f):
    n = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); o = np.zeros_like(v)
    for k in range(3): np.add.at(o, f[:, k], n)
    return o / np.maximum(np.linalg.norm(o, axis=1, keepdims=True), 1e-12), np.linalg.norm(n, axis=1) / 2
def media(f, n):
    A = sp.coo_matrix((np.ones(6 * len(f)), (np.r_[f.ravel(), f[:, [1, 2, 0]].ravel()], np.r_[f[:, [1, 2, 0]].ravel(), f.ravel()])), (n, n)).tocsr(); A.data[:] = 1
    return sp.diags(1 / np.maximum(np.asarray(A.sum(1)).ravel(), 1)) @ A
def alisa(v, f, vezes=10, l=.5, m=-.53, fixo=None):
    """Taubin: alisa sem encolher"""
    A = media(f, len(v)); v = v.copy()
    for i in range(vezes):
        for k in (l, m):
            d = k * (A @ v - v)
            if fixo is not None: d[fixo] *= [0, 1, 1]
            v += d
    return v
def recorta(P, s, ats):
    """divide os triângulos na linha s = 0; devolve (s < 0, s >= 0)"""
    f = P['f']; nov = {k: [P[k]] for k in ats}; nv = [len(P['v'])]; cache = {}; g = s >= 0; q = g[f].sum(1); L = [[f[q == 0]], [f[q == 3]]]
    def c(i, j):
        k = (i, j) if i < j else (j, i)
        if k not in cache:
            t = s[i] / (s[i] - s[j])
            for a in ats: nov[a].append((P[a][i] * (1 - t) + P[a][j] * t)[None])
            cache[k] = nv[0]; nv[0] += 1
        return cache[k]
    A, B = [], []
    for t in f[(q > 0) & (q < 3)]:
        gg = g[t]; k = 0 if gg[0] != gg[1] and gg[0] != gg[2] else 1 if gg[1] != gg[0] and gg[1] != gg[2] else 2
        a, b, d = t[k], t[(k + 1) % 3], t[(k + 2) % 3]; ab, ad = c(a, b), c(a, d); S, O = (B, A) if gg[k] else (A, B); S.append([a, ab, ad]); O += [[ab, b, d], [ab, d, ad]]
    tod = {k: np.concatenate(x) for k, x in nov.items()}; out = []
    for l, x in zip(L, (A, B)):
        F = np.concatenate(l + ([np.array(x)] if x else [])).astype(int); u, i = np.unique(F, return_inverse=True); out.append({**{k: tod[k][u] for k in ats}, 'f': i.reshape(-1, 3)})
    return out
def oclusao(alvos, contra, alcance, raios=36, sem=5):
    V, F, k = [], [], 0; rng = np.random.default_rng(sem)
    for p in contra:
        for s in (1, -1): V.append(p['v'] * [s, 1, 1]); F.append(p['f'] + k); k += len(p['v'])
    c = rtcs.EmbreeScene(); TriangleMesh(c, np.concatenate(V)[np.concatenate(F)].astype(np.float32))
    for p in alvos:
        v, n = p['v'], p['n']; m = len(v); d = rng.normal(size=(raios, 3)); d /= np.linalg.norm(d, axis=1, keepdims=True)
        D = n[:, None] + d[None] * .97; D /= np.linalg.norm(D, axis=2, keepdims=True)
        r = c.run(np.repeat(v + n * .7, raios, 0).astype(np.float32), D.reshape(-1, 3).astype(np.float32), dists=np.full(m * raios, alcance, np.float32), query='OCCLUDED')
        ao = 1 - (np.asarray(r).reshape(m, raios) >= 0).mean(1); A = media(p['f'], m)
        for _ in range(2): ao = .45 * ao + .55 * (A @ ao)
        p['ao'] = ao
def grava(pecas, saida, cab):
    """pecas: dict(id, c, v, f, n, fib (3, mm), ten, ao, nome?, so?) em unidades da prancha (X, y para baixo, z)"""
    blob, meta, off = [], [], [0]
    def por(a): b = a.tobytes(); b += b'\0' * (-len(b) % 4); blob.append(b); o = off[0]; off[0] += len(b); return o
    q = lambda x, k, t, a, b: np.clip(np.round(x * k), a, b).astype(t); gr = {}
    for p in pecas: gr.setdefault((p['id'], p['c'], p.get('so', '')), []).append(p)
    for (i, c, so), ps in sorted(gr.items(), key=lambda t: ('OCPSF'.index(t[0][1]), t[0][0])):
        lotes, k = [[]], 0
        for p in ps:
            if k and k + len(p['v']) > 65000: lotes.append([]); k = 0
            assert len(p['v']) < 65536, i
            lotes[-1].append(p); k += len(p['v'])
        for lo in lotes:
            V = np.concatenate([p['v'] for p in lo]); N = np.concatenate([p['n'] for p in lo]); ks = np.cumsum([0] + [len(p['v']) for p in lo]); F = np.concatenate([p['f'] + a for p, a in zip(lo, ks)])
            V = np.c_[-V[:, 0], MEIO_Y - V[:, 1], V[:, 2]] * MM; N = np.c_[-N[:, 0], -N[:, 1], N[:, 2]]
            fib = np.concatenate([p.get('fib', np.zeros_like(p['v'])) for p in lo]); X = np.c_[np.concatenate([p.get('ten', np.zeros(len(p['v']))) for p in lo]), np.concatenate([p['ao'] for p in lo])]
            m = dict(id=i, c=c, v=len(V), t=len(F), p=por(q(V, 25, '<i2', -32767, 32767)), f=por(q(fib, 16, '<i2', -32767, 32767)), i=por(F.astype('<u2')), n=por(q(N, 127, 'i1', -127, 127)), x=por(q(X, 255, 'u1', 0, 255)))
            if so: m['so'] = so
            if lo[0].get('nome'): m['nome'] = lo[0]['nome']
            if lo[0].get('d'): m['d'] = 1
            meta.append(m)
    open(saida, 'w', encoding='utf-8').write(cab + 'window.CinesiAtlas.corpo3dMalhas=' + json.dumps(dict(escala=25, fibra=16, pecas=meta), ensure_ascii=False, separators=(',', ':')) + ';\nwindow.CinesiAtlas.corpo3dMalhas.b64="' + base64.b64encode(b''.join(blob)).decode() + '";\n')
    print(len(meta), 'malhas;', sum(m['t'] for m in meta), 'triângulos (metade);', round(os.path.getsize(saida) / 1e6, 2), 'MB')
