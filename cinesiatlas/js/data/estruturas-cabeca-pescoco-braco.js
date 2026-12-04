/* CinesiAtlas · fichas de estruturas: cabeça e pescoço; braço, antebraço e mão.
   Ordem igual à do registro (js/data/registry.js). Os campos tipo, regiao, camada, vistas e cadeias
   são derivados do registro e não aparecem aqui. */
(function (CA) {
  'use strict';
  CA.data.add('estruturas', [

    /* ===================== Cabeça e pescoço ===================== */

    {
      id: 'occipitofrontal',
      nome: 'Occipitofrontal',
      latim: 'Musculus occipitofrontalis',
      grupo: 'Músculo epicrânico (músculos da expressão facial)',
      onde: 'No couro cabeludo: um ventre na testa e outro na parte de trás da cabeça, acima da nuca, unidos pela aponeurose epicrânica.',
      origem: [
        'Ventre occipital: dois terços laterais da linha nucal suprema do occipital (linha nucal superior em algumas descrições) e processo mastoide do temporal',
        'Ventre frontal: aponeurose epicrânica, perto da sutura coronal'
      ],
      insercao: [
        'Ventre occipital: aponeurose epicrânica',
        'Ventre frontal: pele e tela subcutânea dos supercílios e da raiz do nariz, sem fixação em osso'
      ],
      acoes: [
        'Ventre frontal: eleva os supercílios e enruga a testa em pregas horizontais',
        'Ventre occipital: puxa o couro cabeludo para trás e tensiona a aponeurose',
        'Juntos: movem o couro cabeludo sobre o crânio'
      ],
      // Nervo craniano: não há raízes espinais.
      inervacao: {
        nervo: 'Nervo facial: ramos temporais (ventre frontal) e nervo auricular posterior (ventre occipital)',
        raizes: 'NC VII (nervo craniano)'
      },
      articulacoes: [],
      funcaoSimples: 'Levanta as sobrancelhas e enruga a testa. A parte de trás puxa o couro cabeludo em direção à nuca.',
      relevancia: 'É um músculo da expressão facial, não da postura: não move nenhuma articulação. Entra no atlas porque, com a aponeurose epicrânica, forma a ponta de cima da Linha Superficial Posterior no modelo dos Trilhos Anatômicos. O ventre occipital é vizinho dos músculos da nuca, e a região costuma aparecer em queixas de dor de cabeça do tipo tensional.',
      tendencia: 'variavel',
      tendenciaTexto: 'Não tem padrão postural definido. Em quem passa horas na tela, é comum manter a testa franzida ou as sobrancelhas erguidas sem perceber.',
      sinais: [
        'Testa franzida ou sobrancelhas erguidas durante esforço ou concentração',
        'Couro cabeludo que desliza pouco sobre o crânio quando movido com os dedos'
      ],
      emCasa: {
        soltar: 'Com as pontas dos dedos, mova o couro cabeludo sobre o crânio em círculos lentos, da testa até a nuca, 30 a 60 s. A pele vai junto com os dedos, sem esfregar.',
        alongar: null,
        ativar: 'Diante do espelho, erga as sobrancelhas, segure 2 s e solte por completo. 10 repetições lentas, para perceber a diferença entre contraído e relaxado.',
        fortalecer: null
      },
      sinergistas: ['aponeurose-epicranica'],
      antagonistas: [],
      curiosidade: 'Os dois ventres não se tocam: quem os une é a aponeurose epicrânica, um tendão achatado em forma de lâmina no topo da cabeça.'
    },

    {
      id: 'aponeurose-epicranica',
      nome: 'Aponeurose epicrânica (gálea)',
      latim: 'Aponeurosis epicranialis (galea aponeurotica)',
      grupo: 'Couro cabeludo (tendão plano do músculo epicrânico)',
      onde: 'No topo da cabeça, entre a pele e o crânio, como uma touca fibrosa que liga a testa à nuca.',
      origem: [
        'Atrás: ventres occipitais do occipitofrontal; entre eles, prende-se à protuberância occipital externa e à linha nucal suprema'
      ],
      insercao: [
        'À frente: ventres frontais do occipitofrontal, perto da sutura coronal',
        'Dos lados: dá fixação aos músculos auriculares anterior e superior e se afina sobre a fáscia temporal'
      ],
      acoes: [
        'Transmite força entre os ventres frontal e occipital do occipitofrontal',
        'Mantém o couro cabeludo firme e, ao mesmo tempo, móvel sobre o crânio',
        'Serve de fixação para os músculos auriculares anterior e superior'
      ],
      inervacao: null,
      articulacoes: [],
      funcaoSimples: 'Liga o músculo da testa ao músculo de trás da cabeça e deixa o couro cabeludo deslizar sobre o crânio.',
      relevancia: 'É a terceira das cinco camadas do couro cabeludo. Pele, tela subcutânea e aponeurose andam juntas e deslizam sobre uma camada frouxa logo abaixo. No modelo dos Trilhos Anatômicos, é o trecho final da Linha Superficial Posterior, que vem da planta do pé até a testa. Essa continuidade é um modelo didático: a transmissão de força até o couro cabeludo tem pouca comprovação.',
      tendencia: 'variavel',
      tendenciaTexto: 'Não encurta nem enfraquece como um músculo. A sensação de couro cabeludo preso costuma vir da tensão do occipitofrontal e dos músculos da nuca.',
      sinais: [
        'Couro cabeludo que desliza pouco sobre o crânio quando movido com os dedos',
        'Testa franzida ou sobrancelhas erguidas de forma constante'
      ],
      emCasa: {
        soltar: 'Dedos espalmados no couro cabeludo: mova a pele sobre o osso em círculos lentos, 30 a 60 s por região. O efeito é de relaxamento e dura minutos; não muda a estrutura da aponeurose.',
        alongar: null,
        ativar: null,
        fortalecer: null
      },
      sinergistas: ['occipitofrontal'],
      antagonistas: [],
      curiosidade: 'Gálea vem do latim e quer dizer capacete.'
    },

    {
      id: 'esternocleidomastoideo',
      nome: 'Esternocleidomastóideo',
      latim: 'Musculus sternocleidomastoideus',
      grupo: 'Músculos superficiais do pescoço',
      onde: 'Na lateral do pescoço, em diagonal, de trás da orelha até o esterno e a clavícula.',
      origem: [
        'Cabeça esternal: face anterior do manúbrio do esterno',
        'Cabeça clavicular: face superior do terço medial da clavícula'
      ],
      insercao: [
        'Face lateral do processo mastoide do temporal',
        'Metade lateral da linha nucal superior do occipital'
      ],
      acoes: [
        'Um lado só: inclina a cabeça para o mesmo lado e gira o rosto para o lado oposto',
        'Os dois lados: flexionam o pescoço, levando a cabeça à frente',
        'Os dois lados: estendem a cabeça sobre o atlas (articulação atlantoccipital)',
        'Com a cabeça fixa: eleva o esterno e a clavícula na inspiração forçada'
      ],
      inervacao: {
        nervo: 'Nervo acessório (motor); ramos do plexo cervical levam a sensibilidade',
        raizes: 'NC XI (motor); C2–C3 (sensitivo)'
      },
      articulacoes: ['cervical'],
      funcaoSimples: 'Vira o rosto para o lado oposto, inclina a cabeça para o próprio lado e, com os dois lados juntos, dobra o pescoço à frente. Ajuda a levantar o peito em respirações fundas.',
      relevancia: 'É o músculo mais visível do pescoço e o divide em trígono anterior e trígono posterior (região cervical lateral). Quando trabalha sem o apoio dos flexores profundos, leva a cabeça para a frente e estende a cervical alta em vez de dobrar o pescoço por igual: é o desenho da cabeça projetada à frente. Também é músculo acessório da inspiração.',
      tendencia: 'prender',
      tendenciaTexto: 'Costuma ficar encurtado e ativo demais em quem passa horas com a cabeça à frente da tela, enquanto os flexores profundos perdem resistência. O teste de flexão do pescoço, deitada de costas, ajuda a confirmar.',
      sinais: [
        'Deitada de costas, o queixo aponta para o teto ao levantar a cabeça do chão',
        'O cordão do músculo salta no pescoço em repouso ou na respiração tranquila',
        'Cabeça projetada à frente dos ombros, vista de lado'
      ],
      emCasa: {
        soltar: 'Segure o ventre do músculo em pinça leve, entre o polegar e os dedos, abaixo da orelha, e deslize devagar por 30 a 60 s, um lado de cada vez. Não pressione para dentro do pescoço: a artéria carótida passa logo ao lado. Pare se der tontura.',
        alongar: 'Sentada, segure a borda da cadeira com a mão do lado a alongar. Incline a cabeça para o outro lado, gire o rosto para o lado que alonga e erga um pouco o queixo. 30 a 60 s, sem dor nem tontura.',
        ativar: 'Em geral não precisa de ativação isolada. O trabalho útil é ativar os flexores profundos (aceno de queixo) sem deixar o esternocleidomastóideo saltar.',
        fortalecer: 'Isometria contra a mão: palma na testa, queixo levemente recolhido, empurre sem mover a cabeça por 20 a 40 s. Repita com a palma na lateral da cabeça, de cada lado.'
      },
      sinergistas: ['escalenos', 'longo-do-pescoco', 'trapezio-descendente'],
      antagonistas: ['esplenios', 'eretores-da-espinha', 'multifidos'],
      curiosidade: 'O nome é o mapa das fixações: esterno, clavícula (cleido) e processo mastoide.'
    },

    {
      id: 'escalenos',
      nome: 'Escalenos',
      latim: 'Musculi scaleni: scalenus anterior, scalenus medius, scalenus posterior',
      grupo: 'Músculos laterais profundos do pescoço',
      onde: 'Na lateral profunda do pescoço, atrás do esternocleidomastóideo: escalenos anterior, médio e posterior, das vértebras cervicais até as duas primeiras costelas.',
      origem: [
        'Anterior: tubérculos anteriores dos processos transversos de C3 a C6',
        'Médio: tubérculos posteriores dos processos transversos de C2 a C7 (às vezes também do atlas)',
        'Posterior: tubérculos posteriores dos processos transversos de C5 a C7 (C4 a C6 em algumas descrições)'
      ],
      insercao: [
        'Anterior: tubérculo do músculo escaleno anterior, na 1ª costela',
        'Médio: face superior da 1ª costela, atrás do sulco da artéria subclávia',
        'Posterior: face externa da 2ª costela'
      ],
      acoes: [
        'Um lado só: inclinam o pescoço para o mesmo lado',
        'Os dois lados: ajudam a flexionar o pescoço, sobretudo o anterior',
        'Com o pescoço fixo: elevam a 1ª e a 2ª costelas na inspiração',
        'Estabilizam a coluna cervical pelos lados'
      ],
      inervacao: {
        nervo: 'Ramos anteriores dos nervos espinais cervicais (ramos diretos)',
        raizes: 'C3–C8 (anterior C4–C6; médio C3–C8; posterior C6–C8)'
      },
      articulacoes: ['cervical'],
      funcaoSimples: 'Inclinam o pescoço para o lado e levantam as duas primeiras costelas quando você inspira.',
      relevancia: 'Entre o escaleno anterior e o médio passam o plexo braquial e a artéria subclávia, a caminho do braço. Por isso a região aparece em queixas de formigamento no braço e na mão, assunto para avaliação profissional. São músculos da respiração: estudos com eletromiografia mostram atividade até na inspiração tranquila, e ela aumenta quando a respiração é alta, no peito.',
      tendencia: 'prender',
      tendenciaTexto: 'Costumam ficar tensos em quem respira alto, com o peito e os ombros, e em quem mantém a cabeça à frente. Observar a respiração em repouso ajuda a confirmar.',
      sinais: [
        'Na inspiração em repouso, o peito e os ombros sobem e a barriga quase não se move',
        'Músculos saltam na base do pescoço, acima da clavícula, a cada inspiração',
        'Cabeça inclinada para um lado ou projetada à frente'
      ],
      emCasa: {
        // Sem pressão direta: plexo braquial e vasos subclávios passam entre os escalenos.
        soltar: null,
        alongar: 'Sentada, segure a borda da cadeira com a mão do lado a alongar, para fixar o ombro. Incline a cabeça para o outro lado, olhando para a frente, e solte o ar devagar. 30 a 60 s, sem formigamento no braço.',
        ativar: 'Não precisam de ativação isolada. Mais útil é treinar a respiração baixa, que alivia o trabalho deles: deitada, uma mão no peito e outra na barriga, inspire pelo nariz abrindo as costelas de baixo para os lados, com o pescoço quieto. 10 a 15 respirações lentas.',
        fortalecer: 'Isometria lateral: palma na lateral da cabeça, empurre a cabeça contra a mão sem sair do lugar, 20 a 40 s por lado.'
      },
      sinergistas: ['esternocleidomastoideo', 'longo-do-pescoco', 'intercostais', 'diafragma'],
      // Na flexão do pescoço, opõem-se os extensores. Na inclinação lateral, o antagonista é o conjunto de escalenos do lado oposto.
      antagonistas: ['esplenios', 'eretores-da-espinha'],
      curiosidade: 'Escaleno vem do grego skalenos, desigual: os três têm comprimentos diferentes, como os lados de um triângulo escaleno.'
    },

    {
      id: 'longo-do-pescoco',
      nome: 'Longo do pescoço e longo da cabeça',
      latim: 'Musculus longus colli; Musculus longus capitis',
      grupo: 'Músculos pré-vertebrais (flexores profundos do pescoço)',
      onde: 'Na frente da coluna cervical, colados às vértebras, atrás da faringe e do esôfago.',
      origem: [
        'Longo do pescoço, parte vertical: corpos vertebrais de C5 a T3',
        'Longo do pescoço, parte oblíqua inferior: corpos vertebrais de T1 a T3',
        'Longo do pescoço, parte oblíqua superior: tubérculos anteriores dos processos transversos de C3 a C5',
        'Longo da cabeça: tubérculos anteriores dos processos transversos de C3 a C6'
      ],
      insercao: [
        'Parte vertical: corpos vertebrais de C2 a C4',
        'Parte oblíqua inferior: tubérculos anteriores dos processos transversos de C5 e C6',
        'Parte oblíqua superior: tubérculo anterior do atlas (C1)',
        'Longo da cabeça: parte basilar do occipital, à frente do forame magno'
      ],
      acoes: [
        'Os dois lados: flexionam o pescoço e a cabeça',
        'Longo da cabeça: faz o aceno de queixo, a flexão da cabeça sobre a cervical alta',
        'Longo do pescoço: reduz a curva cervical e sustenta a coluna por dentro',
        'Um lado só: ajudam a inclinar e a girar o pescoço, com pouca força'
      ],
      inervacao: {
        nervo: 'Ramos anteriores dos nervos espinais cervicais',
        raizes: 'C1–C6 (longo da cabeça C1–C3; longo do pescoço C2–C6)'
      },
      articulacoes: ['cervical'],
      funcaoSimples: 'Dobram o pescoço à frente com controle e fazem o aceno de queixo. Seguram a coluna cervical por dentro, bem junto das vértebras.',
      relevancia: 'São os flexores profundos do pescoço: fazem pela cervical algo parecido com o que o transverso do abdome e os multífidos fazem pela lombar. Quando têm pouca resistência, o esternocleidomastóideo e os escalenos assumem o trabalho e a cabeça tende a ir para a frente. Estudos associam dor cervical persistente a menor resistência desses músculos, sem provar o que vem primeiro.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costumam perder resistência em quem passa horas com a cabeça projetada à frente. O teste de flexão do pescoço deitada (segurar o queixo recolhido com a cabeça a 2 cm do chão) ajuda a confirmar.',
      sinais: [
        'Deitada de costas, o queixo aponta para o teto ao levantar a cabeça',
        'A cabeça treme ou cai em poucos segundos ao segurar o queixo recolhido',
        'O esternocleidomastóideo salta logo no começo do aceno de queixo',
        'Cabeça projetada à frente na prancha ou na flexão de braço'
      ],
      emCasa: {
        soltar: null,
        alongar: null,
        ativar: 'Aceno de queixo deitada: cabeça apoiada, deslize a nuca no chão como quem diz um sim pequeno, sem levantar a cabeça. Segure 5 a 10 s, 10 repetições. A frente do pescoço continua macia ao toque.',
        fortalecer: 'Deitada, recolha o queixo e levante a cabeça 2 cm do chão, mantendo o queixo recolhido. Segure 10 s e aumente aos poucos até 20 a 40 s. Pare quando o queixo começar a escapar para cima.'
      },
      sinergistas: ['esternocleidomastoideo', 'escalenos'],
      antagonistas: ['suboccipitais', 'esplenios', 'eretores-da-espinha'],
      curiosidade: 'Como os suboccipitais, o longo do pescoço é rico em fusos musculares, os sensores que informam ao cérebro a posição da cabeça.'
    },

    {
      id: 'esplenios',
      nome: 'Esplênios da cabeça e do pescoço',
      latim: 'Musculus splenius capitis; Musculus splenius cervicis',
      grupo: 'Músculos próprios do dorso, camada superficial',
      onde: 'Na nuca e na parte alta das costas, em diagonal, por baixo do trapézio, como uma faixa que envolve o pescoço.',
      origem: [
        'Esplênio da cabeça: metade inferior do ligamento nucal e processos espinhosos de C7 a T3 (ou T4)',
        'Esplênio do pescoço: processos espinhosos de T3 a T6'
      ],
      insercao: [
        'Esplênio da cabeça: processo mastoide do temporal e terço lateral da linha nucal superior do occipital',
        'Esplênio do pescoço: tubérculos posteriores dos processos transversos de C1 a C3'
      ],
      acoes: [
        'Os dois lados: estendem a cabeça e o pescoço',
        'Um lado só: gira o rosto para o mesmo lado',
        'Um lado só: inclina a cabeça e o pescoço para o mesmo lado',
        'Freiam a cabeça quando ela vai para a frente'
      ],
      inervacao: {
        nervo: 'Ramos posteriores dos nervos espinais cervicais (ramos laterais)',
        raizes: 'C2–C3 (da cabeça); cervicais inferiores (do pescoço)'
      },
      articulacoes: ['cervical'],
      funcaoSimples: 'Levam a cabeça para trás, giram o rosto para o próprio lado e seguram a cabeça quando você olha para baixo.',
      relevancia: 'São rotadores importantes do pescoço para o próprio lado: trabalham em dupla com o esternocleidomastóideo do lado oposto para virar o rosto. Com a cabeça à frente da linha dos ombros, passam o dia segurando o peso dela, o que ajuda a explicar o cansaço na nuca no fim do dia. No modelo dos Trilhos Anatômicos, abrem a Linha Espiral.',
      tendencia: 'prender',
      tendenciaTexto: 'Costumam ficar tensos e sobrecarregados em quem mantém a cabeça à frente da tela, porque seguram o peso dela sem pausa. Sensação de preso aqui muitas vezes é cansaço, não encurtamento.',
      sinais: [
        'Queixo empinado e nuca encurtada ao olhar para a tela',
        'Rotação do pescoço menor para um lado que para o outro',
        'A cabeça cai ou o queixo sobe na prancha e na flexão de braço'
      ],
      emCasa: {
        soltar: 'Deitada de costas, bolinha macia ao lado da coluna, na base da nuca, nunca sobre o osso. Deixe o peso da cabeça fazer a pressão e respire, 30 a 60 s por lado.',
        alongar: 'Sentada, gire o rosto para um lado e leve o nariz em direção à axila desse mesmo lado, com a mão apenas apoiada na cabeça. Alonga os esplênios do lado oposto. 30 a 60 s por lado.',
        ativar: 'Retração da cabeça: sentada, deslize a cabeça para trás como quem faz queixo duplo, sem empinar o queixo. Segure 5 s, 10 a 15 repetições lentas.',
        fortalecer: 'Isometria com toalha: passe a toalha atrás da cabeça, segure as pontas à frente e empurre a cabeça para trás sem movê-la, queixo recolhido, 20 a 40 s.'
      },
      sinergistas: ['suboccipitais', 'levantador-da-escapula', 'eretores-da-espinha', 'multifidos'],
      antagonistas: ['esternocleidomastoideo', 'longo-do-pescoco', 'escalenos'],
      curiosidade: 'Em grego, splenion é atadura: o músculo envolve os músculos profundos da nuca como uma faixa.'
    },

    {
      id: 'suboccipitais',
      nome: 'Suboccipitais',
      latim: 'Musculi suboccipitales',
      grupo: 'Músculos suboccipitais (camada mais profunda da nuca)',
      onde: 'Na base do crânio, no fundo da nuca: quatro pequenos músculos de cada lado, entre o occipital, o atlas (C1) e o áxis (C2).',
      origem: [
        'Reto posterior maior da cabeça: processo espinhoso do áxis (C2)',
        'Reto posterior menor da cabeça: tubérculo posterior do atlas (C1)',
        'Oblíquo inferior da cabeça: processo espinhoso do áxis (C2)',
        'Oblíquo superior da cabeça: processo transverso do atlas (C1)'
      ],
      insercao: [
        'Reto posterior maior: parte lateral da linha nucal inferior do occipital',
        'Reto posterior menor: parte medial da linha nucal inferior do occipital',
        'Oblíquo inferior: processo transverso do atlas (C1)',
        'Oblíquo superior: occipital, entre as linhas nucais superior e inferior'
      ],
      acoes: [
        'Estendem a cabeça sobre o atlas: o queixo sobe',
        'Reto posterior maior e oblíquo inferior: giram o rosto para o mesmo lado',
        'Oblíquo superior: inclina a cabeça para o mesmo lado',
        'Fazem os ajustes finos da posição da cabeça e informam essa posição ao cérebro'
      ],
      inervacao: { nervo: 'Nervo suboccipital (ramo posterior de C1)', raizes: 'C1' },
      articulacoes: ['cervical'],
      funcaoSimples: 'Fazem os ajustes finos da cabeça sobre o pescoço: empinar o queixo, girar um pouco o rosto. Ajudam os olhos e o equilíbrio a saber onde a cabeça está.',
      relevancia: 'Estão entre os músculos com mais fusos musculares do corpo, por isso funcionam tanto como sensores de posição quanto como motores. Trabalham ligados ao movimento dos olhos. Na postura de cabeça à frente, ficam encurtados para manter o olhar no horizonte, e a região costuma aparecer em queixas de dor de cabeça que começa na nuca.',
      tendencia: 'prender',
      tendenciaTexto: 'Costumam prender em quem projeta a cabeça à frente e empina o queixo para ver a tela. Um aceno de queixo curto ou travado ajuda a confirmar.',
      sinais: [
        'Queixo empinado e dobra na pele da nuca, vista de lado',
        'Aceno de queixo curto: o movimento sai da parte de baixo do pescoço, não da base do crânio',
        'Cabeça projetada à frente na flexão de braço e na prancha'
      ],
      emCasa: {
        soltar: 'Deitada de costas, duas bolinhas macias dentro de uma meia, na parte mole da nuca logo abaixo do crânio, uma de cada lado da coluna, sem apoiar no osso. Deixe a cabeça pesar e faça acenos mínimos de sim, 30 a 60 s. Pare se der tontura.',
        alongar: 'Aceno de queixo: sentada ou deitada, recolha o queixo como quem faz queixo duplo e alongue a nuca, sem dobrar o pescoço inteiro. Segure 30 a 60 s.',
        ativar: 'Olhos e cabeça: deitada, olhe para baixo só com os olhos e deixe a cabeça acompanhar num aceno mínimo; depois olhe para cima e volte. 10 repetições lentas.',
        fortalecer: null
      },
      sinergistas: ['esplenios', 'trapezio-descendente', 'multifidos'],
      antagonistas: ['longo-do-pescoco'],
      curiosidade: 'Com os dedos na base do crânio, mova só os olhos de um lado para o outro: dá para sentir esses músculos se contraindo de leve.'
    },

    {
      id: 'levantador-da-escapula',
      nome: 'Levantador da escápula',
      latim: 'Musculus levator scapulae',
      grupo: 'Músculos toracoapendiculares posteriores (cíngulo do membro superior)',
      onde: 'Na parte de trás e de lado do pescoço, das primeiras vértebras cervicais até o canto de cima da escápula, por baixo do trapézio.',
      origem: [
        'Processos transversos do atlas (C1) e do áxis (C2)',
        'Tubérculos posteriores dos processos transversos de C3 e C4'
      ],
      insercao: [
        'Margem medial da escápula, do ângulo superior até a raiz da espinha da escápula'
      ],
      acoes: [
        'Eleva a escápula',
        'Gira a escápula para baixo: a cavidade glenoidal passa a apontar para baixo',
        'Com a escápula fixa, um lado só: inclina e gira o pescoço para o mesmo lado',
        'Com a escápula fixa, os dois lados: ajudam a estender o pescoço'
      ],
      inervacao: {
        nervo: 'Nervo dorsal da escápula e ramos diretos do plexo cervical',
        raizes: 'C3–C5'
      },
      articulacoes: ['escapula', 'cervical'],
      funcaoSimples: 'Levanta a escápula, como ao encolher os ombros ou carregar uma bolsa. Com o ombro parado, ajuda a inclinar e virar o pescoço para o próprio lado.',
      relevancia: 'Liga o pescoço à escápula, então responde aos dois: cabeça à frente e ombro caído puxam o músculo em sentidos opostos. O ponto sensível clássico fica no ângulo superior da escápula. Quando o trapézio ascendente e o serrátil anterior trabalham pouco, ele e os romboides dominam e a escápula gira menos para cima ao levantar o braço.',
      tendencia: 'prender',
      tendenciaTexto: 'Costuma ficar tenso em quem trabalha com a cabeça à frente e os ombros elevados. Muitas vezes está alongado e sobrecarregado, não encurtado: por isso alongar alivia por pouco tempo. O teste de elevação dos braços ajuda a ver.',
      sinais: [
        'Ombros sobem até as orelhas ao levantar os braços',
        'Um ombro mais alto que o outro em repouso',
        'Rotação ou inclinação do pescoço menor para um lado'
      ],
      emCasa: {
        soltar: 'De costas para a parede, bolinha na parte carnuda entre a base do pescoço e o canto de cima da escápula, sem apoiar no osso. Pressão moderada, movimentos pequenos, 30 a 60 s por lado.',
        alongar: 'Sentada, segure a borda da cadeira com a mão do lado a alongar. Gire o rosto 45 graus para o outro lado e leve o nariz em direção à axila. 30 a 60 s.',
        ativar: 'Raramente precisa de ativação isolada. O que costuma faltar é o par oposto, trapézio ascendente e serrátil anterior: deslize os braços na parede para cima, 10 a 15 repetições lentas.',
        fortalecer: 'Encolher de ombros com galões ou mochila, subida em 1 s e descida em 3 s, perto da falha. Caminhar carregando peso ao lado do corpo também treina o músculo.'
      },
      sinergistas: ['trapezio-descendente', 'romboides', 'peitoral-menor', 'esplenios'],
      antagonistas: ['trapezio-ascendente', 'serratil-anterior']
    },

    /* ===================== Braço, antebraço e mão ===================== */

    {
      id: 'biceps-braquial',
      nome: 'Bíceps braquial',
      latim: 'Musculus biceps brachii',
      grupo: 'Compartimento anterior do braço (flexores do cotovelo)',
      onde: 'Na frente do braço, por cima do braquial, do ombro até logo abaixo da dobra do cotovelo.',
      origem: [
        'Cabeça longa: tubérculo supraglenoidal da escápula e lábio glenoidal',
        'Cabeça curta: ápice do processo coracoide da escápula'
      ],
      insercao: [
        'Tuberosidade do rádio',
        'Fáscia do antebraço, pela aponeurose do músculo bíceps braquial'
      ],
      acoes: [
        'Supinação do antebraço, mais forte com o cotovelo dobrado',
        'Flexão do cotovelo, mais forte com a palma para cima',
        'Ajuda na flexão do ombro',
        'Cabeça longa: ajuda a manter a cabeça do úmero centrada na cavidade glenoidal'
      ],
      inervacao: { nervo: 'Nervo musculocutâneo', raizes: 'C5–C6' },
      articulacoes: ['ombro', 'cotovelo'],
      funcaoSimples: 'Dobra o cotovelo e vira a palma da mão para cima. Trabalha ao carregar sacolas, puxar e usar um saca-rolhas.',
      relevancia: 'Cruza três articulações: ombro, cotovelo e a articulação entre o rádio e a ulna. É o supinador mais forte do antebraço e perde força de flexão quando a palma vira para baixo. O tendão da cabeça longa passa por dentro da articulação do ombro e pelo sulco intertubercular do úmero, e aparece com frequência em queixas na frente do ombro.',
      tendencia: 'variavel',
      tendenciaTexto: 'Não tem padrão fixo. Em quem passa o dia com os cotovelos dobrados no teclado pode perder um pouco de comprimento; em quem não faz movimentos de puxar, costuma estar apenas destreinado.',
      sinais: [
        'Cotovelo não estica por completo quando o braço vai para trás do corpo',
        'Ombro rola para a frente no fim da rosca ou da remada',
        'Na rosca, o tronco balança para vencer a carga'
      ],
      emCasa: {
        soltar: 'Bolinha entre o braço e a parede ou a mesa, no meio do ventre do músculo, com movimentos curtos, 30 a 60 s. Evite a dobra do cotovelo e a parte de dentro do braço, onde passam nervos e vasos.',
        alongar: 'De costas para o batente da porta, segure-o atrás de você na altura do quadril, com o cotovelo esticado e o polegar apontando para baixo. Dê um passo curto à frente até sentir a frente do braço. 30 a 60 s.',
        ativar: 'Rosca com garrafa, segurando 2 s no alto, 10 a 15 repetições lentas. Para sentir a supinação, comece com o polegar para cima e gire a palma para cima durante a subida.',
        fortalecer: 'Rosca com galão ou mochila e remada com a palma para cima, perto da falha, descida de 3 s.'
      },
      sinergistas: ['braquial', 'braquiorradial', 'deltoide'],
      antagonistas: ['triceps-braquial', 'pronador-redondo'],
      curiosidade: 'Com o cotovelo dobrado a 90 graus, vire a palma para cima e para baixo: o bíceps endurece na supinação mesmo sem dobrar mais o cotovelo.'
    },

    {
      id: 'braquial',
      nome: 'Braquial',
      latim: 'Musculus brachialis',
      grupo: 'Compartimento anterior do braço (flexores do cotovelo)',
      onde: 'Na frente do braço, por baixo do bíceps, da metade de baixo do úmero até a ulna.',
      origem: [
        'Metade distal da face anterior do úmero',
        'Septos intermusculares medial e lateral do braço'
      ],
      insercao: [
        'Tuberosidade da ulna',
        'Processo coronoide da ulna'
      ],
      acoes: [
        'Flexão do cotovelo em qualquer posição do antebraço: palma para cima, para baixo ou neutra',
        'Freia a extensão do cotovelo ao descer uma carga'
      ],
      inervacao: {
        nervo: 'Nervo musculocutâneo; a parte lateral costuma receber um ramo do nervo radial',
        raizes: 'C5–C6 (C7 pelo nervo radial)'
      },
      articulacoes: ['cotovelo'],
      funcaoSimples: 'Dobra o cotovelo, e só isso. É o principal flexor do cotovelo e trabalha com a palma virada para qualquer lado.',
      relevancia: 'Como se prende na ulna, que não gira, a força dele não muda com a posição da mão: trabalha na rosca com a palma para cima, para baixo ou neutra. O bíceps leva a fama, mas o braquial participa de toda flexão do cotovelo, rápida ou lenta, com ou sem carga. Fica logo à frente da cápsula da articulação do cotovelo.',
      tendencia: 'variavel',
      tendenciaTexto: 'Sem padrão fixo. Quem passa o dia com os cotovelos dobrados pode sentir a frente do cotovelo dura ao esticar o braço. Comparar a extensão completa dos dois cotovelos mostra se há limite.',
      sinais: [
        'Cotovelo não estica por completo, mesmo com o ombro relaxado',
        'Na remada ou pendurada na barra, o cotovelo fica sempre um pouco dobrado no fim da descida'
      ],
      emCasa: {
        soltar: 'Bolinha contra a parede ou a mesa na parte de baixo e de fora do braço, entre o bíceps e o tríceps, com pressão leve, 30 a 60 s. O nervo radial passa perto: pare se formigar. Não pressione a parte de dentro do braço nem a dobra do cotovelo.',
        alongar: 'Estique o cotovelo por completo, com o braço ao lado do corpo e a palma para a frente, e apoie o punho com a outra mão. 30 a 60 s, sem forçar o cotovelo além da linha reta.',
        ativar: 'Rosca martelo (polegar para cima) ou rosca invertida (palma para baixo) com garrafa, 10 a 15 repetições lentas.',
        fortalecer: 'Rosca invertida ou martelo com galão ou mochila, perto da falha, descida de 3 s. A descida lenta exige bastante do braquial.'
      },
      sinergistas: ['biceps-braquial', 'braquiorradial', 'pronador-redondo'],
      antagonistas: ['triceps-braquial'],
      curiosidade: 'Com a palma para baixo, o bíceps perde vantagem e o braquial assume mais do trabalho: por isso a rosca invertida parece mais pesada.'
    },

    {
      id: 'triceps-braquial',
      nome: 'Tríceps braquial',
      latim: 'Musculus triceps brachii',
      grupo: 'Compartimento posterior do braço (extensores do cotovelo)',
      onde: 'Atrás do braço, ocupando toda a face posterior, da escápula e do úmero até a ponta do cotovelo.',
      origem: [
        'Cabeça longa: tubérculo infraglenoidal da escápula',
        'Cabeça lateral: face posterior do úmero, acima do sulco do nervo radial',
        'Cabeça medial: face posterior do úmero, abaixo do sulco do nervo radial'
      ],
      insercao: [
        'Olécrano da ulna',
        'Fáscia do antebraço'
      ],
      acoes: [
        'Extensão do cotovelo',
        'Cabeça longa: ajuda na extensão e na adução do ombro',
        'Cabeça longa: apoia a cabeça do úmero por baixo e ajuda a estabilizar o ombro'
      ],
      inervacao: { nervo: 'Nervo radial', raizes: 'C6–C8' },
      articulacoes: ['ombro', 'cotovelo'],
      funcaoSimples: 'Estica o cotovelo. Trabalha sempre que você empurra: flexão de braço, levantar da cadeira com apoio das mãos, empurrar uma porta.',
      relevancia: 'É o maior músculo do braço e o extensor principal do cotovelo. Só a cabeça longa cruza o ombro, por isso ela alonga mais com o braço acima da cabeça e o cotovelo dobrado. A cabeça medial trabalha em toda extensão; as cabeças lateral e longa entram com mais força quando a carga aumenta.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma estar fraco em quem não pratica movimentos de empurrar. A cabeça longa também pode limitar o braço acima da cabeça, junto com o latíssimo do dorso; o teste de elevação dos braços ajuda a ver.',
      sinais: [
        'Cotovelos não chegam a esticar no alto da flexão de braço ou ao empurrar um peso acima da cabeça',
        'Braços tremem e cedem antes do peito na flexão de braço',
        'Com o braço acima da cabeça e o cotovelo dobrado, o cotovelo abre para o lado e a lombar arqueia'
      ],
      emCasa: {
        soltar: 'Braço apoiado sobre o rolo ou uma bolinha na mesa, na parte de trás, entre o ombro e o cotovelo, 30 a 60 s. Pressão moderada; evite a ponta do cotovelo e pare se formigar.',
        alongar: 'Leve o braço acima da cabeça, dobre o cotovelo e deixe a mão descer entre as escápulas. Com a outra mão, puxe o cotovelo de leve para trás da cabeça, sem arquear a lombar. 30 a 60 s.',
        ativar: 'Extensão de cotovelo com elástico preso no alto da porta, ou tríceps coice com garrafa, segurando 2 s com o cotovelo esticado, 10 a 15 repetições lentas.',
        fortalecer: 'Flexão de braço com as mãos mais próximas, mergulho na cadeira firme em amplitude confortável e extensão acima da cabeça com galão, perto da falha, descida de 3 s.'
      },
      sinergistas: ['latissimo-do-dorso', 'redondo-maior', 'deltoide'],
      antagonistas: ['biceps-braquial', 'braquial', 'braquiorradial'],
      curiosidade: 'O nervo radial contorna o úmero por trás, entre as cabeças lateral e medial, num sulco que leva o nome dele.'
    },

    {
      id: 'braquiorradial',
      nome: 'Braquiorradial',
      latim: 'Musculus brachioradialis',
      grupo: 'Compartimento posterior do antebraço, parte lateral',
      onde: 'Na borda de fora do antebraço, do lado do polegar, da parte de baixo do úmero até perto do punho.',
      origem: [
        'Dois terços proximais da crista supraepicondilar lateral do úmero',
        'Septo intermuscular lateral do braço'
      ],
      insercao: [
        'Face lateral da extremidade distal do rádio, na base do processo estiloide'
      ],
      acoes: [
        'Flexão do cotovelo, mais eficiente com o antebraço em posição neutra (polegar para cima)',
        'Leva o antebraço para a posição neutra: prona a partir da supinação e supina a partir da pronação',
        'Estabiliza o cotovelo em movimentos rápidos e com carga'
      ],
      inervacao: { nervo: 'Nervo radial', raizes: 'C5–C6 (C7)' },
      articulacoes: ['cotovelo'],
      funcaoSimples: 'Dobra o cotovelo, com mais eficiência quando o polegar aponta para cima, como ao segurar uma caneca ou um martelo.',
      relevancia: 'É uma exceção: fica no compartimento dos extensores e recebe o nervo radial, mas dobra o cotovelo. Forma o relevo do lado do polegar no antebraço e é o que mais aparece na rosca martelo. Por se prender longe do cotovelo, tem boa alavanca para movimentos rápidos e para segurar carga com o cotovelo já dobrado.',
      tendencia: 'variavel',
      tendenciaTexto: 'Sem padrão postural claro. Pode ficar tenso e dolorido em quem digita, usa mouse ou segura ferramentas por muito tempo, por trabalho repetido e não por encurtamento.',
      sinais: [
        'O relevo do músculo salta na borda de fora do antebraço ao dobrar o cotovelo contra resistência, polegar para cima',
        'Na rosca, quando cansa, o antebraço gira sozinho para a posição de polegar para cima'
      ],
      emCasa: {
        soltar: 'Antebraço apoiado na mesa, polegar para cima. Com a outra mão ou uma bolinha, pressione o músculo logo abaixo do cotovelo, do lado de fora, e deslize devagar, 30 a 60 s.',
        alongar: 'Estique o cotovelo por completo e vire a palma toda para baixo. Como o músculo não cruza o punho, o que alonga é esticar o cotovelo com o antebraço girado. 30 a 60 s.',
        ativar: 'Rosca martelo com garrafa (polegar para cima), segurando 2 s no alto, 10 a 15 repetições lentas.',
        fortalecer: 'Rosca martelo e rosca invertida com galão ou mochila, perto da falha, descida de 3 s. Remadas com pegada neutra também trabalham o músculo.'
      },
      sinergistas: ['biceps-braquial', 'braquial', 'pronador-redondo'],
      antagonistas: ['triceps-braquial'],
      curiosidade: 'O pulso que se sente no punho, do lado do polegar, fica entre o tendão dele e o do flexor radial do carpo.'
    },

    {
      id: 'pronador-redondo',
      nome: 'Pronador redondo',
      latim: 'Musculus pronator teres',
      grupo: 'Compartimento anterior do antebraço, camada superficial',
      onde: 'Na parte de cima e de dentro do antebraço, em diagonal, do lado interno do cotovelo até o meio do rádio.',
      origem: [
        'Cabeça umeral: epicôndilo medial do úmero (tendão comum dos flexores) e crista supraepicondilar medial',
        'Cabeça ulnar: processo coronoide da ulna'
      ],
      insercao: [
        'Meio da face lateral do rádio (tuberosidade para o músculo pronador)'
      ],
      acoes: [
        'Pronação do antebraço: vira a palma para baixo',
        'Flexão fraca do cotovelo'
      ],
      inervacao: { nervo: 'Nervo mediano', raizes: 'C6–C7' },
      articulacoes: ['cotovelo'],
      funcaoSimples: 'Vira a palma da mão para baixo e ajuda um pouco a dobrar o cotovelo. Trabalha ao digitar e ao despejar água de uma jarra.',
      relevancia: 'O nervo mediano costuma passar entre as duas cabeças do músculo a caminho da mão, um ponto conhecido de compressão. Horas de teclado e mouse mantêm o antebraço em pronação, a posição em que ele fica encurtado. Forma a borda de dentro da fossa cubital, a depressão na frente do cotovelo.',
      tendencia: 'prender',
      tendenciaTexto: 'Costuma perder comprimento em quem passa o dia com as palmas para baixo no teclado e no mouse. Para conferir, compare a supinação dos dois lados com os cotovelos colados ao corpo.',
      sinais: [
        'Com o cotovelo colado ao corpo e dobrado a 90 graus, a palma não vira por completo para cima',
        'Na rosca com a palma para cima, o antebraço gira para dentro ou os cotovelos abrem'
      ],
      emCasa: {
        soltar: 'Antebraço apoiado na mesa, palma para cima. Com o polegar da outra mão, pressione de leve a parte de cima e de dentro do antebraço, logo abaixo da dobra do cotovelo, 30 a 60 s. Pare se formigar.',
        alongar: 'Cotovelo esticado, palma para cima. Com a outra mão, segure o antebraço perto do punho e gire um pouco mais, como quem quer virar a palma para fora. 30 a 60 s.',
        ativar: 'Cotovelo a 90 graus, colado ao corpo, segurando uma garrafa pelo gargalo ou um cabo de vassoura um pouco fora do meio, com a parte mais pesada para o lado do polegar. Gire devagar da palma para cima até a palma para baixo e volte, 10 a 15 repetições.',
        fortalecer: 'O mesmo giro com mais carga: garrafa mais cheia, cabo de vassoura segurado mais longe do meio, ou um elástico que puxe para a supinação. Perto da falha, volta em 3 s.'
      },
      sinergistas: ['flexores-do-antebraco', 'braquiorradial'],
      antagonistas: ['biceps-braquial'],
      curiosidade: 'Redondo descreve o ventre roliço, em contraste com o pronador quadrado, que é achatado e fica perto do punho.'
    },

    {
      id: 'flexores-do-antebraco',
      nome: 'Flexores do punho e dos dedos',
      latim: 'Musculi flexores carpi radialis et ulnaris, palmaris longus, flexores digitorum superficialis et profundus, flexor pollicis longus',
      grupo: 'Compartimento anterior do antebraço (flexores)',
      onde: 'Na frente do antebraço, lado da palma: flexores radial e ulnar do carpo, palmar longo, flexores superficial e profundo dos dedos e flexor longo do polegar.',
      origem: [
        'Flexor radial do carpo, palmar longo e flexor ulnar do carpo: epicôndilo medial do úmero, pelo tendão comum dos flexores',
        'Flexor ulnar do carpo, cabeça ulnar: olécrano e margem posterior da ulna',
        'Flexor superficial dos dedos: epicôndilo medial do úmero, processo coronoide da ulna e margem anterior do rádio',
        'Flexor profundo dos dedos: três quartos proximais das faces anterior e medial da ulna e membrana interóssea',
        'Flexor longo do polegar: face anterior do rádio e membrana interóssea'
      ],
      insercao: [
        'Flexor radial do carpo: base do 2º metacarpal (e do 3º)',
        'Flexor ulnar do carpo: pisiforme e, por ligamentos, hâmulo do hamato e base do 5º metacarpal',
        'Palmar longo: retináculo dos músculos flexores e aponeurose palmar',
        'Flexor superficial dos dedos: falanges médias do 2º ao 5º dedo',
        'Flexor profundo dos dedos: falanges distais do 2º ao 5º dedo',
        'Flexor longo do polegar: falange distal do polegar'
      ],
      acoes: [
        'Flexão do punho',
        'Flexão dos dedos e do polegar: fechar a mão e segurar',
        'Desvio radial (flexor radial do carpo) e desvio ulnar (flexor ulnar do carpo) do punho',
        'Estabilizam o punho e o lado medial do cotovelo durante a preensão'
      ],
      inervacao: {
        nervo: 'Nervo mediano (maioria); nervo ulnar para o flexor ulnar do carpo e a metade medial do flexor profundo dos dedos',
        raizes: 'C6–T1'
      },
      articulacoes: ['punho', 'cotovelo'],
      funcaoSimples: 'Dobram o punho e fecham os dedos. São os músculos da pegada: segurar a barra, carregar sacolas, apertar, torcer um pano.',
      relevancia: 'Os tendões dos flexores dos dedos e do polegar passam pelo túnel do carpo junto com o nervo mediano. A origem comum no epicôndilo medial é o local da queixa conhecida como cotovelo de golfista. A força de preensão depende deles e também dos extensores, que seguram o punho um pouco estendido para os dedos fecharem com força.',
      tendencia: 'prender',
      tendenciaTexto: 'Costumam perder comprimento em quem digita e segura o celular por muitas horas, com os dedos sempre meio fechados. Um indício: ao apoiar as mãos no chão com os cotovelos esticados, as palmas levantam ou a frente do antebraço repuxa.',
      sinais: [
        'Na flexão de braço ou na prancha, as palmas descolam do chão ou os dedos se curvam',
        'Com o punho dobrado para trás, os dedos fecham sozinhos e não abrem por completo',
        'A pegada cede antes dos músculos maiores em remadas e ao carregar peso'
      ],
      emCasa: {
        soltar: 'Apoie a frente do antebraço sobre uma bolinha na mesa, palma para baixo, e deslize devagar do cotovelo até perto do punho, 30 a 60 s por lado. Não pressione o punho, onde passam nervos e tendões.',
        alongar: 'Cotovelo esticado, palma para cima. Com a outra mão, leve a palma e os dedos para baixo e para trás. 30 a 60 s. Outra opção: de quatro apoios, mãos no chão com os dedos apontando para os joelhos.',
        ativar: 'Flexão de punho com garrafa: antebraço apoiado na coxa, palma para cima, suba e desça só a mão, 10 a 15 repetições lentas.',
        fortalecer: 'Carregar galões ao lado do corpo até a pegada quase ceder, ou torcer uma toalha molhada. Rosca de punho com mochila, perto da falha, descida de 3 s.'
      },
      sinergistas: ['pronador-redondo', 'musculos-tenares', 'musculos-hipotenares'],
      antagonistas: ['extensores-do-antebraco'],
      curiosidade: 'O palmar longo falta em parte das pessoas (algo entre 15% e 20%, com grande variação entre populações), sem prejuízo para a força da mão.'
    },

    {
      id: 'extensores-do-antebraco',
      nome: 'Extensores do punho e dos dedos',
      latim: 'Musculi extensores carpi radiales longus et brevis, extensor carpi ulnaris, extensor digitorum, extensores pollicis longus et brevis',
      grupo: 'Compartimento posterior do antebraço (extensores)',
      onde: 'Atrás do antebraço, lado do dorso da mão: extensores radiais longo e curto do carpo, extensor ulnar do carpo, extensores dos dedos, do indicador, do dedo mínimo e do polegar.',
      origem: [
        'Extensor radial longo do carpo: crista supraepicondilar lateral do úmero',
        'Extensor radial curto do carpo, extensor dos dedos, extensor do dedo mínimo e extensor ulnar do carpo: epicôndilo lateral do úmero, pelo tendão comum dos extensores',
        'Extensor ulnar do carpo, cabeça ulnar: margem posterior da ulna',
        'Camada profunda (abdutor longo do polegar, extensores curto e longo do polegar, extensor do indicador): faces posteriores do rádio e da ulna e membrana interóssea'
      ],
      insercao: [
        'Extensor radial longo do carpo: base do 2º metacarpal',
        'Extensor radial curto do carpo: base do 3º metacarpal',
        'Extensor ulnar do carpo: base do 5º metacarpal',
        'Extensores dos dedos, do indicador e do dedo mínimo: expansões extensoras do 2º ao 5º dedo, até as falanges médias e distais',
        'Abdutor longo do polegar: base do 1º metacarpal',
        'Extensores curto e longo do polegar: bases das falanges proximal e distal do polegar'
      ],
      acoes: [
        'Extensão do punho',
        'Extensão dos dedos e do polegar: abrir a mão',
        'Desvio radial (extensores radiais do carpo) e desvio ulnar (extensor ulnar do carpo) do punho',
        'Seguram o punho levemente estendido para que os dedos fechem com força'
      ],
      inervacao: {
        nervo: 'Nervo radial e seu ramo profundo, que continua como nervo interósseo posterior',
        raizes: 'C6–C8'
      },
      articulacoes: ['punho', 'cotovelo'],
      funcaoSimples: 'Levantam o dorso da mão e abrem os dedos. Também seguram o punho na posição certa para a mão apertar com força.',
      relevancia: 'Toda vez que a mão aperta, os extensores do punho contraem junto para impedir que o punho dobre. Por isso trabalham muito em tarefas de pegada, mouse e teclado. A origem comum no epicôndilo lateral, em especial a do extensor radial curto do carpo, é o local da queixa conhecida como cotovelo de tenista.',
      tendencia: 'ambos',
      tendenciaTexto: 'Costumam ficar sobrecarregados em quem usa mouse e teclado com o punho levantado por horas. A sensação de preso aqui muitas vezes é fadiga de um músculo pouco treinado, e fortalecer costuma ajudar mais do que só alongar.',
      sinais: [
        'O punho dobra para a frente ao segurar um peso com a palma para baixo',
        'O punho cai em flexão ao apertar algo com força',
        'Com o cotovelo esticado e o punho dobrado para a frente, fechar a mão repuxa cedo o dorso do antebraço'
      ],
      emCasa: {
        soltar: 'Antebraço apoiado na mesa, palma para baixo. Com a outra mão ou uma bolinha, pressione a massa muscular logo abaixo do lado de fora do cotovelo e deslize em direção ao punho, 30 a 60 s.',
        alongar: 'Cotovelo esticado, palma para baixo. Com a outra mão, dobre o punho para baixo e feche os dedos de leve. 30 a 60 s.',
        ativar: 'Abrir a mão contra um elástico em volta dos dedos, 10 a 15 repetições lentas. Ou extensão de punho com garrafa, antebraço apoiado, palma para baixo.',
        fortalecer: 'Extensão de punho com garrafa ou mochila leve, antebraço apoiado na coxa, palma para baixo: suba com a ajuda da outra mão e desça sozinha em 3 s, perto da falha.'
      },
      // Nenhuma outra estrutura do registro estende o punho ou os dedos.
      sinergistas: [],
      antagonistas: ['flexores-do-antebraco'],
      curiosidade: 'Tente apertar algo com o punho todo dobrado para a frente: a força some. São os extensores que mantêm o punho na posição em que a mão aperta melhor.'
    },

    {
      id: 'musculos-tenares',
      nome: 'Músculos tenares (base do polegar)',
      latim: 'Musculi eminentiae thenaris: abductor pollicis brevis, flexor pollicis brevis, opponens pollicis',
      grupo: 'Músculos intrínsecos da mão, eminência tenar',
      onde: 'Na palma, no monte carnudo da base do polegar: abdutor curto do polegar, flexor curto do polegar e oponente do polegar.',
      origem: [
        'Abdutor curto do polegar: retináculo dos músculos flexores e tubérculos do escafoide e do trapézio',
        'Flexor curto do polegar: retináculo dos músculos flexores e tubérculo do trapézio (cabeça superficial); trapezoide e capitato (cabeça profunda)',
        'Oponente do polegar: retináculo dos músculos flexores e tubérculo do trapézio'
      ],
      insercao: [
        'Abdutor curto e flexor curto do polegar: lado lateral (radial) da base da falange proximal do polegar',
        'Oponente do polegar: margem lateral do 1º metacarpal, em todo o comprimento'
      ],
      acoes: [
        'Oposição do polegar: leva a polpa do polegar ao encontro dos outros dedos',
        'Abdução do polegar: afasta o polegar para a frente da palma',
        'Flexão do polegar na articulação metacarpofalângica',
        'Estabilizam a base do polegar na pinça e na preensão'
      ],
      inervacao: {
        nervo: 'Nervo mediano, ramo recorrente; a cabeça profunda do flexor curto do polegar costuma receber o nervo ulnar',
        raizes: 'C8–T1'
      },
      articulacoes: ['punho'],
      funcaoSimples: 'Movem o polegar para a frente da palma e ao encontro dos outros dedos. Fazem a pinça: segurar uma chave, abotoar, escrever, usar o celular.',
      relevancia: 'A oposição do polegar é o movimento que dá precisão à mão humana, e depende destes três músculos. Eles recebem o ramo recorrente do nervo mediano, que sai logo depois do túnel do carpo. Por isso o aspecto e a força da eminência tenar estão entre os itens que profissionais observam ao avaliar esse nervo.',
      tendencia: 'variavel',
      tendenciaTexto: 'Sem padrão fixo. Em quem digita muito no celular, a base do polegar pode ficar cansada e dolorida por uso repetido, o que não é o mesmo que encurtamento.',
      sinais: [
        'Dificuldade de encostar a polpa do polegar na polpa do dedo mínimo formando um O',
        'Pinça que cede: objetos pequenos escapam entre o polegar e o indicador'
      ],
      emCasa: {
        soltar: 'Com o polegar da outra mão, ou apoiando a mão sobre uma bolinha na mesa, pressione o monte da base do polegar em círculos lentos, 30 a 60 s por mão.',
        alongar: 'Palma para cima, cotovelo esticado. Com a outra mão, leve o polegar para trás e para fora, afastando-o da palma. 30 a 60 s, sem forçar a articulação.',
        ativar: 'Toque a polpa do polegar na polpa de cada dedo, formando um O bem redondo, e pressione 2 s. 10 a 15 voltas lentas.',
        fortalecer: 'Pinça isométrica: aperte uma toalha dobrada ou uma bolinha macia entre o polegar e os dedos, 20 a 40 s. Ou afaste o polegar contra um elástico em volta da mão, 10 a 15 repetições.'
      },
      sinergistas: ['flexores-do-antebraco', 'musculos-hipotenares'],
      antagonistas: ['extensores-do-antebraco'],
      curiosidade: 'O adutor do polegar fica ao lado, mas não entra no grupo: está em outro compartimento e recebe o nervo ulnar.'
    },

    {
      id: 'musculos-hipotenares',
      nome: 'Músculos hipotenares (base do dedo mínimo)',
      latim: 'Musculi eminentiae hypothenaris: abductor digiti minimi, flexor digiti minimi brevis, opponens digiti minimi',
      grupo: 'Músculos intrínsecos da mão, eminência hipotenar',
      onde: 'Na palma, na borda do lado do dedo mínimo: abdutor do dedo mínimo, flexor curto do dedo mínimo e oponente do dedo mínimo.',
      origem: [
        'Abdutor do dedo mínimo: pisiforme e tendão do flexor ulnar do carpo',
        'Flexor curto do dedo mínimo: hâmulo do hamato e retináculo dos músculos flexores',
        'Oponente do dedo mínimo: hâmulo do hamato e retináculo dos músculos flexores'
      ],
      insercao: [
        'Abdutor e flexor curto do dedo mínimo: lado medial (ulnar) da base da falange proximal do dedo mínimo',
        'Oponente do dedo mínimo: margem medial do 5º metacarpal'
      ],
      acoes: [
        'Abdução do dedo mínimo: afasta-o do anular',
        'Flexão do dedo mínimo na articulação metacarpofalângica',
        'Oposição do dedo mínimo: leva o 5º metacarpal para a frente e aprofunda a concavidade da palma',
        'Firmam a borda ulnar da mão na preensão'
      ],
      inervacao: { nervo: 'Nervo ulnar, ramo profundo', raizes: 'C8–T1' },
      articulacoes: ['punho'],
      funcaoSimples: 'Movem o dedo mínimo e ajudam a mão a formar uma concha. Dão firmeza ao lado de fora da mão quando você segura um cabo, uma barra ou um copo.',
      relevancia: 'Boa parte da força da pegada vem do lado ulnar da mão: anular e mínimo fecham o objeto contra a palma, e os hipotenares firmam essa borda. O grupo recebe o nervo ulnar, que entra na mão por um canal próprio (canal ulnar, ou de Guyon), ao lado do pisiforme. Pressão prolongada nessa região, como no guidão da bicicleta, pode causar formigamento no mínimo e no anular.',
      tendencia: 'variavel',
      tendenciaTexto: 'Sem padrão postural definido. Costumam estar apenas pouco treinados em quem não faz trabalho de pegada.',
      sinais: [
        'O dedo mínimo escapa ou fica esticado ao segurar um cabo ou uma barra',
        'Dificuldade de formar concha com a palma ou de encostar o dedo mínimo no polegar'
      ],
      emCasa: {
        soltar: 'Com o polegar da outra mão, pressione a borda carnuda da palma, do lado do dedo mínimo, em círculos lentos, 30 a 60 s. Evite apertar sobre o ossinho do punho (pisiforme).',
        alongar: 'Palma para cima. Com a outra mão, leve o dedo mínimo para trás e um pouco em direção ao anular, abrindo a palma. 30 a 60 s, com suavidade.',
        ativar: 'Mão espalmada na mesa: afaste o dedo mínimo do anular, segure 2 s e volte, 10 a 15 repetições lentas. Depois faça concha com a palma, aproximando o mínimo do polegar.',
        fortalecer: 'Aperte uma bolinha macia ou uma toalha enrolada só com o anular e o mínimo, 20 a 40 s. Carregar galões ao lado do corpo treina o conjunto da pegada.'
      },
      sinergistas: ['flexores-do-antebraco', 'musculos-tenares'],
      antagonistas: ['extensores-do-antebraco'],
      curiosidade: 'O palmar curto, um músculo fino preso à pele dessa região, enruga a borda da mão e protege o nervo e a artéria ulnares.'
    }
  ]);
})(window.CinesiAtlas);
