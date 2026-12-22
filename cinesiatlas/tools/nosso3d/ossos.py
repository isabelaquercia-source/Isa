"""Nosso corpo 3D · esqueleto. Contorno de frente: a nossa prancha. Profundidade (z) e peças que a prancha não mostra: escolhas nossas,
com anatomia de livro como guia (reconstrução esquemática). Unidades da prancha (1 = 1,25 mm); X = distância do meio, y para baixo, z para a frente."""
import multiprocessing as mp, numpy as np
from scipy import ndimage as ndi
from scipy.interpolate import RBFInterpolator, PchipInterpolator
from skimage.measure import marching_cubes
from forma import une, dist, poisson, PX
import pacote as K
I = np.interp
# ---------- formas básicas: campo negativo dentro ----------
def elip(p, c, r): q = (p - np.array(c, float)) / np.array(r, float); a = np.linalg.norm(q, axis=-1); b = np.linalg.norm(q / np.array(r, float), axis=-1); return a * (a - 1) / np.maximum(b, 1e-6)
def curva3(P, m=8):
    P = np.array(P, float); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P[:, :3], axis=0), axis=1))]; return PchipInterpolator(t, P)(np.linspace(0, t[-1], m * (len(P) - 1) + 1)) if len(P) > 2 else P
def tubo(p, P, chato=(1, 1, 1), m=6):
    """P: linhas (X, y, z, raio); chato > 1 afina naquele eixo"""
    C = curva3(P, m); s = np.array(chato, float); o = np.full(p.shape[:-1], 1e9)
    for a, b in zip(C[:-1], C[1:]):
        A, B = a[:3] * s, b[:3] * s; d = B - A; q = p * s - A; t = np.clip((q @ d) / max(d @ d, 1e-9), 0, 1); o = np.minimum(o, np.linalg.norm(q - t[..., None] * d, axis=-1) - (a[3] + t * (b[3] - a[3])))
    return o
def junta(k, *f):
    o = f[0]
    for g in f[1:]: h = np.maximum(k - np.abs(o - g), 0) / k; o = np.minimum(o, g) - h * h * k / 4
    return o
def tira(k, a, b): return -junta(k, -a, b)
def malha(fn, lo, hi, passo, alis=2):
    ax = [np.arange(a, b + passo, passo) for a, b in zip(lo, hi)]; p = np.stack(np.meshgrid(*ax, indexing='ij'), -1); F = ndi.gaussian_filter(fn(p), .5)
    v, f, *_ = marching_cubes(-F, 0); v = v * passo + np.array(lo); f = f.astype(int); n, _ = K.normais(v, f); g = np.stack(np.gradient(F), -1); i = np.clip(np.round((v - lo) / passo).astype(int), 0, np.array(F.shape) - 1)
    if (n * g[i[:, 0], i[:, 1], i[:, 2]]).sum() < 0: f = f[:, ::-1]
    return dict(v=K.alisa(v, f, alis) if alis else v, f=f)
def infla(forma, zc, k=1.0, teto=99, mais=None, furo=None, passo=1.5, dz=60):
    """contorno da prancha -> osso com seção redonda (faixa de meia-largura a vira círculo de raio a); teto = espessura máxima"""
    M = une([forma]); x = 300 - np.array(forma)[:, 0]; y = np.array(forma)[:, 1]; lo = [x.min() - 5, y.min() - 5]; hi = [x.max() + 5, y.max() + 5]
    sub = M[::PX, ::PX]; h = np.zeros(sub.shape); y0, y1 = max(int(lo[1]), 0), int(hi[1]) + 1; h[y0:y1] = poisson(sub[y0:y1]); fora = np.maximum(dist(M), 0)[::PX, ::PX]; T = np.sqrt(2 * np.maximum(h, 0)); T = teto * np.tanh(T / teto); H = ndi.gaussian_filter(np.where(sub, T * T, -fora * (fora + 10)), .7)
    zm = zc(np.array([[(lo[0] + hi[0]) / 2, a] for a in np.linspace(*[lo[1], hi[1]], 9)] + [[a, (lo[1] + hi[1]) / 2] for a in np.linspace(lo[0], hi[0], 9)])); lz, hz = zm.min() - dz, zm.max() + dz
    def fn(p):
        q = p[:, :, 0, :2]; Z = zc(q.reshape(-1, 2)).reshape(q.shape[:2])[..., None]; t2 = ndi.map_coordinates(H, [q[..., 1] - .25, 299.5 - q[..., 0]], order=1, mode='nearest')[..., None]; d = np.abs(p[..., 2] - Z) / k; F = (d * d - t2) / (2 * np.maximum(np.maximum(d, np.sqrt(np.maximum(t2, 0))), 2.5))
        if mais: F = mais(p, F)
        return F
    if mais is None: r = k * min(teto, T.max()) + 6; lz, hz = zm.min() - r, zm.max() + r
    return malha(fn, [lo[0], lo[1], lz], [hi[0], hi[1], hz], passo)
emy = lambda ys, zs: (lambda q: I(q[:, 1], ys, zs))
emx = lambda xs, zs: (lambda q: I(q[:, 0], xs, zs))
def leque(pts): r = RBFInterpolator(np.array([a[:2] for a in pts], float), np.array([a[2] for a in pts], float), kernel='thin_plate_spline', smoothing=2.0); return lambda q: r(np.asarray(q, float))
def varre(P, a, b, fora, m=10, lados=10):
    """fita de seção elíptica ao longo de P (costelas): a = meia altura, b = meia espessura; fora(p) = direção para fora do tórax"""
    P = np.array(P, float); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; C = PchipInterpolator(t, P)(np.linspace(0, t[-1], m * (len(P) - 1) + 1)); C[1:-1] = (C[:-2] + 2 * C[1:-1] + C[2:]) / 4; T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True)
    N = fora(C); N -= T * (N * T).sum(1)[:, None]; N /= np.linalg.norm(N, axis=1, keepdims=True); B = np.cross(T, N); o = np.linspace(0, 2 * np.pi, lados, endpoint=False); s = np.linspace(0, 1, len(C)); g = np.minimum(1, np.sqrt(np.clip(np.minimum(s, 1 - s) * len(C) / 2.2, .02, 1)))
    V = C[:, None] + (N[:, None] * (np.cos(o)[None, :, None] * b) + B[:, None] * (np.sin(o)[None, :, None] * a)) * g[:, None, None]; n = len(C); V = np.concatenate([V.reshape(-1, 3), C[:1], C[-1:]]); F = []
    for i in range(n - 1):
        for j in range(lados): p, q = i * lados + j, i * lados + (j + 1) % lados; F += [[p, q, p + lados], [q, q + lados, p + lados]]
    for j in range(lados): F += [[n * lados, (j + 1) % lados, j], [n * lados + 1, (n - 1) * lados + j, (n - 1) * lados + (j + 1) % lados]]
    F = np.array(F); a_, b_, c_ = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]
    if np.einsum('ij,ij->i', a_ - C.mean(0), np.cross(b_ - C.mean(0), c_ - C.mean(0))).sum() < 0: F = F[:, ::-1]
    return dict(v=V, f=F)
def cola(ps):
    k = np.cumsum([0] + [len(p['v']) for p in ps]); return dict(v=np.concatenate([p['v'] for p in ps]), f=np.concatenate([p['f'] + a for p, a in zip(ps, k)]), ten=np.concatenate([p.get('ten', np.zeros(len(p['v']))) for p in ps]))
def cart(p, x=1.0): p['ten'] = np.full(len(p['v']), x); return p
# ---------- eixo ----------
ESP_Y = [160, 180, 205, 236, 262, 300, 345, 400, 460, 500, 540, 584, 602]; ESP_Z = [-8, -5, -4, -12, -24, -36, -43, -40, -28, -18, -12, -18, -28]
NIVEL = np.r_[np.linspace(174, 236, 7), np.linspace(250, 455, 12), np.linspace(479, 581, 5)]
ZF = lambda y: I(y, [255, 300, 340, 420, 500, 530], [20, 32, 39, 44, 42, 38]); ZB = lambda y: I(y, [236, 262, 300, 350, 420, 480, 530], [-40, -52, -62, -68, -64, -55, -44])
def vertebra(k):
    y = NIVEL[k]; z = I(y, ESP_Y, ESP_Z); inc = np.arctan(I(y + 6, ESP_Y, ESP_Z) - I(y - 6, ESP_Y, ESP_Z)) / 12 if False else (I(y + 8, ESP_Y, ESP_Z) - I(y - 8, ESP_Y, ESP_Z)) / 16; pit = np.gradient(NIVEL)[k]; h = pit * .37; cer, lom = k < 7, k > 18; s = (k - 7) / 11 if not cer and not lom else 0
    rx, rz = (11.5, 8) if cer else (18.5, 14) if lom else (11 + 5 * s, 10.5 + 3 * s); tx, tz, ty = (21, -7, 1) if cer else (34, -14, 0) if lom else (27 - 8 * s, -25 + 3 * s, -3); el, eh, er = ((11 + (7 if k == 6 else 3 if k == 1 else 0)), 3, 2.6) if cer else (15, 4, 3) if lom else (20 - 2 * s, 17 - 9 * s, 2.6); can = 7
    def fn(p):
        q = p - np.array([0, y, z]); q = q.copy(); q[..., 1] -= 0; q[..., 2] -= q[..., 1] * inc
        ra = np.hypot(q[..., 0] / rx, q[..., 2] / rz); corpo = np.maximum((ra - 1 + .10 * (1 - np.clip(np.abs(q[..., 1]) / h, 0, 1) ** 2)) * min(rx, rz), np.abs(q[..., 1]) - h)
        zl = -rz - can * 1.7; ped = tubo(q, [(rx * .55, -h * .3, -rz * .6, 3), (rx * .72, -h * .1, -rz - can * .8, 3), (3, h * .3, zl, 3)], m=3); tra = tubo(q, [(rx * .7, -h * .1, -rz - can * .7 if not cer else -3, 3), (tx * .75, ty, (tz + (-rz - can * .7)) / 2 if not cer else tz, 2.6), (tx, ty, tz if not lom else tz - 6, 3)], m=3)
        esp = tubo(q, [(0, h * .3, zl, er + .4), (0, h * .3 + eh * .55, zl - el * .6, er), (0, h * .3 + eh, zl - el, er * 1.1)], (1.5, .62 if lom else .85, 1), m=3); fac = junta(3, elip(q, (rx * .75, -pit * .38, -rz - can * .9), (4, 4.6, 4)), elip(q, (rx * .75, pit * .38, -rz - can * .9), (4, 4.6, 4)))
        r = junta(4, junta(3, ped, tra), esp, fac); return junta(2.5, corpo, r) if k > 0 else junta(3, tubo(q, [(0, 0, 4, 3), (12, 0, 0, 4), (19, 0, -6, 4.4), (12, 0, -20, 3), (0, 0, -24, 3)], m=4), elip(q, (0, 1, -1), (4, 9, 4)))
    v = malha(fn, [-4, y - pit * .9 - 3, z - rz - 46], [tx + 7, y + pit * .9 + eh + 5, z + rz + 6], 1.25, 1); out = [v]
    if k > 1:                                                                  # disco entre este corpo e o de cima
        ya = NIVEL[k - 1]; ym = (y + ya) / 2; zm = I(ym, ESP_Y, ESP_Z); e = (y - ya) * .16
        out.append(cart(malha(lambda p: np.maximum((np.hypot(p[..., 0] / (rx * .97), (p[..., 2] - zm - (p[..., 1] - ym) * inc) / (rz * .97)) - 1) * rz, np.abs(p[..., 1] - ym) - e), [-4, ym - e - 3, zm - rz - 4], [rx + 4, ym + e + 3, zm + rz + 4], 1.3, 1), .8))
    return cola(out)
def cranio():
    def fn(p):
        vau = junta(9, elip(p, (0, 101, -5), (51, 51, 63)), elip(p, (0, 128, -20), (47, 36, 50))); face = junta(8, elip(p, (0, 140, 36), (37, 30, 28)), elip(p, (0, 164, 42), (24, 14, 22)))
        o = junta(10, vau, face); o = tira(6, o, elip(p, (55, 137, 22), (15, 21, 18))); o = junta(6, o, elip(p, (45, 163, -15), (7, 13, 9)), elip(p, (36, 151, 40), (11, 9, 12)), tubo(p, [(3, 121, 60, 4.5), (20, 117.5, 60, 4.6), (37, 124, 47, 4.4), (40, 138, 41, 4), (37, 149, 42, 4)], m=4))
        o = junta(4, o, tubo(p, [(39, 150, 36, 4.4), (50, 149, 17, 3.2), (51.5, 147, -4, 3.4)], (1, .8, 1), m=4), tubo(p, [(0, 122, 60, 5), (0, 143, 70, 3.6)], m=2))
        o = tira(3, o, elip(p, (20.5, 134, 58), (13.5, 12, 22))); o = tira(2.5, o, junta(4, elip(p, (4.5, 157, 66), (6.5, 8, 16)), elip(p, (0, 149, 68), (5, 9, 12)))); o = tira(3, o, elip(p, (0, 185, 24), (15, 13, 26))); return tira(3, o, elip(p, (49, 153, -10), (5, 3.4, 3.4)))
    ps = [malha(fn, [-4, 44, -78], [60, 186, 78], 1.4, 2)]; return cola(ps + dentes(171, 181))
def dentes(a, b, r=21.5, fundo=30, frente=60.5):
    out = []
    for i in range(7):
        o = np.array([.13, .40, .66, .90, 1.12, 1.31, 1.47])[i]; x, z = r * np.sin(o) ** .9, fundo + (frente - fundo) * np.cos(o) ** .75; w = [3, 2.7, 3, 3, 3.1, 4, 4][i]
        out.append(malha(lambda p: junta(1.2, elip(p, (x, (a + b) / 2, z), (w * .92, (b - a) / 2, 2.6 if i < 3 else 3.6))), [x - w - 2, a - 2, z - 6], [x + w + 2, b + 2, z + 6], .9, 1))
    return out
def mandibula():
    def fn(p):
        c = junta(5, tubo(p, [(0, 199, 53, 6.4), (13, 199, 50, 6.2), (29, 193.5, 33, 6), (42, 185, 11, 5.6), (45, 178, 1, 5)], (1.2, .82, 1.2), m=5), tubo(p, [(0, 191.5, 54, 3.6), (14, 191, 49, 3.6), (22, 189, 35, 3.8), (32, 185, 20, 3.6)], m=4), elip(p, (0, 201, 55), (9, 4.5, 4)))
        return junta(5, c, tubo(p, [(43.5, 184, 5, 7), (45.5, 168, 1, 6.4), (47, 153, -5, 3.6)], (1.8, 1, .8), m=4), tubo(p, [(43, 176, 10, 5), (43.5, 158, 13, 2.6)], (1.6, 1, .8), m=3), elip(p, (46.5, 152, -6), (5.5, 3.4, 3.4)))
    r = cola([malha(fn, [-4, 144, -16], [56, 212, 72], 1.3, 2)] + dentes(184, 193, 20, 29, 60)); b = np.clip((r['v'][:, 1] - 165) / 20, 0, 1); r['v'] -= np.c_[r['v'][:, 0] * .07 * b, 2.6 * b, 3.2 * b]; return r
def costelas(k):
    W = [49, 66, 81, 91, 98, 101, 103, 102, 100, 97, 83, 51][k]; yb = [290, 309, 334, 361, 388, 415, 444, 470, 496, 510, 501, 486][k]; y = NIVEL[7 + k] - 4; z = I(y, ESP_Y, ESP_Z); D = yb - y - 4; ys = [281, 302, 321, 340, 359, 378, 396, 0, 0, 0, 0, 0][k]; fr = [.80, .74, .72, .72, .72, .74, .77, .80, .83, .88, 1, 1][k]; meio = -12
    P = [(9, y, z - 10), (24, y - 1, max(z - 26, ZB(y) + 5)), (.62 * W, y + .16 * D, ZB(y + .16 * D) + 5), (.93 * W, y + .42 * D, -40), (W, y + .60 * D, meio)]
    if k < 10: P += [(.95 * W, y + .82 * D, ZF(y + .8 * D) * .52), (fr * W, y + D, ZF(y + D) * .86)]
    elif k == 10: P[-1] = (W, y + .8 * D, -24)
    else: P = P[:3] + [(W, y + D * .75, -50)]
    fora = lambda C: np.c_[C[:, 0] / 90 ** 2 * 90, np.zeros(len(C)), (C[:, 2] - meio) / 58 ** 2 * 70]; out = [varre(P, 4.7 if k else 5.5, 2.3, fora)]
    if k < 7: e = np.array(P[-1]); out.append(cart(varre([e - (np.array(P[-1]) - P[-2]) * .06, (e[0] * .72 + 4, max(e[1], ys) + (2 if k > 3 else 0), ZF(e[1]) * .97), (e[0] * .38 + 8, (e[1] + ys) / 2, ZF(ys) + 1), (13, ys, ZF(ys) + 2)], 4.4, 2.3, fora)))
    elif k < 10: e = np.array(P[-1]); yi = [404, 430, 458][k - 7]; xi = [34, 47, 60][k - 7]; out.append(cart(varre([e - (np.array(P[-1]) - P[-2]) * .06, (e[0] * .84, e[1] - 4, ZF(e[1]) * .95), (xi, yi, ZF(yi) - 1)], 4, 2.2, fora)))
    return cola(out)
def sacro(forma):
    zc = emy([595, 620, 645, 670, 692], [-34, -47, -54, -53, -46]); return infla(forma, zc, 1, 11, lambda p, F: tira(2, junta(4, F, tubo(p, [(0, 604, -46, 3), (0, 640, -64, 3), (0, 664, -62, 2)], m=3)), junta(1, *[elip(p, (13 - j * 1.6, 612 + j * 13, -34 - [2, 10, 13, 12][j] + 9), (3.2, 3, 6)) for j in range(4)])))
def quadril(forma):
    zc = leque([(32, 600, -50), (36, 622, -52), (34, 575, -44), (60, 558, -26), (84, 575, 2), (95, 600, 22), (84, 622, 32), (77, 647, 22), (60, 610, -20), (70, 590, -10), (62, 671, -3), (78, 668, -4), (56, 655, -10), (40, 660, -12), (30, 678, 16), (16, 690, 30), (4, 698, 29), (6, 715, 23), (20, 722, 8), (36, 728, -20), (46, 722, -30), (52, 700, -22)])
    def mais(p, F):
        o = junta(7, F, elip(p, (64, 671, -4), (19, 19, 17)), tubo(p, [(50, 695, -20, 8), (45, 718, -30, 9.5)], m=2), tubo(p, [(36, 577, -46, 3.5), (58, 560, -26, 4), (82, 573, 0, 4.4), (95, 600, 22, 4.6), (85, 622, 33, 4)], m=5), tubo(p, [(46, 668, 6, 6), (26, 684, 20, 5), (6, 696, 27, 6.5)], m=3), tubo(p, [(6, 708, 25, 5.5), (22, 722, 4, 4.4), (40, 728, -22, 6)], m=3)); o = tira(2.5, o, elip(p, (31, 704, 2), (13, 11, 40))); return tira(2, o, elip(p, (72, 672, 1), (14.5, 14.5, 14.5)))
    return infla(forma, zc, 1, 5, mais, dz=26)
def escapula(forma):
    zc = leque([(42, 300, -72), (55, 372, -71), (45, 330, -73), (80, 320, -64), (95, 290, -54), (110, 330, -44), (122, 305, -26), (75, 280, -60), (100, 350, -54)])
    return infla(forma, zc, 1, 2.6, lambda p, F: junta(4, F, tubo(p, [(44, 297, -69, 2.6), (75, 289, -68, 3), (105, 279, -62, 3.6), (126, 273, -43, 4.4), (138, 273, -26, 5), (134, 272, -10, 4.4)], (1, .8, 1), m=5), tubo(p, [(60, 294, -70, 2.4), (100, 287, -58, 2.6)], (1, 1, .5), m=2), tubo(p, [(116, 292, -28, 5.5), (110, 281, -12, 4.6), (113, 286, 6, 4)], m=4), elip(p, (123, 303, -22), (6, 14, 10)), tubo(p, [(120, 312, -28, 4.4), (92, 345, -56, 3.6), (62, 376, -70, 3.6)], m=4)), dz=34)
def femur(forma):
    return infla(forma, emy([653, 672, 700, 760, 850, 920, 960, 985], [-1, -2, -8, 0, 7, 3, -3, -6]), .98, 99, lambda p, F: tira(3, junta(6, F, elip(p, (57, 671, 0), (14, 14, 14)), elip(p, (70, 966, -9), (13, 15, 21)), elip(p, (40, 966, -9), (13, 15, 21)), elip(p, (74, 714, -18), (6, 8, 6))), junta(3, elip(p, (55, 978, -26), (6, 16, 15)), elip(p, (55, 958, 20), (6, 14, 5)))), dz=36)
def tibia(forma):
    return infla(forma, emy([982, 1000, 1030, 1080, 1160, 1250, 1295], [-4, -3, 3, 3, -3, -8, -6]), 1, 17, lambda p, F: junta(5, F, elip(p, (57, 993, -5), (27, 9, 19)), elip(p, (59, 1010, 11), (7, 13, 7)), elip(p, (40, 1290, -5), (5, 9, 9))), dz=26)
def pe():
    raio = [((48, 1313, 40), (49, 1335, 82), (50.5, 1340, 99), (51.5, 1343, 110), 5.6), ((57, 1311, 42), (62.5, 1334, 82), (66, 1340, 94), (69, 1344, 105), 3.5), ((65, 1312, 40), (72, 1335, 76), (76, 1341, 87), (79.5, 1345, 97), 3.4), ((73, 1315, 36), (80, 1336, 67), (84.5, 1342, 77), (88.5, 1345, 86), 3.4), ((82, 1321, 28), (88.5, 1337, 56), (92, 1343, 65), (95.5, 1345, 73), 3.5)]; out = []
    osso = lambda a, b, r, q=1.35: malha(lambda p: tubo(p, [(*a, r * q), (*(np.array(a) * .7 + np.array(b) * .3), r * .8), (*(np.array(a) * .3 + np.array(b) * .7), r * .78), (*b, r * q * .92)], m=3), np.minimum(a, b) - r * 1.8 - 2, np.maximum(a, b) + r * 1.8 + 2, 1.1, 1)
    for k, (a, b, c, d, r) in enumerate(raio):
        a, b, c, d = (np.array(u, float) + [[5, 3.5, 0.5, -1.5, -3][k], [2.5, 3.5, 3.5, 3, 2.5][k], -3] for u in (a, b, c, d)); out += [osso(a + (b - a) * .04, b, r), osso(b + (c - b) * .3, c - (c - b) * .06, r * .78, 1.25)]
        if r > 5: out.append(osso(c + (d - c) * .25, d, r * .72, 1.2))
        else: m = (c + d) / 2; out += [osso(c + (m - c) * .3, m, r * .7, 1.15), osso(m + (d - m) * .4, d, r * .62, 1.1)]
    bl = lambda c, r: malha(lambda p: np.maximum(elip(p, c, np.array(r) * 1.16), (np.abs(p - np.array(c)) - np.array(r)).max(-1)), np.array(c) - r - 3, np.array(c) + r + 3, 1.1, 2)
    out += [malha(lambda p: junta(5, elip(p, (62, 1299, -3), (15, 9.5, 17)), elip(p, (56, 1304, 17), (9.5, 8.5, 10)), elip(p, (64, 1306, -20), (9, 5, 8))), [42, 1284, -34], [82, 1318, 32], 1.2), bl((53, 1307, 28), np.array([11, 9, 5.5])), bl((48, 1311, 36.5), np.array([6, 8, 6])), bl((58, 1309, 37), np.array([5, 7.5, 5])), bl((67, 1312, 35), np.array([5, 7.5, 6])), bl((78, 1318, 24), np.array([8, 8.5, 10]))]
    return cola(out)
def calcaneo(): return malha(lambda p: junta(6, tubo(p, [(64, 1330, -40, 12.5), (66, 1322, -18, 12), (72, 1317, 10, 9)], (1.15, .85, 1), m=5), elip(p, (55, 1313, -4), (8, 4.5, 8)), elip(p, (66, 1311, -14), (11, 7, 11))), [44, 1300, -60], [88, 1350, 26], 1.3)

def tarefas(prancha):
    A = {}
    for i in prancha['vistas']['anterior']:
        if i['camada'] == 'esqueleto': A.setdefault(i['id'], []).extend(i['formas'])
    maior = lambda k: max(A[k], key=lambda f: np.ptp(np.array(f)[:, 1])); mao = emy([610, 660, 695, 725, 755, 780, 826], [3, 8, 11, 14, 16, 18.5, 24.5])
    T = [('cranio', cranio), ('mandibula', mandibula), ('calcaneo', calcaneo), ('ossos-do-pe', pe)]
    T += [('coluna-cervical' if k < 7 else 'coluna-toracica' if k < 19 else 'coluna-lombar', lambda k=k: vertebra(k)) for k in range(24)] + [('costelas', lambda k=k: costelas(k)) for k in range(12)]
    T += [('sacro', lambda: sacro(maior('sacro'))), ('osso-do-quadril', lambda: quadril(maior('osso-do-quadril'))), ('escapula', lambda: escapula(maior('escapula'))), ('femur', lambda: femur(maior('femur'))), ('tibia', lambda: tibia(maior('tibia')))]
    T += [('esterno', lambda: infla(maior('esterno'), lambda q: ZF(q[:, 1]) + 3, 1, 3.6)), ('clavicula', lambda: infla(maior('clavicula'), emx([9, 30, 55, 85, 110, 124], [29, 33, 28, 8, -8, -14]), 1, 99)), ('patela', lambda: infla(maior('patela'), emy([944, 975], [25, 27]), .7, 9, passo=1.2)), ('fibula', lambda: infla(maior('fibula'), emy([996, 1040, 1150, 1260, 1305], [-15, -18, -21, -18, -14]), 1, 99, passo=1.2))]
    T += [('umero', lambda: infla(maior('umero'), emy([275, 300, 400, 480, 517], [-14, -13, -8, -7, -7]), 1, 18, lambda p, F: junta(6, F, elip(p, (128, 292, -14), (16, 16, 16))), dz=26)), ('ulna', lambda: infla(maior('ulna'), emy([498, 512, 540, 620, 695], [-15, -13, -9, 2, 9]), 1, 99, passo=1.2)), ('radio', lambda: infla(maior('radio'), emy([510, 540, 620, 692], [-3, -2, 5, 11]), .95, 9, passo=1.2))]
    return T + [('ossos-da-mao', lambda f=f: infla(f, mao, .92, 7, passo=1.0)) for f in A['ossos-da-mao']]
def _um(k): return LISTA[k][0], LISTA[k][1]()
def esqueleto(prancha, dens=1.0):
    global LISTA; LISTA = tarefas(prancha); gr = {}
    with mp.get_context('fork').Pool(4) as pool:
        for i, p in pool.map(_um, range(len(LISTA)), chunksize=1): p.setdefault('ten', np.zeros(len(p['v']))); gr.setdefault(i, []).append(p)
    from musculos import reduz
    out = []
    for i, ps in gr.items():
        for p in ps:
            if p['v'][:, 0].min() < 0: p = K.recorta(p, -p['v'][:, 0] - 1e-7, ['v', 'ten'])[0]; p['v'][p['v'][:, 0] < 1e-4, 0] = 0
            p['n'], ar = K.normais(p['v'], p['f']); mm = ar.sum() * K.MM ** 2 / 100; q = reduz(p, max(90, mm * 9 * dens if mm > 25 else mm * 22 * dens), ['n', 'ten']); q.update(id=i, c='O', livre=np.ones(len(q['v']))); out.append(q)
    return out
