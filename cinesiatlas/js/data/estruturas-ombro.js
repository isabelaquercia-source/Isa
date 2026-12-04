/* CinesiAtlas · fichas das estruturas: ombro e escápula.
   Ordem igual à do registro (js/data/registry.js). Campos tipo, regiao, camada, vistas e cadeias são derivados. */
(function (CA) {
  'use strict';
  CA.data.add('estruturas', [
    {
      id: 'trapezio-descendente',
      nome: 'Trapézio, parte descendente (superior)',
      latim: 'Musculus trapezius, pars descendens',
      grupo: 'Trapézio (músculos que movem a escápula)',
      onde: 'Na parte de trás e lateral do pescoço, da nuca até a ponta do ombro. Forma a curva entre o pescoço e o ombro.',
      origem: [
        'Terço medial da linha nucal superior e protuberância occipital externa',
        'Ligamento nucal, que o prende aos processos espinhosos cervicais'
      ],
      insercao: ['Terço lateral da clavícula, na margem posterior'],
      acoes: [
        'Elevação da escápula e da ponta do ombro (encolher os ombros)',
        'Rotação superior da escápula, junto com a parte ascendente e o serrátil anterior',
        'Com o ombro fixo: estende o pescoço, inclina a cabeça para o mesmo lado e gira o rosto para o lado oposto',
        'Sustenta o ombro quando o braço carrega peso'
      ],
      // O nervo acessório dá o comando motor; os ramos cervicais levam principalmente sensibilidade e propriocepção.
      inervacao: { nervo: 'Nervo acessório (NC XI) e ramos do plexo cervical', raizes: 'NC XI (motor); C3–C4 (principalmente propriocepção)' },
      articulacoes: ['escapula', 'cervical'],
      funcaoSimples: 'Sobe o ombro e ajuda a girar a escápula para cima quando o braço se eleva. Também segura o ombro quando você carrega uma sacola.',
      relevancia: 'É onde muita gente sente tensão no fim do dia. Ele precisa trabalhar para o braço chegar acima da cabeça. Quando domina sobre o serrátil anterior e o trapézio ascendente, o ombro sobe em direção à orelha em vez de a escápula girar. Aparece com frequência em queixas de pescoço e em dor de cabeça do tipo tensional.',
      tendencia: 'prender',
      tendenciaTexto: 'Costuma ficar tenso e dominante em quem passa muito tempo sentado, com os ombros elevados ou a cabeça à frente. Sensação de preso nem sempre é músculo curto: em ombros caídos ele pode estar alongado e sobrecarregado.',
      sinais: [
        'Ombros sobem em direção às orelhas ao elevar os braços',
        'Um ombro mais alto que o outro em pé',
        'Ombros encolhem em remadas, em flexões de braço e ao digitar'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede no alto do ombro, entre o pescoço e a ponta do ombro. Pressão moderada, 30 a 60 s por lado.',
        alongar: 'Sentada, segure o assento da cadeira com uma mão e incline a cabeça para o lado oposto, com o queixo levemente recolhido. 30 a 60 s por lado.',
        ativar: 'Mãos na parede acima da cabeça, braços quase estendidos. Suba os ombros e desça devagar. Nessa posição ele trabalha girando a escápula para cima. 10 a 15 repetições lentas.',
        fortalecer: 'Encolhimento de ombros com galões ou mochila pesada e caminhada carregando galões. Perto da falha, descida de 3 s.'
      },
      sinergistas: ['levantador-da-escapula', 'serratil-anterior', 'trapezio-ascendente'],
      antagonistas: ['peitoral-menor', 'latissimo-do-dorso'],
      curiosidade: 'As três partes do trapézio têm fibras em direções diferentes e funcionam quase como três músculos. A de cima pode estar sobrecarregada enquanto a de baixo está fraca.'
    },
    {
      id: 'trapezio-transverso',
      nome: 'Trapézio, parte transversa (média)',
      latim: 'Musculus trapezius, pars transversa',
      grupo: 'Trapézio (músculos que movem a escápula)',
      onde: 'No alto das costas, entre a coluna e a ponta do ombro, com fibras quase horizontais.',
      origem: ['Processos espinhosos de C7 a T3 e ligamentos supraespinais (os limites variam entre autores)'],
      insercao: ['Margem medial do acrômio', 'Lábio superior da espinha da escápula'],
      acoes: [
        'Retração (adução) da escápula: aproxima a escápula da coluna',
        'Estabiliza a escápula contra o tórax enquanto o braço se move',
        'Mantém a escápula firme enquanto as partes descendente e ascendente a giram para cima'
      ],
      inervacao: { nervo: 'Nervo acessório (NC XI) e ramos do plexo cervical', raizes: 'NC XI (motor); C3–C4 (principalmente propriocepção)' },
      articulacoes: ['escapula'],
      funcaoSimples: 'Puxa a escápula para trás, em direção à coluna. Trabalha em remadas, ao abrir os braços e ao manter os ombros no lugar.',
      relevancia: 'Dá à escápula uma base firme para o braço puxar e empurrar. Quando falta força aqui, os ombros tendem a rolar para a frente, e o peitoral e o trapézio descendente assumem mais trabalho. É um dos principais alvos das remadas.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma ficar alongado e fraco em quem passa muito tempo sentado com os ombros enrolados à frente. A tensão sentida entre as escápulas costuma ser de músculo cansado, não de músculo curto.',
      sinais: [
        'Ombros enrolados à frente, com as escápulas afastadas da coluna',
        'Nas remadas, o cotovelo vai para trás, mas a escápula não se aproxima da coluna',
        'Ombros sobem na hora de puxar'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede entre a coluna e a escápula, 30 a 60 s por lado. Alivia a sensação de tensão por alguns minutos.',
        alongar: null,
        ativar: 'De bruços, braços abertos em T, polegares para cima. Eleve os braços aproximando as escápulas, sem subir os ombros. 10 a 15 repetições lentas.',
        fortalecer: 'Remada com elástico ou remada curvada com galões, cotovelos abertos, segurando 1 s com as escápulas juntas. Perto da falha, descida de 3 s.'
      },
      sinergistas: ['romboides', 'trapezio-ascendente', 'trapezio-descendente'],
      antagonistas: ['serratil-anterior', 'peitoral-maior', 'peitoral-menor']
    },
    {
      id: 'trapezio-ascendente',
      nome: 'Trapézio, parte ascendente (inferior)',
      latim: 'Musculus trapezius, pars ascendens',
      grupo: 'Trapézio (músculos que movem a escápula)',
      onde: 'No meio das costas, em forma de V, da coluna torácica até a raiz da espinha da escápula.',
      origem: ['Processos espinhosos de T4 a T12 e ligamentos supraespinais (o limite superior varia entre autores)'],
      insercao: ['Extremidade medial da espinha da escápula, por uma aponeurose que desliza sobre a raiz da espinha'],
      acoes: [
        'Depressão da escápula: puxa a escápula para baixo',
        'Rotação superior da escápula, junto com a parte descendente e o serrátil anterior',
        'Auxilia a retração da escápula',
        'Ajuda a inclinar a escápula para trás quando o braço sobe'
      ],
      inervacao: { nervo: 'Nervo acessório (NC XI) e ramos do plexo cervical', raizes: 'NC XI (motor); C3–C4 (principalmente propriocepção)' },
      articulacoes: ['escapula'],
      funcaoSimples: 'Puxa a escápula para baixo e ajuda a girá-la para cima quando o braço sobe. Mantém o ombro longe da orelha.',
      relevancia: 'Forma com o trapézio descendente e o serrátil anterior o trio que gira a escápula para o braço chegar acima da cabeça. É a parte que equilibra a puxada para cima da parte descendente. Quando ativa pouco ou tarde, o ombro encolhe durante a elevação do braço.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma ficar fraco e pouco ativo em quem passa muito tempo sentado, com a coluna torácica curvada. Em geral aparece junto com trapézio descendente dominante e peitoral menor curto. O teste do Y de bruços ajuda a confirmar.',
      sinais: [
        'Ombros sobem em direção às orelhas ao elevar os braços',
        'Ponta inferior da escápula saliente nas costas',
        'De bruços, com os braços em Y, é difícil tirá-los do chão sem encolher os ombros'
      ],
      emCasa: {
        soltar: null,
        alongar: null,
        ativar: 'De bruços, braços em Y, polegares para cima. Eleve os braços poucos centímetros, levando as escápulas para baixo e para dentro. 10 a 15 repetições lentas.',
        fortalecer: 'Y de bruços com garrafas pequenas, ou antebraços deslizando parede acima e afastando-se da parede no alto. Perto da falha, descida de 3 s.'
      },
      sinergistas: ['serratil-anterior', 'trapezio-descendente', 'trapezio-transverso'],
      antagonistas: ['levantador-da-escapula', 'peitoral-menor'],
      curiosidade: 'Com a coluna torácica muito curvada, ele trabalha em desvantagem. Por isso mobilidade torácica e trabalho do trapézio ascendente costumam andar juntos.'
    },
    {
      id: 'deltoide',
      nome: 'Deltoide',
      latim: 'Musculus deltoideus',
      grupo: 'Músculos do ombro (escapuloumerais)',
      onde: 'Cobre a articulação do ombro pela frente, pelo lado e por trás. É ele que dá o contorno arredondado do ombro.',
      origem: [
        'Terço lateral da clavícula (parte clavicular, anterior)',
        'Acrômio (parte acromial, média)',
        'Espinha da escápula (parte espinal, posterior)'
      ],
      insercao: ['Tuberosidade para o músculo deltoide, na face lateral do úmero, perto do meio do osso'],
      acoes: [
        'Abdução do ombro (parte acromial, com ajuda das outras duas)',
        'Flexão e rotação medial do ombro (parte clavicular)',
        'Extensão e rotação lateral do ombro (parte espinal)',
        'Adução horizontal (parte clavicular) e abdução horizontal (parte espinal)',
        'Segura a cabeça do úmero quando o braço carrega peso ao lado do corpo'
      ],
      inervacao: { nervo: 'Nervo axilar', raizes: 'C5–C6' },
      articulacoes: ['ombro'],
      funcaoSimples: 'Levanta o braço para o lado, para a frente e para trás. Trabalha sempre que você ergue, empurra ou carrega algo longe do corpo.',
      relevancia: 'É o principal motor da elevação do braço, mas depende do manguito rotador para manter a cabeça do úmero centrada. Sozinho, ele puxaria o úmero para cima, em direção ao acrômio. A parte clavicular recebe muito trabalho em flexões de braço e empurradas. A parte espinal costuma ser pouco treinada.',
      tendencia: 'ambos',
      tendenciaTexto: 'A parte da frente costuma ficar dominante e curta em quem tem os ombros enrolados e treina muito empurrar. A parte de trás costuma ficar fraca. Compare a força ao abrir os braços para trás para confirmar.',
      sinais: [
        'Ombro avançado, com o braço rodado para dentro',
        'Ombro encolhe na elevação lateral: a escápula compensa a falta de força',
        'De bruços, é difícil abrir os braços para trás na altura dos ombros'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede na frente, no lado e atrás do ombro, sobre a parte carnuda. 30 a 60 s por região.',
        alongar: 'Parte de trás: cruze o braço à frente do peito e puxe com a outra mão. Parte da frente: mãos entrelaçadas atrás do corpo, afaste-as do quadril. 30 a 60 s.',
        ativar: 'Elevação lateral sem peso até a altura do ombro, cotovelos levemente dobrados, sem encolher. 10 a 15 repetições lentas.',
        fortalecer: 'Elevação lateral e desenvolvimento acima da cabeça com garrafas ou galões. Para a parte de trás, abertura de braços com o tronco inclinado. Perto da falha, descida de 3 s.'
      },
      sinergistas: ['supraespinal', 'peitoral-maior', 'infraespinal', 'redondo-menor'],
      antagonistas: ['latissimo-do-dorso', 'redondo-maior'],
      curiosidade: 'As partes da frente e de trás são antagonistas entre si: uma flexiona e roda para dentro, a outra estende e roda para fora. Na abdução, as duas ajudam a parte do meio.'
    },
    {
      id: 'peitoral-maior',
      nome: 'Peitoral maior',
      latim: 'Musculus pectoralis major',
      grupo: 'Músculos peitorais',
      onde: 'Na frente do tórax, em leque, da clavícula e do esterno até o braço. Forma a prega da frente da axila.',
      origem: [
        'Metade medial da clavícula (parte clavicular)',
        'Face anterior do esterno e cartilagens costais I a VI (parte esternocostal)',
        'Lâmina anterior da bainha do músculo reto do abdome (parte abdominal)'
      ],
      insercao: ['Crista do tubérculo maior do úmero, na borda lateral do sulco intertubercular'],
      acoes: [
        'Adução do ombro',
        'Rotação medial do ombro',
        'Adução horizontal: traz o braço à frente do corpo',
        'Flexão do ombro, na primeira metade do arco (parte clavicular)',
        'Extensão do ombro a partir do braço elevado (parte esternocostal)',
        'Com os braços fixos, ajuda a elevar as costelas na inspiração forçada'
      ],
      inervacao: { nervo: 'Nervos peitorais lateral e medial', raizes: 'C5–T1 (clavicular C5–C6; esternocostal C7–T1)' },
      articulacoes: ['ombro', 'escapula'],
      funcaoSimples: 'Empurra, abraça e traz o braço para a frente e para dentro. Trabalha na flexão de braço, ao empurrar uma porta pesada e ao arremessar.',
      relevancia: 'É o músculo mais forte do ato de empurrar. Quando está curto, puxa o úmero para a frente e para dentro, e a escápula vai junto: é parte do padrão de ombros enrolados. A parte esternocostal curta também limita a elevação dos braços acima da cabeça.',
      tendencia: 'prender',
      tendenciaTexto: 'Costuma prender em quem passa muito tempo sentado com os braços à frente e em quem treina mais empurrar do que puxar. O teste de abrir o braço deitada de costas ajuda a confirmar.',
      sinais: [
        'Ombros enrolados à frente, com o dorso das mãos virado para a frente em pé',
        'Deitada de costas, o braço aberto em cruz não encosta no chão',
        'Ao elevar os braços, as costelas sobem e a lombar arqueia'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede na parte de fora do peito, logo abaixo da clavícula e perto do ombro, fora do tecido da mama. 30 a 60 s por lado.',
        alongar: 'Antebraço apoiado na quina da parede, cotovelo na altura do ombro. Gire o tronco para o lado oposto. Com o cotovelo mais alto, o alongamento chega às fibras de baixo. 30 a 60 s por lado.',
        ativar: 'Palmas das mãos pressionadas uma contra a outra à frente do peito, cotovelos abertos. Isometria de 20 a 40 s.',
        fortalecer: 'Flexão de braço, com as mãos na cadeira ou no chão, e supino deitada no chão com galões. Perto da falha, descida de 3 s.'
      },
      sinergistas: ['deltoide', 'latissimo-do-dorso', 'subescapular', 'redondo-maior', 'serratil-anterior'],
      antagonistas: ['infraespinal', 'redondo-menor', 'trapezio-transverso', 'romboides'],
      curiosidade: 'As fibras se torcem antes de chegar ao úmero: as mais baixas se prendem mais alto. A torção se desfaz quando o braço sobe.'
    },
    {
      id: 'peitoral-menor',
      nome: 'Peitoral menor',
      latim: 'Musculus pectoralis minor',
      grupo: 'Músculos peitorais',
      onde: 'Na frente e no alto do tórax, por baixo do peitoral maior, das costelas até o processo coracoide da escápula.',
      origem: ['Face externa das costelas III a V, perto das cartilagens costais'],
      insercao: ['Processo coracoide da escápula, na margem medial e na face superior'],
      acoes: [
        'Inclina a escápula para a frente',
        'Protração da escápula: leva o ombro para a frente',
        'Depressão do ombro e rotação inferior da escápula',
        'Com a escápula fixa, eleva as costelas III a V na inspiração forçada'
      ],
      inervacao: { nervo: 'Nervo peitoral medial, com fibras do nervo peitoral lateral', raizes: 'C8–T1 (alguns autores: C5–T1)' },
      articulacoes: ['escapula'],
      funcaoSimples: 'Puxa a ponta da frente da escápula para baixo e para a frente. Ajuda a empurrar o ombro para baixo, como ao se apoiar nas mãos para levantar da cadeira.',
      relevancia: 'Quando está curto, mantém a escápula inclinada para a frente e o ombro avançado. Isso dificulta o trabalho do trapézio ascendente e do serrátil anterior e limita a elevação do braço. Por baixo dele passam o plexo braquial e os vasos axilares a caminho do braço.',
      tendencia: 'prender',
      tendenciaTexto: 'Costuma prender em quem passa muito tempo sentado, com os ombros à frente e a respiração alta, no peito. Deitada de costas e relaxada, a parte de trás do ombro fica bem afastada do chão quando ele está curto. Compare os dois lados.',
      sinais: [
        'Ombro avançado e rodado para a frente, visto de lado',
        'Ponta inferior da escápula saliente nas costas',
        'Deitada de costas, a parte de trás do ombro fica afastada do chão'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede abaixo da ponta óssea na frente do ombro (processo coracoide). Pressão leve, 30 a 60 s. Se formigar no braço, mude o ponto: há nervos por baixo.',
        alongar: 'Deitada sobre o rolo ao longo da coluna, com a cabeça e o quadril apoiados nele. Braços abertos, cotovelos dobrados. Deixe os ombros caírem em direção ao chão. 30 a 60 s.',
        ativar: null,
        fortalecer: null
      },
      sinergistas: ['peitoral-maior', 'levantador-da-escapula', 'romboides', 'latissimo-do-dorso'],
      antagonistas: ['trapezio-ascendente', 'serratil-anterior', 'trapezio-transverso', 'trapezio-descendente'],
      curiosidade: 'Peitoral menor e serrátil anterior levam a escápula para a frente juntos, mas a giram e inclinam em sentidos opostos. Por isso o serrátil aparece aqui como antagonista.'
    },
    {
      id: 'serratil-anterior',
      nome: 'Serrátil anterior',
      latim: 'Musculus serratus anterior',
      grupo: 'Músculos que movem a escápula',
      onde: 'Na lateral do tórax, abaixo da axila, das costelas até a margem medial da escápula. Passa entre a escápula e as costelas.',
      origem: ['Face externa das costelas I a VIII ou IX, por digitações na lateral do tórax'],
      insercao: [
        'Face costal da margem medial da escápula, do ângulo superior ao inferior',
        'As digitações de baixo, mais fortes, convergem para o ângulo inferior'
      ],
      acoes: [
        'Protração da escápula: leva a escápula para a frente ao redor do tórax',
        'Rotação superior da escápula (fibras inferiores), essencial para elevar o braço',
        'Mantém a margem medial da escápula encostada no tórax',
        'Inclina a escápula para trás durante a elevação do braço'
      ],
      inervacao: { nervo: 'Nervo torácico longo', raizes: 'C5–C7' },
      articulacoes: ['escapula'],
      funcaoSimples: 'Leva a escápula para a frente e a mantém colada nas costelas. Trabalha ao empurrar, socar e levantar os braços acima da cabeça.',
      relevancia: 'Sem ele, a escápula não gira o suficiente e o braço não sobe por completo. Também impede a escápula de descolar das costelas quando você empurra. O nervo torácico longo corre exposto na lateral do tórax. Quando ele falha, a escápula fica alada de forma evidente.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma ficar fraco e pouco ativo em quem passa muito tempo sentado e quase não empurra nem eleva os braços. A flexão de braço na parede ajuda a confirmar: observe se a margem da escápula descola.',
      sinais: [
        'Margem medial da escápula descola das costelas ao empurrar a parede (escápula alada)',
        'Ombros sobem em direção às orelhas ao elevar os braços',
        'Na prancha e na flexão de braço, o peito afunda entre as escápulas'
      ],
      emCasa: {
        soltar: null,
        alongar: null,
        ativar: 'Em prancha ou com as mãos na parede, cotovelos estendidos. Empurre o apoio e afaste as escápulas, sem dobrar os cotovelos. 10 a 15 repetições lentas.',
        fortalecer: 'Flexão de braço com um empurrão extra no alto, e antebraços deslizando parede acima sobre o rolo. Perto da falha, descida de 3 s.'
      },
      sinergistas: ['trapezio-ascendente', 'trapezio-descendente', 'peitoral-maior', 'obliquo-externo'],
      antagonistas: ['romboides', 'trapezio-transverso', 'levantador-da-escapula', 'peitoral-menor'],
      curiosidade: 'É chamado de músculo do boxeador: leva a escápula à frente no fim do soco. Suas digitações se entrelaçam com as do oblíquo externo do abdome.'
    },
    {
      id: 'latissimo-do-dorso',
      nome: 'Latíssimo do dorso',
      latim: 'Musculus latissimus dorsi',
      grupo: 'Músculos das costas que movem o braço',
      onde: 'Cobre a metade de baixo das costas, da coluna e da pelve até o braço. Forma a prega de trás da axila.',
      origem: [
        'Processos espinhosos de T7 a T12',
        'Fáscia toracolombar, que o liga às vértebras lombares e ao sacro',
        'Terço posterior da crista ilíaca',
        'Três ou quatro costelas inferiores',
        'Ângulo inferior da escápula (inconstante)'
      ],
      insercao: ['Assoalho do sulco intertubercular do úmero, à frente do tendão do redondo maior'],
      acoes: [
        'Extensão do ombro: puxa o braço para trás e para baixo',
        'Adução do ombro',
        'Rotação medial do ombro',
        'Depressão do ombro, por meio do úmero',
        'Com os braços fixos, puxa o tronco em direção às mãos, como ao se pendurar e subir',
        'Auxilia a expiração forçada, como na tosse'
      ],
      inervacao: { nervo: 'Nervo toracodorsal', raizes: 'C6–C8' },
      articulacoes: ['ombro', 'escapula', 'lombar'],
      funcaoSimples: 'Puxa o braço para baixo, para trás e para junto do corpo. Trabalha ao puxar, remar, nadar e se pendurar.',
      relevancia: 'É o músculo mais largo do corpo e liga o braço à coluna lombar e à pelve pela fáscia toracolombar. Quando está curto, os braços não chegam acima da cabeça sem a lombar arquear e as costelas subirem. Pela mesma fáscia, liga-se em diagonal ao glúteo máximo do lado oposto, parceria usada na marcha e na corrida.',
      tendencia: 'prender',
      tendenciaTexto: 'Costuma prender e limitar a elevação dos braços. Deitada de costas, com os joelhos dobrados e a lombar apoiada, leve os braços acima da cabeça. Se não chegam ao chão sem a lombar arquear, ele é um dos suspeitos.',
      sinais: [
        'Lombar arqueia e costelas sobem ao elevar os braços',
        'Braços caem para a frente no agachamento com bastão acima da cabeça',
        'Braços rodados para dentro em pé, com o dorso das mãos virado para a frente'
      ],
      emCasa: {
        soltar: 'Deitada de lado, rolo abaixo da axila, braço de baixo estendido acima da cabeça. Role devagar pela lateral das costas, da axila até o meio das costelas, sem descer até a cintura. 30 a 60 s por lado.',
        alongar: 'Ajoelhada diante da cadeira, cotovelos no assento, mãos unidas atrás da cabeça. Leve o quadril para trás e o peito para baixo, sem arquear a lombar. 30 a 60 s.',
        ativar: 'Elástico preso no alto. Com os cotovelos estendidos, puxe as mãos até as coxas, sem encolher os ombros. 10 a 15 repetições lentas.',
        fortalecer: 'Remada com galão, com uma mão apoiada na cadeira e o cotovelo rente ao corpo, e puxada com elástico preso no alto. Perto da falha, descida de 3 s.'
      },
      sinergistas: ['redondo-maior', 'peitoral-maior', 'triceps-braquial', 'subescapular'],
      antagonistas: ['deltoide', 'trapezio-descendente', 'supraespinal', 'infraespinal'],
      curiosidade: 'O tendão dá meia-volta em torno do redondo maior antes de chegar ao úmero. Por isso um músculo das costas se prende na frente do osso do braço.'
    },
    {
      id: 'romboides',
      nome: 'Romboides maior e menor',
      latim: 'Musculus rhomboideus major et musculus rhomboideus minor',
      grupo: 'Músculos que movem a escápula',
      onde: 'Entre a coluna e a margem medial da escápula, por baixo do trapézio. O romboide menor fica logo acima do maior.',
      origem: [
        'Romboide menor: parte inferior do ligamento nucal e processos espinhosos de C7 e T1',
        'Romboide maior: processos espinhosos de T2 a T5'
      ],
      insercao: [
        'Romboide menor: margem medial da escápula, na altura da raiz da espinha',
        'Romboide maior: margem medial da escápula, da raiz da espinha até o ângulo inferior'
      ],
      acoes: [
        'Retração (adução) da escápula',
        'Elevação da escápula',
        'Rotação inferior da escápula: a cavidade glenoidal volta a apontar para baixo',
        'Mantêm a margem medial da escápula junto ao tórax'
      ],
      inervacao: { nervo: 'Nervo dorsal da escápula', raizes: 'C4–C5' },
      articulacoes: ['escapula'],
      funcaoSimples: 'Puxam a escápula para trás e para cima, em direção à coluna. Trabalham em remadas e ao trazer o braço de volta para baixo.',
      relevancia: 'Formam com o serrátil anterior uma cinta em volta da escápula: os dois se prendem na mesma margem e puxam em sentidos opostos. A região entre as escápulas é um ponto comum de queixa de tensão em quem trabalha sentado. Como giram a escápula para baixo, precisam do contrapeso do trapézio ascendente e do serrátil para o braço subir bem.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costumam ficar alongados e fracos em quem passa muito tempo com os ombros enrolados à frente. A tensão sentida entre as escápulas costuma ser de músculo esticado e cansado, não de músculo curto.',
      sinais: [
        'Escápulas afastadas da coluna, com os ombros à frente',
        'Nas remadas, as escápulas quase não se aproximam',
        'Margem medial da escápula saliente ao baixar os braços devagar'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede entre a coluna e a escápula, com o braço cruzado à frente do peito. 30 a 60 s por lado. O alívio dura alguns minutos.',
        alongar: null,
        ativar: 'De pé, cotovelos dobrados junto ao corpo. Aproxime as escápulas como se prendesse um lápis entre elas, sem subir os ombros. Segure 5 s, 10 a 15 repetições.',
        fortalecer: 'Remada com elástico ou com galões, cotovelos perto do corpo, segurando 1 s com as escápulas juntas. Perto da falha, descida de 3 s.'
      },
      sinergistas: ['trapezio-transverso', 'levantador-da-escapula', 'latissimo-do-dorso'],
      antagonistas: ['serratil-anterior', 'peitoral-maior'],
      curiosidade: 'O nome vem do formato de losango (rombo). Em algumas pessoas os dois músculos são fundidos em uma lâmina só.'
    },
    {
      id: 'supraespinal',
      nome: 'Supraespinal',
      latim: 'Musculus supraspinatus',
      grupo: 'Manguito rotador',
      onde: 'No alto da escápula, na fossa acima da espinha, por baixo do trapézio. O tendão passa sob o acrômio até o úmero.',
      origem: ['Fossa supraespinal da escápula, nos dois terços mediais'],
      insercao: ['Faceta superior do tubérculo maior do úmero', 'Cápsula da articulação do ombro'],
      acoes: [
        'Abdução do ombro, junto com o deltoide, durante todo o arco',
        'Comprime e centraliza a cabeça do úmero na cavidade glenoidal',
        'Ajuda a sustentar o braço pendente quando a mão carrega peso'
      ],
      inervacao: { nervo: 'Nervo supraescapular', raizes: 'C5–C6' },
      articulacoes: ['ombro'],
      funcaoSimples: 'Ajuda a levantar o braço para o lado e mantém a cabeça do úmero encaixada. Trabalha sempre que o braço se afasta do corpo.',
      relevancia: 'O tendão passa por um espaço estreito sob o acrômio, com uma bolsa sinovial por cima. É o tendão do manguito que mais aparece em queixas na lateral do ombro. Alterações nesse tendão ficam mais comuns com a idade e muitas não causam sintoma. Por isso um exame de imagem sozinho não explica uma dor.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma perder força e resistência em quem usa pouco os braços longe do corpo e acima da cabeça. Não costuma encurtar. Elevar os braços devagar no plano da escápula, comparando os lados, ajuda a perceber.',
      sinais: [
        'Ombro encolhe logo no começo da elevação lateral do braço',
        'Elevação lateral menos firme ou mais curta de um lado',
        'Em queixas comuns, o trecho do meio da elevação lateral costuma ser o mais sensível'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede no alto da escápula, acima da espinha óssea. A pressão chega a ele através do trapézio. 30 a 60 s por lado.',
        alongar: null,
        ativar: 'Eleve os braços no plano da escápula, um pouco à frente da lateral, polegares para cima, até a altura dos ombros. Sem peso, 10 a 15 repetições lentas.',
        fortalecer: 'A mesma elevação com garrafas, e rotação lateral com elástico. Carga leve, perto da falha, descida de 3 s.'
      },
      sinergistas: ['deltoide', 'infraespinal', 'redondo-menor', 'subescapular'],
      antagonistas: ['latissimo-do-dorso', 'redondo-maior', 'peitoral-maior'],
      curiosidade: 'Durante muito tempo se ensinou que ele só iniciava a abdução, nos primeiros 15 graus. Estudos com eletromiografia mostram que ele trabalha durante toda a elevação, junto com o deltoide.'
    },
    {
      id: 'infraespinal',
      nome: 'Infraespinal',
      latim: 'Musculus infraspinatus',
      grupo: 'Manguito rotador',
      onde: 'Na parte de trás da escápula, abaixo da espinha. Ocupa quase toda a fossa infraespinal.',
      origem: ['Fossa infraespinal da escápula, nos dois terços mediais', 'Fáscia infraespinal'],
      insercao: ['Faceta média do tubérculo maior do úmero', 'Cápsula da articulação do ombro'],
      acoes: [
        'Rotação lateral (externa) do ombro: é o principal rotador lateral',
        'Centraliza a cabeça do úmero e a mantém baixa durante a elevação do braço',
        'Auxilia a abdução horizontal',
        'Freia a rotação medial no fim de arremessos e saques'
      ],
      inervacao: { nervo: 'Nervo supraescapular', raizes: 'C5–C6' },
      articulacoes: ['ombro'],
      funcaoSimples: 'Gira o braço para fora e mantém a cabeça do úmero no lugar. Trabalha ao pentear o cabelo, alcançar o cinto de segurança e frear um arremesso.',
      relevancia: 'Responde pela maior parte da força de rotação lateral do ombro. Seus oponentes, os rotadores mediais, são maiores e mais treinados (peitoral maior, latíssimo do dorso), e o desequilíbrio é comum. Costuma ser sensível à pressão em quem tem queixa no ombro.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma estar fraco em relação aos rotadores mediais em quem tem os ombros enrolados e treina mais empurrar. Compare a rotação lateral com elástico entre os dois lados para confirmar.',
      sinais: [
        'Braços rodados para dentro em pé',
        'Na rotação lateral com elástico, o cotovelo abre e o ombro avança',
        'Dificuldade de levar a mão atrás da cabeça com o cotovelo aberto'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede no meio da escápula, abaixo da espinha óssea. 30 a 60 s por lado.',
        alongar: 'Cruze o braço à frente do peito e puxe o cotovelo com a outra mão, sem deixar o ombro subir. 30 a 60 s por lado.',
        ativar: 'Toalha enrolada entre o cotovelo e as costelas, cotovelo a 90 graus. Gire o antebraço para fora contra o elástico. 10 a 15 repetições lentas.',
        fortalecer: 'Deitada de lado, cotovelo de cima a 90 graus junto ao corpo. Gire o antebraço para cima com uma garrafa. Perto da falha, descida de 3 s.'
      },
      sinergistas: ['redondo-menor', 'deltoide', 'supraespinal'],
      antagonistas: ['subescapular', 'peitoral-maior', 'latissimo-do-dorso', 'redondo-maior'],
      curiosidade: 'Infraespinal e subescapular giram o braço em sentidos opostos, mas se contraem juntos para segurar a cabeça do úmero, como duas mãos em volta de uma bola.'
    },
    {
      id: 'redondo-menor',
      nome: 'Redondo menor',
      latim: 'Musculus teres minor',
      grupo: 'Manguito rotador',
      onde: 'Na parte de trás do ombro, na borda de fora da escápula, logo abaixo do infraespinal.',
      origem: ['Face posterior da escápula, nos dois terços superiores da margem lateral'],
      insercao: ['Faceta inferior do tubérculo maior do úmero', 'Cápsula da articulação do ombro'],
      acoes: [
        'Rotação lateral (externa) do ombro',
        'Centraliza a cabeça do úmero e a mantém baixa durante a elevação do braço',
        'Adução fraca do ombro'
      ],
      inervacao: { nervo: 'Nervo axilar', raizes: 'C5–C6' },
      articulacoes: ['ombro'],
      funcaoSimples: 'Gira o braço para fora, junto com o infraespinal, e ajuda a manter a cabeça do úmero no lugar.',
      relevancia: 'É o menor músculo do manguito rotador. Costuma trabalhar mais na rotação lateral com o braço elevado, como ao armar um arremesso. Com o redondo maior, a cabeça longa do tríceps e o úmero, delimita o espaço quadrangular, por onde o nervo axilar passa para chegar ao deltoide.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma estar fraco junto com o infraespinal, em relação aos rotadores mediais. Compare entre os dois lados a rotação lateral com o cotovelo na altura do ombro para confirmar.',
      sinais: [
        'Braços rodados para dentro em pé',
        'Rotação lateral mais fraca de um lado com o braço elevado',
        'Com o cotovelo na altura do ombro, o ombro avança ao girar o antebraço para trás'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede atrás da axila, na borda de fora da escápula. 30 a 60 s por lado.',
        alongar: 'Braço cruzado à frente do peito, com a outra mão puxando o cotovelo em direção ao ombro oposto. 30 a 60 s por lado.',
        ativar: 'Elástico preso à frente, na altura do ombro. Com o cotovelo a 90 graus e na altura do ombro, gire o antebraço para cima e para trás. 10 a 15 repetições lentas.',
        fortalecer: 'Puxada para o rosto com elástico, terminando com as mãos acima dos cotovelos, e rotação lateral deitada de lado com garrafa. Perto da falha, descida de 3 s.'
      },
      sinergistas: ['infraespinal', 'deltoide', 'supraespinal'],
      antagonistas: ['subescapular', 'peitoral-maior', 'latissimo-do-dorso', 'redondo-maior'],
      curiosidade: 'Redondo menor e redondo maior são vizinhos e têm nomes parecidos, mas giram o braço em sentidos opostos e recebem nervos diferentes.'
    },
    {
      id: 'redondo-maior',
      nome: 'Redondo maior',
      latim: 'Musculus teres major',
      grupo: 'Músculos escapuloumerais (fora do manguito rotador)',
      onde: 'Na parte de trás da axila, da ponta inferior da escápula até a frente do úmero. Forma a prega de trás da axila com o latíssimo do dorso.',
      origem: ['Face posterior do ângulo inferior da escápula', 'Parte inferior da margem lateral da escápula'],
      insercao: ['Crista do tubérculo menor do úmero, na borda medial do sulco intertubercular, atrás do tendão do latíssimo do dorso'],
      acoes: [
        'Extensão do ombro, principalmente a partir do braço elevado',
        'Adução do ombro',
        'Rotação medial do ombro'
      ],
      inervacao: { nervo: 'Nervo subescapular inferior', raizes: 'C5–C6 (C7 segundo alguns autores)' },
      articulacoes: ['ombro'],
      funcaoSimples: 'Puxa o braço para baixo, para trás e para dentro, junto com o latíssimo do dorso. Trabalha em remadas, puxadas e ao nadar.',
      relevancia: 'Faz as mesmas ações do latíssimo do dorso, mas parte da escápula e não da coluna. Por isso, quando está curto, a escápula é arrastada para fora cedo demais quando o braço sobe. Não faz parte do manguito rotador, apesar de ser vizinho do redondo menor.',
      tendencia: 'prender',
      tendenciaTexto: 'Costuma prender junto com o latíssimo do dorso e limitar a elevação dos braços. Ao elevar o braço, observe a escápula: se a ponta inferior salta para o lado logo no início, ele é um dos suspeitos.',
      sinais: [
        'Ponta inferior da escápula aparece na lateral do tronco logo no começo da elevação do braço',
        'Braços não chegam à linha das orelhas sem a lombar arquear',
        'Braços rodados para dentro em pé'
      ],
      emCasa: {
        soltar: 'Deitada de lado, bolinha ou rolo atrás da axila, na borda de fora da escápula, perto da ponta inferior. 30 a 60 s por lado.',
        alongar: 'Braço acima da cabeça, cotovelo dobrado. Segure o cotovelo com a outra mão e incline o tronco para o lado oposto. 30 a 60 s por lado.',
        ativar: 'Cotovelo dobrado junto ao corpo. Aperte uma toalha enrolada entre o braço e as costelas. Isometria de 20 a 40 s.',
        fortalecer: 'Remada com galão e puxada com elástico preso no alto, como para o latíssimo do dorso. Perto da falha, descida de 3 s.'
      },
      sinergistas: ['latissimo-do-dorso', 'subescapular', 'peitoral-maior', 'triceps-braquial'],
      antagonistas: ['deltoide', 'supraespinal', 'infraespinal', 'redondo-menor'],
      curiosidade: 'É apelidado de pequeno ajudante do latíssimo: os dois tendões chegam lado a lado ao úmero e fazem as mesmas ações.'
    },
    {
      id: 'subescapular',
      nome: 'Subescapular',
      latim: 'Musculus subscapularis',
      grupo: 'Manguito rotador',
      onde: 'Na face da frente da escápula, entre a escápula e as costelas. O tendão passa pela frente da articulação do ombro.',
      origem: ['Fossa subescapular, na face costal da escápula, nos dois terços mediais'],
      insercao: ['Tubérculo menor do úmero', 'Cápsula da articulação do ombro, pela frente'],
      acoes: [
        'Rotação medial (interna) do ombro',
        'Estabiliza o ombro pela frente e resiste ao deslizamento da cabeça do úmero para a frente',
        'Centraliza a cabeça do úmero e a mantém baixa durante a elevação do braço',
        'Auxilia a adução do ombro'
      ],
      inervacao: { nervo: 'Nervos subescapulares superior e inferior', raizes: 'C5–C6 (C7 segundo alguns autores)' },
      articulacoes: ['ombro'],
      funcaoSimples: 'Gira o braço para dentro e segura a frente do ombro. Trabalha ao levar a mão às costas, ao abraçar e ao arremessar.',
      relevancia: 'É o maior e o mais forte músculo do manguito rotador, e o único na frente da escápula. Faz par com o infraespinal e o redondo menor: os três abraçam a cabeça do úmero pela frente e por trás. Peitoral maior e latíssimo do dorso também giram o braço para dentro, mas não seguram a cabeça do úmero como ele.',
      tendencia: 'variavel',
      tendenciaTexto: 'Pode ficar curto junto com os outros rotadores mediais e limitar a rotação lateral. Também pode estar fraco enquanto o peitoral maior e o latíssimo do dorso fazem a rotação por ele. O teste de rotação do ombro mostra qual é o caso.',
      sinais: [
        'Rotação lateral limitada com o cotovelo junto ao corpo',
        'Ombro avança ao levar a mão às costas',
        'Com a mão apoiada na lombar, é difícil afastá-la das costas'
      ],
      emCasa: {
        soltar: null,
        alongar: 'Cotovelo a 90 graus junto ao corpo, mão segurando uma ponta do cabo de vassoura. Com a outra mão, empurre o cabo para girar o antebraço para fora. 30 a 60 s por lado.',
        ativar: 'Mão espalmada na barriga, punho reto. Pressione a barriga e leve o cotovelo para a frente, sem deixar o ombro avançar. Isometria de 20 a 40 s.',
        fortalecer: 'Rotação medial com elástico, cotovelo a 90 graus e toalha entre o cotovelo e as costelas. Perto da falha, volta controlada em 3 s.'
      },
      sinergistas: ['peitoral-maior', 'latissimo-do-dorso', 'redondo-maior', 'supraespinal'],
      antagonistas: ['infraespinal', 'redondo-menor'],
      curiosidade: 'Fica escondido entre a escápula e as costelas e desliza sobre o serrátil anterior. Por isso rolo e bolinha não chegam bem a ele.'
    }
  ]);
})(window.CinesiAtlas);
