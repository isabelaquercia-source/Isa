"""Nosso corpo 3D · gerador. Uso: node 0_prancha.cjs p.json && python gerar.py p.json ../../js/nosso3d/malhas.js [ossos|musculos]
Tudo aqui nasce da prancha do CinesiAtlas e de escolhas nossas; não usa malhas nem medidas de terceiros."""
import json, os, pickle, sys, time, numpy as np
import forma, musculos, ossos, pacote as K
def corpo(prancha):
    v, f, campos = forma.base(prancha); v = K.alisa(v, f, 12); c = (v[:, 1] < 215) & (v[:, 2] > 0); v[c, 2] += forma.rosto(np.abs(v[c, 0]), v[c, 1]) * np.clip(v[c, 2] / 30, 0, 1); v += forma.saliencias(v)
    a, _ = K.recorta(dict(v=v, f=f), -v[:, 0] - 1e-7, ['v']); v, f = a['v'], a['f']; v[v[:, 0] < 1e-4, 0] = 0; return v, f
def fecha(pecas):
    for p in pecas: z = p['v'][:, 0] < .6; p['n'][z] *= [0, 1, 1]; p['n'][z] /= np.maximum(np.linalg.norm(p['n'][z], axis=1, keepdims=True), 1e-9)
    K.oclusao(pecas, pecas, 48)
    for p in pecas: p['ao'] = np.where(p['livre'] > .5, p['ao'], np.maximum(p['ao'], .82))     # partes cobertas: claras quando o músculo é visto sozinho
    return pecas
RISCOS = [([(37.5, 119), (31, 115.3), (21, 114.6), (11, 117.6)], 0.75), ([(34, 130.2), (29, 126.4), (23, 125.2), (16.5, 126.4), (12, 129.6)], 0.75), ([(31, 132), (23, 133.8), (15, 132.2)], 0.4), ([(26.8, 126.6), (26.2, 130.6), (22.8, 132.4), (19.4, 130.6), (18.8, 126.6)], 0.5), ([(22.8, 127.4), (22.8, 128.6), (22.8, 129.8)], 1.5), ([(12.5, 181.5), (6, 180.5), (0, 181.5)], 0.65)]   # (pontos X, y; grossura): sobrancelha, pálpebras, íris, pupila, boca
def rosto_riscado(pele):
    """olho, sobrancelha e boca: os mesmos traços da prancha 2D (js/atlas/geo-base.js), assentados sobre a pele em fio fino"""
    v, n = pele['v'], pele['n']; q = np.flatnonzero((v[:, 1] < 215) & (v[:, 2] > 8) & (n[:, 2] > .12)); from scipy.interpolate import LinearNDInterpolator, CubicSpline; zf = LinearNDInterpolator(v[q][:, :2], v[q][:, 2]); saida = []
    for L, r in RISCOS:
        P = np.array(L, float); t = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; per = np.allclose(P[0], P[-1]); C = CubicSpline(t, P, bc_type='periodic' if per else 'natural')(np.linspace(0, t[-1], max(8, int(t[-1] / 1.1)))); C[:, 0] = np.maximum(C[:, 0], 0)
        z = zf(C); ok = np.isfinite(z); C, z = C[ok], z[ok]
        if len(C) < 3: continue
        c = np.c_[C, z + .25]; T = np.gradient(c, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); U = np.cross(T, [0, 0, 1.0]); U /= np.maximum(np.linalg.norm(U, axis=1, keepdims=True), 1e-9); W = np.cross(U, T); m, k = len(c), 6
        afina = np.ones(m) if per else np.clip(np.minimum(np.arange(m), np.arange(m)[::-1]) / 4 + .35, 0, 1); an = np.arange(k) * 2 * np.pi / k; an_ = (np.cos(an)[None, :, None] * U[:, None] + np.sin(an)[None, :, None] * W[:, None]); V = (c[:, None] + an_ * (r * afina)[:, None, None]).reshape(-1, 3)
        i, j = np.meshgrid(np.arange(m - 1), np.arange(k), indexing='ij'); a, b = (i * k + j).ravel(), (i * k + (j + 1) % k).ravel(); F = np.r_[np.c_[a, b, a + k], np.c_[b, b + k, a + k]]; V[:, 0] = np.maximum(V[:, 0], 0); N, _ = K.normais(V, F)
        if (N * an_.reshape(-1, 3)).sum() < 0: F = F[:, ::-1]; N = -N
        saida.append(dict(id='x-rosto', c='C', nome='Rosto', v=V, f=F, n=N, ten=np.ones(len(V)), ao=np.ones(len(V)), livre=np.ones(len(V))))
    return saida
def encaixa(ossos_, pele):
    """osso que passaria da pele é recolhido 1,5 unidade para dentro; clavícula, escápula e esterno ficam: são mesmo palpáveis"""
    from scipy.spatial import cKDTree
    t = cKDTree(pele['v'])
    for p in ossos_:
        if p['id'] in ('clavicula', 'escapula', 'esterno'): continue
        d, j = t.query(p['v']); fora = np.einsum('ij,ij->i', p['v'] - pele['v'][j], pele['n'][j]); e = (fora > -1.2) & (d < 16)
        if e.any(): x = p['v'][:, 0] < .01; p['v'][e] -= pele['n'][j[e]] * (fora[e] + 1.5)[:, None]; p['v'][x, 0] = 0; A = K.media(p['f'], len(p['v'])); q = p['v'] * .5 + (A @ p['v']) * .5; q[x, 0] = 0; p['v'][e] = q[e]; p['n'] = K.normais(p['v'], p['f'])[0]
if __name__ == '__main__':
    t = time.time(); prancha = json.load(open(sys.argv[1])); so = sys.argv[3] if len(sys.argv) > 3 else ''; pasta = os.path.dirname(os.path.abspath(sys.argv[1])); P = {}
    for k, fn in (('ossos', lambda: fecha(ossos.esqueleto(prancha))), ('musculos', lambda: fecha(musculos.esculpe(prancha, corpo(prancha))))):
        arq = os.path.join(pasta, k + '.pkl')                                                   # guarda cada metade: dá para refazer só uma
        if so and so != k and os.path.exists(arq): P[k] = pickle.load(open(arq, 'rb'))
        else: P[k] = fn(); pickle.dump(P[k], open(arq, 'wb'))
        print(k, round(time.time() - t, 1), 's', flush=True)
    encaixa(P['ossos'], [p for p in P['musculos'] if p['id'] == 'x-pele'][0])
    P['musculos'] = P['musculos'] + rosto_riscado([p for p in P['musculos'] if p['id'] == 'x-pele'][0])
    K.grava(P['ossos'] + P['musculos'], sys.argv[2], '/* CinesiAtlas · nosso corpo 3D: malhas geradas por tools/nosso3d a partir da nossa prancha (não editar à mão). */\n')
