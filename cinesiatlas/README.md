# CinesiAtlas

Estúdio interativo de biomecânica em português do Brasil: mapa anatômico em camadas, cadeias miofasciais e
comparação de movimento (padrão ideal x compensação). Conteúdo educativo, nunca diagnóstico.

App web estático, sem build: abra `index.html` (ou rode `node tools/serve.mjs`). Scripts clássicos que registram
tudo em `window.CinesiAtlas`; funciona também dentro de artefato do claude.ai.

## Estado do projeto

Trabalho pausado a pedido da dona do projeto, num ponto em que tudo carrega e roda sem erro.

### Pronto

- **Casca do app**: navegação (Início, Anatomia, Cadeias, Comparação, Prática), roteador por `#rota`, tema claro e
  escuro, celular e tablet. `index.html`, `js/core.js`, `css/tokens.css`, `css/base.css`.
- **Voz tipográfica** pedida por ela: títulos, rótulos, menu e botões em CAIXA ALTA e peso forte; texto corrido em
  caixa normal, 16 px, entrelinha 1.6; informação em blocos com rótulo e fio. Regras no topo de `css/base.css`
  (seção "REGRAS DE TEXTO"); amostra em `tools/lab-texto.html`.
- **Conteúdo completo e revisado** (`js/data/`): 79 estruturas, 12 cadeias, 9 movimentos com 27 compensações,
  21 ossos, 11 articulações, 16 nervos e artérias. Confere com `node tools/validate-data.mjs`.
- **Silhueta e pontos de referência** do mapa 2D, vistas anterior e posterior: `js/atlas/geo-base.js`.
- **Motor do mapa 2D** (`js/atlas/atlas.js`, `css/atlas.css`): camadas, pintura por papel, seleção por toque e
  teclado, rótulos com linha de chamada, zoom, fluxo de cadeia, miniaturas. Testado com geometria de ensaio em
  `tools/lab-atlas.html`.
- **Boneco 3D, núcleo** (`js/rig/rig.js`, `css/rig.css`): manequim articulado, poses, pés plantados, bastão, câmera,
  guias de alinhamento, pintura. Movimentos de exemplo: agachamento com bastão (ideal e tronco inclina) e "parado".
  Laboratório em `tools/lab-rig.html`.

### Falta (nesta ordem)

1. **Desenhar as estruturas sobre a silhueta**: arquivos `js/atlas/geo-*.js` (hoje vazios, exceto a base). Formato
   no topo de `js/atlas/geom.js`; pré-visualização com `node tools/geo-preview.mjs`.
2. **Movimentos do boneco**: `js/rig/movimentos.js` com os 9 movimentos e as 27 compensações do registro
   (formato documentado no topo de `js/rig/rig.js`) e, se der, as cadeias em 3D em `js/rig/cadeias3d.js`.
3. **As cinco telas**: `js/pages/*.js` e `css/<pagina>.css` (hoje só marcadores "Em construção").
4. **Teste geral, e publicar** como artefato.

Pendências menores: a revisão independente do motor do mapa e o refinamento final da silhueta foram interrompidos
no meio; a auditoria cruzada do conteúdo (coerência entre arquivos) não foi concluída.

## Ferramentas

| Comando | Para quê |
| --- | --- |
| `node tools/validate-data.mjs` | valida o conteúdo contra o registro e o esquema |
| `node tools/shot.mjs --route anatomia --out x.png` | captura de tela do app (aceita `--mobile`, `--theme dark`, `--csp`) |
| `node tools/geo-preview.mjs --view anterior --out x.png` | desenha a geometria do mapa sem depender do motor |
| `node tools/serve.mjs` | servidor local |

Bibliotecas incluídas: three.js r147 e ícones Lucide (licenças em `vendor/`).
