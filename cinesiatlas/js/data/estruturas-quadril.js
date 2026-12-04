/* CinesiAtlas · fichas de estruturas: quadril e pelve.
   Ordem igual à do registro (js/data/registry.js). Os campos tipo, regiao, camada, vistas e cadeias
   são derivados do registro em CA.data.finalize(); não aparecem aqui. */
(function (CA) {
  'use strict';
  CA.data.add('estruturas', [
    {
      id: 'psoas-maior',
      nome: 'Psoas maior',
      latim: 'Musculus psoas major',
      grupo: 'Iliopsoas (flexores do quadril)',
      onde: 'No fundo do abdome, ao lado da coluna lombar, descendo pela frente do quadril até a parte de cima do fêmur.',
      origem: [
        'Corpos vertebrais de T12 a L5 e discos intervertebrais entre eles (parte superficial)',
        'Processos costiformes (transversos) das vértebras L1 a L5 (parte profunda)'
      ],
      insercao: ['Trocanter menor do fêmur, pelo tendão comum com o ilíaco (tendão do iliopsoas)'],
      acoes: [
        'Flexão do quadril (com o ilíaco, forma o flexor mais forte)',
        'Com o fêmur fixo, flexiona o tronco sobre o quadril, como ao sentar a partir da posição deitada',
        'Inclinação lateral da coluna lombar para o mesmo lado, quando age de um lado só',
        'Comprime e estabiliza a coluna lombar',
        'Rotação lateral do quadril, fraca e discutida'
      ],
      inervacao: { nervo: 'Ramos anteriores dos nervos lombares (ramos diretos do plexo lombar)', raizes: 'L1–L3' },
      articulacoes: ['quadril', 'lombar'],
      funcaoSimples: 'Dobra o quadril, trazendo a coxa em direção ao tronco. Trabalha a cada passo, ao subir escada e ao levantar o tronco quando você está deitada.',
      relevancia: 'É o único músculo que liga diretamente a coluna lombar ao fêmur, por isso age no quadril e na lombar ao mesmo tempo. Quando está encurtado, puxa as vértebras lombares para a frente sempre que o quadril estende, e a lombar arqueia. Além de mover, ele comprime e estabiliza a coluna lombar. O plexo lombar se forma dentro dele.',
      tendencia: 'prender',
      tendenciaTexto: 'Costuma prender em quem passa muito tempo sentado, porque fica horas em posição encurtada. Encurtado não quer dizer forte: pode faltar força para manter o joelho acima da linha do quadril. O teste de Thomas ajuda a confirmar o encurtamento.',
      sinais: [
        'Lombar arqueia ao estender o quadril, como na perna de trás do afundo',
        'No teste de Thomas, a coxa não desce até a horizontal',
        'Pelve tombada para a frente em pé, com a curva lombar aumentada',
        'Sentada, não mantém o joelho erguido acima do quadril sem inclinar o tronco para trás'
      ],
      emCasa: {
        soltar: null, // profundo demais para rolo ou bolinha; pressão no abdome não é boa ideia
        alongar: 'Afundo ajoelhado com o joelho de trás sobre uma toalha. Contraia o glúteo desse lado, leve a pelve para a frente sem arquear a lombar e eleve o braço do mesmo lado. 30 a 60 s por lado.',
        ativar: 'Sentada na cadeira firme, coluna alta. Solte o ar e erga um joelho acima da linha do quadril, sem inclinar o tronco para trás nem arredondar a lombar. Segure 20 a 40 s, respirando devagar.',
        fortalecer: 'Deitada de costas com elástico em volta dos dois pés: traga um joelho em direção ao peito enquanto a outra perna fica estendida. Volte em 3 s, sem arquear a lombar. Perto da falha.'
      },
      sinergistas: ['iliaco', 'reto-femoral', 'tensor-da-fascia-lata', 'sartorio', 'pectineo'],
      antagonistas: ['gluteo-maximo', 'biceps-femoral', 'semitendineo', 'semimembranaceo', 'adutor-magno'],
      curiosidade: 'No alto, ele passa por baixo do ligamento arqueado medial do diafragma. O psoas menor, um músculo fino à frente dele, falta em boa parte das pessoas.'
    },
    {
      id: 'iliaco',
      nome: 'Ilíaco',
      latim: 'Musculus iliacus',
      grupo: 'Iliopsoas (flexores do quadril)',
      onde: 'Forra a face interna da asa do ílio, dentro da pelve, e desce pela frente do quadril até a parte de cima do fêmur.',
      origem: [
        'Dois terços superiores da fossa ilíaca',
        'Lábio interno da crista ilíaca',
        'Asa do sacro e ligamentos sacroilíacos anteriores e iliolombar'
      ],
      insercao: [
        'Trocanter menor do fêmur, pelo tendão do iliopsoas',
        'Algumas fibras chegam direto ao fêmur, logo abaixo do trocanter menor'
      ],
      acoes: [
        'Flexão do quadril (com o psoas maior, forma o flexor mais forte)',
        'Com o fêmur fixo, inclina a pelve para a frente (anteversão) e ajuda a flexionar o tronco sobre o quadril',
        'Ajuda a estabilizar a cabeça do fêmur pela frente da articulação'
      ],
      inervacao: { nervo: 'Nervo femoral (ramos que saem na fossa ilíaca, antes de o nervo chegar à coxa)', raizes: 'L2–L3' },
      articulacoes: ['quadril', 'lombar'],
      funcaoSimples: 'Dobra o quadril junto com o psoas maior. Com o pé apoiado no chão, puxa a pelve para a frente em vez de levantar a coxa.',
      relevancia: 'Ele e o psoas maior se unem num tendão único e formam o iliopsoas, o principal flexor do quadril. Como nasce da própria pelve, o ilíaco age direto na inclinação dela: encurtado, puxa a pelve em anteversão e aumenta a curva lombar. O tendão do iliopsoas passa bem na frente da articulação e aparece em queixas de estalo ou incômodo na virilha.',
      tendencia: 'prender',
      tendenciaTexto: 'Costuma prender em quem passa muito tempo sentado, junto com o psoas maior e o reto femoral. O teste de Thomas ajuda a confirmar.',
      sinais: [
        'Pelve tombada para a frente em pé, com a lombar mais arqueada',
        'No teste de Thomas, a coxa fica acima da horizontal',
        'Na ponte de glúteo, o quadril não estende por completo e a lombar arqueia no topo'
      ],
      emCasa: {
        soltar: null, // fica dentro da pelve; rolo e bolinha não chegam nele com segurança
        alongar: 'Afundo ajoelhado com o joelho de trás sobre uma toalha. Contraia o glúteo do lado de trás e encaixe a pelve (retroversão) antes de avançar. 30 a 60 s por lado, sem arquear a lombar.',
        ativar: 'Deitada de costas, uma perna estendida no chão. Traga o outro joelho além de 90 graus e empurre a coxa contra as mãos, que resistem. Isometria de 20 a 40 s, soltando o ar devagar.',
        fortalecer: 'Marcha em pé com elástico em volta dos pés, mão apoiada na parede: suba o joelho acima da linha do quadril e desça em 3 s, sem balançar o tronco. Perto da falha.'
      },
      sinergistas: ['psoas-maior', 'reto-femoral', 'sartorio', 'tensor-da-fascia-lata', 'pectineo'],
      antagonistas: ['gluteo-maximo', 'biceps-femoral', 'semitendineo', 'semimembranaceo', 'adutor-magno'],
      curiosidade: 'Entre o tendão do iliopsoas e a frente da articulação do quadril fica a bolsa iliopectínea, uma das maiores bolsas sinoviais do corpo.'
    },
    {
      id: 'tensor-da-fascia-lata',
      nome: 'Tensor da fáscia lata',
      latim: 'Musculus tensor fasciae latae',
      grupo: 'Abdutores do quadril (região glútea)',
      onde: 'Na lateral da frente do quadril, logo abaixo da crista ilíaca, na região do bolso da calça.',
      origem: [
        'Espinha ilíaca anterossuperior',
        'Parte anterior do lábio externo da crista ilíaca'
      ],
      insercao: [
        'Trato iliotibial, na altura do terço superior da coxa',
        'Pelo trato iliotibial, a tração chega ao côndilo lateral da tíbia (tubérculo de Gerdy)'
      ],
      acoes: [
        'Flexão do quadril',
        'Abdução do quadril',
        'Rotação medial do quadril',
        'Ajuda a manter a pelve nivelada no apoio em uma perna',
        'Tensiona o trato iliotibial e, por ele, ajuda a estabilizar o joelho pela lateral'
      ],
      inervacao: { nervo: 'Nervo glúteo superior', raizes: 'L4–S1' },
      articulacoes: ['quadril', 'joelho'],
      funcaoSimples: 'Ajuda a dobrar o quadril, a abrir a perna para o lado e a girar a coxa para dentro. Também segura a pelve quando o peso está numa perna só.',
      relevancia: 'É um músculo pequeno que age sobre uma faixa longa e muito rígida, o trato iliotibial. Quando o glúteo médio e o máximo trabalham pouco, o tensor costuma assumir mais carga na abdução e no controle da pelve, e a coxa tende a girar para dentro. Aparece em queixas na lateral do quadril e, pelo trato iliotibial, na lateral do joelho.',
      tendencia: 'prender',
      tendenciaTexto: 'Costuma prender e trabalhar demais em quem passa muito tempo sentado, compensando glúteos pouco ativos. O teste de Ober dá uma pista, mas também sofre influência dos glúteos médio e mínimo.',
      sinais: [
        'Joelho cai para dentro no agachamento ou no afundo',
        'Na elevação lateral da perna, deitada de lado, a perna desliza para a frente do corpo em vez de subir alinhada',
        'Cansaço ou aperto na lateral da frente do quadril em exercícios que deveriam ser de glúteo'
      ],
      emCasa: {
        soltar: 'Bolinha ou rolo na lateral da frente do quadril, logo abaixo do osso da bacia, deitada meio de lado. 30 a 60 s por lado. Trabalhe o músculo, não a faixa da lateral da coxa: o trato iliotibial é rígido demais para ser solto.',
        alongar: 'Afundo ajoelhado, joelho de trás sobre uma toalha. Contraia o glúteo do lado de trás, leve esse quadril para a frente e para o lado, e incline o tronco para o lado oposto. 30 a 60 s por lado.',
        ativar: null, // em geral já trabalha demais; a ativação que interessa é a dos glúteos
        fortalecer: 'Não costuma precisar de trabalho isolado: já participa de afundos, subidas no degrau e apoio numa perna só. Nesses exercícios, priorize sentir o glúteo médio e o máximo.'
      },
      sinergistas: ['gluteo-minimo', 'gluteo-medio', 'reto-femoral', 'psoas-maior', 'iliaco'],
      antagonistas: ['gluteo-maximo', 'adutor-magno', 'adutor-longo', 'piriforme', 'rotadores-profundos-do-quadril'],
      curiosidade: 'O tensor e as fibras superficiais do glúteo máximo se prendem ao mesmo trato iliotibial, um pela frente e o outro por trás. O conjunto é chamado de deltoide do quadril.'
    },
    {
      id: 'gluteo-maximo',
      nome: 'Glúteo máximo',
      latim: 'Musculus gluteus maximus',
      grupo: 'Músculos glúteos (extensores do quadril)',
      onde: 'É o músculo mais superficial e volumoso da nádega. Vai do sacro e da parte de trás da bacia até a lateral da coxa.',
      origem: [
        'Face glútea do ílio, atrás da linha glútea posterior, e parte posterior da crista ilíaca',
        'Face posterior do sacro e do cóccix',
        'Ligamento sacrotuberal',
        'Fáscia toracolombar e aponeurose glútea'
      ],
      insercao: [
        'Trato iliotibial (a maior parte das fibras, superiores e superficiais)',
        'Tuberosidade glútea do fêmur (fibras inferiores e profundas)'
      ],
      acoes: [
        'Extensão do quadril, sobretudo contra carga e a partir do quadril flexionado',
        'Rotação lateral do quadril',
        'Fibras superiores: abdução do quadril',
        'Fibras inferiores: adução do quadril',
        'Com o fêmur fixo, ergue o tronco e leva a pelve para trás (retroversão)',
        'Pelo trato iliotibial, ajuda a estabilizar o joelho estendido'
      ],
      inervacao: { nervo: 'Nervo glúteo inferior', raizes: 'L5–S2' },
      articulacoes: ['quadril', 'lombar', 'joelho'],
      funcaoSimples: 'Estende o quadril com força: levanta você da cadeira, sobe escada e impulsiona a corrida e o salto. Também gira a coxa para fora.',
      relevancia: 'É o músculo mais potente do quadril e um dos maiores do corpo. Na caminhada tranquila em terreno plano trabalha pouco; entra de verdade ao subir, correr, saltar e levantar peso. Quando participa pouco, os posteriores da coxa e os eretores da espinha costumam assumir a extensão do quadril, e a lombar arqueia no lugar dele.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma enfraquecer e demorar a entrar em ação em quem passa muito tempo sentado. A ponte de glúteo ajuda a confirmar: se a parte de trás da coxa ou a lombar trabalham mais que a nádega, ele está participando pouco.',
      sinais: [
        'Na ponte de glúteo, cãibra ou esforço maior na parte de trás da coxa',
        'Lombar arqueia no topo da ponte e do levantamento terra',
        'Joelhos caem para dentro no agachamento',
        'Tronco desaba à frente ao subir do agachamento ou do degrau'
      ],
      emCasa: {
        soltar: 'Sentada sobre a bolinha ou o rolo, com o tornozelo cruzado sobre o joelho oposto. Procure os pontos mais sensíveis na parte carnuda da nádega, fora do sacro e do osso de sentar, e fique 30 a 60 s por lado.',
        alongar: 'Deitada de costas, abrace um joelho e leve-o em direção ao ombro oposto. 30 a 60 s por lado.',
        ativar: 'Ponte de glúteo com os pés perto da nádega: encaixe a pelve, suba e segure 20 a 40 s apertando os glúteos, sem arquear a lombar.',
        fortalecer: 'Elevação de quadril com as costas apoiadas numa cadeira firme encostada na parede e mochila com peso sobre o quadril; levantamento terra romeno com galões; subida no degrau. Descida de 3 s, perto da falha.'
      },
      sinergistas: ['biceps-femoral', 'semitendineo', 'semimembranaceo', 'adutor-magno', 'gluteo-medio'],
      antagonistas: ['psoas-maior', 'iliaco', 'reto-femoral', 'tensor-da-fascia-lata', 'sartorio'],
      curiosidade: 'Em pé, ele cobre o túber isquiático. Ao sentar, a borda inferior desliza para cima e o peso fica sobre o osso e a bolsa isquiática, não sobre o músculo.'
    },
    {
      id: 'gluteo-medio',
      nome: 'Glúteo médio',
      latim: 'Musculus gluteus medius',
      grupo: 'Músculos glúteos (abdutores do quadril)',
      onde: 'Na lateral do quadril, abaixo da crista ilíaca. A parte de trás fica coberta pelo glúteo máximo.',
      origem: [
        'Face glútea do ílio, entre as linhas glúteas anterior e posterior',
        'Aponeurose glútea, que o recobre'
      ],
      insercao: [
        'Face lateral do trocanter maior do fêmur',
        'Faceta posterossuperior do trocanter maior (fibras posteriores)'
      ],
      acoes: [
        'Abdução do quadril (principal abdutor)',
        'Mantém a pelve nivelada no apoio em uma perna, na marcha e na corrida',
        'Fibras anteriores: ajudam na flexão e na rotação medial do quadril',
        'Fibras posteriores: ajudam na extensão e na rotação lateral do quadril'
      ],
      inervacao: { nervo: 'Nervo glúteo superior', raizes: 'L4–S1' },
      articulacoes: ['quadril', 'lombar'],
      funcaoSimples: 'Abre a perna para o lado e, principalmente, segura a pelve nivelada quando você fica numa perna só. Trabalha a cada passo.',
      relevancia: 'A cada passo, todo o peso do corpo fica sobre uma perna, e é o glúteo médio desse lado que impede a pelve de cair para o lado oposto. Quando ele não dá conta, a pelve cai (sinal de Trendelenburg), o tronco se inclina para compensar ou o joelho desvia para dentro. O tendão dele, junto ao trocanter maior, aparece com frequência em queixas na lateral do quadril.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma enfraquecer em quem passa muito tempo sentado, e o tensor da fáscia lata tende a compensar. O teste de apoio numa perna só (Trendelenburg) ajuda a confirmar.',
      sinais: [
        'No apoio em uma perna, a pelve cai do lado oposto',
        'Tronco se inclina para o lado da perna de apoio ao caminhar ou subir degrau',
        'Joelho cai para dentro no afundo e no agachamento em uma perna'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede, na lateral do quadril, entre a crista ilíaca e o trocanter maior, 30 a 60 s por lado. Se a região vive tensa, teste a força: músculo fraco e sobrecarregado também dá sensação de preso.',
        alongar: 'Sentada no chão, uma perna estendida. Cruze a outra por cima, com o pé apoiado ao lado do joelho, e abrace esse joelho em direção ao ombro oposto. 30 a 60 s por lado.',
        ativar: 'Deitada de lado, com as costas e o calcanhar de cima encostados na parede: suba a perna deslizando o calcanhar pela parede, sem girar o pé para cima. 10 a 15 repetições lentas.',
        fortalecer: 'Prancha lateral com elevação da perna de cima; passos laterais com elástico acima dos joelhos; descida lateral do degrau em 3 s, com a pelve nivelada. Perto da falha.'
      },
      sinergistas: ['gluteo-minimo', 'tensor-da-fascia-lata', 'gluteo-maximo', 'piriforme'],
      antagonistas: ['adutor-longo', 'adutor-curto', 'adutor-magno', 'gracil', 'pectineo'],
      curiosidade: 'Tem forma de leque, como o deltoide no ombro: as fibras da frente e as de trás giram a coxa em sentidos opostos, e todas juntas abrem a perna.'
    },
    {
      id: 'gluteo-minimo',
      nome: 'Glúteo mínimo',
      latim: 'Musculus gluteus minimus',
      grupo: 'Músculos glúteos (abdutores do quadril)',
      onde: 'É o mais profundo dos três glúteos, na lateral do quadril, coberto por inteiro pelo glúteo médio.',
      origem: [
        'Face glútea do ílio, entre as linhas glúteas anterior e inferior',
        'Margem da incisura isquiática maior (fibras posteriores)'
      ],
      insercao: [
        'Face anterior do trocanter maior do fêmur',
        'Algumas fibras se fundem à cápsula da articulação do quadril'
      ],
      acoes: [
        'Abdução do quadril',
        'Rotação medial do quadril (fibras anteriores, que também ajudam na flexão)',
        'Mantém a pelve nivelada no apoio em uma perna, junto com o glúteo médio',
        'Ajuda a manter a cabeça do fêmur centrada no acetábulo'
      ],
      inervacao: { nervo: 'Nervo glúteo superior', raizes: 'L4–S1' },
      articulacoes: ['quadril', 'lombar'],
      funcaoSimples: 'Ajuda o glúteo médio a abrir a perna e a segurar a pelve no apoio numa perna só. Também gira a coxa para dentro e mantém a cabeça do fêmur bem encaixada.',
      relevancia: 'Fica colado à cápsula do quadril e funciona como estabilizador fino da articulação, além de abdutor. Trabalha sempre em conjunto com o glúteo médio, e os dois costumam perder força juntos. O tendão dele, na frente do trocanter maior, também aparece em queixas na lateral do quadril.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma enfraquecer junto com o glúteo médio em quem passa muito tempo sentado. O teste de apoio numa perna só avalia os dois em conjunto, sem separar um do outro.',
      sinais: [
        'No apoio em uma perna, a pelve cai do lado oposto',
        'O quadril da perna de apoio escapa para o lado ao ficar numa perna só',
        'Joelho cai para dentro ao descer do degrau'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede, na lateral do quadril, um pouco à frente e acima do trocanter maior. A pressão chega nele através do glúteo médio. 30 a 60 s por lado.',
        alongar: 'Em pé, de lado para a parede e com a mão apoiada nela: cruze a perna de dentro por trás da outra e leve o quadril em direção à parede, sem girar a pelve. 30 a 60 s por lado.',
        ativar: 'Em pé, de lado para a parede: dobre o joelho de dentro a 90 graus e empurre a lateral dele contra a parede por 20 a 40 s. A lateral do quadril da perna de apoio também trabalha.',
        fortalecer: 'Elevação lateral da perna, deitada de lado, com elástico acima dos joelhos. Depois, apoio numa perna só tocando o outro pé à frente, ao lado e atrás. Descida de 3 s, perto da falha.'
      },
      sinergistas: ['gluteo-medio', 'tensor-da-fascia-lata'],
      antagonistas: ['adutor-longo', 'adutor-curto', 'adutor-magno', 'gracil', 'pectineo'],
      curiosidade: 'O nervo e os vasos glúteos superiores correm no plano entre o glúteo médio e o glúteo mínimo.'
    },
    {
      id: 'piriforme',
      nome: 'Piriforme',
      latim: 'Musculus piriformis',
      grupo: 'Rotadores laterais profundos do quadril',
      onde: 'No fundo da nádega, sob o glúteo máximo. Vai da frente do sacro ao alto do fêmur e sai da pelve pelo forame isquiático maior.',
      origem: [
        'Face anterior (pélvica) do sacro, entre os forames sacrais anteriores, na altura de S2 a S4',
        'Margem da incisura isquiática maior',
        'Ligamento sacrotuberal (algumas fibras)'
      ],
      insercao: ['Margem superior do trocanter maior do fêmur, por um tendão arredondado'],
      acoes: [
        'Rotação lateral do quadril, com o quadril estendido',
        'Abdução do quadril, com o quadril flexionado',
        'Mantém a cabeça do fêmur encaixada no acetábulo',
        'Com o quadril flexionado perto de 90 graus ou mais, a rotação se inverte: passa a ajudar na rotação medial'
      ],
      inervacao: { nervo: 'Nervo do músculo piriforme (ramos diretos do plexo sacral)', raizes: 'S1–S2' },
      articulacoes: ['quadril', 'lombar'],
      funcaoSimples: 'Gira a coxa para fora e ajuda a manter a cabeça do fêmur firme no encaixe do quadril. Com o quadril dobrado, ajuda a abrir a perna para o lado.',
      relevancia: 'É o ponto de referência da região glútea profunda: o nervo isquiático costuma sair da pelve logo abaixo dele. Em uma minoria das pessoas, o nervo ou parte dele atravessa o músculo. Por essa vizinhança, o piriforme é citado em queixas de dor profunda na nádega que desce pela parte de trás da coxa, embora a coluna lombar seja uma origem mais comum desse tipo de sintoma.',
      tendencia: 'prender',
      tendenciaTexto: 'Costuma ficar tenso e sensível em quem passa muito tempo sentado, pela pressão direta e por compensar glúteos pouco ativos. Tenso não é sinônimo de encurtado: pode estar fraco e sobrecarregado. Comparar a rotação do quadril dos dois lados ajuda a confirmar.',
      sinais: [
        'Pé aponta para fora ao caminhar ou ficar em pé',
        'Deitada de costas e relaxada, um pé cai mais para fora que o outro',
        'De bruços com os joelhos dobrados, o pé desse lado cai menos para fora que o outro (menos rotação medial)'
      ],
      emCasa: {
        soltar: 'Sentada sobre a bolinha, no meio da nádega, com o tornozelo desse lado cruzado sobre o outro joelho. Pressão moderada, 30 a 60 s. Se der formigamento ou choque descendo pela perna, saia do ponto.',
        alongar: 'Deitada de costas, cruze o tornozelo sobre o joelho oposto (figura de 4) e puxe a coxa de baixo em direção ao peito. 30 a 60 s por lado.',
        ativar: 'Concha (ostra): deitada de lado, joelhos dobrados e pés juntos, abra o joelho de cima sem rolar a pelve para trás. 10 a 15 repetições lentas.',
        fortalecer: 'Concha com elástico acima dos joelhos. Depois, sentada na cadeira com o mesmo elástico, abra os joelhos contra a resistência e volte em 3 s. Perto da falha.'
      },
      sinergistas: ['rotadores-profundos-do-quadril', 'gluteo-maximo', 'gluteo-medio', 'sartorio'],
      antagonistas: ['tensor-da-fascia-lata', 'gluteo-minimo', 'adutor-longo'],
      curiosidade: 'O nome vem do latim e quer dizer "em forma de pera". Ele divide o forame isquiático maior em duas passagens, uma acima e outra abaixo do músculo.'
    },
    {
      /* Grupo: os cinco rotadores curtos abaixo do piriforme (que tem ficha própria). */
      id: 'rotadores-profundos-do-quadril',
      nome: 'Rotadores profundos do quadril',
      latim: 'Musculi obturatorius internus, gemellus superior, gemellus inferior, quadratus femoris et obturatorius externus',
      grupo: 'Rotadores laterais profundos do quadril',
      onde: 'Cinco músculos curtos no fundo da nádega, abaixo do piriforme: obturador interno, gêmeo superior, gêmeo inferior, quadrado femoral e obturador externo.',
      origem: [
        'Obturador interno: face interna (pélvica) da membrana obturadora e osso em volta do forame obturado',
        'Gêmeo superior: espinha isquiática',
        'Gêmeo inferior: parte superior do túber isquiático',
        'Quadrado femoral: margem lateral do túber isquiático',
        'Obturador externo: face externa da membrana obturadora e osso em volta do forame obturado'
      ],
      insercao: [
        'Obturador interno e gêmeos: face medial do trocanter maior, por um tendão comum',
        'Obturador externo: fossa trocantérica do fêmur',
        'Quadrado femoral: tubérculo quadrado, na crista intertrocantérica do fêmur'
      ],
      acoes: [
        'Rotação lateral do quadril',
        'Mantêm a cabeça do fêmur centrada no acetábulo durante o movimento',
        'Obturador interno e gêmeos: ajudam na abdução com o quadril flexionado',
        'Quadrado femoral e obturador externo: ajudam na adução do quadril'
      ],
      inervacao: {
        nervo: 'Nervo do músculo obturador interno (e gêmeo superior), nervo do músculo quadrado femoral (e gêmeo inferior) e nervo obturatório (obturador externo)',
        raizes: 'L4–S2 (plexo sacral); obturador externo: L3–L4'
      },
      articulacoes: ['quadril'],
      funcaoSimples: 'Giram a coxa para fora e, principalmente, seguram a cabeça do fêmur bem encaixada enquanto os músculos grandes movem o quadril.',
      relevancia: 'Fazem no quadril um papel parecido com o do manguito rotador no ombro: são curtos, ficam colados à articulação e ajustam a posição da cabeça do fêmur a cada movimento. O nervo isquiático desce por trás deles a caminho da coxa. Esta ficha reúne os cinco músculos abaixo do piriforme, que tem ficha própria.',
      tendencia: 'variavel',
      tendenciaTexto: 'O padrão varia. Podem ficar tensos em quem vive com os pés apontados para fora ou contrai a nádega o tempo todo, e fracos quando o joelho costuma cair para dentro. Comparar a rotação do quadril dos dois lados ajuda a confirmar.',
      sinais: [
        'Pés apontados para fora em pé e ao caminhar',
        'De bruços com os joelhos dobrados, os pés caem pouco para fora (rotação medial limitada)',
        'No apoio em uma perna, a coxa gira para dentro e o joelho acompanha'
      ],
      emCasa: {
        soltar: 'Sentada sobre a bolinha, na parte de baixo da nádega, entre o osso de sentar e a lateral do quadril. Pressão leve a moderada, 30 a 60 s. Formigamento descendo pela perna é sinal para sair do ponto.',
        alongar: 'Deitada de costas, joelhos dobrados e pés apoiados mais afastados que o quadril. Deixe um joelho cair para dentro, em direção ao chão, sem tirar a pelve do apoio. A coxa gira para dentro (rotação medial). 30 a 60 s por lado, sem forçar o joelho.',
        ativar: 'Deitada de bruços, joelhos dobrados a 90 graus e afastados, calcanhares juntos: aperte um calcanhar contra o outro por 20 a 40 s.',
        fortalecer: 'Sentada na cadeira, elástico no tornozelo, preso a um móvel pesado do lado de fora dessa perna: leve o pé em direção à outra perna sem mover a coxa e volte em 3 s. Perto da falha.'
      },
      sinergistas: ['piriforme', 'gluteo-maximo', 'gluteo-medio', 'sartorio'],
      antagonistas: ['tensor-da-fascia-lata', 'gluteo-minimo'],
      curiosidade: 'O tendão do obturador interno sai da pelve pelo forame isquiático menor e faz uma curva de quase 90 graus em volta do ísquio, que funciona como polia.'
    },
    {
      id: 'ligamento-sacrotuberal',
      nome: 'Ligamento sacrotuberal',
      latim: 'Ligamentum sacrotuberale',
      grupo: 'Ligamentos da pelve (articulação sacroilíaca)',
      onde: 'No fundo da nádega, sob o glúteo máximo, ligando a lateral do sacro ao osso de sentar (túber isquiático).',
      origem: [
        'Espinhas ilíacas posterossuperior e posteroinferior',
        'Margem lateral e face posterior da parte inferior do sacro',
        'Parte superior do cóccix'
      ],
      insercao: [
        'Margem medial do túber isquiático',
        'Processo falciforme: prolongamento que segue pelo ramo do ísquio',
        'Fibras superficiais se continuam com o tendão da cabeça longa do bíceps femoral'
      ],
      acoes: [
        'Limita a nutação do sacro: segura a ponta inferior quando o peso do tronco empurra a base para a frente',
        'Estabiliza a articulação sacroilíaca',
        'Transmite tensão entre os posteriores da coxa, a pelve e a fáscia toracolombar',
        'Serve de origem para parte do glúteo máximo',
        'Com o ligamento sacroespinal, fecha os forames isquiáticos maior e menor'
      ],
      inervacao: null,
      articulacoes: ['lombar'],
      funcaoSimples: 'Amarra o sacro ao osso de sentar e ajuda a manter a articulação sacroilíaca firme quando o peso do tronco passa para as pernas.',
      relevancia: 'É uma das principais amarras da parte de trás da pelve. Parte das fibras do bíceps femoral e do glúteo máximo se prende nele, então a tensão desses músculos chega ao sacro. Na Linha Superficial Posterior de Myers, ele faz a ponte entre os posteriores da coxa e os eretores da espinha. A continuidade anatômica existe; quanta força passa de fato por ali ainda é discutido.',
      tendencia: 'variavel',
      tendenciaTexto: 'Ligamento não encurta nem enfraquece como músculo. A tensão nele depende da posição da pelve e do tônus do bíceps femoral e do glúteo máximo, que se prendem nele.',
      sinais: [
        'Não tem sinal visível próprio: a tensão dele acompanha a dos posteriores da coxa e do glúteo máximo',
        'Na flexão do tronco à frente, pelve que roda pouco e lombar que arredonda cedo sugerem posteriores da coxa tensos, que puxam o túber isquiático e o ligamento'
      ],
      emCasa: {
        soltar: 'O ligamento em si não se solta. Bolinha na parte de baixo da nádega e rolo na parte de trás da coxa aliviam os músculos que se prendem nele, 30 a 60 s por região, com efeito de minutos.',
        alongar: null,
        ativar: null,
        fortalecer: 'O que dá firmeza à região é a força dos músculos que se prendem nele: ponte de glúteo e levantamento terra romeno com galões, com descida de 3 s.'
      },
      sinergistas: ['biceps-femoral', 'gluteo-maximo', 'piriforme', 'fascia-toracolombar', 'eretores-da-espinha'],
      antagonistas: [],
      curiosidade: 'O nervo pudendo passa entre o ligamento sacrotuberal e o ligamento sacroespinal ao contornar a espinha isquiática a caminho do períneo.'
    }
  ]);
})(window.CinesiAtlas);
