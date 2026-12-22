# CinesiAtlas

Estúdio interativo de biomecânica em português do Brasil: mapa anatômico em camadas, cadeias miofasciais e
comparação de movimento (padrão ideal x compensação). Conteúdo educativo, nunca diagnóstico.

App web estático, sem build: abra `index.html` (ou rode `node tools/serve.mjs`). Scripts clássicos que registram
tudo em `window.CinesiAtlas`; funciona também dentro de artefato do claude.ai.

## Estado do projeto

Aplicativo funcionando e publicado como artefato. Tudo carrega e roda sem erro de console, no computador, no iPad
e no celular, em tema claro e escuro.

### Pronto

- **Casca do app**: navegação (Início, Anatomia, Cadeias, Comparação, Prática), roteador por `#rota`, tema claro e
  escuro. `index.html`, `js/core.js`, `css/tokens.css`, `css/base.css`.
- **Voz tipográfica** pedida por ela: títulos, rótulos, menu e botões em CAIXA ALTA e peso forte; texto corrido em
  caixa normal, 16 px, entrelinha 1.6; informação em blocos com rótulo e fio. Regras no topo de `css/base.css`.
- **Conteúdo** (`js/data/`): 79 estruturas, 12 cadeias, 9 movimentos com 27 compensações, 21 ossos,
  11 articulações, 16 nervos e artérias. Confere com `node tools/validate-data.mjs`.
- **Mapa 2D** (`js/atlas/`): silhueta e pontos de referência, músculos superficiais da frente e de trás e os
  21 ossos nas duas vistas. Os dois lados do corpo são espelho exato: `node tools/check-geo.mjs` confere simetria,
  pontos de referência e limites. `node tools/check-fixacoes.mjs` confere se cada músculo começa e termina no
  ponto certo (98 origens e inserções, tolerância de 8 unidades, cerca de 1 cm): mede a coerência do desenho com
  os próprios ossos e pontos, não é validação anatômica de pessoa real.
- **Nosso corpo 3D** (`nosso-corpo3d.html`, `js/nosso3d/`): corpo próprio, sem malha nem medida de terceiros (origem em
  `js/nosso3d/ORIGEM.txt`). A silhueta da nossa prancha é inflada num volume, cada músculo da frente e das costas é esculpido
  sobre ele, a vista de lado foi desenhada em `tools/nosso3d/lateral.py` e o esqueleto em `tools/nosso3d/ossos.py`. A
  profundidade (z) é reconstrução nossa, esquemática. Ainda não tem músculos profundos. Usa o mesmo visor (`js/corpo3d/corpo3d.js`)
  com `{ traco: 'desenho' }`: cor limpa, fibra em traço fino e contorno riscado, como a prancha 2D.
  `malhas.js` é gerado por `tools/nosso3d/gerar.sh`; teste: `node tools/check-corpo3d.mjs --pagina nosso-corpo3d.html`.
  **Rig** (`js/nosso3d/rig.js`): 18 juntas por lado, pesos como função contínua do lugar no corpo, quatérnios duplos, repouso intacto (cada
  pose é recalculada a partir dele). Botão **Mover** na página: agachamento e juntas soltas. É cinemática: não mede força nem ativação, e os
  limites são de trabalho do modelo, não a amplitude de uma pessoa. Teste: `node tools/check-rig.mjs`.
- **Corpo 3D** (`corpo3d.html`, `js/corpo3d/`): malhas reais do BodyParts3D (CC BY-SA 2.1 JP, crédito em
  `js/corpo3d/LICENCA.txt`) ligadas aos mesmos ids do registro. Gira com o dedo, toque escolhe a estrutura, camadas
  músculos, profundos e ossos, e "Só ele" isola. Só a metade direita é guardada; a esquerda é espelho exato.
  Forma e posição vêm do modelo; fibras, tendões e sombras são calculados. `malhas.js` é gerado por
  `tools/corpo3d/gerar.sh` (peças em `pecas.json`); não editar à mão. `node tools/check-corpo3d.mjs` testa a página.
  Sem malha 3D: assoalho pélvico, fáscia esternal, fáscia plantar e ligamento sacrotuberal; a bainha do reto existe, mas fica escondida para o reto aparecer.
- **Telas**: Início, Anatomia (modos Cadeias, Músculos, Esqueleto e Camadas; busca, lista e fichas), Comparação
  (dois bonecos lado a lado, correto x compensação, com controles ligados) e Prática (seis modos de perguntas).
- **Boneco 3D** (`js/rig/rig.js`, `js/rig/movimentos.js`): manequim articulado, guias de alinhamento e pintura.
  Movimento pronto: agachamento overhead, correto e com seis compensações (tronco inclina, joelhos para dentro,
  calcanhar sobe, lombar arqueia, lombar arredonda, braços caem).

### Falta

0. **Oito movimentos do boneco** e suas 21 compensações: dobrar o quadril, afundo, prancha, flexão de braço,
   postura em pé, elevação dos braços, apoio unipodal e ponte de glúteo. As fichas existem; a tela Comparação só
   oferece o que tem animação. Defeito conhecido no núcleo: os marcos `eiasD`/`eiasE` não podem ser usados em guias.
1. **Camada profunda** do mapa: `js/atlas/geo-profunda-anterior.js` e `geo-profunda-posterior.js` (28 músculos
   profundos ainda sem desenho; as fichas existem e aparecem na lista com o aviso de "sem desenho").
2. **Nervos e artérias** no mapa: `js/atlas/geo-neurovascular.js` (16 fichas sem desenho).
3. **Cadeias em 3D**: `js/rig/cadeias3d.js`.
4. **Refino dos desenhos**: perna de frente (encaixe de tibial, extensores e fibulares; vasto lateral), costelas e
   tíbia do esqueleto, mãos e pés ainda esquemáticos.

Convenção que causou confusão: `fibers.angle` segue o motor (`hatchAngle` em `js/atlas/atlas.js`), isto é, o ângulo
da reta na prancha com y para baixo (entre 0 e 90 a fibra desce para a direita).

## Ferramentas

| Comando | Para quê |
| --- | --- |
| `node tools/validate-data.mjs` | valida o conteúdo contra o registro e o esquema |
| `node tools/shot.mjs --route anatomia --out x.png` | captura de tela do app (aceita `--mobile`, `--theme dark`, `--csp`) |
| `node tools/geo-preview.mjs --view anterior --out x.png` | desenha a geometria do mapa sem depender do motor |
| `node tools/serve.mjs` | servidor local |

Bibliotecas incluídas: three.js r147 e ícones Lucide (licenças em `vendor/`).
