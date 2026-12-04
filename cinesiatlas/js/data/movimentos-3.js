/* CinesiAtlas · Comparação Biomecânica, parte 3.
   Movimentos: postura em pé, elevação dos braços acima da cabeça, apoio numa perna só e ponte de glúteo.
   Conteúdo educativo, não diagnóstico. Padrão frequente não é regra: cada compensação traz um teste caseiro para conferir. */
(function (CA) {
  'use strict';
  CA.data.add('movimentos', [
    /* ============================== POSTURA EM PÉ ============================== */
    {
      id: 'postura-em-pe',
      nome: 'Postura em pé',
      nomeCurto: 'Postura em pé',
      padrao: 'Postura',
      descricao: 'Ficar em pé parada, vista de lado, usando uma linha vertical imaginária (fio de prumo) como referência. Vale observar porque é o ponto de partida de quase todo movimento e mostra onde o corpo se apoia quando você não está pensando nisso. A linha é uma referência, não uma regra: pequenos desvios são comuns e, sozinhos, não indicam problema.',
      comoFazer: [
        'Fique descalça, de lado para a câmera do celular, pés na largura do quadril e braços soltos.',
        'Marche no lugar por alguns segundos e pare. Não se arrume: a ideia é ver a postura de costume.',
        'Tire uma foto de corpo inteiro, com a câmera na altura do quadril.',
        'Na foto, trace uma linha vertical que comece logo à frente do maléolo lateral (osso de fora do tornozelo).',
        'Veja onde ficam, em relação à linha, o joelho, o trocanter maior (osso saliente da lateral do quadril), o ombro e a orelha.'
      ],
      ideal: {
        pontos: [
          'Orelha na linha do ombro',
          'Ombro na linha do quadril',
          'Costelas sobre a pelve',
          'Pelve neutra, curva lombar suave',
          'Joelhos soltos, peso no meio do pé'
        ],
        explicacao: 'Com cabeça, tórax e pelve empilhados, a linha da gravidade passa perto do centro das articulações e ficar em pé custa pouco. Quem mais trabalha é o sóleo, que controla a oscilação do corpo sobre o tornozelo, com atividade baixa dos eretores da espinha, dos multífidos e do abdome profundo. As curvas naturais da coluna se mantêm e nenhuma região fica pendurada só nos ligamentos.',
        ativacao: {
          principais: ['soleo', 'eretores-da-espinha', 'multifidos'],
          estabilizadores: ['gastrocnemio', 'transverso-do-abdome', 'obliquo-interno', 'longo-do-pescoco', 'trapezio-transverso', 'trapezio-ascendente', 'intrinsecos-do-pe']
        }
      },
      compensacoes: [
        {
          id: 'cruzado-superior',
          nome: 'Cabeça à frente e ombros enrolados',
          oQueSeVe: 'De lado, a orelha fica à frente do ombro e o queixo aponta para a frente e para cima. Os ombros rodam para dentro, a parte alta das costas arredonda e as palmas das mãos tendem a virar para trás.',
          pontos: [
            'Orelha à frente do ombro',
            'Queixo projetado, nuca encurtada',
            'Ombros rodados para a frente',
            'Parte alta das costas arredondada',
            'Escápulas afastadas e tombadas à frente'
          ],
          porQue: 'É o padrão que Janda descreveu como cruzado superior. Quando a coluna torácica fica rígida em flexão, a parte baixa do pescoço vai para a frente e a parte alta estende para manter o olhar na horizontal, o que encurta os suboccipitais. Na frente, o peitoral menor puxa o processo coracoide e tomba a escápula. Flexores profundos do pescoço, partes transversa e ascendente do trapézio e serrátil anterior costumam trabalhar pouco, e a parte descendente do trapézio e o levantador da escápula sustentam a cabeça o dia todo. É uma tendência, não uma regra: o teste da parede mostra o quanto vale para você.',
          presos: ['suboccipitais', 'esternocleidomastoideo', 'peitoral-menor', 'peitoral-maior'],
          fracos: ['longo-do-pescoco', 'trapezio-transverso', 'trapezio-ascendente', 'serratil-anterior', 'romboides'],
          sobrecarga: ['trapezio-descendente', 'levantador-da-escapula', 'esplenios'],
          articulacaoChave: 'toracica',
          correcao: [
            { passo: 'soltar', titulo: 'Solte o peitoral e a base do crânio', texto: 'Bolinha entre o peito e a parede, logo abaixo da clavícula, perto do ombro: pressione e mova devagar. Depois, deitada de costas, bolinha sob a base do crânio, só com o peso da cabeça. 30 a 60 s por região. O alívio dura minutos: aproveite para mobilizar em seguida.', estruturas: ['peitoral-menor', 'peitoral-maior', 'suboccipitais'] },
            { passo: 'mobilizar', titulo: 'Estenda a torácica e alongue o peitoral', texto: 'Rolo atravessado sob a parte alta das costas, mãos apoiando a cabeça: estenda a coluna torácica sobre ele 10 a 15 vezes, com as costelas de baixo quietas. Depois, antebraço no batente da porta, cotovelo na altura do ombro, e gire o tronco para o outro lado, 30 a 60 s por lado.', estruturas: ['peitoral-maior', 'peitoral-menor'] },
            { passo: 'ativar', titulo: 'Aceno de queixo e W na parede', texto: 'Deitada de costas, faça um pequeno sim com a cabeça, aproximando o queixo da garganta sem tirar a cabeça do chão: 10 vezes, segurando 5 s. Depois, de costas para a parede, braços em W: junte as escápulas para trás e para baixo, 10 a 15 repetições lentas.', estruturas: ['longo-do-pescoco', 'trapezio-transverso', 'trapezio-ascendente', 'romboides'] },
            { passo: 'integrar', titulo: 'Remada em pé com elástico', texto: 'Prenda o elástico na maçaneta de uma porta trancada. Em pé, com a nuca longa, puxe os cotovelos para trás juntando as escápulas, sem subir os ombros nem projetar o queixo. Volte em 3 s. 10 a 15 repetições, parando perto da falha.', estruturas: ['trapezio-transverso', 'trapezio-ascendente', 'romboides', 'latissimo-do-dorso'] }
          ],
          dicas: [
            { titulo: 'Cresça pela nuca', texto: 'Imagine um fio puxando o topo da cabeça para o teto. O queixo recua sozinho, sem você forçar.' },
            { titulo: 'Esterno para cima, sem empinar', texto: 'Suba o esterno um dedo e mantenha as costelas de baixo quietas. Abrir o peito não é arquear a lombar.' },
            { titulo: 'Tela na altura dos olhos', texto: 'Suba o celular e o monitor até a linha dos olhos. A cabeça acompanha aquilo que você olha por muitas horas.' },
            { titulo: 'Mude de posição', texto: 'Nenhuma postura aguenta horas seguidas. Levante, mexa os ombros e varie a posição a cada 30 a 40 minutos.' }
          ],
          teste: {
            nome: 'Cabeça e braços na parede',
            como: 'De costas para a parede, calcanhares a um palmo dela, glúteos e parte alta das costas encostados. Veja se a cabeça encosta com o olhar na horizontal. Depois abra os braços em W e tente encostar cotovelos e dorso das mãos, sem empinar as costelas.',
            referencia: 'Bom: cabeça, cotovelos e mãos encostam com as costelas baixas. Cabeça que só encosta levantando o queixo aponta pescoço e torácica. Braços que não encostam apontam peitorais e torácica.'
          }
        },
        {
          id: 'cruzado-inferior',
          nome: 'Pelve tombada à frente e lombar arqueada',
          oQueSeVe: 'De lado, a pelve tomba para a frente: a espinha ilíaca anterossuperior desce e o cóccix sobe. A curva da lombar aumenta, o abdome projeta para a frente e o glúteo fica empinado.',
          pontos: [
            'Pelve tombada à frente (anteversão)',
            'Curva lombar aumentada',
            'Abdome projetado à frente',
            'Costelas de baixo abertas',
            'Quadril em leve flexão'
          ],
          porQue: 'É o padrão cruzado inferior de Janda. Ilíaco e reto femoral puxam a frente da pelve para baixo, o psoas maior puxa a lombar para a frente e os eretores da espinha puxam a parte de trás da pelve para cima: juntos, giram a pelve em anteversão. O giro contrário depende do abdome e do glúteo máximo, que costumam estar pouco ativos. Como o quadril não chega à extensão, a lombar, que deveria ficar estável, fica estendida e comprime mais as articulações zigapofisárias (facetas). Os isquiotibiais ficam esticados e podem parecer presos sem estar curtos. Alguma anteversão é normal e varia de pessoa para pessoa.',
          presos: ['psoas-maior', 'iliaco', 'reto-femoral', 'tensor-da-fascia-lata'],
          fracos: ['reto-do-abdome', 'obliquo-externo', 'transverso-do-abdome', 'gluteo-maximo'],
          sobrecarga: ['eretores-da-espinha', 'quadrado-do-lombo'],
          articulacaoChave: 'quadril',
          correcao: [
            { passo: 'soltar', titulo: 'Solte a frente do quadril e da coxa', texto: 'De bruços, rolo sob a frente da coxa: role devagar do quadril até acima do joelho. Depois, bolinha na frente da lateral do quadril, logo abaixo e atrás da espinha ilíaca anterossuperior, onde fica o tensor da fáscia lata. 30 a 60 s por região e por lado.', estruturas: ['reto-femoral', 'tensor-da-fascia-lata'] },
            { passo: 'mobilizar', titulo: 'Alongue os flexores do quadril, de joelhos', texto: 'Ajoelhe sobre uma toalha, com a outra perna à frente. Encaixe a pelve, levando o púbis na direção do umbigo, e aperte o glúteo do lado de trás. Só então leve o quadril um pouco à frente, sem arquear a lombar. 30 a 60 s por lado.', estruturas: ['psoas-maior', 'iliaco', 'reto-femoral'] },
            { passo: 'ativar', titulo: 'Báscula da pelve e ponte de glúteo', texto: 'Deitada de costas, joelhos dobrados. Solte o ar e gire a pelve até a lombar apoiar de leve no chão, 10 repetições. Depois, mantendo esse encaixe, suba o quadril em ponte: 10 a 15 repetições lentas, segurando 2 s no alto.', estruturas: ['reto-do-abdome', 'obliquo-externo', 'transverso-do-abdome', 'gluteo-maximo'] },
            { passo: 'integrar', titulo: 'Em pé, costelas sobre a pelve', texto: 'De costas para a parede, calcanhares a um palmo dela. Solte os joelhos, solte o ar e encaixe a pelve até sobrar só o espaço de uma mão atrás da lombar. Segure 20 a 40 s, com os glúteos levemente contraídos. Depois dê alguns passos mantendo a sensação.', estruturas: ['gluteo-maximo', 'obliquo-externo', 'transverso-do-abdome'] }
          ],
          dicas: [
            { titulo: 'Pelve como bacia de água', texto: 'Imagine a pelve como uma bacia cheia. Na anteversão a água escorre pela frente. Nivele até ela parar de derramar.' },
            { titulo: 'Solte os joelhos', texto: 'Joelho travado para trás costuma vir junto com a pelve tombada. Deixe uma folga mínima, sem chegar a dobrar.' },
            { titulo: 'Costelas descem com o ar', texto: 'Ao soltar o ar, sinta as costelas de baixo descerem na direção da pelve. É o abdome fechando a frente do tronco.' },
            { titulo: 'Sem achatar a lombar', texto: 'A meta é uma curva suave, não uma lombar reta. Encaixar demais só troca um exagero por outro.' }
          ],
          teste: {
            nome: 'Teste de Thomas em casa',
            como: 'Sente na beirada de uma cama firme ou de uma mesa resistente. Deite abraçando um joelho junto ao peito, até a lombar apoiar, e deixe a outra perna pender solta para fora. Observe a altura da coxa solta e o ângulo do joelho. Repita do outro lado.',
            referencia: 'Bom: coxa solta na horizontal ou abaixo, com o joelho perto de 90 graus. Coxa alta sugere iliopsoas curto. Joelho que estica sugere reto femoral curto. Se passa bem, falta mais controle do que comprimento.'
          }
        },
        {
          id: 'quadril-a-frente',
          nome: 'Quadril empurrado à frente (sway-back)',
          oQueSeVe: 'De lado, a pelve desliza para a frente dos tornozelos e o tronco recua para equilibrar. O quadril fica estendido além do neutro, a pelve tende a rodar para trás, os joelhos travam e a parte alta das costas arredonda.',
          pontos: [
            'Pelve à frente da linha dos tornozelos',
            'Tronco inclinado para trás',
            'Joelhos travados em hiperextensão',
            'Glúteo achatado, pelve em retroversão',
            'Costas arredondadas, cabeça à frente'
          ],
          porQue: 'No sway-back o corpo economiza músculo e se pendura nas estruturas passivas. Com a pelve à frente, o quadril passa da extensão neutra e quem segura é o ligamento iliofemoral, na frente da articulação. O glúteo máximo quase não trabalha, e iliopsoas e oblíquo externo ficam alongados e tendem a enfraquecer, enquanto os isquiotibiais (posteriores da coxa) mantêm a pelve rodada para trás. O reto do abdome segura o tronco que recua e a coluna torácica arredonda. Parece com a lombar arqueada, mas aqui a pelve roda para o outro lado: o teste ajuda a diferenciar.',
          presos: ['biceps-femoral', 'semitendineo', 'semimembranaceo'],
          fracos: ['gluteo-maximo', 'psoas-maior', 'iliaco', 'obliquo-externo', 'multifidos', 'longo-do-pescoco'],
          sobrecarga: ['reto-do-abdome'],
          articulacaoChave: 'lombar',
          correcao: [
            { passo: 'soltar', titulo: 'Solte o posterior da coxa', texto: 'Sentada numa cadeira firme, bolinha sob a parte de trás da coxa. Estenda e dobre o joelho devagar, mudando a bolinha de lugar entre o túber isquiático (osso de sentar) e o joelho. 30 a 60 s por lado. O efeito dura minutos: siga para o próximo passo.', estruturas: ['biceps-femoral', 'semitendineo', 'semimembranaceo'] },
            { passo: 'mobilizar', titulo: 'Alongue o posterior e abra a torácica', texto: 'Deitada de costas, toalha na sola do pé: suba a perna estendida até sentir a parte de trás da coxa, 30 a 60 s por lado. Depois, rolo atravessado sob a parte alta das costas, mãos apoiando a cabeça: estenda a coluna torácica sobre ele 10 a 15 vezes.', estruturas: ['biceps-femoral', 'semitendineo', 'semimembranaceo'] },
            { passo: 'ativar', titulo: 'Ative glúteo e flexores do quadril', texto: 'Ponte de glúteo: 10 a 15 repetições lentas, 2 s no alto. Depois, em pé com as costas na parede, suba um joelho acima da linha do quadril e segure 5 s, sem deixar a pelve rodar para trás. 10 repetições por lado.', estruturas: ['gluteo-maximo', 'psoas-maior', 'iliaco'] },
            { passo: 'integrar', titulo: 'Empilhe a pelve sobre os tornozelos', texto: 'De lado para o espelho, solte os joelhos e recue a pelve até ela ficar sobre os tornozelos. Traga o peito para cima da pelve e cresça pela nuca. Segure 20 a 40 s respirando. Repita ao longo do dia, sempre que se perceber pendurada.', estruturas: ['gluteo-maximo', 'obliquo-externo', 'multifidos'] }
          ],
          dicas: [
            { titulo: 'Pelve em cima dos tornozelos', texto: 'Vista de lado, a pelve fica sobre os tornozelos, não à frente deles. Divida o peso entre calcanhar e antepé.' },
            { titulo: 'Destrave os joelhos', texto: 'Tire os joelhos do fim de curso, com uma folga mínima. Isso já ajuda a trazer a pelve para trás.' },
            { titulo: 'Esterno sobre o púbis', texto: 'O peito fica em cima da pelve. No sway-back ele recua enquanto a pelve avança.' },
            { titulo: 'Glúteo ativo, sem apertar', texto: 'Basta um tônus leve nos glúteos. Apertar com força empurra o quadril para a frente de novo.' }
          ],
          teste: {
            nome: 'Foto de lado com linha vertical',
            como: 'Peça uma foto de lado, em pé como de costume. Trace uma linha vertical a partir de um ponto logo à frente do maléolo lateral. Veja onde ficam o trocanter maior (osso saliente da lateral do quadril), o ombro e a orelha.',
            referencia: 'Bom: trocanter, ombro e orelha perto da linha. Trocanter à frente com ombro atrás sugere sway-back. Lombar bem arqueada, com a pelve tombada à frente, é o outro padrão.'
          }
        }
      ]
    },

    /* ==================== ELEVAÇÃO DOS BRAÇOS ACIMA DA CABEÇA ==================== */
    {
      id: 'elevacao-dos-bracos',
      nome: 'Elevação dos braços acima da cabeça',
      nomeCurto: 'Elevação dos braços',
      padrao: 'Ombro',
      descricao: 'Levar os dois braços estendidos da lateral do corpo até acima da cabeça, pela frente (flexão do ombro). Parece simples, mas pede três coisas ao mesmo tempo: o úmero gira na cavidade glenoidal, a escápula roda para cima e a coluna torácica estende um pouco. Quando uma delas falta, a lombar ou o pescoço entram para completar o gesto.',
      comoFazer: [
        'Fique em pé, pés na largura do quadril, costelas sobre a pelve e braços ao lado do corpo.',
        'Com os cotovelos estendidos e as palmas voltadas uma para a outra, suba os braços pela frente, devagar.',
        'Vá até onde conseguir sem arquear a lombar, sem encolher os ombros e sem dobrar os cotovelos.',
        'Desça em 3 s pelo mesmo caminho. Faça 5 repetições e filme de lado e de costas.'
      ],
      ideal: {
        pontos: [
          'Braços na linha das orelhas',
          'Costelas baixas, lombar neutra',
          'Escápulas rodam para cima',
          'Ombros longe das orelhas',
          'Cotovelos estendidos, pescoço longo'
        ],
        explicacao: 'O deltoide e o supraespinal elevam o úmero, enquanto infraespinal, redondo menor e subescapular mantêm a cabeça do úmero centrada na cavidade glenoidal. A escápula acompanha: serrátil anterior e trapézio rodam a cavidade glenoidal para cima, cerca de 1 grau de escápula para cada 2 graus da articulação do ombro. A coluna torácica estende um pouco no fim e o abdome segura as costelas, então a lombar não precisa participar.',
        ativacao: {
          principais: ['deltoide', 'supraespinal', 'serratil-anterior', 'trapezio-descendente', 'trapezio-ascendente'],
          estabilizadores: ['infraespinal', 'redondo-menor', 'subescapular', 'trapezio-transverso', 'obliquo-externo', 'reto-do-abdome', 'transverso-do-abdome', 'eretores-da-espinha']
        }
      },
      compensacoes: [
        {
          id: 'lombar-arqueia',
          nome: 'Lombar arqueia e costelas sobem',
          oQueSeVe: 'De lado, os braços até chegam ao alto, mas as costelas de baixo abrem para a frente e a curva da lombar aumenta. O tronco inclina para trás: o movimento que falta no ombro aparece na coluna.',
          pontos: [
            'Lombar arqueia no fim da subida',
            'Costelas de baixo abrem para a frente',
            'Tronco inclina para trás',
            'Ombro não completa a flexão sozinho',
            'Cotovelos dobram ou abrem para fora'
          ],
          porQue: 'O latíssimo do dorso vai da fáscia toracolombar e da crista ilíaca até o úmero. Quando está curto, o braço que sobe puxa a lombar em extensão e a pelve em anteversão. Redondo maior e peitorais limitam a flexão do ombro do mesmo jeito, e uma coluna torácica que não estende tira os últimos graus do gesto. Se o abdome não segura as costelas, a lombar, que deveria ficar estável, estende para emprestar amplitude. O teste deitada separa falta de mobilidade de falta de controle.',
          presos: ['latissimo-do-dorso', 'redondo-maior', 'peitoral-maior', 'peitoral-menor'],
          fracos: ['reto-do-abdome', 'obliquo-externo', 'transverso-do-abdome', 'serratil-anterior', 'trapezio-ascendente'],
          sobrecarga: ['eretores-da-espinha'],
          articulacaoChave: 'ombro',
          correcao: [
            { passo: 'soltar', titulo: 'Solte o latíssimo do dorso', texto: 'Deitada de lado, braço de baixo estendido acima da cabeça, rolo logo abaixo da axila, na borda de trás. Role devagar um palmo para baixo, pela lateral das costelas. 30 a 60 s por lado. Se preferir, use a bolinha contra a parede.', estruturas: ['latissimo-do-dorso', 'redondo-maior'] },
            { passo: 'mobilizar', titulo: 'Alongue o latíssimo na cadeira', texto: 'Ajoelhe diante de uma cadeira firme e apoie os cotovelos no assento, segurando o cabo de vassoura com as palmas para cima. Leve o quadril para trás e o peito na direção do chão, com as costelas fechadas, 30 a 60 s. Depois, estenda a coluna torácica sobre o rolo 10 vezes.', estruturas: ['latissimo-do-dorso', 'redondo-maior'] },
            { passo: 'ativar', titulo: 'Braços para trás com as costelas baixas', texto: 'Deitada de costas, joelhos dobrados, lombar apoiada de leve no chão. Solte o ar, desça as costelas e leve os braços estendidos para trás da cabeça, só até onde a lombar não descola. 10 a 15 repetições lentas.', estruturas: ['reto-do-abdome', 'obliquo-externo', 'transverso-do-abdome'] },
            { passo: 'integrar', titulo: 'Elevação de costas para a parede', texto: 'De costas para a parede, pés a um palmo dela, lombar quase encostada. Suba os braços pela frente sem deixar a lombar se afastar nem as costelas abrirem. Pare onde perder o controle e desça em 3 s. 8 a 10 repetições.', estruturas: ['serratil-anterior', 'trapezio-ascendente', 'obliquo-externo'] }
          ],
          dicas: [
            { titulo: 'Costelas descem antes', texto: 'Solte o ar e sinta as costelas de baixo descerem. Só então comece a subir os braços.' },
            { titulo: 'Pare onde a lombar entra', texto: 'A amplitude que vale é a que o ombro faz sozinho. Se a lombar arqueou, você passou do limite de hoje.' },
            { titulo: 'Palmas uma para a outra', texto: 'Com as palmas voltadas uma para a outra, o úmero não roda para dentro e o ombro costuma subir mais livre.' },
            { titulo: 'Glúteos de leve', texto: 'Um aperto leve nos glúteos ajuda a segurar a pelve quando os braços sobem.' }
          ],
          teste: {
            nome: 'Braços acima da cabeça, deitada',
            como: 'Deite de costas com os joelhos dobrados e a lombar apoiada de leve no chão. Com os cotovelos estendidos e as palmas voltadas uma para a outra, leve os braços para trás da cabeça, sem deixar a lombar descolar nem as costelas abrirem.',
            referencia: 'Bom: os braços chegam ao chão, ou quase, com a lombar apoiada. Se param bem antes, falta mobilidade de ombro ou de torácica. Se chegam deitada, mas a lombar arqueia em pé, falta controle.'
          }
        },
        {
          id: 'ombros-sobem',
          nome: 'Ombros sobem até as orelhas',
          oQueSeVe: 'De costas, os ombros encolhem logo no começo da subida e o pescoço some entre eles. A escápula sobe em vez de rodar, e a margem medial ou o ângulo inferior pode descolar das costelas.',
          pontos: [
            'Ombros encolhem em direção às orelhas',
            'Escápula sobe em vez de rodar',
            'Pescoço encurta e fica tenso',
            'Ponta da escápula descola das costelas',
            'Braço perde amplitude no alto'
          ],
          porQue: 'Para o braço subir, a escápula precisa rodar para cima. Três forças fazem esse giro: a parte descendente do trapézio eleva a ponta do ombro, a parte ascendente puxa a espinha da escápula para baixo e o serrátil anterior leva o ângulo inferior para a frente e para fora. Quando serrátil e parte ascendente entram pouco ou atrasados, a parte descendente e o levantador da escápula assumem, e a escápula só sobe. Peitoral menor curto mantém a escápula tombada, e um ombro com pouca mobilidade também usa o encolher como atalho. O teste mostra qual é o seu caso.',
          presos: ['peitoral-menor', 'latissimo-do-dorso'],
          fracos: ['serratil-anterior', 'trapezio-ascendente', 'trapezio-transverso', 'infraespinal'],
          sobrecarga: ['trapezio-descendente', 'levantador-da-escapula'],
          articulacaoChave: 'escapula',
          correcao: [
            { passo: 'soltar', titulo: 'Solte o alto do ombro e o peitoral menor', texto: 'Deitada de costas, joelhos dobrados, bolinha sob o músculo entre o pescoço e a ponta do ombro. Depois, em pé, bolinha entre o peito e a parede, logo abaixo da clavícula, perto do ombro. 30 a 60 s por região. A sensação de preso no alto do ombro costuma ser sobrecarga, não encurtamento.', estruturas: ['trapezio-descendente', 'levantador-da-escapula', 'peitoral-menor'] },
            { passo: 'mobilizar', titulo: 'Alongue o peitoral e o latíssimo', texto: 'Antebraço no batente da porta, cotovelo um pouco acima do ombro, e gire o tronco para o outro lado: 30 a 60 s por lado. Depois, segure o batente com as duas mãos, braços estendidos, e leve o quadril para trás até sentir a lateral das costas: 30 a 60 s.', estruturas: ['peitoral-menor', 'peitoral-maior', 'latissimo-do-dorso'] },
            { passo: 'ativar', titulo: 'Deslize os antebraços na parede', texto: 'De frente para a parede, antebraços apoiados e paralelos. Empurre a parede de leve, afastando o peito dela, e deslize os braços para cima sem encolher os ombros. No alto, tire as mãos da parede por 2 s. 10 a 15 repetições lentas.', estruturas: ['serratil-anterior', 'trapezio-ascendente'] },
            { passo: 'integrar', titulo: 'Elevação em Y com garrafas', texto: 'Em pé, uma garrafa em cada mão. Suba os braços em Y, um pouco abertos à frente do corpo, polegares para cima, sem encolher os ombros no começo. Desça em 3 s. 8 a 12 repetições, parando perto da falha ou quando o ombro subir.', estruturas: ['deltoide', 'supraespinal', 'serratil-anterior', 'trapezio-ascendente'] }
          ],
          dicas: [
            { titulo: 'Pescoço longo no começo', texto: 'Mantenha a distância entre a orelha e o ombro nos primeiros graus da subida. Olhe para a frente, sem projetar o queixo.' },
            { titulo: 'Deixe a escápula rodar', texto: 'Não prenda as escápulas para baixo e para trás. Elas precisam girar e abrir para o braço subir.' },
            { titulo: 'Treine no plano da escápula', texto: 'Se encolher pela frente, suba com os braços um pouco abertos, cerca de 30 graus à frente da lateral do corpo.' },
            { titulo: 'Subir um pouco é normal', texto: 'No fim do movimento a escápula sobe um pouco, e isso é esperado. O desvio é encolher logo nos primeiros graus.' }
          ],
          teste: {
            nome: 'Elevação filmada de costas',
            como: 'Com as costas à mostra, filme de trás 5 elevações lentas dos braços, subindo em 3 s e descendo em 3 s. Observe quando os ombros começam a subir, se as duas escápulas rodam juntas e se a margem medial descola das costelas na descida.',
            referencia: 'Bom: escápulas simétricas, que rodam sem encolher no começo e descem coladas às costelas. Encolher cedo ou descolar na descida sugere pouco controle de serrátil e trapézio. Assimetria grande pede avaliação profissional.'
          }
        }
      ]
    },

    /* ============================ APOIO NUMA PERNA SÓ ============================ */
    {
      id: 'apoio-unipodal',
      nome: 'Apoio numa perna só',
      nomeCurto: 'Apoio numa perna só',
      padrao: 'Equilíbrio',
      descricao: 'Ficar em pé sobre uma perna, com a outra suspensa. É o que acontece a cada passo da caminhada e da corrida, por isso vale observar parada. Mostra se os abdutores do quadril seguram a pelve nivelada e se pé, joelho e quadril ficam alinhados sob o peso do corpo inteiro.',
      comoFazer: [
        'Fique descalça diante do espelho, pés na largura do quadril, mãos nas cristas ilíacas (os ossos da cintura).',
        'Passe o peso para um pé, sem jogar o quadril para o lado.',
        'Tire o outro pé do chão dobrando o joelho, sem encostar uma perna na outra.',
        'Fique 30 s olhando para a frente. Observe a linha da cintura, o joelho de apoio e o arco do pé.',
        'Troque de lado e compare.'
      ],
      ideal: {
        pontos: [
          'Pelve nivelada',
          'Tronco vertical, sem inclinar',
          'Quadril sobre o pé de apoio',
          'Joelho na linha do segundo dedo',
          'Arco do pé firme, dedos soltos'
        ],
        explicacao: 'Numa perna só, o peso do corpo cai por dentro do quadril de apoio e tenta derrubar a pelve para o lado da perna suspensa. Glúteo médio e glúteo mínimo do lado de apoio seguram a pelve nivelada, com ajuda do tensor da fáscia lata e das fibras superiores do glúteo máximo. Embaixo, os músculos do pé e do tornozelo fazem pequenos ajustes o tempo todo, e o tronco fica vertical sem precisar inclinar.',
        ativacao: {
          principais: ['gluteo-medio', 'gluteo-minimo', 'gluteo-maximo'],
          estabilizadores: ['tensor-da-fascia-lata', 'rotadores-profundos-do-quadril', 'obliquo-interno', 'obliquo-externo', 'quadrado-do-lombo', 'fibulares', 'tibial-posterior', 'soleo', 'intrinsecos-do-pe']
        }
      },
      compensacoes: [
        {
          id: 'pelve-cai',
          nome: 'Pelve cai do lado oposto',
          oQueSeVe: 'De frente, a crista ilíaca do lado da perna suspensa desce abaixo da do lado de apoio. O quadril de apoio escapa para fora e, muitas vezes, o tronco inclina para o lado de apoio para disfarçar a queda.',
          pontos: [
            'Pelve desce do lado da perna suspensa',
            'Quadril de apoio escapa para fora',
            'Tronco inclina para o lado de apoio',
            'Joelho de apoio tende a cair para dentro',
            'Cintura encurta do lado de apoio'
          ],
          porQue: 'É o sinal de Trendelenburg. Em apoio numa perna, o peso do corpo roda a pelve para baixo do lado suspenso, e quem freia essa queda são os abdutores do quadril de apoio: glúteo médio e glúteo mínimo, inervados pelo nervo glúteo superior (L4–S1). Se a força ou o controle deles não bastam, a pelve cai. Inclinar o tronco para o lado de apoio é o atalho: aproxima o peso do quadril e reduz o trabalho do glúteo. O quadrado do lombo do lado suspenso e o tensor da fáscia lata tentam ajudar. Adutores curtos do lado de apoio podem somar.',
          presos: ['adutor-longo', 'adutor-curto', 'adutor-magno'],
          fracos: ['gluteo-medio', 'gluteo-minimo', 'gluteo-maximo', 'obliquo-interno', 'obliquo-externo'],
          sobrecarga: ['quadrado-do-lombo', 'tensor-da-fascia-lata', 'trato-iliotibial'],
          articulacaoChave: 'quadril',
          correcao: [
            { passo: 'soltar', titulo: 'Solte os adutores e a lateral do quadril', texto: 'De bruços, coxa aberta para o lado sobre o rolo: role a parte interna da coxa. Depois, bolinha na parede na frente da lateral do quadril, logo abaixo da crista ilíaca (tensor da fáscia lata). 30 a 60 s por região. Não role a lateral da coxa: o trato iliotibial é rígido demais para soltar.', estruturas: ['adutor-longo', 'adutor-magno', 'tensor-da-fascia-lata'] },
            { passo: 'mobilizar', titulo: 'Alongue os adutores em pé', texto: 'Em pé, pernas bem afastadas e pés para a frente. Dobre um joelho e leve o quadril para esse lado, mantendo a outra perna estendida e o pé inteiro no chão. Sinta a parte interna da coxa da perna estendida. 30 a 60 s por lado.', estruturas: ['adutor-longo', 'adutor-curto', 'adutor-magno', 'gracil'] },
            { passo: 'ativar', titulo: 'Abdução deitada de lado, na parede', texto: 'Deitada de lado, costas e calcanhares encostados na parede. Suba a perna de cima estendida, deslizando o calcanhar pela parede, com a ponta do pé para a frente. 10 a 15 repetições lentas, descendo em 3 s. O trabalho aparece na lateral de trás do quadril.', estruturas: ['gluteo-medio', 'gluteo-minimo'] },
            { passo: 'integrar', titulo: 'Apoio numa perna com toque na parede', texto: 'Fique numa perna com dois dedos apoiados na parede e a outra mão na crista ilíaca. Mantenha a cintura nivelada por 20 a 40 s. Quando ficar fácil, tire os dedos da parede. Depois, desça e suba a pelve do lado suspenso, 10 vezes, com o joelho de apoio estendido.', estruturas: ['gluteo-medio', 'gluteo-minimo', 'obliquo-interno', 'obliquo-externo'] }
          ],
          dicas: [
            { titulo: 'Cintura na horizontal', texto: 'Mãos nas cristas ilíacas, de frente para o espelho. As duas ficam na mesma altura do começo ao fim.' },
            { titulo: 'Empurre o chão', texto: 'Pense em empurrar o chão com o pé de apoio e crescer para cima. Isso chama a lateral do quadril.' },
            { titulo: 'Tronco no centro', texto: 'Inclinar o tronco para o lado de apoio facilita, mas esconde a falta de força. Mantenha o esterno sobre a pelve.' },
            { titulo: 'Pare quando perder a linha', texto: 'Dez segundos bem alinhados valem mais que trinta com a pelve caída. Aumente o tempo aos poucos.' }
          ],
          teste: {
            nome: 'Apoio numa perna por 30 s (Trendelenburg)',
            como: 'Diante do espelho, mãos nas cristas ilíacas. Tire um pé do chão dobrando o joelho e fique 30 s. Observe se a crista do lado suspenso desce ou se o tronco inclina. Repita do outro lado e compare.',
            referencia: 'Bom: cristas na mesma altura e tronco vertical por 30 s. Queda do lado suspenso, ou tronco que inclina para o lado de apoio, sugere pouca força ou controle dos abdutores do quadril de apoio.'
          }
        },
        {
          id: 'joelho-para-dentro',
          nome: 'Joelho cai para dentro',
          oQueSeVe: 'De frente, o joelho de apoio desvia para dentro da linha do pé e a coxa roda para dentro. O arco do pé costuma desabar e a patela passa a apontar para o dedão ou além dele.',
          pontos: [
            'Joelho para dentro da linha do pé',
            'Coxa roda para dentro',
            'Arco do pé desaba',
            'Pelve costuma cair junto',
            'Patela aponta para o dedão ou além'
          ],
          porQue: 'O joelho fica entre duas articulações móveis, o quadril e o tornozelo. Se o quadril aduz e roda para dentro, ou se o pé desaba em pronação e leva a tíbia junto, o joelho aparece para dentro mesmo sem ser a origem do desvio. Em cima, costuma faltar força ou controle de glúteo médio, glúteo máximo e rotadores profundos do quadril. Embaixo, os músculos intrínsecos do pé deixam o arco cair e o tibial posterior fica segurando sozinho. Adutores e tensor da fáscia lata tensos puxam no mesmo sentido, e a panturrilha curta pesa mais quando o joelho dobra. Os testes mostram se o caminho é por cima ou por baixo.',
          presos: ['adutor-longo', 'adutor-curto', 'tensor-da-fascia-lata', 'gastrocnemio', 'soleo'],
          fracos: ['gluteo-medio', 'gluteo-maximo', 'rotadores-profundos-do-quadril', 'intrinsecos-do-pe'],
          sobrecarga: ['tibial-posterior', 'ligamento-da-patela', 'trato-iliotibial'],
          articulacaoChave: 'quadril',
          correcao: [
            { passo: 'soltar', titulo: 'Solte a panturrilha e o tensor da fáscia lata', texto: 'Rolo sob a panturrilha, do tendão do calcâneo até abaixo do joelho. Depois, bolinha na parede na frente da lateral do quadril, logo abaixo da crista ilíaca. 30 a 60 s por região. Não role a lateral da coxa: o trato iliotibial é rígido demais para soltar.', estruturas: ['gastrocnemio', 'soleo', 'tensor-da-fascia-lata'] },
            { passo: 'mobilizar', titulo: 'Joelho na parede', texto: 'De frente para a parede, dedão a uns 5 cm dela. Leve o joelho até a parede na direção do segundo dedo, com o calcanhar no chão e o arco do pé firme, e afaste o pé aos poucos. 10 a 15 repetições por lado. Se já passa de 10 cm com folga, troque este passo por um alongamento dos adutores.', estruturas: ['soleo'] },
            { passo: 'ativar', titulo: 'Pé curto e ostra com elástico', texto: 'Sentada, pé no chão: aproxime a base do dedão do calcanhar sem dobrar os dedos, formando o arco. Segure 5 s, 10 vezes. Depois, deitada de lado com elástico acima dos joelhos, abra o joelho de cima sem rodar a pelve, 10 a 15 repetições lentas.', estruturas: ['intrinsecos-do-pe', 'gluteo-medio', 'gluteo-maximo', 'rotadores-profundos-do-quadril'] },
            { passo: 'integrar', titulo: 'Miniagachamento numa perna', texto: 'Numa perna só, dois dedos na parede se precisar. Dobre o joelho uns 30 graus em 3 s, mantendo o joelho na linha do segundo dedo, o arco do pé firme e a pelve nivelada. 5 a 8 repetições por lado, diante do espelho.', estruturas: ['gluteo-medio', 'gluteo-maximo', 'vasto-medial', 'vasto-lateral'] }
          ],
          dicas: [
            { titulo: 'Joelho segue o segundo dedo', texto: 'O centro da patela aponta para o segundo dedo do pé, parada e ao dobrar o joelho.' },
            { titulo: 'Pé em tripé', texto: 'Apoie calcanhar, base do dedão e base do dedinho. O arco fica entre os três, sem agarrar o chão com os dedos.' },
            { titulo: 'Gire a coxa para fora', texto: 'Pense em aparafusar o pé no chão para fora, sem ele sair do lugar. A coxa roda e o joelho volta para a linha.' },
            { titulo: 'Sem exagerar para fora', texto: 'Corrigir não é jogar o joelho para fora nem apoiar na borda do pé. A base do dedão continua no chão.' }
          ],
          teste: {
            nome: 'Miniagachamento numa perna no espelho',
            como: 'Diante do espelho, numa perna só, mãos na cintura. Dobre o joelho uns 30 graus e volte, 5 vezes, devagar. Veja para onde aponta a patela, o que faz o arco do pé e se a pelve continua nivelada. Repita do outro lado.',
            referencia: 'Bom: patela na linha do segundo dedo, arco firme e pelve nivelada. Se o joelho cai, faça o joelho na parede: menos de 10 cm do dedão à parede aponta o tornozelo. Se passa disso, olhe primeiro para o quadril.'
          }
        }
      ]
    },

    /* ============================== PONTE DE GLÚTEO ============================== */
    {
      id: 'ponte-de-gluteo',
      nome: 'Ponte de glúteo',
      nomeCurto: 'Ponte de glúteo',
      padrao: 'Estender o quadril',
      descricao: 'Deitada de costas, com os joelhos dobrados, você sobe o quadril até alinhar joelhos, quadril e ombros. É uma forma simples de treinar a extensão do quadril com o glúteo máximo, com pouca carga sobre a coluna. Vale observar porque mostra quem faz o trabalho: glúteo, posterior da coxa ou lombar.',
      comoFazer: [
        'Deite de costas, joelhos dobrados, pés na largura do quadril e calcanhares a um palmo dos glúteos.',
        'Solte o ar, desça as costelas e encaixe a pelve de leve, até a lombar apoiar no chão.',
        'Empurre o chão com os pés inteiros e suba o quadril apertando os glúteos.',
        'Pare quando joelhos, quadril e ombros formarem uma linha. Segure 2 s.',
        'Desça em 3 s, sem soltar o abdome. Faça 10 a 15 repetições.'
      ],
      ideal: {
        pontos: [
          'Linha reta do joelho ao ombro',
          'Costelas baixas, lombar neutra',
          'Glúteos fazem a subida',
          'Joelhos na largura do quadril',
          'Canelas quase verticais no alto'
        ],
        explicacao: 'O glúteo máximo estende o quadril e empurra a pelve para cima. Os isquiotibiais (posteriores da coxa) ajudam, mas com o joelho dobrado ficam encurtados e produzem menos força, então o glúteo assume a maior parte. O abdome mantém costelas e pelve alinhadas para o movimento acontecer no quadril, não na lombar. Glúteo médio e adutores seguram os joelhos na largura do quadril.',
        ativacao: {
          principais: ['gluteo-maximo', 'biceps-femoral', 'semitendineo', 'semimembranaceo', 'adutor-magno'],
          estabilizadores: ['transverso-do-abdome', 'reto-do-abdome', 'obliquo-externo', 'gluteo-medio', 'eretores-da-espinha', 'multifidos']
        }
      },
      compensacoes: [
        {
          id: 'lombar-arqueia',
          nome: 'Lombar arqueia no topo',
          oQueSeVe: 'De lado, o quadril para de subir antes de estender por completo e a altura que falta vem da coluna: as costelas abrem, o abdome projeta para o teto e a lombar forma um arco.',
          pontos: [
            'Lombar em arco no alto da ponte',
            'Costelas abertas, abdome para o teto',
            'Quadril não termina de estender',
            'Pelve tomba à frente no topo',
            'Esforço na lombar, pouco no glúteo'
          ],
          porQue: 'A ponte pede extensão completa do quadril com o joelho dobrado. Se psoas maior, ilíaco e reto femoral estão curtos, o quadril trava antes do fim e a pelve é puxada em anteversão. Para continuar subindo, o corpo estende a lombar com os eretores da espinha. O mesmo acontece quando o glúteo máximo entra pouco, ou quando a meta é subir o mais alto possível. Sem o abdome segurando as costelas, nada freia o arco. É a lógica articulação por articulação: o quadril, que deveria se mover, trava, e a lombar, que deveria ficar estável, se mexe.',
          presos: ['psoas-maior', 'iliaco', 'reto-femoral', 'tensor-da-fascia-lata'],
          fracos: ['gluteo-maximo', 'reto-do-abdome', 'obliquo-externo', 'transverso-do-abdome'],
          sobrecarga: ['eretores-da-espinha'],
          articulacaoChave: 'quadril',
          correcao: [
            { passo: 'soltar', titulo: 'Solte a frente da coxa', texto: 'De bruços, rolo sob a frente da coxa. Role devagar da dobra do quadril até acima do joelho, parando 2 ou 3 respirações nos pontos mais sensíveis. 30 a 60 s por lado.', estruturas: ['reto-femoral'] },
            { passo: 'mobilizar', titulo: 'Alongue com o pé na cadeira', texto: 'Ajoelhe sobre uma toalha, de costas para uma cadeira firme encostada na parede, e apoie o peito do pé de trás no assento, com a outra perna à frente. Encaixe a pelve, aperte o glúteo do lado de trás e suba o tronco até sentir a frente da coxa e do quadril. 30 a 60 s por lado.', estruturas: ['reto-femoral', 'psoas-maior', 'iliaco'] },
            { passo: 'ativar', titulo: 'Báscula da pelve com glúteo', texto: 'Na posição inicial da ponte, solte o ar e gire a pelve até a lombar apoiar no chão, apertando os glúteos sem subir o quadril. Segure 5 s e solte. 10 a 15 repetições. É o encaixe que você vai manter durante a ponte.', estruturas: ['gluteo-maximo', 'reto-do-abdome', 'obliquo-externo'] },
            { passo: 'integrar', titulo: 'Ponte curta com a pelve encaixada', texto: 'Mantenha o encaixe e suba só até a linha de joelho, quadril e ombro, sem buscar altura. Segure 2 s apertando os glúteos e desça em 3 s. 10 a 15 repetições. Uma mão nas costelas de baixo avisa se elas abrirem.', estruturas: ['gluteo-maximo', 'transverso-do-abdome', 'reto-do-abdome'] }
          ],
          dicas: [
            { titulo: 'Altura não é a meta', texto: 'A ponte termina quando o quadril estende. O que sobe além disso vem da lombar.' },
            { titulo: 'Costelas para baixo', texto: 'Solte o ar ao subir e mantenha as costelas de baixo próximas da pelve.' },
            { titulo: 'Púbis na direção do queixo', texto: 'Antes de subir, gire a pelve como se levasse o púbis na direção do queixo. Mantenha até o alto.' },
            { titulo: 'Sinta onde trabalha', texto: 'O esforço deve aparecer nos glúteos. Se aparece na lombar, desça um pouco e refaça o encaixe.' }
          ],
          teste: {
            nome: 'Ponte com um joelho abraçado',
            como: 'Deitada, abrace um joelho junto ao peito, prendendo uma bolinha ou toalha enrolada entre a coxa e as costelas. Suba o quadril com a outra perna, sem deixar a bolinha cair. Compare a altura com a da ponte comum e repita do outro lado.',
            referencia: 'O joelho abraçado limita o arco da lombar: a altura que aparece é a do quadril. Subir um pouco menos é esperado. Se sobe muito menos, boa parte da altura vinha da lombar. O teste de Thomas mede os flexores do quadril.'
          }
        },
        {
          id: 'posterior-domina',
          nome: 'Posterior de coxa domina',
          oQueSeVe: 'A ponte sobe, mas o esforço aparece na parte de trás da coxa, às vezes com cãibra, e o glúteo fica mole ao toque. De lado, os pés costumam estar longe do quadril, com os joelhos mais abertos que 90 graus.',
          pontos: [
            'Esforço ou cãibra atrás da coxa',
            'Glúteo mole ao toque no alto',
            'Pés longe demais do quadril',
            'Joelhos mais abertos que 90 graus',
            'Lombar ajuda a terminar a subida'
          ],
          porQue: 'Glúteo máximo e isquiotibiais estendem o quadril juntos. Quando o glúteo entra pouco ou atrasado, os isquiotibiais assumem a subida. Só que na ponte eles já estão encurtados pelo joelho dobrado, e um músculo curto fazendo muita força tende a dar cãibra. Pés longe do quadril reforçam o padrão: com o joelho mais aberto, o posterior da coxa fica num comprimento melhor para fazer força e ainda precisa segurar o joelho dobrado. Flexores do quadril curtos também atrapalham, porque limitam a extensão final, onde o glúteo trabalha mais. Cãibra não quer dizer posterior curto: muitas vezes é excesso de trabalho.',
          presos: ['psoas-maior', 'iliaco', 'reto-femoral'],
          fracos: ['gluteo-maximo', 'gluteo-medio'],
          sobrecarga: ['biceps-femoral', 'semitendineo', 'semimembranaceo', 'eretores-da-espinha'],
          articulacaoChave: 'quadril',
          correcao: [
            { passo: 'soltar', titulo: 'Solte o posterior e a frente da coxa', texto: 'Sentada numa cadeira firme, bolinha sob a parte de trás da coxa: estenda e dobre o joelho devagar, 30 a 60 s por lado. Depois, de bruços, rolo sob a frente da coxa, mais 30 a 60 s. O alívio vem do sistema nervoso e dura minutos: siga logo para os próximos passos.', estruturas: ['biceps-femoral', 'semitendineo', 'semimembranaceo', 'reto-femoral'] },
            { passo: 'mobilizar', titulo: 'Alongue os flexores do quadril, de joelhos', texto: 'Ajoelhe sobre uma toalha, com a outra perna à frente. Encaixe a pelve, aperte o glúteo do lado de trás e leve o quadril um pouco à frente, sem arquear a lombar. 30 a 60 s por lado. Mais extensão no quadril dá ao glúteo espaço para trabalhar.', estruturas: ['psoas-maior', 'iliaco', 'reto-femoral'] },
            { passo: 'ativar', titulo: 'Aperto de glúteo de bruços', texto: 'De bruços, testa sobre as mãos e pernas relaxadas. Aperte os dois glúteos sem contrair a parte de trás da coxa nem tirar as pernas do chão. Segure 5 s e solte. 10 a 15 repetições. Toque os glúteos com os dedos para conferir a contração.', estruturas: ['gluteo-maximo'] },
            { passo: 'integrar', titulo: 'Ponte com os pés próximos', texto: 'Aproxime os calcanhares dos glúteos. Empurre o chão para baixo com os pés, sem puxá-los na direção do corpo, e suba apertando os glúteos. Segure 2 s no alto e desça em 3 s. 10 a 15 repetições. Um elástico acima dos joelhos é opcional.', estruturas: ['gluteo-maximo', 'gluteo-medio'] }
          ],
          dicas: [
            { titulo: 'Calcanhares perto do quadril', texto: 'Quanto mais longe os pés, mais o posterior da coxa trabalha. Um palmo entre calcanhar e glúteo é um bom começo.' },
            { titulo: 'Empurre para baixo, não puxe', texto: 'Pense em afundar os calcanhares no chão. Puxar os pés na direção do corpo chama o posterior da coxa.' },
            { titulo: 'Aperte antes de subir', texto: 'Contraia os glúteos com o quadril ainda no chão e só então suba. Assim o glúteo entra desde o começo.' },
            { titulo: 'Cãibra pede pausa', texto: 'Se der cãibra, desça, estique a perna e recomece com os pés mais perto e menos altura.' }
          ],
          teste: {
            nome: 'Ponte numa perna por 10 s',
            como: 'Suba em ponte com os dois pés no chão. Estenda um joelho, mantendo as coxas paralelas, e segure 10 s com a pelve nivelada. Repare onde sente o esforço: glúteo, parte de trás da coxa ou lombar. Repita do outro lado.',
            referencia: 'Bom: 10 s por lado, pelve nivelada e esforço principal no glúteo. Cãibra no posterior da coxa, pelve que cai ou roda, ou lombar que arqueia sugerem pouca participação do glúteo máximo.'
          }
        }
      ]
    }
  ]);
})(window.CinesiAtlas);
