"""Nosso corpo 3D · forma: transforma a silhueta da NOSSA prancha num volume fechado.

Unidade: a da prancha (1 unidade = 1,25 mm). X = distância da linha média (0..300), y para baixo, z para a frente.
Largura em cada altura: vem da silhueta da prancha. Profundidade: perfil lateral desenhado à mão nas tabelas PERFIL (proporção
de anatomia de livro, escolha nossa). Nenhuma medida ou malha de terceiros entra aqui.
"""
import numpy as np
from scipy import ndimage as ndi
import scipy.sparse as sp, scipy.sparse.linalg as sla
from PIL import Image, ImageDraw
from skimage.measure import marching_cubes

Y0, Y1, SOLA = 30, 1400, 1351.0
PX = 2                                    # pontos por unidade nas máscaras
def curva(t, k): t = np.array(t, float); return lambda y: np.interp(y, t[:, 0], t[:, k])
def suave(f, s): v = np.arange(Y0, Y1 + 1.0); g = ndi.gaussian_filter1d(f(v), s); return lambda y: np.interp(y, v, g)

# altura, centro z, quanto avança para a frente, quanto recua para trás
PERFIL = {
    'cabeca': [(40, 2, 74, 78), (100, 2, 74, 80), (135, 3, 72, 80), (160, 5, 70, 74), (180, 8, 68, 62), (200, 9, 70, 54), (212, 10, 72, 50)],
    'tronco': [(120, 2, 34, 40), (165, 0, 34, 42), (200, -2, 35, 44), (225, -7, 35, 46), (248, -14, 36, 50), (272, -14, 43, 60), (300, -12, 58, 70), (340, -10, 67, 76), (388, -8, 69, 76),
               (430, -6, 66, 71), (470, -4, 60, 61), (510, -2, 55, 52), (556, 0, 53, 50), (600, -2, 53, 58), (650, -6, 52, 72), (690, -8, 47, 77), (740, -8, 40, 66)],
    'braco': [(255, -10, 40, 44), (300, -10, 42, 45), (350, -10, 38, 41), (400, -10, 33, 35), (450, -9, 30, 31), (490, -8, 27, 29), (515, -6, 26, 28), (560, -1, 27, 26), (610, 4, 22, 20), (660, 9, 16, 15), (695, 12, 14, 13), (725, 15, 14, 12), (755, 16, 12.5, 10), (780, 18, 8.5, 8), (826, 24, 7.5, 7)],
    'perna': [(600, -8, 50, 60), (690, -8, 55, 68), (740, -7, 58, 62), (800, -4, 58, 54), (860, -2, 53, 48), (920, 0, 45, 41), (960, 1, 41, 38), (985, 0, 39, 38), (1015, -3, 35, 37), (1060, -9, 35, 44), (1100, -11, 34, 45), (1150, -11, 30, 40), (1200, -10, 26, 31), (1250, -9, 24, 26), (1280, -9, 30, 28), (1300, -8, 36, 34), (1318, -8, 34, 38), (1332, -8, 30, 40), (1345, -8, 26, 40), (1400, -8, 26, 40)],
}
PE = [((64, 1328, -31), (66, 1326, -22), 23, 21), ((62, 1306, -4), (56, 1312, 26), 21, 16), ((55, 1314, 26), (51, 1334, 78), 15, 13.5), ((62, 1312, 24), (63, 1334, 78), 15, 11.5), ((70, 1314, 20), (73, 1336, 72), 15, 11), ((76, 1318, 14), (81, 1338, 64), 15, 10.5), ((78, 1330, -14), (89, 1339, 54), 15, 11),
      ((50, 1338, 84), (52, 1342, 112), 10.5, 8.8), ((63, 1338, 84), (68.5, 1344, 107), 7.2, 6), ((73, 1339, 78), (79, 1345, 99), 6.8, 5.6), ((81.5, 1340, 69), (88, 1345.5, 88), 6.4, 5.4), ((89.5, 1341, 58), (95.5, 1346, 75), 6.2, 5.3)]   # (de, até, raio, raio) em (X, y, z)
GAMA = {'cabeca': .97, 'tronco': .76, 'braco': .92, 'perna': .92}
MEDE = {'cabeca': (118, 160), 'tronco': (205, 690), 'braco': (310, 815), 'perna': (720, 1335)}     # faixa em que a largura da prancha manda; fora dela a peça fecha em cúpula

def une(polis, forma=(Y1 * PX, 300 * PX)):
    m = Image.new('1', (forma[1] * 2, forma[0] * 2)); d = ImageDraw.Draw(m)                       # desenha no dobro e reduz: borda mais fiel
    for f in polis:
        if len(f) > 2: d.polygon([(x * PX * 2 - .5, y * PX * 2 - .5) for x, y in f], fill=1)
    return np.asarray(m)[::2, ::2] | np.asarray(m)[1::2, 1::2]
def dist(m):
    """distância com sinal, em unidades: negativa dentro"""
    if not m.any(): return np.full(m.shape, 1e3, np.float32)
    return ((ndi.distance_transform_edt(~m) - ndi.distance_transform_edt(m)) / PX).astype(np.float32)

def poisson(m):
    """h com lap(h) = -1 dentro da máscara e 0 na borda; a coluna da linha média é espelho"""
    idx = -np.ones(m.shape, int); idx[m] = np.arange(m.sum()); n = m.sum(); R, C = np.nonzero(m); I, J, V = [], [], []; diag = np.full(n, 4.0)
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        r, c = R + dr, C + dc; meio = c >= m.shape[1]; c = np.where(meio, m.shape[1] - 1, c); r = np.clip(r, 0, m.shape[0] - 1); k = idx[r, c]; ok = k >= 0
        I.append(np.arange(n)[ok]); J.append(k[ok]); V.append(-np.ones(ok.sum()))
    A = sp.coo_matrix((np.concatenate(V + [diag]), (np.concatenate(I + [np.arange(n)]), np.concatenate(J + [np.arange(n)]))), (n, n)).tocsc()
    h = np.zeros(m.shape); h[m] = sla.spsolve(A, np.ones(n)); return h

def rosto(X, y):
    """relevo da frente da cabeça, somado em z (unidades). Alturas do rosto da prancha: olhos 130, nariz 164, boca 183, queixo 209"""
    g = lambda cx, cy, sx, sy, a: a * np.exp(-((X - cx) / sx) ** 2 - ((y - cy) / sy) ** 2)
    ponte = np.interp(y, [112, 126, 140, 154, 161, 166, 171], [0, 3, 9, 16, 19, 12, 0]); larg = np.interp(y, [112, 130, 150, 162, 172], [6, 5, 6.5, 8.5, 10])
    d = ponte * np.exp(-(X / larg) ** 2.6 / 1.0) + g(9.5, 162, 4.6, 5.5, 6)                      # nariz e asas
    d += g(18, 113, 17, 6, 4.5) + g(0, 108, 14, 8, 1.5)                                          # sobrancelha
    d += g(21, 130, 11, 8, -8.5) + g(21, 130.5, 7.8, 5.2, 5.2)                                   # órbita e olho
    d += g(34, 150, 13, 9, 3.5) + g(26, 178, 12, 14, -2.5)                                       # maçã do rosto e bochecha
    d += g(0, 176, 13, 4.2, 5) + g(0, 187.5, 12, 4.2, 5) + g(0, 181.8, 15, 1.5, -2.6) + g(0, 170, 3, 5, -1.5)   # lábios
    d += g(0, 201, 14, 8, 8) + g(24, 197, 16, 8, 3) + g(0, 194.5, 14, 3.2, -1.5)                                        # queixo
    return d

def saliencias(v):
    """ossos que aparecem sob a pele: patela, tuberosidade da tíbia, maléolos, clavícula, cotovelo"""
    X, y, z = np.abs(v[:, 0]), v[:, 1], v[:, 2]; g = lambda a, b, c, sa, sb, sc, h: h * np.exp(-((X - a) / sa) ** 2 - ((y - b) / sb) ** 2 - ((z - c) / sc) ** 2); d = np.zeros_like(v)
    d[:, 2] = g(60, 960, 40, 13, 15, 22, 6) + g(60, 1012, 30, 8, 11, 18, 3) - g(60, 985, 40, 22, 7, 25, 1.5) - g(118, 508, -40, 9, 10, 20, 5); s = np.sign(v[:, 0]); f = np.clip((z + 5) / 20, 0, 1)
    d[:, 0] = s * (g(87, 1294, -14, 9, 11, 11, 3.5) - g(34, 1284, -5, 9, 11, 11, 3)); d[:, 2] += f * 3.2 * np.exp(-((y - 275 + X * .03) / 6) ** 2) * np.clip((X - 6) / 10, 0, 1) * np.clip((118 - X) / 25, 0, 1); return d

def base(prancha, passo=2.0):
    pele = [i for i in prancha['vistas']['anterior'] if i['camada'] == 'pele'][0]['formas']
    M = une(pele)[::PX, ::PX].copy(); XX, YY = np.meshgrid(300 - .5 - np.arange(300), np.arange(M.shape[0]) + 0.0)     # 1 ponto por unidade
    axila = next(y for y in range(330, 460) if (np.diff(M[y].astype(int)) == 1).sum() > 1) + 1                              # primeira linha em que o braço solta do tronco
    lab, n = ndi.label(M & (YY > axila)); solto = np.zeros_like(M)
    for k in range(1, n + 1):
        c = lab == k
        if XX[c].min() > 95 and YY[c].max() < 900: solto |= c
    parte = {'cabeca': M & (XX < np.interp(YY, [40, 100, 112, 150, 172, 188, 200, 210], [70, 58, 57.5, 56, 52, 43.5, 33, 18])) & (YY < 210),
             'tronco': M & ~solto & (YY > 158) & (XX < np.interp(YY, [158, 170, 205, 236, 262, 300, 340, 376, 384], [30, 37, 42, 60, 96, 113, 118, 118, 200])) & (YY < 724 - (XX / 118) ** 2 * 52),
             'braco': solto | (M & (YY <= axila) & (XX > np.interp(YY, [262, 290, 340, axila], [74, 82, 98, 120]))),
             'perna': M & (YY > 610 + np.abs(XX - 62) ** 2 / 60) & (XX < 119) & (XX > 5)}
    # pé: prolonga a silhueta para baixo e depois corta reto na sola
    fim = int(SOLA) - 4; parte['perna'][fim:fim + 46] = M[1326:1345].any(0)
    pe = np.clip((YY - 1288) / 30, 0, 1); parte['perna'] &= (YY < 1288) | ((XX > 30 + 18 * pe) & (XX < 104 - 20 * pe))                    # abaixo do tornozelo a perna afina: quem faz o pé é PE
    g = lambda cx, cy, sx, sy, a: a * np.exp(-((XX - cx) / sx) ** 2 - ((YY - cy) / sy) ** 2)
    mais = {k: {'df': 0, 'db': 0} for k in parte}
    mais['tronco']['db'] = g(20, 520, 15, 110, 7) - g(0, 500, 7, 150, 5) - g(0, 330, 8, 90, 3) + g(50, 330, 34, 60, 4)      # colunas dos eretores, sulco da coluna, escápulas
    mais['tronco']['df'] = g(0, 340, 9, 60, -3)
    mais['perna']['db'] = g(52, 690, 34, 34, 9)
    xs = np.arange(-4, 292, passo); ys = np.arange(36, 1358, passo); zs = np.arange(-112, 150, passo)
    gy, gx = np.meshgrid(ys, xs, indexing='ij'); co = [gy, 299.5 - np.abs(gx)]; ax = np.abs(gx)
    soma = np.zeros((len(ys), len(xs), len(zs)), np.float32); K = 5.0; campos = {}
    for nome, pm in parte.items():
        h = poisson(pm); q = np.sqrt(2 * h); yy = np.arange(M.shape[0]); a0, a1 = MEDE[nome]
        A = np.array([q[y].max() for y in range(a0, a1)]); A = np.interp(yy, np.arange(a0, a1), ndi.gaussian_filter1d(A, 6))
        zc, df, db = (suave(curva(PERFIL[nome], k), 7)(yy)[:, None] * np.ones((1, 300)) for k in (1, 2, 3))
        df = df + mais[nome]['df']; db = db + mais[nome]['db']
        H = np.where(pm, 2 * h, -ndi.distance_transform_edt(~pm) * 2 * A[:, None]) / A[:, None] ** 2; H = ndi.gaussian_filter(H, 1.1, mode='nearest'); campos[nome] = dict(zc=zc, df=df, db=db)
        r, c = np.nonzero(pm); la = slice(*np.searchsorted(ys, [r.min() - 9, r.max() + 9])); ca = slice(*np.searchsorted(xs, [max(299 - c.max() - 9, -9), 299 - c.min() + 9])); cb = [a[la, ca] for a in co]
        pega = lambda m: ndi.map_coordinates(m, cb, order=1, mode='nearest').astype(np.float32)[:, :, None]; Hv, zv, fv, bv = map(pega, (H, zc, df, db)); gm = GAMA[nome]
        dz = zs.astype(np.float32)[None, None] - zv; F = Hv - (np.abs(dz) / np.where(dz > 0, fv, bv)) ** (2 / gm); soma[la, ca] += np.exp(np.clip(F, -4, 1.2) * K)
        print(nome, 'largura', A.min().round(1), A.max().round(1), 'pontos', int(pm.sum()), h.max().round(1), flush=True)
    # pé: calcanhar, dorso, borda de fora no chão, arco por dentro e cinco dedos, em volta dos nossos ossos do pé
    iy = slice(int(np.searchsorted(ys, 1270)), len(ys)); py, px, pz = np.meshgrid(ys[iy], xs, zs, indexing='ij'); px = np.abs(px)
    for a_, b_, ra, rb in PE:
        a_, b_ = np.array(a_, float), np.array(b_, float); d = b_ - a_; t = np.clip(((px - a_[0]) * d[0] + (py - a_[1]) * d[1] + (pz - a_[2]) * d[2]) / max(d @ d, 1e-6), 0, 1)
        q = ((px - a_[0] - t * d[0]) ** 2 + (py - a_[1] - t * d[1]) ** 2 + (pz - a_[2] - t * d[2]) ** 2) / (ra + (rb - ra) * t) ** 2; soma[iy] += np.exp(np.clip(1 - q, -4, 1.2) * K * .8)
    # orelha: disco inclinado, com a concha funda
    for k, z in enumerate(zs):
        u = (z + 7) * .93 + (ax - 58) * .36; w = (ax - 60) * .93 - (z + 7) * .36; e = ((gy - 143) / (24 - (gy - 143) * .12)) ** 2 + (u / 13.5) ** 2; F = 1 - e - (w / 4.6) ** 2 - .9 * np.exp(-((gy - 146) / 11) ** 2 - ((u - 1.5) / 6.5) ** 2 - ((w - 4) / 3) ** 2)
        soma[:, :, k] += np.exp(np.clip(F, -4, 1.2) * K)
    F = np.log(np.maximum(soma, 1e-20)) / K; F = np.minimum(F, ((SOLA - gy) / 30)[:, :, None]); F = ndi.gaussian_filter(F, .6)
    v, f, *_ = marching_cubes(F, 0.0); v = np.c_[xs[0] + v[:, 1] * passo, ys[0] + v[:, 0] * passo, zs[0] + v[:, 2] * passo]
    # emenda do braço com o tronco: amacia a quina que ficava no peitoral e nas costas, perto da axila
    ar = np.unique(np.sort(np.r_[f[:, :2], f[:, 1:], f[:, ::2]], 1), axis=0); viz = sp.coo_matrix((np.ones(2 * len(ar)), (np.r_[ar[:, 0], ar[:, 1]], np.r_[ar[:, 1], ar[:, 0]])), (len(v),) * 2).tocsr(); grau = np.asarray(viz.sum(1)).ravel()[:, None]
    w = (np.exp(-((np.abs(v[:, 0]) - 110) / 17) ** 4) * np.clip((v[:, 1] - 285) / 20, 0, 1) * np.clip((axila + 8 - v[:, 1]) / 10, 0, 1))[:, None]
    for _ in range(45): v = v + .6 * w * (viz @ v / grau - v)
    return v, f, campos
