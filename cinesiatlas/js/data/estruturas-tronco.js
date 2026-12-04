/* CinesiAtlas · fichas de estruturas: tronco
   (parede abdominal, dorso profundo, diafragma, assoalho pélvico e fáscias do tronco).
   Ordem igual à do registro (js/data/registry.js). Os campos tipo, regiao, camada, vistas e cadeias
   são derivados do registro em CA.data.finalize(); não aparecem aqui. */
(function (CA) {
  'use strict';
  CA.data.add('estruturas', [
    {
      id: 'reto-do-abdome',
      nome: 'Reto do abdome',
      latim: 'Musculus rectus abdominis',
      grupo: 'Parede anterior do abdome',
      onde: 'Na frente do abdome, em duas faixas verticais, uma de cada lado da linha alba, do púbis até as costelas.',
      origem: [
        'Crista púbica, até o tubérculo púbico (tendão lateral)',
        'Sínfise púbica, entrelaçando fibras com o lado oposto (tendão medial)'
      ],
      insercao: [
        'Cartilagens costais da 5ª à 7ª costela',
        'Processo xifoide do esterno'
      ],
      acoes: [
        'Flexão do tronco: aproxima as costelas do púbis',
        'Com o tórax fixo, inclina a pelve para trás (retroversão)',
        'Resiste à extensão da coluna lombar, como na prancha e na flexão de braço',
        'Comprime o abdome e ajuda na expiração forçada, na tosse e no esforço de evacuação'
      ],
      inervacao: { nervo: 'Nervos toracoabdominais (continuação dos nervos intercostais inferiores, T7–T11) e nervo subcostal (T12)', raizes: 'T7–T12' },
      articulacoes: ['lombar', 'toracica'],
      funcaoSimples: 'Dobra o tronco para a frente, aproximando as costelas da pelve. Também segura a lombar para ela não arquear em pranchas e flexões de braço.',
      relevancia: 'É o músculo do "tanquinho": as faixas horizontais são intersecções tendíneas, que o dividem em ventres e o prendem à lâmina anterior da bainha. Junto com os oblíquos, controla a distância entre costelas e pelve, por isso segura a lombar quando os braços sobem ou o corpo fica em prancha. As duas metades se encontram na linha alba, que pode alargar na gestação (diástase dos retos).',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma perder força e resistência em quem passa muito tempo sentado, sobretudo na função de segurar a pelve e as costelas. Em quem senta curvado, a parte de cima pode estar encurtada ao mesmo tempo. A prancha ajuda a confirmar.',
      sinais: [
        'Lombar afunda na prancha e na flexão de braço',
        'Costelas sobem e a lombar arqueia ao elevar os braços acima da cabeça',
        'Pelve tombada para a frente em pé, com a barriga projetada',
        'Ao levantar o tronco do chão, ele sobe reto, em bloco, puxado pelos flexores do quadril, sem enrolar a coluna'
      ],
      emCasa: {
        soltar: null, // rolo e bolinha na barriga não são boa ideia
        alongar: 'De bruços, apoie os antebraços no chão e erga o peito (esfinge), com a pelve no chão. Respire devagar, deixando a barriga expandir. 30 a 60 s, sem forçar a lombar.',
        ativar: 'Deitada de costas, joelhos dobrados. Solte o ar e encaixe a pelve, aproximando o púbis das costelas até a lombar tocar o chão. Segure 5 s sem prender a respiração e solte. 10 a 15 repetições lentas.',
        fortalecer: 'Abdominal curto no chão: suba só até as escápulas saírem do chão e desça em 3 s. Para a função de segurar a lombar, prancha e descida alternada de pernas deitada de costas, sem a lombar sair do chão. Perto da falha.'
      },
      sinergistas: ['obliquo-externo', 'obliquo-interno', 'transverso-do-abdome'],
      antagonistas: ['eretores-da-espinha', 'multifidos', 'quadrado-do-lombo'],
      curiosidade: 'O número de "gomos" depende das intersecções tendíneas, em geral três de cada lado. Quantas são e se ficam alinhadas é herança genética; o treino só muda o volume dos ventres.'
    },
    {
      id: 'bainha-do-reto',
      nome: 'Linha alba e bainha do reto',
      latim: 'Linea alba; vagina musculi recti abdominis',
      grupo: 'Aponeuroses da parede anterior do abdome',
      onde: 'Na frente do abdome: a bainha envolve cada reto do abdome e a linha alba é a faixa fibrosa do meio, do esterno ao púbis.',
      origem: [
        'Linha alba: processo xifoide do esterno',
        'Bainha: aponeuroses do oblíquo externo, do oblíquo interno e do transverso do abdome, que chegam pela lateral do reto (linha semilunar)'
      ],
      insercao: [
        'Linha alba: sínfise púbica e crista púbica',
        'Bainha: as lâminas anterior e posterior se fundem na linha alba, cruzando fibras com as do lado oposto',
        'Abaixo da linha arqueada, que costuma ficar a cerca de um terço do caminho do umbigo ao púbis, todas as aponeuroses passam pela frente do reto; atrás dele fica só a fáscia transversal'
      ],
      acoes: [
        'Transmite a tração dos oblíquos e do transverso de um lado do abdome para o outro',
        'Mantém os dois retos do abdome próximos e alinhados, e os guia quando contraem',
        'Contém as vísceras e ajuda a sustentar a pressão dentro do abdome',
        'Liga o tórax ao púbis pela frente do tronco'
      ],
      inervacao: null,
      articulacoes: ['lombar'],
      funcaoSimples: 'É a costura fibrosa do meio da barriga e o envelope dos retos do abdome. Junta a força dos músculos dos dois lados do abdome.',
      relevancia: 'A linha alba é o ponto de encontro das aponeuroses dos três músculos largos do abdome, dos dois lados. Quando eles contraem, ela fica tensa e fecha a parede da frente. Na gestação ela alarga para dar espaço, e o afastamento dos retos (diástase) pode persistir depois. O umbigo e a região acima dele são pontos onde podem surgir hérnias. Quem avalia essas situações é um profissional de saúde.',
      tendencia: 'variavel',
      tendenciaTexto: 'Não prende nem enfraquece como músculo. Pode alargar e ficar mais frouxa na gestação ou com aumento grande do volume do abdome. A tensão dela depende de como os músculos da parede contraem.',
      sinais: [
        'Saliência em forma de crista no meio da barriga ao levantar a cabeça e os ombros do chão',
        'Afastamento perceptível entre os dois retos ao palpar a linha do meio, acima ou abaixo do umbigo',
        'Barriga projeta para a frente durante o esforço, em vez de se manter firme'
      ],
      emCasa: {
        soltar: null,
        alongar: null,
        ativar: 'Deitada de costas, joelhos dobrados. Solte o ar devagar e deixe a cintura afinar, como ao fechar o zíper de uma calça justa. A tração dos músculos largos chega à linha alba. 10 a 15 repetições lentas, sem prender o ar.',
        fortalecer: 'Ela recebe carga quando a parede abdominal trabalha: inseto morto (dead bug), prancha e prancha lateral, com progressão gradual. Se a barriga formar crista no meio durante o esforço, volte para uma versão mais fácil.'
      },
      sinergistas: ['reto-do-abdome', 'obliquo-externo', 'obliquo-interno', 'transverso-do-abdome'],
      antagonistas: [],
      curiosidade: 'Alba quer dizer branca. A faixa tem poucos vasos sanguíneos, por isso é um acesso clássico em cirurgias do abdome.'
    },
    {
      id: 'fascia-esternal',
      nome: 'Fáscia esternal',
      latim: 'Membrana sterni',
      grupo: 'Fáscias da parede anterior do tórax',
      onde: 'Sobre o osso esterno, no meio do peito, entre os dois peitorais maiores, da base do pescoço até a boca do estômago.',
      origem: [
        'Em cima: manúbrio do esterno, onde se prendem os tendões do esternocleidomastóideo',
        'Pelas laterais: ligamentos esternocostais radiados e fibras tendíneas do peitoral maior, que se entrelaçam com o periósteo do esterno'
      ],
      insercao: [
        'Embaixo: processo xifoide e cartilagens costais da 5ª à 7ª costela, onde se prendem o reto do abdome e a sua bainha'
      ],
      acoes: [
        'Liga a fáscia da frente do pescoço à da parede do abdome, pela frente do tórax',
        'Serve de ancoragem para as fibras esternocostais do peitoral maior',
        'Reforça as articulações entre o esterno e as cartilagens das costelas',
        'Recobre e protege o esterno, que fica logo abaixo da pele'
      ],
      inervacao: null,
      articulacoes: ['toracica'],
      funcaoSimples: 'É a camada fibrosa fina que recobre o osso do meio do peito. Faz a ponte entre o abdome e o pescoço pela frente do corpo.',
      relevancia: 'No modelo das cadeias miofasciais, é o trecho que liga o reto do abdome ao esternocleidomastóideo na Linha Superficial Anterior. É uma continuidade de tecido conjuntivo sobre o osso, não uma estrutura que gera movimento, e estudos de dissecação ainda não confirmaram essa ligação. Em postura curvada, com o peito afundado, as duas pontas dessa linha se aproximam. Na Terminologia Anatômica, a camada fibrosa sobre o esterno chama-se membrana do esterno. O modelo a descreve como fáscia esternocondral; "fáscia esternal" é a forma curta usada aqui.',
      tendencia: 'variavel',
      tendenciaTexto: 'É uma lâmina fina colada ao osso, sem comprimento para encurtar de verdade. A sensação de peito fechado costuma vir dos peitorais, do reto do abdome e da pouca extensão da coluna torácica, não dela.',
      sinais: [
        'Esterno afundado e apontando para baixo na postura sentada curvada',
        'Distância curta entre o púbis e o esterno, com as costelas caídas sobre a barriga',
        'Peito sobe pouco na inspiração profunda'
      ],
      emCasa: {
        soltar: 'Com a ponta dos dedos, deslize a pele sobre o esterno em movimentos curtos e leves, 30 a 60 s, respirando devagar. Não aperte o osso nem as cartilagens das costelas. O efeito é de sensação e relaxamento, por alguns minutos.',
        alongar: 'Deitada de costas sobre o rolo ao longo da coluna, cabeça e quadril apoiados, braços abertos em cruz. Se o rolo for curto, use uma toalha de banho enrolada. Deixe o peito abrir e respire fundo. 30 a 60 s.',
        ativar: null,
        fortalecer: null
      },
      sinergistas: ['reto-do-abdome', 'bainha-do-reto', 'esternocleidomastoideo', 'peitoral-maior'],
      antagonistas: [],
      curiosidade: 'Em uma pequena parte das pessoas existe o músculo esternal, uma faixa fina e variável ao lado do esterno, por cima do peitoral maior. É uma variação anatômica sem função conhecida.'
    },
    {
      id: 'obliquo-externo',
      nome: 'Oblíquo externo do abdome',
      latim: 'Musculus obliquus externus abdominis',
      grupo: 'Parede anterolateral do abdome',
      onde: 'Na lateral e na frente do abdome, na camada mais superficial, com fibras que descem para a frente, como mãos entrando nos bolsos.',
      origem: [
        'Faces externas da 5ª à 12ª costela, em digitações que se encaixam com as do serrátil anterior (em cima) e as do latíssimo do dorso (embaixo)'
      ],
      insercao: [
        'Linha alba, pela aponeurose que forma a lâmina anterior da bainha do reto',
        'Tubérculo púbico e espinha ilíaca anterossuperior: entre os dois, a margem inferior da aponeurose forma o ligamento inguinal',
        'Metade anterior do lábio externo da crista ilíaca'
      ],
      acoes: [
        'Dos dois lados: flexão do tronco e retroversão da pelve',
        'De um lado: inclinação lateral do tronco para o mesmo lado',
        'De um lado: rotação do tronco para o lado oposto',
        'Comprime o abdome e puxa as costelas para baixo na expiração forçada',
        'Resiste à extensão e à rotação do tronco quando é preciso mantê-lo parado'
      ],
      inervacao: { nervo: 'Nervos toracoabdominais (continuação dos nervos intercostais inferiores, T7–T11) e nervo subcostal (T12)', raizes: 'T7–T12' },
      articulacoes: ['lombar', 'toracica'],
      funcaoSimples: 'Gira o tronco para o lado oposto, inclina para o mesmo lado e ajuda a dobrar o tronco. Também segura as costelas para baixo e impede o tronco de torcer sem querer.',
      relevancia: 'É o maior e mais superficial dos três músculos largos do abdome. Liga as costelas à pelve na diagonal, então controla a posição das costelas sobre a bacia: quando falha, as costelas abrem e a lombar arqueia ao elevar os braços. Trabalha em dupla com o oblíquo interno do lado oposto para girar o tronco, como ao caminhar ou arremessar. A margem inferior da sua aponeurose forma o ligamento inguinal.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma perder força e resistência em quem passa muito tempo sentado, o que aparece como costelas abertas e lombar arqueada. A prancha e a elevação dos braços acima da cabeça ajudam a confirmar.',
      sinais: [
        'Costelas de baixo saltam para a frente ao elevar os braços acima da cabeça',
        'Lombar afunda na prancha e na flexão de braço',
        'Quadril gira na prancha quando uma mão sai do chão para tocar o ombro oposto',
        'Pelve tombada para a frente em pé'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede na lateral das costelas de baixo, com pressão leve, 30 a 60 s por lado. Não force a bolinha contra as costelas e evite a parte mole da barriga.',
        alongar: 'Em pé, um braço acima da cabeça. Incline o tronco para o lado oposto e gire o peito um pouco para o lado do braço erguido. 30 a 60 s por lado, respirando para dentro das costelas.',
        ativar: 'Deitada de costas, joelhos dobrados. Solte todo o ar pela boca e sinta as costelas de baixo descerem em direção à pelve. Segure 3 a 5 s. 10 a 15 repetições lentas.',
        fortalecer: 'Prancha lateral e abdominal cruzado lento (ombro em direção ao joelho oposto, descida de 3 s). Antirrotação: elástico preso na maçaneta, empurre as mãos à frente do peito sem deixar o tronco girar. Perto da falha.'
      },
      sinergistas: ['obliquo-interno', 'reto-do-abdome', 'transverso-do-abdome', 'serratil-anterior', 'quadrado-do-lombo'],
      antagonistas: ['eretores-da-espinha', 'multifidos'],
      curiosidade: 'As fibras do oblíquo externo de um lado seguem, através da linha alba, a mesma direção das fibras do oblíquo interno do outro lado. Juntos, formam uma faixa diagonal que cruza a barriga.'
    },
    {
      id: 'obliquo-interno',
      nome: 'Oblíquo interno do abdome',
      latim: 'Musculus obliquus internus abdominis',
      grupo: 'Parede anterolateral do abdome',
      onde: 'Na lateral do abdome, por baixo do oblíquo externo, com fibras que sobem da pelve para a frente, abertas em leque.',
      origem: [
        'Fáscia toracolombar',
        'Dois terços anteriores da linha intermédia da crista ilíaca',
        'Dois terços laterais do ligamento inguinal e arco iliopectíneo, um espessamento da fáscia do iliopsoas logo atrás dele'
      ],
      insercao: [
        'Margens inferiores da 10ª à 12ª costela',
        'Linha alba, pela aponeurose que se divide em volta do reto do abdome acima da linha arqueada',
        'Crista púbica e linha pectínea do púbis, pela foice inguinal (tendão conjunto com o transverso do abdome)'
      ],
      acoes: [
        'Dos dois lados: flexão do tronco e retroversão da pelve',
        'De um lado: inclinação lateral do tronco para o mesmo lado',
        'De um lado: rotação do tronco para o mesmo lado',
        'Comprime o abdome e ajuda na expiração forçada',
        'Tensiona a fáscia toracolombar, junto com o transverso do abdome'
      ],
      inervacao: { nervo: 'Nervos toracoabdominais, nervo subcostal, nervo ílio-hipogástrico e nervo ilioinguinal', raizes: 'T7–L1' },
      articulacoes: ['lombar', 'toracica'],
      funcaoSimples: 'Gira e inclina o tronco para o mesmo lado e ajuda a dobrar o tronco. Com o oblíquo externo do outro lado, faz a torção do tronco.',
      relevancia: 'É a camada do meio da parede abdominal, com fibras quase perpendiculares às do oblíquo externo. Essa trama cruzada dá firmeza à parede. Para girar o tronco à direita, trabalham juntos o oblíquo interno direito e o oblíquo externo esquerdo. As fibras de baixo, perto da virilha, são quase horizontais e agem com o transverso do abdome para comprimir a pelve e sustentar a região inguinal.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma perder força e resistência em quem passa muito tempo sentado, junto com o resto da parede abdominal. A prancha lateral ajuda a confirmar: o quadril cai ou o tronco gira antes do tempo.',
      sinais: [
        'Quadril cai em direção ao chão na prancha lateral',
        'Tronco gira junto quando um braço ou uma perna se move em quatro apoios',
        'Tronco balança de um lado para o outro no apoio numa perna só',
        'Lombar arqueia quando as pernas descem no exercício deitado de costas'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede logo acima da crista ilíaca, na lateral da cintura, com pressão leve, 30 a 60 s por lado. Evite a parte mole da barriga.',
        alongar: 'Em pé, um braço acima da cabeça. Incline o tronco para o lado oposto e gire o peito um pouco para longe do braço erguido. 30 a 60 s por lado.',
        ativar: 'Prancha lateral com os joelhos apoiados: solte o ar, erga o quadril e mantenha o corpo em linha, 20 a 40 s por lado, respirando.',
        fortalecer: 'Prancha lateral com as pernas estendidas, descendo o quadril em 3 s e subindo. Caminhar carregando um galão numa mão só, sem deixar o tronco inclinar: trabalha o lado oposto ao peso. Perto da falha.'
      },
      sinergistas: ['obliquo-externo', 'transverso-do-abdome', 'reto-do-abdome', 'quadrado-do-lombo'],
      antagonistas: ['eretores-da-espinha', 'multifidos'],
      curiosidade: 'No homem, as fibras mais baixas do oblíquo interno acompanham o funículo espermático e formam o músculo cremaster.'
    },
    {
      id: 'transverso-do-abdome',
      nome: 'Transverso do abdome',
      latim: 'Musculus transversus abdominis',
      grupo: 'Parede anterolateral do abdome (camada profunda)',
      onde: 'Na camada mais profunda da parede do abdome, com fibras horizontais que dão a volta na cintura como uma cinta.',
      origem: [
        'Faces internas das cartilagens costais da 7ª à 12ª costela, entrelaçando-se com as fibras do diafragma',
        'Fáscia toracolombar, que o liga aos processos costiformes (transversos) das vértebras lombares',
        'Dois terços anteriores do lábio interno da crista ilíaca',
        'Terço lateral do ligamento inguinal e fáscia do iliopsoas, logo atrás dele'
      ],
      insercao: [
        'Linha alba, pela aponeurose que passa atrás do reto do abdome acima da linha arqueada e na frente dele abaixo dela',
        'Crista púbica e linha pectínea do púbis, pela foice inguinal (tendão conjunto com o oblíquo interno)'
      ],
      acoes: [
        'Comprime o abdome e aumenta a pressão intra-abdominal',
        'Tensiona a fáscia toracolombar e a linha alba, dando firmeza à coluna lombar',
        'Ajuda na expiração forçada, na tosse e no esforço de evacuação',
        'Quase não move o tronco; contribui pouco para a rotação'
      ],
      inervacao: { nervo: 'Nervos toracoabdominais, nervo subcostal, nervo ílio-hipogástrico e nervo ilioinguinal', raizes: 'T7–L1' },
      articulacoes: ['lombar'],
      funcaoSimples: 'Aperta a cintura como uma cinta. Dá firmeza à lombar antes de braços e pernas se moverem e ajuda a soltar o ar com força.',
      relevancia: 'É o mais profundo dos três músculos largos e o único com fibras horizontais em quase toda a extensão. Em pessoas sem dor, costuma ativar um instante antes de braços e pernas se moverem, preparando o tronco. Forma com o diafragma, os multífidos e o assoalho pélvico o cilindro que regula a pressão dentro do abdome. Ele não trabalha sozinho: a firmeza do tronco vem do conjunto da parede, e treinar só "puxar o umbigo" não substitui exercícios de força.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma ficar pouco ativo e com pouca resistência em quem passa muito tempo sentado e respira só com a parte alta do peito. O sinal mais comum é a barriga projetar, em vez de afinar, quando você solta o ar ou faz força.',
      sinais: [
        'Barriga empurra para fora ao fazer força, em vez de se manter firme',
        'Lombar arqueia quando uma perna desce no exercício deitado de costas',
        'Prende a respiração para conseguir manter a prancha',
        'Costelas de baixo abertas e barriga solta em pé'
      ],
      emCasa: {
        soltar: null, // profundo; não se alcança com rolo ou bolinha
        alongar: 'Respiração ampla: deitada de costas, mãos nas costelas de baixo. Inspire pelo nariz deixando barriga, laterais e costas abrirem em toda a volta. 30 a 60 s.',
        ativar: 'Deitada de costas, joelhos dobrados, dedos logo por dentro dos ossos da frente da bacia. Solte o ar devagar, como ao embaçar um espelho, e sinta a parede ficar firme sob os dedos, sem mexer a pelve. Segure 5 s respirando. 10 a 15 repetições lentas.',
        fortalecer: 'Inseto morto (dead bug): deitada de costas, estenda braço e perna opostos em 3 s sem a lombar sair do lugar. Depois, prancha e caminhada carregando galões, com a respiração solta. Perto da falha.'
      },
      sinergistas: ['obliquo-interno', 'obliquo-externo', 'multifidos', 'assoalho-pelvico', 'diafragma'], // o diafragma é parceiro na pressão e oposto na respiração
      antagonistas: [],
      curiosidade: 'Ao tossir ou dar uma gargalhada, você sente a cintura apertar. É o transverso trabalhando junto com os oblíquos.'
    },
    {
      id: 'intercostais',
      nome: 'Intercostais',
      latim: 'Musculi intercostales externi, interni et intimi',
      grupo: 'Parede do tórax: intercostais externos, internos e íntimos',
      onde: 'Entre uma costela e a seguinte, em três camadas finas que preenchem os onze espaços intercostais de cada lado.',
      origem: [
        'Margem inferior da costela de cima, em cada espaço intercostal',
        'Externos: ocupam o espaço do tubérculo da costela até perto da cartilagem costal, com fibras que descem para a frente',
        'Internos: ocupam o espaço do esterno até o ângulo da costela, com fibras que descem para trás, cruzando as dos externos',
        'Íntimos: camada mais profunda, mais evidente na lateral do tórax, com fibras na direção das dos internos'
      ],
      insercao: [
        'Margem superior da costela de baixo',
        'Na frente, junto ao esterno, os externos são substituídos pela membrana intercostal externa',
        'Atrás, junto à coluna, os internos são substituídos pela membrana intercostal interna'
      ],
      acoes: [
        'Mantêm os espaços intercostais firmes: não afundam na inspiração nem abaúlam na expiração',
        'Externos: elevam as costelas na inspiração',
        'Internos (parte entre as costelas ósseas) e íntimos: abaixam as costelas na expiração forçada',
        'Internos (parte entre as cartilagens, junto ao esterno): ajudam a elevar as costelas na inspiração',
        'Acompanham e controlam a rotação e a inclinação lateral do tórax'
      ],
      inervacao: { nervo: 'Nervos intercostais (ramos anteriores dos nervos espinais torácicos)', raizes: 'T1–T11' },
      articulacoes: ['toracica'],
      funcaoSimples: 'Ligam uma costela à outra. Mantêm a caixa torácica firme e ajudam a subir e descer as costelas na respiração.',
      relevancia: 'Na respiração tranquila, o principal papel deles é manter firmes os espaços entre as costelas enquanto o diafragma faz a maior parte do trabalho. Entram com mais força quando a respiração aumenta, no esforço e na tosse. Também acompanham a rotação e a inclinação do tronco, porque as costelas precisam deslizar umas em relação às outras. A veia, a artéria e o nervo intercostais correm junto à margem inferior de cada costela, entre os internos e os íntimos.',
      tendencia: 'prender',
      tendenciaTexto: 'Costumam ficar rígidos em quem passa muito tempo sentado e curvado, junto com a coluna torácica. O sinal é a caixa torácica abrir pouco para os lados na inspiração. Sentir com as mãos nas costelas de baixo ajuda a confirmar.',
      sinais: [
        'Costelas de baixo abrem pouco para os lados ao inspirar fundo',
        'Respiração sobe para os ombros e o pescoço, com pouca expansão do tórax',
        'Rotação do tronco curta, com a caixa torácica se movendo em bloco',
        'Um lado do tórax abre menos que o outro na inclinação lateral'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede na musculatura da lateral e de trás do tórax, longe da coluna, com pressão leve, 30 a 60 s por região, respirando devagar. Não force a bolinha contra as costelas.',
        alongar: 'Sentada, uma mão atrás da cabeça. Incline o tronco para o lado oposto e inspire fundo para dentro das costelas do lado aberto. 30 a 60 s por lado.',
        ativar: 'Toalha ou mãos em volta das costelas de baixo. Inspire pelo nariz abrindo as costelas para os lados contra a toalha e solte o ar devagar. 10 a 15 respirações lentas.',
        fortalecer: 'Não pedem treino isolado. Trabalham em qualquer atividade que deixe você ofegante e em rotações com resistência, como girar o tronco contra um elástico preso na maçaneta, voltando em 3 s.'
      },
      sinergistas: ['diafragma', 'escalenos', 'obliquo-externo', 'obliquo-interno'],
      antagonistas: [], // externos e internos se opõem entre si dentro do próprio grupo
      curiosidade: 'As fibras dos intercostais externos seguem a direção das do oblíquo externo do abdome, e as dos internos, a do oblíquo interno. É como se a parede do abdome continuasse entre as costelas.'
    },
    {
      id: 'diafragma',
      nome: 'Diafragma',
      latim: 'Diaphragma',
      grupo: 'Músculos da respiração',
      onde: 'Dentro do tronco, em forma de cúpula, separando o tórax do abdome, logo abaixo dos pulmões e do coração.',
      origem: [
        'Parte esternal: face posterior do processo xifoide',
        'Parte costal: faces internas das seis costelas inferiores e de suas cartilagens (7ª à 12ª)',
        'Parte lombar: pilar direito, nos corpos de L1 a L3, e pilar esquerdo, nos corpos de L1 e L2',
        'Parte lombar: ligamentos arqueados medial e lateral, que passam por cima do psoas maior e do quadrado do lombo'
      ],
      insercao: [
        'Centro tendíneo, uma lâmina fibrosa em forma de trevo no alto da cúpula, unida ao pericárdio'
      ],
      acoes: [
        'Principal músculo da inspiração: ao contrair, a cúpula desce e o volume do tórax aumenta',
        'Eleva as costelas inferiores e as abre para os lados',
        'Aumenta a pressão intra-abdominal, o que ajuda a dar firmeza à coluna lombar',
        'Ajuda o retorno do sangue venoso e da linfa ao tórax'
      ],
      inervacao: { nervo: 'Nervo frênico (motor e sensibilidade da parte central). A sensibilidade da periferia vem dos nervos intercostais inferiores e do subcostal', raizes: 'C3–C5' },
      articulacoes: ['toracica', 'lombar'],
      funcaoSimples: 'É o principal músculo da respiração. Quando contrai, desce e puxa o ar para dentro dos pulmões. Quando relaxa, sobe e o ar sai.',
      relevancia: 'Faz a maior parte do trabalho na respiração tranquila. É também o teto do cilindro abdominal: com o transverso do abdome, os multífidos e o assoalho pélvico, regula a pressão que dá firmeza ao tronco nos esforços. Os pilares se prendem nas vértebras lombares, e o psoas maior e o quadrado do lombo passam por baixo dos ligamentos arqueados. Por ele atravessam a aorta, a veia cava inferior e o esôfago.',
      tendencia: 'variavel',
      tendenciaTexto: 'Não segue um padrão único. Em quem passa muito tempo sentado e curvado, costuma trabalhar com pouca amplitude, e a respiração sobe para o peito e o pescoço. Observar para onde o ar vai ao inspirar ajuda a perceber.',
      sinais: [
        'Ao inspirar, os ombros sobem e o pescoço contrai, com pouca expansão das costelas de baixo',
        'Barriga encolhe na inspiração em vez de expandir',
        'Costelas de baixo ficam abertas e não descem ao soltar o ar',
        'Prende a respiração em esforços leves, como na prancha'
      ],
      emCasa: {
        soltar: null, // fica por dentro das costelas; não se alcança com rolo ou bolinha
        alongar: 'Solte o ar devagar e por completo, até as costelas descerem: na expiração o diafragma sobe e se alonga. Faça uma pausa de 2 a 3 s antes de inspirar. Repita por 30 a 60 s, sem forçar.',
        ativar: 'Deitada de costas, joelhos dobrados, mãos nas costelas de baixo. Inspire pelo nariz em 4 s, abrindo barriga, laterais e costas. Solte o ar em 6 s. 10 a 15 respirações lentas.',
        fortalecer: 'A mesma respiração com um peso leve sobre a barriga, como um livro pesado ou uma garrafa cheia deitada. Ou sentada, inspirando contra um elástico em volta das costelas de baixo. 10 a 15 respirações lentas.'
      },
      sinergistas: ['intercostais', 'escalenos', 'transverso-do-abdome', 'assoalho-pelvico', 'multifidos'], // os dois primeiros na inspiração; os demais na pressão do tronco
      antagonistas: ['reto-do-abdome', 'obliquo-externo', 'obliquo-interno'], // na expiração forçada, empurram a cúpula para cima
      curiosidade: 'O nervo frênico nasce no pescoço porque o diafragma se forma lá no embrião e depois desce. Por isso uma irritação do diafragma pode ser sentida na ponta do ombro.'
    },
    {
      id: 'eretores-da-espinha',
      nome: 'Eretores da espinha',
      latim: 'Musculus erector spinae (musculi iliocostalis, longissimus et spinalis)',
      grupo: 'Músculos próprios do dorso: iliocostal, longuíssimo e espinal',
      onde: 'Ao longo de toda a coluna, dos dois lados, em três colunas musculares: iliocostal (de fora), longuíssimo (do meio) e espinal (junto à linha média).',
      origem: [
        'Tendão comum largo: face posterior do sacro, parte posterior da crista ilíaca, ligamentos sacroilíacos posteriores e processos espinhosos lombares e sacrais',
        'Na lombar, feixes profundos vão direto dos processos costiformes e acessórios das vértebras lombares ao ílio',
        'Os feixes mais altos nascem das costelas e dos processos transversos e espinhosos das vértebras torácicas e cervicais'
      ],
      insercao: [
        'Iliocostal: ângulos das costelas e processos transversos de C4 a C6',
        'Longuíssimo: costelas (entre o tubérculo e o ângulo), processos transversos torácicos e cervicais e processo mastoide do osso temporal',
        'Espinal: processos espinhosos das vértebras torácicas altas e, de forma variável, das cervicais e do crânio'
      ],
      acoes: [
        'Dos dois lados: extensão da coluna e da cabeça',
        'De um lado: inclinação lateral do tronco para o mesmo lado, mais forte no iliocostal',
        'De um lado: rotação discreta do tronco e da cabeça para o mesmo lado',
        'Freiam a flexão do tronco quando você se inclina para a frente (trabalho excêntrico)',
        'Sustentam a postura ereta contra a gravidade'
      ],
      inervacao: { nervo: 'Ramos posteriores dos nervos espinais, nível por nível (ramos laterais e intermédios)', raizes: 'Segmentares: cervicais, torácicas e lombares' },
      articulacoes: ['lombar', 'toracica', 'cervical'],
      funcaoSimples: 'Mantêm o tronco ereto e trazem a coluna de volta quando você se inclina para a frente. Também controlam a descida do tronco, como um freio.',
      relevancia: 'São os principais extensores da coluna e formam os dois cordões ao lado dos processos espinhosos. Trabalham o dia todo em baixa intensidade para manter a postura e com força ao levantar peso do chão. Ao dobrar o tronco todo para a frente, em pessoas sem dor, costumam relaxar perto do fim do movimento, e a carga passa para ligamentos e fáscias. A parte lombar aparece com frequência em queixas de cansaço e tensão nas costas.',
      tendencia: 'ambos',
      tendenciaTexto: 'Na lombar, costumam ficar tensos e sobrecarregados em quem passa muito tempo sentado, sobretudo quando glúteos e abdome ajudam pouco. Na torácica, costumam ficar alongados e fracos em quem senta curvado. Sustentar o tronco na horizontal, de bruços e com as pernas presas (teste de Sorensen), mostra a resistência.',
      sinais: [
        'Lombar muito arqueada em pé, com dois cordões musculares salientes ao lado da coluna',
        'Parte alta das costas arredonda ao sentar ou ao segurar peso à frente do corpo',
        'Lombar arredonda ao dobrar o quadril para pegar algo no chão',
        'Na ponte de glúteo, a lombar trabalha mais que o glúteo'
      ],
      emCasa: {
        soltar: 'Rolo atravessado sob as costas, da parte média até a alta, devagar, 30 a 60 s. Não leve o rolo à lombar: ali, use duas bolinhas contra a parede, uma de cada lado da coluna, sem pressionar o osso do meio.',
        alongar: 'Posição da criança: ajoelhada, sente nos calcanhares e leve o tronco à frente, braços estendidos. Respire para dentro das costas. 30 a 60 s.',
        ativar: 'Perdigueiro (bird dog): em quatro apoios, estenda braço e perna opostos sem deixar a lombar afundar nem girar. Segure 5 s. 10 a 15 repetições lentas por lado.',
        fortalecer: 'Levantamento terra romeno com mochila ou galões, coluna reta, descida de 3 s. Extensão de tronco de bruços no chão, mãos atrás da cabeça, subindo pouco e descendo em 3 s. Perto da falha.'
      },
      sinergistas: ['multifidos', 'quadrado-do-lombo', 'gluteo-maximo', 'latissimo-do-dorso', 'esplenios'],
      antagonistas: ['reto-do-abdome', 'obliquo-externo', 'obliquo-interno'],
      curiosidade: 'Para lembrar a ordem das três colunas, de fora para dentro: iliocostal, longuíssimo, espinal.'
    },
    {
      id: 'multifidos',
      nome: 'Multífidos e transversoespinais',
      latim: 'Musculi transversospinales (musculi semispinales, multifidi et rotatores)',
      grupo: 'Dorso profundo: semiespinais, multífidos e rotadores',
      onde: 'Colados à coluna, no sulco entre os processos espinhosos e os transversos, por baixo dos eretores da espinha, do sacro até o crânio.',
      origem: [
        'Multífidos: face posterior do sacro, espinha ilíaca posterossuperior, aponeurose dos eretores da espinha e ligamentos sacroilíacos posteriores',
        'Multífidos: processos mamilares das vértebras lombares, processos transversos das torácicas e processos articulares de C4 a C7',
        'Semiespinais: processos transversos das vértebras torácicas e processos articulares das cervicais inferiores',
        'Rotadores: processos transversos, mais desenvolvidos na região torácica'
      ],
      insercao: [
        'Multífidos: processos espinhosos de duas a quatro vértebras acima, de L5 até C2 (áxis)',
        'Semiespinais: processos espinhosos torácicos altos e cervicais, de quatro a seis vértebras acima, e osso occipital, entre as linhas nucais superior e inferior (semiespinal da cabeça)',
        'Rotadores: lâmina e base do processo espinhoso da vértebra logo acima (curtos) ou da segunda acima (longos)'
      ],
      acoes: [
        'Estabilizam vértebra por vértebra, controlando pequenos deslizamentos e rotações entre elas',
        'Dos dois lados: extensão da coluna; os semiespinais estendem também o pescoço e a cabeça',
        'De um lado: rotação do tronco para o lado oposto',
        'De um lado: inclinação lateral discreta para o mesmo lado',
        'Informam o sistema nervoso sobre a posição da coluna: são ricos em fusos musculares, sobretudo os rotadores'
      ],
      inervacao: { nervo: 'Ramos posteriores dos nervos espinais, nível por nível (ramos mediais)', raizes: 'Segmentares: cervicais, torácicas e lombares' },
      articulacoes: ['lombar', 'toracica', 'cervical'],
      funcaoSimples: 'Ligam cada vértebra às vizinhas. Fazem o ajuste fino da coluna e seguram cada segmento no lugar enquanto os músculos grandes movem o tronco.',
      relevancia: 'O multífido é mais espesso na lombar, onde preenche o sulco ao lado dos processos espinhosos e recobre a face posterior do sacro. Ali ele contribui muito para a firmeza entre as vértebras. Estudos de imagem mostram com frequência redução de volume e infiltração de gordura nesse músculo em pessoas com dor lombar persistente, mas a relação de causa não está resolvida. Na nuca, o semiespinal da cabeça é o extensor volumoso que forma o relevo ao lado da linha média.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costumam perder volume e controle em quem passa muito tempo sentado e se move pouco, sobretudo na lombar. O sinal aparece mais em exercícios de controle, como o perdigueiro, do que em testes de força bruta.',
      sinais: [
        'Lombar gira ou balança ao estender um braço e a perna oposta em quatro apoios',
        'Dificuldade de inclinar a pelve para a frente e para trás sem mexer o tórax junto',
        'Lombar perde a posição logo no início ao dobrar o quadril para a frente',
        'Tronco oscila no apoio numa perna só'
      ],
      emCasa: {
        soltar: null, // profundos, junto ao osso; rolo e bolinha chegam só nos músculos de cima
        alongar: 'Sentada na cadeira firme, pés no chão. Deixe o tronco enrolar para a frente entre os joelhos e gire um pouco o peito para um lado. Respire para dentro das costas. 30 a 60 s por lado.',
        ativar: 'Em quatro apoios, com um cabo de vassoura ao longo da coluna. Deslize um pé para trás e erga a perna sem o cabo rolar nem a lombar afundar. Segure 5 s. 10 a 15 repetições lentas por lado.',
        fortalecer: 'Perdigueiro (bird dog) com pausa de 5 a 10 s. Depois, levantamento terra romeno com mochila ou galões e extensão de tronco no chão, com descida de 3 s. Perto da falha, sem perder a posição da lombar.'
      },
      sinergistas: ['eretores-da-espinha', 'transverso-do-abdome', 'assoalho-pelvico', 'diafragma', 'quadrado-do-lombo'],
      antagonistas: ['reto-do-abdome', 'obliquo-externo', 'obliquo-interno'],
      curiosidade: 'Multífido quer dizer dividido em muitas partes: o músculo é feito de muitos feixes pequenos, e cada um cruza de duas a quatro vértebras.'
    },
    {
      id: 'quadrado-do-lombo',
      nome: 'Quadrado do lombo',
      latim: 'Musculus quadratus lumborum',
      grupo: 'Parede posterior do abdome',
      onde: 'No fundo da cintura, de cada lado da coluna lombar, entre a última costela e a crista ilíaca, na frente dos eretores da espinha.',
      origem: [
        'Lábio interno da crista ilíaca, na parte posterior',
        'Ligamento iliolombar'
      ],
      insercao: [
        'Margem inferior da 12ª costela, na metade medial',
        'Ápices dos processos costiformes (transversos) das vértebras L1 a L4'
      ],
      acoes: [
        'De um lado: inclinação lateral do tronco para o mesmo lado',
        'De um lado, com o tronco fixo: eleva a pelve desse lado (sobe o quadril)',
        'Fixa a 12ª costela na inspiração, dando ao diafragma uma base estável',
        'Dos dois lados: ajuda a estender e a estabilizar a coluna lombar'
      ],
      inervacao: { nervo: 'Nervo subcostal e ramos anteriores dos nervos lombares superiores', raizes: 'T12–L4' },
      articulacoes: ['lombar'],
      funcaoSimples: 'Inclina o tronco para o lado e sobe o quadril do mesmo lado. Segura a pelve e a última costela, por exemplo ao carregar uma sacola numa mão só.',
      relevancia: 'Liga a pelve à última costela e às vértebras lombares, por isso é peça central da estabilidade lateral do tronco. Ao carregar peso de um lado, é o do lado oposto que impede o tronco de tombar. Quando o glúteo médio falha no apoio numa perna só, ele costuma compensar puxando a pelve para cima e fica sobrecarregado. Aparece com frequência em queixas de tensão na lateral da lombar, logo acima da bacia.',
      tendencia: 'prender',
      tendenciaTexto: 'Costuma ficar tenso e sobrecarregado em quem passa muito tempo sentado, sobretudo com o peso mais em um lado ou com glúteo médio fraco. Tenso não quer dizer forte. Comparar a inclinação lateral dos dois lados e a resistência na prancha lateral ajuda a confirmar.',
      sinais: [
        'Um lado da pelve fica mais alto em pé ou ao caminhar',
        'Tronco inclina para um lado no agachamento ou no afundo',
        'Ao abrir a perna deitada de lado, a cintura encurta antes de a perna subir',
        'Inclinação lateral do tronco menor para um dos lados'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede na lateral da lombar, entre a última costela e a crista ilíaca, logo por fora do cordão muscular que acompanha a coluna. Pressão leve a moderada, 30 a 60 s por lado, sem apoiar a bolinha na costela nem na coluna.',
        alongar: 'Em pé, cruze a perna do lado que vai alongar atrás da outra, eleve o braço desse lado e incline o tronco para o lado oposto, com a outra mão no batente da porta. Respire para dentro da lateral da cintura. 30 a 60 s por lado.',
        ativar: 'Prancha lateral com os joelhos apoiados, corpo em linha, 20 a 40 s por lado, respirando.',
        fortalecer: 'Caminhar carregando um galão ou mochila numa mão só, sem deixar o tronco inclinar: trabalha o lado oposto ao peso. Prancha lateral completa, descendo o quadril em 3 s. Perto da falha, trocando de lado.'
      },
      sinergistas: ['eretores-da-espinha', 'obliquo-interno', 'obliquo-externo', 'gluteo-medio', 'diafragma'],
      antagonistas: [], // quem se opõe à inclinação lateral são os mesmos músculos do outro lado
      curiosidade: 'O ligamento arqueado lateral do diafragma passa por cima dele, e o rim se apoia na sua face anterior.'
    },
    {
      id: 'fascia-toracolombar',
      nome: 'Fáscia toracolombar',
      latim: 'Fascia thoracolumbalis',
      grupo: 'Fáscias do dorso',
      onde: 'Na parte baixa das costas, em forma de losango, do sacro e das cristas ilíacas até a região torácica, envolvendo os músculos profundos do dorso.',
      origem: [
        'Lâmina posterior: processos espinhosos e ligamento supraespinal das vértebras torácicas e lombares, crista sacral mediana e crista ilíaca',
        'Lâmina média: ápices dos processos costiformes das vértebras lombares, 12ª costela e crista ilíaca',
        'Lâmina anterior (fáscia do quadrado do lombo): face anterior dos processos costiformes das vértebras lombares'
      ],
      insercao: [
        'As lâminas se unem na borda lateral dos eretores da espinha (rafe lateral), onde se prendem o transverso do abdome e o oblíquo interno',
        'A lâmina posterior dá origem ao latíssimo do dorso e ao serrátil posterior inferior',
        'Embaixo, continua com a fáscia do glúteo máximo e com os ligamentos sacroilíacos posteriores e sacrotuberal',
        'No tórax, fica fina e se prende aos ângulos das costelas'
      ],
      acoes: [
        'Transmite força entre tronco, pelve e membros, por exemplo do latíssimo do dorso de um lado ao glúteo máximo do outro',
        'Envolve os eretores da espinha e os multífidos; quando eles contraem dentro desse envelope, a coluna fica mais firme',
        'Recebe a tração do transverso do abdome e do oblíquo interno e ajuda a estabilizar a lombar',
        'É ricamente inervada e participa da percepção de posição e de dor na região lombar'
      ],
      inervacao: null,
      articulacoes: ['lombar', 'toracica'],
      funcaoSimples: 'É uma capa fibrosa resistente na parte baixa das costas. Envolve os músculos profundos da coluna e liga ombros, tronco e quadris.',
      relevancia: 'É o ponto de encontro de músculos grandes: latíssimo do dorso, glúteo máximo, transverso do abdome e oblíquo interno puxam nela. Por isso entra em quase todo movimento que passa força entre braços e pernas, como caminhar, correr e arremessar. Tem muitas terminações nervosas livres, e estudos indicam que pode participar da dor lombar. Ela não cede como músculo: rolo e massagem mudam a sensação e a tolerância por alguns minutos, não a estrutura.',
      tendencia: 'variavel',
      tendenciaTexto: 'Não encurta nem enfraquece como músculo. A sensação de lombar presa costuma vir dos músculos que puxam nela (eretores da espinha, latíssimo do dorso, quadrado do lombo) ou de pouca variação de movimento ao longo do dia.',
      sinais: [
        'Rigidez na parte baixa das costas ao dobrar o tronco para a frente depois de muito tempo sentada',
        'Lombar se move em bloco na flexão do tronco, sem curvar aos poucos',
        'Braços não sobem até o fim sem a lombar arquear, com o latíssimo do dorso puxando pela fáscia'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede nos músculos ao lado da coluna lombar, sem tocar o osso do meio, e rolo ou bolinha na lateral das costas (latíssimo do dorso), 30 a 60 s por região. Não passe o rolo direto na lombar. Age na sensação e na tolerância por alguns minutos; não remodela a fáscia.',
        alongar: 'Posição da criança com os braços estendidos à frente. Depois, leve as duas mãos para um lado, para abrir a lateral oposta das costas. 30 a 60 s em cada posição, respirando para dentro da lombar.',
        ativar: null,
        fortalecer: 'Ela recebe carga quando os músculos ligados a ela trabalham: perdigueiro (bird dog), levantamento terra romeno com mochila e remada com elástico, com descida de 3 s. Tecido conjuntivo se adapta devagar, ao longo de meses.'
      },
      sinergistas: ['latissimo-do-dorso', 'gluteo-maximo', 'transverso-do-abdome', 'obliquo-interno', 'eretores-da-espinha'],
      antagonistas: [],
      curiosidade: 'As fibras do latíssimo do dorso de um lado e as do glúteo máximo do outro se cruzam nela, sobre o sacro. Formam um X nas costas que trabalha a cada passo.'
    },
    {
      id: 'assoalho-pelvico',
      nome: 'Assoalho pélvico',
      latim: 'Diaphragma pelvis (musculus levator ani et musculus ischiococcygeus)',
      grupo: 'Diafragma da pelve: levantador do ânus e isquiococcígeo',
      onde: 'No fundo da bacia, como uma rede muscular que fecha a pelve por baixo, do púbis ao cóccix e de um lado ao outro.',
      origem: [
        'Face posterior do corpo do púbis (puborretal e pubococcígeo, partes do levantador do ânus)',
        'Arco tendíneo do levantador do ânus, um espessamento da fáscia do obturador interno (iliococcígeo)',
        'Espinha isquiática (iliococcígeo e isquiococcígeo)'
      ],
      insercao: [
        'Corpo do períneo e paredes da uretra, da vagina (ou da próstata) e do canal anal',
        'Puborretal: forma uma alça atrás da junção anorretal, unindo-se ao do lado oposto',
        'Ligamento anococcígeo e cóccix (pubococcígeo e iliococcígeo)',
        'Margens do cóccix e da parte inferior do sacro (isquiococcígeo)'
      ],
      acoes: [
        'Sustenta a bexiga, o útero ou a próstata e o reto contra a gravidade e a pressão do abdome',
        'Fecha a uretra e o ânus (continência); o puborretal mantém o ângulo entre o reto e o canal anal',
        'Relaxa para permitir urinar, evacuar e, na mulher, o parto',
        'Contrai junto com o transverso do abdome e o diafragma para regular a pressão intra-abdominal',
        'Participa da função sexual'
      ],
      // A contribuição do nervo pudendo (S2–S4) varia entre as descrições; os ramos diretos do plexo sacral são a base.
      inervacao: { nervo: 'Nervo para o levantador do ânus (ramos diretos do plexo sacral); ramos do nervo pudendo contribuem de forma variável', raizes: 'S3–S4 (S2 e S5 de forma variável)' },
      articulacoes: ['lombar'],
      funcaoSimples: 'Sustenta os órgãos da pelve e controla a saída de urina e de fezes. Precisa saber contrair e também relaxar.',
      relevancia: 'É a base do cilindro abdominal: trabalha com o diafragma, o transverso do abdome e os multífidos para regular a pressão dentro do abdome na tosse, no salto e ao levantar peso. Na inspiração ele desce um pouco e na expiração sobe, acompanhando o diafragma. Pode estar fraco, e também pode estar tenso demais e com dificuldade de relaxar; nos dois casos a função piora. Perda de urina, sensação de peso na pelve ou dor são assuntos para avaliação com fisioterapeuta pélvica.',
      tendencia: 'variavel',
      tendenciaTexto: 'Não há um padrão único. Pode perder força e resistência, por exemplo depois de gestação e parto, ou ficar tenso e com dificuldade de relaxar. Só a avaliação mostra qual é o caso, por isso contrair sem critério nem sempre ajuda.',
      sinais: [
        'Escape de urina ao tossir, espirrar, rir ou saltar',
        'Prende a respiração e empurra a barriga para baixo ao fazer força',
        'Dificuldade de perceber a diferença entre contrair e relaxar a região',
        'Sensação de peso na pelve no fim do dia ou depois de esforço'
      ],
      emCasa: {
        soltar: null, // interno; não se trabalha com rolo ou bolinha
        alongar: 'Agachamento profundo apoiada, segurando no batente da porta, ou posição da criança com os joelhos afastados. Inspire deixando a região entre os ísquios descer e abrir. 30 a 60 s, sem fazer força para baixo.',
        ativar: 'Deitada de costas, joelhos dobrados. Ao soltar o ar, feche e suba de leve a região, como ao segurar urina e gases, sem contrair glúteos nem coxas. Ao inspirar, solte por completo. 10 a 15 repetições lentas.',
        fortalecer: 'A mesma contração segurando de 5 a 10 s. Depois, em pé e durante esforços: solte o ar e contraia ao levantar da cadeira ou subir do agachamento. Relaxar por completo entre as repetições faz parte do treino.'
      },
      sinergistas: ['transverso-do-abdome', 'diafragma', 'multifidos', 'rotadores-profundos-do-quadril'],
      antagonistas: [],
      curiosidade: 'O iliococcígeo nasce de um espessamento da fáscia do obturador interno, um rotador do quadril. É uma ligação direta entre o quadril e o assoalho pélvico.'
    }
  ]);
})(window.CinesiAtlas);
