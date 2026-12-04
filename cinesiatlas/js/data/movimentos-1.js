/* CinesiAtlas · Comparação Biomecânica, parte 1.
   Movimentos: agachamento com bastão acima da cabeça e dobrar o quadril (levantamento terra romeno).
   Conteúdo educativo, não diagnóstico. Padrão frequente não é regra: cada compensação traz um teste caseiro para conferir. */
(function (CA) {
  'use strict';
  CA.data.add('movimentos', [
    /* ================= Agachamento com bastão acima da cabeça ================= */
    {
      id: 'agachamento-overhead',
      nome: 'Agachamento com bastão acima da cabeça',
      nomeCurto: 'Agachamento overhead',
      padrao: 'Agachar',
      descricao: 'Agachamento profundo com um cabo de vassoura sustentado acima da cabeça, de braços estendidos. Funciona como teste-mestre: em uma só descida mostra a mobilidade de tornozelo, quadril, coluna torácica e ombro, e o controle de joelho, lombar e escápula. O ponto em que o movimento desvia dá uma pista do que prende ou do que falta ativar, e os testes caseiros confirmam.',
      comoFazer: [
        'Fique em pé, pés na largura dos ombros, pontas para a frente ou levemente para fora.',
        'Segure o cabo de vassoura com pegada bem larga e leve-o acima da cabeça, com os cotovelos estendidos.',
        'Desça devagar, como se fosse sentar entre os calcanhares, até onde conseguir manter a postura.',
        'Mantenha os calcanhares no chão, os joelhos na direção dos pés e o bastão sobre o meio do pé.',
        'Suba empurrando o chão. Faça 5 repetições e filme de lado e de frente para observar.'
      ],
      ideal: {
        pontos: [
          'Tronco paralelo à canela',
          'Joelhos na linha do segundo dedo',
          'Calcanhares no chão',
          'Lombar neutra até o fundo',
          'Bastão sobre o meio do pé'
        ],
        explicacao: 'Tornozelo, joelho e quadril dobram juntos e dividem a carga entre o quadríceps e o glúteo máximo. O tronco inclina o mesmo tanto que a canela, a lombar mantém a curva natural e o bastão fica na vertical do meio do pé. Assim cada articulação faz a sua parte e nenhuma precisa compensar pela vizinha.',
        ativacao: {
          principais: ['gluteo-maximo', 'vasto-lateral', 'vasto-medial', 'vasto-intermedio', 'reto-femoral', 'adutor-magno'],
          estabilizadores: ['transverso-do-abdome', 'multifidos', 'eretores-da-espinha', 'gluteo-medio', 'soleo', 'serratil-anterior', 'trapezio-ascendente', 'deltoide']
        }
      },
      compensacoes: [
        {
          id: 'tronco-inclina',
          nome: 'Tronco inclina demais',
          oQueSeVe: 'De lado, o tronco tomba para a frente bem mais do que a canela inclina. O quadril recua, os joelhos quase não avançam e o bastão passa da linha dos pés.',
          pontos: [
            'Tronco bem mais inclinado que a canela',
            'Quadril recua demais',
            'Joelhos quase não avançam',
            'Bastão passa à frente dos pés',
            'Peito aponta para o chão'
          ],
          porQue: 'Quando falta dorsiflexão no tornozelo, a tíbia não inclina e o joelho não avança. Para não cair para trás, o corpo recua o quadril e joga o tronco para a frente. Flexores do quadril presos, glúteo máximo que não freia a descida e um tronco sem controle reforçam o padrão, e os eretores da espinha passam a sustentar um tronco muito inclinado. Proporção também conta: quem tem fêmur longo inclina mais, e isso não é defeito.',
          presos: ['gastrocnemio', 'soleo', 'psoas-maior', 'iliaco'],
          fracos: ['gluteo-maximo', 'transverso-do-abdome'],
          sobrecarga: ['eretores-da-espinha'],
          articulacaoChave: 'tornozelo',
          correcao: [
            { passo: 'soltar', titulo: 'Solte a panturrilha', texto: 'Sentada no chão, apoie a panturrilha no rolo ou na bolinha. Role devagar do tendão do calcâneo até abaixo do joelho, 30 a 60 s por lado. O alívio dura minutos: aproveite para mobilizar em seguida.', estruturas: ['gastrocnemio', 'soleo'] },
            { passo: 'mobilizar', titulo: 'Joelho na parede', texto: 'De frente para a parede, ponta do pé a uns 5 cm dela. Leve o joelho na direção do segundo dedo até tocar a parede, sem tirar o calcanhar do chão. Se ficar fácil, afaste o pé aos poucos. 10 a 15 repetições por lado.', estruturas: ['soleo'] },
            { passo: 'ativar', titulo: 'Ponte de glúteo', texto: 'Deitada de costas, joelhos dobrados e pés no chão. Suba o quadril apertando os glúteos, sem arquear a lombar. 10 a 15 repetições lentas, segurando 2 s no alto.', estruturas: ['gluteo-maximo'] },
            { passo: 'integrar', titulo: 'Agache com um galão junto ao peito', texto: 'Segure um galão ou a mochila junto ao peito e agache com descida de 3 s, calcanhares no chão. O peso à frente serve de contrapeso e ajuda a manter o tronco mais ereto. 5 a 8 repetições.', estruturas: ['gluteo-maximo', 'vasto-lateral', 'vasto-medial'] }
          ],
          dicas: [
            { titulo: 'Tronco e canela paralelos', texto: 'Vista de lado, a linha do tronco acompanha a inclinação da canela.' },
            { titulo: 'Deixe o joelho avançar', texto: 'O joelho pode passar da ponta do pé. O que importa é o calcanhar no chão e o joelho na linha do segundo dedo.' },
            { titulo: 'Peito aberto, costelas baixas', texto: 'Abra o peito sem empinar as costelas. Pense em crescer pela nuca enquanto desce.' },
            { titulo: 'Pese no pé inteiro', texto: 'Distribua o peso entre calcanhar, base do dedão e base do dedinho.' }
          ],
          teste: {
            nome: 'Agachamento com calcanhares elevados',
            como: 'Dobre uma toalha firme e coloque sob os calcanhares, com cerca de dois dedos de altura. Repita o agachamento com o bastão e compare a inclinação do tronco com a versão no chão, de preferência em vídeo de lado.',
            referencia: 'Se o tronco fica bem mais ereto com os calcanhares elevados, o tornozelo é o principal limite. Se quase nada muda, olhe para os flexores do quadril e o controle do tronco.'
          }
        },
        {
          id: 'joelhos-para-dentro',
          nome: 'Joelhos caem para dentro',
          oQueSeVe: 'De frente, os joelhos se aproximam na descida ou no começo da subida e saem da linha dos pés. O arco do pé costuma desabar junto.',
          pontos: [
            'Joelhos para dentro da linha dos pés',
            'Coxa roda para dentro',
            'Arco do pé desaba',
            'Pés tendem a girar para fora',
            'Piora no fundo e no início da subida'
          ],
          porQue: 'É o valgo dinâmico: o quadril aduz e roda para dentro enquanto o pé cai em pronação. Costuma aparecer quando glúteo médio e glúteo máximo não seguram o fêmur e os adutores e o tensor da fáscia lata puxam mais forte. Tornozelo travado dá o mesmo resultado por outro caminho: sem dorsiflexão, o pé prona para ganhar movimento e leva o joelho junto. O joelho fica no meio e recebe a torção: a patela é puxada para fora, o trato iliotibial fica mais tenso e o tibial posterior trabalha a mais para segurar o arco. O teste do joelho na parede, em Calcanhar sobe, ajuda a separar as duas causas.',
          presos: ['adutor-longo', 'adutor-curto', 'tensor-da-fascia-lata', 'soleo', 'gastrocnemio'],
          fracos: ['gluteo-medio', 'gluteo-maximo', 'rotadores-profundos-do-quadril', 'intrinsecos-do-pe'],
          sobrecarga: ['ligamento-da-patela', 'trato-iliotibial', 'tibial-posterior'],
          articulacaoChave: 'quadril',
          correcao: [
            { passo: 'soltar', titulo: 'Solte os adutores e o tensor da fáscia lata', texto: 'De bruços, coxa aberta sobre o rolo, role a parte interna da coxa. Depois, bolinha entre a parede e a lateral da frente do quadril, logo abaixo da espinha ilíaca anterossuperior. 30 a 60 s por região. Não role a lateral da coxa: o trato iliotibial é rígido demais para soltar.', estruturas: ['adutor-longo', 'adutor-curto', 'tensor-da-fascia-lata'] },
            { passo: 'mobilizar', titulo: 'Alongue os adutores', texto: 'Em quatro apoios, estenda uma perna para o lado, pé inteiro no chão. Leve o quadril para trás até sentir a parte interna da coxa, 30 a 60 s por lado. Se o joelho na parede ficou curto, mobilize também o tornozelo.', estruturas: ['adutor-longo', 'adutor-curto', 'adutor-magno', 'gracil'] },
            { passo: 'ativar', titulo: 'Ostra com elástico', texto: 'Deitada de lado, joelhos dobrados, elástico acima dos joelhos e pés unidos. Abra o joelho de cima sem deixar a pelve rodar para trás. 10 a 15 repetições lentas por lado.', estruturas: ['gluteo-medio', 'gluteo-maximo', 'rotadores-profundos-do-quadril'] },
            { passo: 'integrar', titulo: 'Agache com elástico nos joelhos', texto: 'Elástico acima dos joelhos. Agache com descida de 3 s, empurrando de leve os joelhos contra o elástico, na direção do segundo dedo, sem deixar o arco do pé cair. 5 a 8 repetições.', estruturas: ['gluteo-medio', 'gluteo-maximo'] }
          ],
          dicas: [
            { titulo: 'Joelho segue o segundo dedo', texto: 'Na descida e na subida, mantenha o centro do joelho apontado para o segundo dedo do pé.' },
            { titulo: 'Pé em tripé', texto: 'Pressione calcanhar, base do dedão e base do dedinho. O arco fica ativo, sem virar o pé para fora.' },
            { titulo: 'Afaste o chão com os pés', texto: 'Imagine abrir o chão para os lados com os pés, sem que eles saiam do lugar. Isso aciona os rotadores laterais do quadril.' },
            { titulo: 'Devagar na parte difícil', texto: 'O joelho costuma cair no fundo e no início da subida. Faça esse trecho mais devagar.' }
          ],
          teste: {
            nome: 'Miniagachamento numa perna só',
            como: 'De frente para o espelho ou filmando, mãos na cintura, apoie numa perna e faça 5 miniagachamentos lentos. Observe o joelho de apoio e a altura dos dois lados da pelve. Repita com a outra perna.',
            referencia: 'Joelho apontado para o segundo dedo e pelve nivelada nas 5 repetições é bom. Joelho que cai para dentro ou pelve que desce de um lado sugere falta de controle do quadril.'
          }
        },
        {
          id: 'calcanhar-sobe',
          nome: 'Calcanhar sobe',
          oQueSeVe: 'Na descida, os calcanhares descolam do chão e o peso vai para a ponta dos pés. Às vezes os pés também giram para fora para ganhar espaço.',
          pontos: [
            'Calcanhares descolam do chão',
            'Peso na ponta dos pés',
            'Pés giram para fora na descida',
            'Dedos agarram o chão',
            'Corpo oscila para manter o equilíbrio'
          ],
          porQue: 'Agachar fundo com o pé inteiro no chão pede muita dorsiflexão: a tíbia precisa avançar sobre o pé. Se a panturrilha está encurtada ou a articulação do tornozelo está rígida, a tíbia para antes da hora e o calcanhar sobe para o corpo continuar descendo. Com o joelho dobrado, o gastrocnêmio afrouxa, porque nasce no fêmur. Por isso, no agachamento, quem mais limita costuma ser o sóleo. Na ponta dos pés, o joelho avança mais e a carga cresce no tendão do quadríceps e no ligamento da patela. A fáscia plantar estica e os flexores dos dedos agarram o chão para equilibrar.',
          presos: ['soleo', 'gastrocnemio'],
          fracos: ['tibial-anterior'],
          sobrecarga: ['ligamento-da-patela', 'fascia-plantar', 'flexores-longos-dos-dedos'],
          articulacaoChave: 'tornozelo',
          correcao: [
            { passo: 'soltar', titulo: 'Solte a panturrilha em duas alturas', texto: 'Sentada no chão, rolo ou bolinha sob a panturrilha. Role a parte alta e volumosa, onde está o gastrocnêmio. Depois a metade de baixo, perto do tendão do calcâneo, onde o sóleo fica mais acessível. 30 a 60 s em cada região, por lado.', estruturas: ['gastrocnemio', 'soleo'] },
            { passo: 'mobilizar', titulo: 'Panturrilha no degrau, joelho dobrado', texto: 'Antepé na borda do degrau, mão na parede. Deixe o calcanhar descer com o joelho levemente dobrado, 30 a 60 s: assim o alvo é o sóleo. Repita com o joelho estendido para o gastrocnêmio.', estruturas: ['soleo', 'gastrocnemio', 'tendao-calcaneo'] },
            { passo: 'ativar', titulo: 'Levante a ponta dos pés', texto: 'Sentada na cadeira, calcanhares no chão. Levante as pontas dos pés o máximo que conseguir e desça em 3 s. 10 a 15 repetições lentas. Quem puxa o pé para cima é o tibial anterior.', estruturas: ['tibial-anterior'] },
            { passo: 'integrar', titulo: 'Agache com toalha sob os calcanhares', texto: 'Agache com uma toalha dobrada sob os calcanhares, descida de 3 s, 5 a 8 repetições. Conforme o tornozelo ganhar movimento, reduza a altura da toalha até agachar com o pé inteiro no chão.', estruturas: ['soleo', 'tibial-anterior'] }
          ],
          dicas: [
            { titulo: 'Calcanhar pesado', texto: 'Sinta o calcanhar pressionar o chão do início ao fim, sem perder o apoio da base do dedão.' },
            { titulo: 'Desça só até onde o pé fica', texto: 'A profundidade útil termina quando o calcanhar ameaça subir. Pare um pouco antes.' },
            { titulo: 'Pés um pouco abertos, e parados', texto: 'Abrir um pouco os pés é normal e varia com o quadril de cada pessoa. Se eles giram mais durante a descida, é atalho.' },
            { titulo: 'Deixe o joelho avançar', texto: 'O joelho vai à frente na direção do segundo dedo. É esse avanço que usa a dorsiflexão do tornozelo.' }
          ],
          teste: {
            nome: 'Joelho na parede',
            como: 'Descalça, de frente para a parede, afaste o dedão cerca de 10 cm. Leve o joelho na direção do segundo dedo e tente tocar a parede sem levantar o calcanhar. Ajuste a distância até achar o seu limite e compare os lados.',
            referencia: 'Cerca de 10 cm ou mais entre o dedão e a parede é bom; diferença maior que 2 cm entre os lados pede atenção.'
          }
        },
        {
          id: 'lombar-arqueia',
          nome: 'Lombar arqueia',
          oQueSeVe: 'A curva da lombar aumenta, a pelve tomba para a frente (anteversão) e as costelas de baixo abrem. Costuma piorar quando os braços sobem com o bastão.',
          pontos: [
            'Curva lombar exagerada',
            'Pelve tombada para a frente',
            'Costelas abertas à frente',
            'Barriga projetada para a frente',
            'Piora quando os braços sobem'
          ],
          porQue: 'O latíssimo do dorso liga a fáscia toracolombar e a crista ilíaca ao úmero. Se está encurtado, levantar os braços puxa a lombar em extensão. Psoas maior, ilíaco e reto femoral presos já deixam a pelve tombada à frente em pé e no começo da descida. Quando o abdome e o glúteo máximo não seguram costelas e pelve, os eretores da espinha e o quadrado do lombo assumem e a lombar arqueia. Torácica rígida soma: a extensão que falta em cima aparece embaixo.',
          presos: ['latissimo-do-dorso', 'psoas-maior', 'iliaco', 'reto-femoral'],
          fracos: ['transverso-do-abdome', 'obliquo-externo', 'reto-do-abdome', 'gluteo-maximo'],
          sobrecarga: ['eretores-da-espinha', 'quadrado-do-lombo'],
          articulacaoChave: 'lombar',
          correcao: [
            { passo: 'soltar', titulo: 'Solte o latíssimo e a frente da coxa', texto: 'Deitada de lado, rolo abaixo da axila e braço estendido: role a lateral das costas, 30 a 60 s por lado. Depois, de bruços, role a frente da coxa, do quadril até acima do joelho, 30 a 60 s por lado.', estruturas: ['latissimo-do-dorso', 'reto-femoral'] },
            { passo: 'mobilizar', titulo: 'Alongue os flexores do quadril', texto: 'Meio ajoelhada, joelho de trás sobre a toalha. Aperte o glúteo desse lado, encaixe a pelve e avance o quadril sem arquear a lombar. 30 a 60 s por lado. Subir o braço do lado do joelho de trás inclui o latíssimo.', estruturas: ['psoas-maior', 'iliaco', 'reto-femoral', 'latissimo-do-dorso'] },
            { passo: 'ativar', titulo: 'Inseto morto', texto: 'Deitada de costas, braços para o teto, quadris e joelhos a 90 graus. Solte o ar, baixe as costelas e estenda devagar uma perna e o braço oposto, sem a lombar descolar do chão. 10 a 15 repetições lentas.', estruturas: ['transverso-do-abdome', 'obliquo-externo', 'obliquo-interno', 'reto-do-abdome'] },
            { passo: 'integrar', titulo: 'Agache com as costelas baixas', texto: 'Bastão acima da cabeça. Solte o ar, baixe as costelas e só então desça em 3 s. Suba os braços apenas até onde a lombar não arqueia. 5 a 8 repetições.', estruturas: ['transverso-do-abdome', 'obliquo-externo', 'reto-do-abdome', 'gluteo-maximo'] }
          ],
          dicas: [
            { titulo: 'Costelas sobre a pelve', texto: 'Imagine a caixa das costelas empilhada sobre a pelve, sem abrir na frente nem empinar atrás.' },
            { titulo: 'Solte o ar antes de descer', texto: 'Uma expiração longa baixa as costelas e aciona o abdome profundo. Mantenha um pouco dessa tensão.' },
            { titulo: 'Braço sobe até onde dá', texto: 'Se a lombar arqueia quando o bastão sobe, o limite está no ombro ou na torácica. Respeite essa altura.' },
            { titulo: 'Neutra não é reta', texto: 'A lombar tem uma curva suave natural. A ideia é manter essa curva, sem aumentar nem apagar.' }
          ],
          teste: {
            nome: 'Teste de Thomas',
            como: 'Sente na beira de uma cama alta e firme, deite abraçando os dois joelhos e solte uma perna, que fica pendurada para fora. Mantenha a outra junto ao peito e a lombar apoiada. Observe a coxa e o joelho da perna solta.',
            referencia: 'Coxa na horizontal, com o joelho dobrado em cerca de 80 graus ou mais, é bom. Coxa que fica acima da horizontal sugere iliopsoas encurtado; joelho que estica sugere reto femoral.'
          }
        },
        {
          id: 'lombar-arredonda',
          nome: 'Lombar arredonda no fundo',
          oQueSeVe: 'No fim da descida, a pelve enrola para baixo do corpo (retroversão) e a lombar perde a curva natural. É o que a academia chama de butt wink.',
          pontos: [
            'Lombar arredonda no fundo',
            'Pelve enrola para baixo do corpo',
            'Curva lombar some',
            'Aparece nos últimos graus da descida',
            'Curva volta logo que a subida começa'
          ],
          porQue: 'A flexão do quadril tem limite, dado pelo formato dos ossos e pelos tecidos de trás do quadril. Quando o fêmur chega lá e a descida continua, a pelve roda para trás e a lombar dobra para completar o movimento. Tornozelo travado e pouco controle do tronco antecipam esse ponto. Os isquiotibiais levam a culpa, mas raramente são a causa: com o joelho dobrado, quase não esticam. Sem carga, um pouco de arredondamento é comum. Com carga, a lombar dobrada deixa eretores da espinha e fáscia toracolombar esticados, segurando o peso em desvantagem.',
          presos: ['adutor-magno', 'piriforme', 'rotadores-profundos-do-quadril', 'soleo'],
          fracos: ['multifidos', 'transverso-do-abdome'],
          sobrecarga: ['fascia-toracolombar', 'eretores-da-espinha'],
          articulacaoChave: 'quadril',
          correcao: [
            { passo: 'soltar', titulo: 'Solte a parte de trás do quadril', texto: 'Sentada sobre a bolinha, apoie um glúteo e procure pontos sensíveis atrás e ao lado do quadril. Role devagar, 30 a 60 s por lado. Se a perna formigar, mude o ponto. Repita com o rolo na parte interna e posterior da coxa.', estruturas: ['gluteo-maximo', 'piriforme', 'rotadores-profundos-do-quadril', 'adutor-magno'] },
            { passo: 'mobilizar', titulo: 'Balanço em quatro apoios', texto: 'Em quatro apoios, joelhos um pouco afastados e lombar neutra. Leve o quadril para trás, na direção dos calcanhares, e pare assim que a lombar começar a arredondar. 10 a 15 repetições lentas.', estruturas: ['adutor-magno', 'gluteo-maximo'] },
            { passo: 'ativar', titulo: 'Braço e perna opostos em quatro apoios', texto: 'Em quatro apoios, estenda um braço e a perna oposta sem deixar a lombar se mexer, como se equilibrasse um copo de água nas costas. Segure 2 s e troque. 10 a 15 repetições lentas.', estruturas: ['multifidos', 'transverso-do-abdome', 'eretores-da-espinha', 'gluteo-maximo'] },
            { passo: 'integrar', titulo: 'Agache até a cadeira', texto: 'Agache em direção a uma cadeira firme, na altura em que a lombar ainda fica neutra. Descida de 3 s, toque de leve e suba. 5 a 8 repetições. Com o tempo, troque por um apoio mais baixo, como um degrau.', estruturas: ['multifidos', 'transverso-do-abdome', 'gluteo-maximo'] }
          ],
          dicas: [
            { titulo: 'Profundidade com lombar neutra', texto: 'Desça até o ponto em que a curva da lombar se mantém. Esse é o seu fundo útil por enquanto.' },
            { titulo: 'Teste outra largura de pés', texto: 'Pés um pouco mais afastados e abertos dão espaço ao quadril. O encaixe varia com a anatomia de cada pessoa.' },
            { titulo: 'Tensão antes de descer', texto: 'Solte um pouco de ar, firme o abdome ao redor da cintura e mantenha essa tensão até voltar.' },
            { titulo: 'Filme de lado', texto: 'O arredondamento é difícil de sentir. Um vídeo de lado mostra o ponto exato em que a pelve enrola.' }
          ],
          teste: {
            nome: 'Balanço em quatro apoios',
            como: 'Em quatro apoios, com a lombar neutra, leve o quadril devagar para trás, na direção dos calcanhares. Filme de lado ou peça para alguém observar o momento em que a lombar começa a arredondar.',
            referencia: 'Se a lombar arredonda cedo aqui, sem peso e sem depender do tornozelo, o limite costuma ser do quadril. Se só arredonda em pé, olhe para o tornozelo e o controle do tronco.'
          }
        },
        {
          id: 'bracos-caem',
          nome: 'Braços caem para a frente',
          oQueSeVe: 'Durante a descida, o bastão sai de cima da cabeça e vai para a frente. Os ombros enrolam, a parte alta das costas arredonda e os cotovelos podem dobrar.',
          pontos: [
            'Bastão vai para a frente da cabeça',
            'Ombros enrolam para a frente',
            'Torácica arredondada',
            'Cotovelos dobram',
            'Ombros sobem para as orelhas'
          ],
          porQue: 'Manter os braços na vertical pede flexão completa do ombro, extensão da coluna torácica e escápulas rodando para cima. Latíssimo do dorso, redondo maior e peitoral maior encurtados freiam a subida do úmero, e o peitoral menor segura a escápula inclinada para a frente. Se a torácica não estende e o serrátil anterior e as partes transversa e ascendente do trapézio (média e inferior) não giram nem firmam a escápula, os braços caem. O corpo busca o que falta arqueando a lombar ou encolhendo os ombros, com a parte descendente do trapézio (superior) e o levantador da escápula.',
          presos: ['latissimo-do-dorso', 'redondo-maior', 'peitoral-maior', 'peitoral-menor'],
          fracos: ['trapezio-transverso', 'trapezio-ascendente', 'serratil-anterior'],
          sobrecarga: ['trapezio-descendente', 'levantador-da-escapula'],
          articulacaoChave: 'ombro',
          correcao: [
            { passo: 'soltar', titulo: 'Solte o latíssimo e o peitoral', texto: 'Deitada de lado, rolo abaixo da axila: role a lateral das costas, 30 a 60 s por lado. Depois, bolinha entre a parede e o peito, perto do ombro, 30 a 60 s por lado. Não pressione o oco da axila.', estruturas: ['latissimo-do-dorso', 'redondo-maior', 'peitoral-maior', 'peitoral-menor'] },
            { passo: 'mobilizar', titulo: 'Alongamento na cadeira com bastão', texto: 'Ajoelhada diante da cadeira, cotovelos no assento e bastão nas mãos. Leve o peito na direção do chão, com as costelas baixas, até sentir a lateral das costas alongar e a torácica estender. 30 a 60 s.', estruturas: ['latissimo-do-dorso', 'redondo-maior', 'triceps-braquial'] },
            { passo: 'ativar', titulo: 'Y de bruços', texto: 'De bruços, testa apoiada na toalha, braços em Y e polegares para o teto. Levante os braços do chão levando as escápulas para baixo e para dentro, sem encolher os ombros. Segure 2 s. 10 a 15 repetições lentas.', estruturas: ['trapezio-ascendente', 'trapezio-transverso'] },
            { passo: 'integrar', titulo: 'Agache com pausa no fundo', texto: 'Bastão acima da cabeça, pegada larga. Desça em 3 s e pause 2 s no fundo, empurrando o bastão para o teto. Desça só até onde o bastão fica sobre o meio do pé. 5 repetições.', estruturas: ['trapezio-ascendente', 'serratil-anterior', 'deltoide'] }
          ],
          dicas: [
            { titulo: 'Empurre o bastão para o teto', texto: 'Braços ativos, cotovelos estendidos. Pense em alongar o corpo dos pés até as mãos.' },
            { titulo: 'Pegada mais larga ajuda', texto: 'Abrir as mãos no bastão reduz a exigência de mobilidade do ombro. Use isso enquanto ganha amplitude.' },
            { titulo: 'Costelas baixas', texto: 'Não ganhe altura arqueando a lombar. Se as costelas abrem, o braço subiu além do que o ombro permite.' },
            { titulo: 'Confira o bastão de lado', texto: 'Em vídeo de lado, o bastão fica na vertical do meio do pé, na linha das orelhas ou um pouco atrás.' }
          ],
          teste: {
            nome: 'Braços na parede',
            como: 'De costas para a parede, pés a um palmo dela e joelhos levemente dobrados. Encoste pelve, costas e cabeça. Suba os braços estendidos pela frente, polegares para cima, e tente tocar a parede acima da cabeça com os polegares.',
            referencia: 'Tocar a parede com os polegares, cotovelos estendidos, sem a lombar descolar nem as costelas abrirem, é bom. Se falta espaço, ombro, latíssimo ou torácica limitam.'
          }
        }
      ]
    },

    /* ================= Dobrar o quadril (levantamento terra romeno) ================= */
    {
      id: 'dobrar-quadril',
      nome: 'Dobrar o quadril (levantamento terra romeno)',
      nomeCurto: 'Dobrar o quadril',
      padrao: 'Dobrar o quadril',
      descricao: 'É a dobradiça de quadril: o tronco inclina porque o quadril vai para trás, com os joelhos pouco dobrados e a coluna neutra. É o padrão de pegar peso do chão. Vale observar porque mostra se o movimento vem do quadril, com glúteo máximo e isquiotibiais (posterior da coxa), ou se a lombar está dobrando no lugar dele.',
      comoFazer: [
        'Fique em pé, pés na largura do quadril e joelhos destravados. Segure um galão em cada mão ou a mochila à frente das coxas.',
        'Leve o quadril para trás, como se fosse fechar uma gaveta com o glúteo. O tronco inclina como uma peça só.',
        'Desça o peso rente às coxas e às canelas, em cerca de 3 s, até sentir o posterior da coxa esticar, sem a lombar arredondar.',
        'Suba empurrando o chão e trazendo o quadril para a frente, até ficar em pé com as costelas sobre a pelve.',
        'Para aprender, treine sem peso com o cabo de vassoura nas costas, tocando a cabeça, o meio das escápulas e o sacro.'
      ],
      ideal: {
        pontos: [
          'Coluna neutra da cabeça ao sacro',
          'Quadril vai para trás',
          'Joelhos pouco dobrados e parados',
          'Canelas quase na vertical',
          'Peso rente às pernas'
        ],
        explicacao: 'O movimento acontece no quadril. Glúteo máximo, isquiotibiais e adutor magno freiam a descida e estendem o quadril na subida. Eretores da espinha, multífidos e abdome trabalham em isometria, só para manter a coluna neutra, e o latíssimo do dorso segura o peso perto do corpo. A carga se divide entre quadril e tronco, sem a lombar dobrar.',
        ativacao: {
          principais: ['gluteo-maximo', 'biceps-femoral', 'semitendineo', 'semimembranaceo', 'adutor-magno'],
          estabilizadores: ['eretores-da-espinha', 'multifidos', 'transverso-do-abdome', 'obliquo-interno', 'latissimo-do-dorso', 'trapezio-transverso']
        }
      },
      compensacoes: [
        {
          id: 'lombar-arredonda',
          nome: 'Lombar arredonda',
          oQueSeVe: 'O tronco desce porque a coluna dobra, e não porque o quadril vai para trás. A lombar perde a curva, os ombros caem e o peso se afasta das pernas.',
          pontos: [
            'Lombar arredondada na descida',
            'Quadril quase não vai para trás',
            'Peso longe das pernas',
            'Ombros caídos à frente',
            'Pelve para e a coluna continua descendo'
          ],
          porQue: 'Os isquiotibiais nascem no túber isquiático e cruzam o joelho. Com o joelho quase estendido, eles já ficam esticados embaixo, e a dobradiça os estica em cima, no quadril. Se toleram pouco alongamento, seguram a pelve antes da hora; para o peso continuar descendo, a lombar dobra. Também pode ser falta de controle: quem ainda não aprendeu a separar quadril de coluna arredonda as costas mesmo com o posterior da coxa livre. Latíssimo do dorso frouxo deixa o peso se afastar, e eretores da espinha e fáscia toracolombar seguram a carga com a coluna dobrada. A elevação da perna estendida ajuda a diferenciar.',
          presos: ['biceps-femoral', 'semitendineo', 'semimembranaceo'],
          fracos: ['multifidos', 'transverso-do-abdome', 'gluteo-maximo', 'latissimo-do-dorso'],
          sobrecarga: ['eretores-da-espinha', 'fascia-toracolombar'],
          articulacaoChave: 'quadril',
          correcao: [
            { passo: 'soltar', titulo: 'Solte o posterior da coxa', texto: 'Sentada na cadeira firme, bolinha sob a coxa. Estenda e dobre o joelho devagar e mude a bolinha de lugar, do túber isquiático (osso de sentar) até perto do joelho. 30 a 60 s por lado.', estruturas: ['biceps-femoral', 'semitendineo', 'semimembranaceo'] },
            { passo: 'mobilizar', titulo: 'Alongue o posterior da coxa deitada', texto: 'Deitada de costas, passe a toalha pela sola do pé e suba a perna com o joelho quase estendido; a outra fica esticada no chão. Pare na tensão, sem dor, 30 a 60 s por lado. Formigamento no pé pede menos amplitude.', estruturas: ['biceps-femoral', 'semitendineo', 'semimembranaceo'] },
            { passo: 'ativar', titulo: 'Dobradiça com bastão nas costas', texto: 'Cabo de vassoura nas costas, tocando a cabeça, o meio das escápulas e o sacro. Leve o quadril para trás sem perder nenhum dos três contatos. 10 a 15 repetições lentas.', estruturas: ['multifidos', 'eretores-da-espinha', 'gluteo-maximo'] },
            { passo: 'integrar', titulo: 'Terra romeno até onde a lombar fica neutra', texto: 'Com galões ou mochila, desça em 3 s só até a altura em que a lombar ainda fica neutra, em geral perto dos joelhos. Suba apertando os glúteos. 6 a 10 repetições, sem perder a forma.', estruturas: ['gluteo-maximo', 'biceps-femoral', 'semitendineo', 'semimembranaceo'] }
          ],
          dicas: [
            { titulo: 'Quadril para trás primeiro', texto: 'Comece o movimento empurrando o quadril para trás, como para fechar uma gaveta com o glúteo.' },
            { titulo: 'Peso raspando nas pernas', texto: 'Mantenha o peso colado nas coxas e canelas. Quanto mais longe do corpo, mais a lombar trabalha.' },
            { titulo: 'Pare na tensão do posterior', texto: 'A descida termina quando o posterior da coxa estica e o quadril para de recuar, não quando o peso toca o chão.' },
            { titulo: 'Esterno longe do umbigo', texto: 'Mantenha a distância entre o esterno e o umbigo do começo ao fim. Se ela encurta, a coluna dobrou.' }
          ],
          teste: {
            nome: 'Elevação da perna estendida',
            como: 'Deitada de costas, pernas esticadas. Suba uma perna com o joelho estendido, ou peça para alguém subir, mantendo a outra no chão e a pelve parada. Observe o ângulo entre a perna e o chão quando a tensão aparece.',
            referencia: 'Cerca de 70 graus ou mais é bom: se a lombar arredonda mesmo assim, costuma faltar controle. Bem menos que isso, ou diferença clara entre os lados, sugere posterior da coxa com pouca tolerância ao alongamento.'
          }
        },
        {
          id: 'vira-agachamento',
          nome: 'Vira agachamento',
          oQueSeVe: 'Os joelhos dobram e avançam, o quadril desce em vez de ir para trás e o tronco fica mais em pé. Parece um agachamento raso com o peso nas mãos.',
          pontos: [
            'Joelhos dobram e avançam',
            'Quadril desce em vez de recuar',
            'Tronco quase em pé',
            'Canelas inclinam para a frente',
            'Parece um agachamento raso com peso'
          ],
          porQue: 'Dobrar o joelho afrouxa os isquiotibiais, porque eles cruzam o quadril e o joelho. É o atalho do corpo quando o posterior da coxa tolera pouco alongamento ou quando a dobradiça ainda não foi aprendida. Com o tronco mais em pé, glúteo máximo, isquiotibiais e eretores da espinha trabalham menos, e o quadríceps assume. Não é um movimento ruim em si, é um agachamento. Só deixa de treinar o que a dobradiça treina.',
          presos: ['biceps-femoral', 'semitendineo', 'semimembranaceo'],
          fracos: ['gluteo-maximo', 'eretores-da-espinha'],
          sobrecarga: ['vasto-lateral', 'vasto-medial', 'vasto-intermedio'],
          articulacaoChave: 'quadril',
          correcao: [
            { passo: 'soltar', titulo: 'Solte o posterior da coxa no rolo', texto: 'Sentada no chão, rolo sob uma coxa e mãos apoiadas atrás. Role devagar do túber isquiático até acima do joelho, 30 a 60 s por lado. Serve para reduzir a sensação de tensão por alguns minutos.', estruturas: ['biceps-femoral', 'semitendineo', 'semimembranaceo'] },
            { passo: 'mobilizar', titulo: 'Dobradiça com o glúteo na parede', texto: 'De costas para a parede, a um palmo dela. Com os joelhos levemente dobrados e parados, leve o quadril para trás até o glúteo tocar a parede. Afaste um pouco os pés e repita. 10 a 15 repetições.', estruturas: ['biceps-femoral', 'semitendineo', 'semimembranaceo', 'gluteo-maximo'] },
            { passo: 'ativar', titulo: 'Isometria na posição inclinada', texto: 'Faça a dobradiça até o tronco chegar a cerca de 45 graus, joelhos levemente dobrados, e segure de 20 a 40 s. Sinta posterior da coxa e glúteos trabalhando, com a coluna neutra.', estruturas: ['gluteo-maximo', 'biceps-femoral', 'semitendineo', 'semimembranaceo', 'eretores-da-espinha'] },
            { passo: 'integrar', titulo: 'Terra romeno de costas para a parede', texto: 'De costas para a parede, calcanhares a um pé de distância. Com galões ou mochila, desça em 3 s levando o quadril para trás até o glúteo tocar a parede de leve, com as canelas na vertical. Suba apertando os glúteos. 6 a 10 repetições.', estruturas: ['gluteo-maximo', 'biceps-femoral', 'semitendineo', 'semimembranaceo'] }
          ],
          dicas: [
            { titulo: 'Joelhos destravados e parados', texto: 'Dobre os joelhos um pouco no início e mantenha esse ângulo até o fim da descida.' },
            { titulo: 'Canelas na vertical', texto: 'Vista de lado, a canela fica quase reta. Se o joelho avança sobre o pé, virou agachamento.' },
            { titulo: 'O quadril viaja para trás', texto: 'Pense em afastar o glúteo dos calcanhares na horizontal, e não em baixar o corpo.' },
            { titulo: 'Procure a tensão atrás da coxa', texto: 'Sentir o posterior da coxa esticar é sinal de que a dobradiça está acontecendo no quadril.' }
          ],
          teste: {
            nome: 'Dobradiça com o glúteo na parede',
            como: 'De costas para a parede, calcanhares a um pé de distância dela. Com os joelhos levemente dobrados e parados, leve o quadril para trás até o glúteo tocar a parede, mantendo a coluna neutra.',
            referencia: 'Tocar a parede sem dobrar mais os joelhos e sem arredondar a lombar mostra que o padrão existe. Se não toca, falta tolerância do posterior da coxa ou prática do movimento.'
          }
        },
        {
          id: 'hiperextensao-no-topo',
          nome: 'Lombar estende demais no topo',
          oQueSeVe: 'Ao terminar a subida, o tronco passa da vertical e inclina para trás. As costelas abrem, a pelve avança além da linha dos tornozelos e a lombar arqueia.',
          pontos: [
            'Tronco inclina para trás no topo',
            'Costelas abertas à frente',
            'Pelve empurrada à frente dos tornozelos',
            'Ombros ficam atrás do quadril',
            'Lombar arqueia no fim da subida'
          ],
          porQue: 'O fim da subida é extensão do quadril, trabalho do glúteo máximo. Se ele não completa o movimento, ou se flexores do quadril presos não deixam o quadril chegar à extensão, os eretores da espinha e o quadrado do lombo terminam o gesto arqueando a lombar. Às vezes é só hábito: a pessoa entende "terminar o movimento" como jogar os ombros para trás. Abdome que não segura as costelas facilita.',
          presos: ['psoas-maior', 'iliaco', 'reto-femoral'],
          fracos: ['gluteo-maximo', 'reto-do-abdome', 'obliquo-externo', 'transverso-do-abdome'],
          sobrecarga: ['eretores-da-espinha', 'quadrado-do-lombo'],
          articulacaoChave: 'quadril',
          correcao: [
            { passo: 'soltar', titulo: 'Solte a frente da coxa', texto: 'De bruços, rolo sob a frente de uma coxa. Role do quadril até acima do joelho, 30 a 60 s por lado. Nos pontos mais sensíveis, dobre e estenda o joelho devagar.', estruturas: ['reto-femoral'] },
            { passo: 'mobilizar', titulo: 'Alongue os flexores do quadril', texto: 'Meio ajoelhada, joelho de trás sobre a toalha dobrada. Aperte o glúteo desse lado, encaixe a pelve e avance o quadril sem arquear a lombar. 30 a 60 s por lado.', estruturas: ['psoas-maior', 'iliaco', 'reto-femoral'] },
            { passo: 'ativar', titulo: 'Ponte de glúteo com costelas baixas', texto: 'Deitada de costas, joelhos dobrados. Solte o ar, baixe as costelas e suba o quadril só até alinhar ombros, quadril e joelhos. Segure 2 s no alto. 10 a 15 repetições lentas.', estruturas: ['gluteo-maximo', 'obliquo-externo', 'reto-do-abdome'] },
            { passo: 'integrar', titulo: 'Termine em pé, não para trás', texto: 'Terra romeno com descida de 3 s. Na subida, aperte os glúteos e pare quando orelha, ombro, quadril e tornozelo ficarem alinhados. Segure 1 s nessa posição. 6 a 10 repetições.', estruturas: ['gluteo-maximo'] }
          ],
          dicas: [
            { titulo: 'Termine alta, não para trás', texto: 'O movimento acaba quando você está em pé, com orelha, ombro, quadril e tornozelo na mesma linha.' },
            { titulo: 'Aperte os glúteos no fim', texto: 'Quem fecha a subida é o glúteo máximo, que leva o quadril à frente até ficar embaixo do tronco.' },
            { titulo: 'Costelas sobre a pelve', texto: 'No topo, solte um pouco de ar e mantenha as costelas baixas, empilhadas sobre a pelve.' },
            { titulo: 'Ombros não lideram', texto: 'Não jogue os ombros para trás para terminar. Eles sobem junto com o tronco, como uma peça só.' }
          ],
          teste: {
            nome: 'Ponte unilateral',
            como: 'Deitada de costas, joelhos dobrados, suba o quadril. Estenda uma perna, mantendo as coxas paralelas, e segure 10 s. Repita do outro lado.',
            referencia: 'Segurar 10 s com a pelve nivelada, sentindo o glúteo, sem arquear a lombar nem ter cãibra no posterior da coxa, é bom. Se a lombar ou o posterior assumem, isso sugere glúteo pouco ativo.'
          }
        }
      ]
    }
  ]);
})(window.CinesiAtlas);
