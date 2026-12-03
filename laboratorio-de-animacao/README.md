# Laboratório de animação

Página interativa com 4 figuras anatômicas animadas em WebGL: **Lápis**, **Atlas**, **Esqueleto** e **Silhueta**.

- **Explicar:** toque num músculo para ver o que ele faz, a disfunção mais comum e um exercício. Também tem foco na postura, nivelamento postural, proporção de 7,5 cabeças e uma demonstração automática.
- **Mover o corpo:** levantar o braço, polichinelo, encolher e rolar os ombros, inclinar a cabeça e o tronco, braços em Y/T/W, duplo bíceps, acenar, abrir a perna e agachamento, com o ângulo da articulação na tela.
- **Respirar:** respiração natural, pela barriga e pelo peito.
- **Outros efeitos:** lanterna de raio-X, varredura, dissolver, divisor, pulso, ondulação, partículas, holograma, raio-X, mapa de calor, desenho à mão e neon.

## Arquivos

- `index.html`: a página inteira (HTML, CSS e JavaScript num arquivo só).
- `img/<figura>.jpg`: a figura colorida (900 × 1500).
- `img/<figura>-m.png`: a máscara da figura em tons de cinza, usada para recortar o corpo do fundo.

## Como abrir

A página precisa ser aberta **por um servidor**, não com duplo clique no arquivo. Aberta direto do disco (`file://`), o navegador bloqueia o uso das imagens no WebGL e a página mostra um erro de "cross-origin data".

Na pasta `laboratorio-de-animacao`, rode:

```sh
python3 -m http.server 8000
```

e abra <http://localhost:8000> no navegador.

Também funciona publicada no GitHub Pages ou em qualquer hospedagem de arquivos estáticos.
