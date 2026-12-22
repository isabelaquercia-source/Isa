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
    K.grava(P['ossos'] + P['musculos'], sys.argv[2], '/* CinesiAtlas · nosso corpo 3D: malhas geradas por tools/nosso3d a partir da nossa prancha (não editar à mão). */\n')
