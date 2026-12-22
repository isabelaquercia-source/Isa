"""CinesiAtlas · corpo 3D · passo 1: lê as malhas do BodyParts3D, corta na linha média, reduz triângulos e guarda.

Uso:  python 1_reduzir.py <pasta BodyParts3D_data> <pasta de trabalho>
Fonte: BodyParts3D 3.0, (c) The Database Center for Life Science, CC Attribution-Share Alike 2.1 Japan.
Eixos da fonte (milímetros): x negativo = lado direito do corpo, y negativo = frente, z para cima. Linha média em x = 0.
SIMETRIA: só o lado direito (e a metade direita das peças do meio) é guardado; o esquerdo é espelho exato na página.
"""
import json, os, sys, numpy as np
from multiprocessing import Pool
import trimesh, fast_simplification
from scipy.spatial import cKDTree

FONTE, TRAB = sys.argv[1], sys.argv[2]
AQUI = os.path.dirname(os.path.abspath(__file__))
PECAS = json.load(open(os.path.join(AQUI, 'pecas.json'), encoding='utf-8'))
FUNDOS = set('escalenos longo-do-pescoco esplenios suboccipitais levantador-da-escapula peitoral-menor romboides supraespinal subescapular eretores-da-espinha multifidos quadrado-do-lombo psoas-maior iliaco gluteo-minimo piriforme rotadores-profundos-do-quadril vasto-intermedio adutor-curto popliteo tibial-posterior flexores-longos-dos-dedos'.split())
NOMES = {}
for l in open(os.path.join(FONTE, 'parts_list_e.txt'), encoding='utf-8', errors='replace'):
    p = l.rstrip('\n').split('\t')
    if len(p) > 1: NOMES.setdefault(p[1].strip('"'), []).append(p[0].strip('"'))
DT = np.dtype([('n', '<f4', 3), ('v', '<f4', (3, 3)), ('a', '<u2')])
# triângulos por cm2 de superfície, por grupo (o osso e o profundo aparecem menos de perto)
DENS = {'musculos': 5.2, 'meio': 1.6, 'extras': 4.5, 'extrasMeio': 14.0, 'ossos': 4.5, 'ossosMeio': 5.0}
PROFUNDOS = 3.0   # triângulos por cm2 dos músculos da camada profunda
POR_ID = {'ossos-da-mao': 11, 'ossos-do-pe': 9, 'costelas': 3.6, 'x-face': 12, 'intercostais': 0.9, 'flexores-do-antebraco': 7, 'extensores-do-antebraco': 7.5,
          'musculos-tenares': 12, 'musculos-hipotenares': 12, 'x-mao': 8, 'intrinsecos-do-pe': 8, 'aponeurose-epicranica': 4, 'obliquo-externo': 3.6,
          'obliquo-interno': 1.6, 'transverso-do-abdome': 1.4, 'latissimo-do-dorso': 5, 'reto-do-abdome': 8, 'deltoide': 8, 'peitoral-maior': 8, 'cranio': 5,
          'trato-iliotibial': 4, 'eretores-da-espinha': 2.4, 'sartorio': 7, 'gracil': 7, 'esternocleidomastoideo': 8, 'mandibula': 7, 'x-olhos': 22, 'x-orelhas': 16, 'x-dentes': 22, 'x-cartilagens': 6, 'x-gengiva': 8, 'tendao-calcaneo': 7}

def ler(nome):
    for i in NOMES[nome]:
        f = os.path.join(FONTE, 'stl', i + '.stl')
        if os.path.exists(f):
            b = open(f, 'rb').read(); c = int(np.frombuffer(b, '<u4', 1, 80)[0])
            return i, np.frombuffer(b, DT, c, 84)['v'].astype(np.float64)
    raise SystemExit('sem malha: ' + nome)

def soldar(t):
    v = np.round(t.reshape(-1, 3), 3)
    u, inv = np.unique(v, axis=0, return_inverse=True)
    f = inv.reshape(-1, 3)
    ok = (f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])
    return u, f[ok]

def normais(v, f):
    a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]
    n = np.cross(b - a, c - a); out = np.zeros_like(v)
    for k in range(3): np.add.at(out, f[:, k], n)
    return out / np.maximum(np.linalg.norm(out, axis=1, keepdims=True), 1e-12), np.linalg.norm(n, axis=1) / 2

def tarefa(arg):
    grupo, pid, k, nome = arg
    fma, tri = ler(nome)
    v, f = soldar(tri); bruto = len(f)
    if v[:, 0].max() > 0:                                   # passa da linha média: corta em x = 0 e fica com o lado direito
        m = trimesh.intersections.slice_mesh_plane(trimesh.Trimesh(v, f, process=False), [-1, 0, 0], [0, 0, 0], cap=False)
        v, f = np.asarray(m.vertices), np.asarray(m.faces)
        v, f = soldar(v[f])
    if len(f) < 4: return None
    comp = trimesh.graph.connected_component_labels(trimesh.graph.face_adjacency(f), node_count=len(f))
    n, ar = normais(v, f)
    soma = np.bincount(comp, ar); manter = soma[comp] > max(0.004 * soma.max(), 4)   # tira farelos
    f = f[manter]; u, inv = np.unique(f, return_inverse=True); v, f = v[u], inv.reshape(-1, 3)
    n, ar = normais(v, f); area = ar.sum() / 100
    alvo = int(max(90, area * POR_ID.get(pid, PROFUNDOS if grupo == 'musculos' and pid in FUNDOS else DENS[grupo])))
    vr, fr = v, f
    if alvo < len(f) * 0.95:
        vr, fr = v.astype(np.float32), f.astype(np.int32)
        for agg in (5, 7, 9):                               # começa pela redução mais cuidadosa; aperta só se ela parar antes do alvo
            if len(fr) > alvo * 1.03: vr, fr = fast_simplification.simplify(vr, fr, target_count=alvo, agg=agg)
        vr = np.asarray(vr, float); fr = np.asarray(fr)
        vr, fr = soldar(vr[fr])
    vr[np.abs(vr[:, 0]) < 0.35, 0] = 0.0; vr[:, 0] = np.minimum(vr[:, 0], 0)
    # normais da malha original (guardam o relevo que a redução tirou)
    na, _ = normais(vr, fr)
    d, i = cKDTree(v).query(vr, k=6)
    nn = n[i]; peso = (np.einsum('ijk,ik->ij', nn, na) > 0.1) / (d + 0.3)
    s = (nn * peso[..., None]).sum(1); L = np.linalg.norm(s, axis=1); s[L < 1e-9] = na[L < 1e-9]
    L = np.linalg.norm(s, axis=1, keepdims=True); s = np.where(L > 1e-9, s / np.maximum(L, 1e-9), [0.0, -1.0, 0.0])
    np.savez(os.path.join(TRAB, f'{pid}__{k:02d}.npz'), v=vr, f=fr, n=s, grupo=grupo, nome=nome, fma=fma)
    return grupo, pid, bruto, len(fr)

if __name__ == '__main__':
    os.makedirs(TRAB, exist_ok=True)
    for a in os.listdir(TRAB):
        if a.endswith('.npz'): os.remove(os.path.join(TRAB, a))
    fila, cont = [], {}
    for g, d in PECAS.items():
        if g[0] == '_' or g == 'nomes': continue
        for pid, nomes in d.items():
            for nm in nomes:
                fila.append((g, pid, cont.get(pid, 0), nm)); cont[pid] = cont.get(pid, 0) + 1
    tot = {}
    with Pool(4) as p:
        for r in p.imap_unordered(tarefa, fila, chunksize=2):
            if r: t = tot.setdefault(r[0], [0, 0]); t[0] += r[2]; t[1] += r[3]
    for g, t in tot.items(): print(f'{g:12s} {t[0]:9d} -> {t[1]:7d} triângulos')
    print('total', sum(t[1] for t in tot.values()))
