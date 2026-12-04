/* CinesiAtlas · cadeias principais: as 5 linhas do corpo (linhas miofasciais de Myers, "Trilhos Anatômicos").
   Trajeto: de baixo (pé) para cima, com estações ósseas e trilhos miofasciais na ordem das tabelas de Myers.
   Onde a linha se divide (LPA) ou dá a volta pelo pé (LE), o nome do segmento diz qual via é.
   Evidência: Wilke et al., 2016, revisão sistemática de estudos de dissecação. */
(function (CA) {
  'use strict';
  CA.data.add('cadeias', [

    /* ---------- Linha Superficial Posterior ---------- */
    {
      id: 'lsp', sigla: 'LSP', nome: 'Linha Superficial Posterior', grupo: 'principais',
      nomeEn: 'Superficial Back Line', siglaEn: 'SBL',
      resumo: 'Percorre a parte de trás do corpo, da planta dos pés até a testa, por panturrilha, posteriores da coxa e eretores da espinha. Mantém o corpo ereto e freia a flexão para a frente.',
      descricao: 'A Linha Superficial Posterior (LSP) liga toda a parte de trás do corpo. Começa na planta dos pés, contorna o calcanhar, sobe pela panturrilha e pelos posteriores da coxa, passa pelo ligamento sacrotuberal até o sacro, segue pelos eretores da espinha e cobre o crânio até a testa. Nos ossos do caminho, que o modelo chama de estações, parte da fáscia se fixa e parte segue para o trecho seguinte. Por isso a tensão de uma região pode aparecer em outra. A linha tem duas partes, dos dedos ao joelho e do joelho à testa, que trabalham como uma só quando o joelho está estendido. Está entre as linhas com melhor apoio em estudos de dissecação.',
      funcaoPostural: 'Sustenta o corpo em pé e impede que ele se dobre para a frente. Como trabalha o dia inteiro, reúne músculos posturais ricos em fibras de resistência, como o sóleo e os eretores, e fáscias espessas, como o tendão do calcâneo e a fáscia toracolombar.',
      funcaoMovimento: 'Estende o tronco e o quadril. Do joelho para baixo a ação muda: flexiona o joelho, faz a flexão plantar do tornozelo e flexiona os dedos. Quando você se inclina à frente, ela freia a descida do tronco.',
      trajeto: [
        { tipo: 'estacao', nome: 'Face plantar das falanges dos dedos do pé' },
        { tipo: 'trilho', nome: 'Fáscia plantar e flexores curtos dos dedos', estruturas: ['fascia-plantar', 'intrinsecos-do-pe'] },
        { tipo: 'estacao', nome: 'Calcâneo' },
        { tipo: 'trilho', nome: 'Tendão do calcâneo e gastrocnêmio, com o sóleo por baixo', estruturas: ['tendao-calcaneo', 'gastrocnemio', 'soleo'] },
        { tipo: 'estacao', nome: 'Côndilos do fêmur' },
        { tipo: 'trilho', nome: 'Isquiotibiais (posteriores da coxa): bíceps femoral, semitendíneo e semimembranáceo', estruturas: ['biceps-femoral', 'semitendineo', 'semimembranaceo'] },
        { tipo: 'estacao', nome: 'Túber isquiático' },
        { tipo: 'trilho', nome: 'Ligamento sacrotuberal', estruturas: ['ligamento-sacrotuberal'] },
        { tipo: 'estacao', nome: 'Sacro' },
        { tipo: 'trilho', nome: 'Fáscia toracolombar (sacrolombar) e eretores da espinha, com transversoespinais e suboccipitais na camada profunda', estruturas: ['fascia-toracolombar', 'eretores-da-espinha', 'multifidos', 'suboccipitais'] },
        { tipo: 'estacao', nome: 'Crista occipital (região das linhas nucais do occipital)' },
        { tipo: 'trilho', nome: 'Aponeurose epicrânica (gálea) e fáscia do couro cabeludo, com o occipitofrontal', estruturas: ['aponeurose-epicranica', 'occipitofrontal'] },
        { tipo: 'estacao', nome: 'Osso frontal, no arco superciliar (altura das sobrancelhas)' }
      ],
      vistaPrincipal: 'posterior',
      lado: 'bilateral',
      sinais: [
        'Na flexão à frente, as mãos ficam longe do chão e os joelhos tendem a dobrar.',
        'No agachamento, o calcanhar sobe cedo: costuma indicar pouca dorsiflexão do tornozelo.',
        'Em pé, os joelhos travam para trás (hiperextensão).',
        'Lombar muito arqueada ou pelve deslocada para a frente dos pés.',
        'Queixo projetado, com a nuca encurtada e a cervical alta em extensão.'
      ],
      experimento: {
        titulo: 'Sinta a linha de trás',
        passos: [
          'Em pé, com os joelhos esticados, desça as mãos em direção aos pés sem forçar. Guarde até onde chegou e se uma mão ficou mais alta.',
          'Role uma bolinha na planta de um pé só, devagar, do calcanhar à base dos dedos, por 1 minuto.',
          'Repita a flexão à frente e compare: a mão do lado trabalhado costuma descer um pouco mais.',
          'Faça o outro pé para igualar os lados.'
        ],
        nota: 'O ganho dura minutos e vem principalmente do sistema nervoso e da tolerância ao alongamento, não de mudança na fáscia. Serve para sentir a continuidade, não como prova. Nem todo mundo percebe diferença.'
      },
      emCasa: {
        soltar: [
          'Bolinha na planta do pé: em pé, role devagar do calcanhar à base dos dedos, 30 a 60 s por pé.',
          'Rolo ou garrafa na panturrilha e nos posteriores da coxa: sentada no chão, role devagar, 30 a 60 s por região. Pule a parte de trás do joelho, onde nervos e vasos passam perto da pele.',
          'Toalha enrolada ou bolinha macia sob a base do crânio: deitada, faça um "sim" bem pequeno com a cabeça, 30 a 60 s.'
        ],
        alongar: [
          'Panturrilha na parede ou no degrau: ponta do pé apoiada na parede ou na quina do degrau, calcanhar no chão, joelho esticado, 30 a 60 s por lado. Repita com o joelho levemente dobrado para alcançar o sóleo.',
          'Posteriores da coxa: deitada, passe uma toalha no pé e eleve a perna esticada até sentir tensão moderada atrás da coxa, 30 a 60 s por lado.',
          'Flexão à frente sentada na cadeira: deixe o tronco descer entre as pernas e a cabeça pesar, 30 a 60 s.'
        ],
        fortalecer: [
          'Levantamento terra romeno com mochila ou galões: dobre o quadril com a coluna longa, desça em 3 s e pare perto da falha.',
          'Elevação de calcanhares no degrau: suba nos dois pés e desça em 3 s até abaixo do nível do degrau, perto da falha.',
          'Extensão de tronco no chão: de bruços, eleve o peito e as pernas poucos centímetros, isometria de 20 a 40 s.'
        ]
      },
      evidencia: {
        nivel: 'forte',
        texto: 'A revisão de Wilke e colegas (2016) achou evidência forte para as três transições avaliadas: fáscia plantar com gastrocnêmio, gastrocnêmio com isquiotibiais e isquiotibiais com a fáscia lombar e os eretores, pelo ligamento sacrotuberal. A ligação no calcanhar diminui com a idade, e o trecho do crânio não foi avaliado. A revisão de Krause e colegas (2016) achou evidência moderada de que a tensão passa de um trecho ao outro nas três transições. Continuidade anatômica não prova efeito de tratamento.',
        fontes: [
          'Wilke J, Krause F, Vogt L, Banzer W. What is evidence-based about myofascial chains: a systematic review. Arch Phys Med Rehabil. 2016;97(3):454-461.',
          'Krause F, Wilke J, Vogt L, Banzer W. Intermuscular force transmission along myofascial chains: a systematic review. J Anat. 2016;228(6):910-918.',
          'Myers TW. Anatomy Trains: myofascial meridians for manual and movement therapists. 3rd ed. Churchill Livingstone Elsevier; 2014.'
        ]
      },
      movimento3d: 'flexao-anterior'
    },

    /* ---------- Linha Superficial Anterior ---------- */
    {
      id: 'lsa', sigla: 'LSA', nome: 'Linha Superficial Anterior', grupo: 'principais',
      nomeEn: 'Superficial Front Line', siglaEn: 'SFL',
      resumo: 'Percorre a frente do corpo, do dorso dos dedos do pé até atrás da orelha, por canela, quadríceps, reto do abdome e esternocleidomastóideo. Equilibra a linha de trás e protege a frente do tronco.',
      descricao: 'A Linha Superficial Anterior (LSA) percorre a frente do corpo em dois trechos. O primeiro sobe do dorso dos dedos pela frente da canela e pelo quadríceps até a pelve. O segundo vai do púbis ao crânio pelo reto do abdome, pela fáscia sobre o esterno e pelo esternocleidomastóideo. Entre os dois não há fibra contínua: o reto femoral se prende à espinha ilíaca anteroinferior e o reto do abdome, ao púbis. Os trechos agem juntos quando o quadril está estendido, como em pé ou num arco para trás. Myers a descreve como par da Linha Superficial Posterior. Entre as linhas já avaliadas, é a que tem menos apoio em dissecações. Vale mais como mapa de função do que como estrutura contínua.',
      funcaoPostural: 'Equilibra a Linha Superficial Posterior e sustenta, por cima, as partes do esqueleto que ficam à frente da linha da gravidade: púbis, caixa torácica e face. Também mantém o joelho estendido em pé e protege as vísceras na frente do tronco.',
      funcaoMovimento: 'Flexiona o tronco e o quadril, estende o joelho e faz a dorsiflexão do tornozelo e a extensão dos dedos. No modelo de Myers, é a linha das reações rápidas, como quando o corpo se encolhe num susto.',
      trajeto: [
        { tipo: 'estacao', nome: 'Face dorsal das falanges dos dedos do pé' },
        { tipo: 'trilho', nome: 'Extensores curtos e longos dos dedos, tibial anterior e compartimento anterior da perna', estruturas: ['intrinsecos-do-pe', 'extensores-longos-dos-dedos', 'tibial-anterior'] },
        { tipo: 'estacao', nome: 'Tuberosidade da tíbia' },
        { tipo: 'trilho', nome: 'Ligamento da patela (tendão patelar)', estruturas: ['ligamento-da-patela'] },
        { tipo: 'estacao', nome: 'Patela' },
        { tipo: 'trilho', nome: 'Reto femoral e quadríceps', estruturas: ['reto-femoral', 'vasto-lateral', 'vasto-medial', 'vasto-intermedio'] },
        { tipo: 'estacao', nome: 'Espinha ilíaca anteroinferior (fim do trecho da perna)' },
        { tipo: 'estacao', nome: 'Tubérculo púbico (o trecho do tronco recomeça aqui, sem fibra contínua com o anterior)' },
        { tipo: 'trilho', nome: 'Reto do abdome e sua bainha', estruturas: ['reto-do-abdome', 'bainha-do-reto'] },
        { tipo: 'estacao', nome: 'Quinta costela' },
        { tipo: 'trilho', nome: 'Músculo esternal e fáscia esternocondral', estruturas: ['fascia-esternal'] },
        { tipo: 'estacao', nome: 'Manúbrio do esterno' },
        { tipo: 'trilho', nome: 'Esternocleidomastóideo', estruturas: ['esternocleidomastoideo'] },
        { tipo: 'estacao', nome: 'Processo mastoide do temporal' },
        { tipo: 'trilho', nome: 'Fáscia do couro cabeludo', estruturas: ['aponeurose-epicranica'] }
      ],
      vistaPrincipal: 'anterior',
      lado: 'bilateral',
      sinais: [
        'Cabeça projetada à frente, com o esternocleidomastóideo saliente no pescoço.',
        'Peito afundado e costelas da frente puxadas para baixo, com pouca expansão do tórax ao inspirar.',
        'Pelve tombada à frente em pé, padrão que costuma acompanhar reto femoral encurtado. O teste confirma.',
        'Em pé, os joelhos travam para trás (hiperextensão).',
        'Ao arquear o tronco para trás, o movimento se concentra na lombar e o quadril quase não estende.'
      ],
      experimento: {
        titulo: 'Sinta a linha da frente',
        passos: [
          'Fique em posição de afundo, com o joelho de trás apoiado em uma toalha dobrada e o tronco ereto.',
          'Contraia o glúteo da perna de trás e leve a pelve à frente, sem arquear a lombar. Note a tensão na frente da coxa.',
          'Eleve o braço do mesmo lado e olhe um pouco para cima. Note se a tensão sobe para o abdome e o peito.',
          'Deite o peito do pé de trás no chão, com os dedos apontando para trás. Note se a canela e o dorso do pé entram na sensação.'
        ],
        nota: 'O que você sente é o alongamento somado de músculos vizinhos. A revisão de dissecações não achou continuidade anatômica nesta linha. Use como percepção, não como prova.'
      },
      emCasa: {
        soltar: [
          'Rolo ou garrafa na frente da coxa: de bruços, apoiada nos antebraços, role devagar do quadril até acima do joelho, 30 a 60 s por perna.',
          'Bolinha no tibial anterior: sentada, role a bolinha com a mão no músculo ao lado da crista da tíbia, nunca sobre o osso, 30 a 60 s por perna.'
        ],
        alongar: [
          'Afundo ajoelhado: joelho de trás numa toalha, glúteo contraído, pelve à frente sem arquear a lombar, 30 a 60 s por lado.',
          'Esfinge: de bruços, apoie os antebraços e eleve o peito, com os ombros longe das orelhas, 30 a 60 s.',
          'Sentada sobre os calcanhares, com o peito dos pés no chão, 30 a 60 s. Se o tornozelo incomodar, ponha uma toalha enrolada sob ele. Se o joelho reclamar, não insista.'
        ],
        fortalecer: [
          'Agachamento com mochila: desça em 3 s, com os joelhos na direção dos pés, e pare perto da falha.',
          'Inseto morto (dead bug): deitada, com a lombar apoiada, estenda devagar o braço e a perna opostos, 10 a 15 repetições lentas por lado.',
          'Elevação da ponta dos pés: encostada na parede, calcanhares no chão, suba a ponta dos pés e desça em 3 s, perto da falha.'
        ]
      },
      evidencia: {
        nivel: 'sem-evidencia',
        texto: 'A revisão de Wilke e colegas (2016) não confirmou nenhuma transição desta linha em estudos de dissecação. Não há ligação estrutural entre o reto femoral e o reto do abdome: o próprio modelo trata essa passagem como mecânica. O músculo esternal existe em poucas pessoas e, quando existe, nem sempre se une ao reto do abdome. Os músculos são reais e trabalham juntos em muitos movimentos. O que falta é a prova de continuidade entre eles.',
        fontes: [
          'Wilke J, Krause F, Vogt L, Banzer W. What is evidence-based about myofascial chains: a systematic review. Arch Phys Med Rehabil. 2016;97(3):454-461.',
          'Myers TW. Anatomy Trains: myofascial meridians for manual and movement therapists. 3rd ed. Churchill Livingstone Elsevier; 2014.'
        ]
      },
      movimento3d: 'extensao-tronco'
    },

    /* ---------- Linha Lateral ---------- */
    {
      id: 'll', sigla: 'LL', nome: 'Linha Lateral', grupo: 'principais',
      nomeEn: 'Lateral Line', siglaEn: 'LL',
      resumo: 'Sobe pela lateral do corpo, do meio do pé até atrás da orelha, por fibulares, trato iliotibial, oblíquos do abdome e intercostais. Equilibra os dois lados e freia os desvios laterais do tronco.',
      descricao: 'A Linha Lateral (LL) contorna cada lado do corpo. Começa no meio do pé, nas bases do primeiro e do quinto metatarsais, sobe pelos fibulares por fora do tornozelo e segue pela lateral da perna e da coxa com o trato iliotibial. No quadril ela se abre em leque: tensor da fáscia lata à frente, glúteo máximo atrás e abdutores no meio. No tronco, as fibras se cruzam como a trama de um cesto: oblíquos do abdome, depois intercostais e, no pescoço, esplênio da cabeça e esternocleidomastóideo, até o crânio atrás da orelha. Existe uma de cada lado. Juntas, elas equilibram direita e esquerda e fazem a ponte entre as linhas da frente e de trás.',
      funcaoPostural: 'Equilibra a frente e as costas e, com a linha do outro lado, a direita e a esquerda. Estabiliza tronco e pernas de forma coordenada, para o corpo não ceder de lado, por exemplo no apoio em uma perna só.',
      funcaoMovimento: 'Inclina o tronco para o lado, abduz o quadril e faz a eversão do pé. Também age como freio ajustável dos movimentos laterais e de rotação do tronco, como na caminhada.',
      trajeto: [
        { tipo: 'estacao', nome: 'Bases do 1º e do 5º metatarsais' },
        { tipo: 'trilho', nome: 'Fibulares longo e curto e compartimento lateral da perna', estruturas: ['fibulares'] },
        { tipo: 'estacao', nome: 'Cabeça da fíbula' },
        { tipo: 'trilho', nome: 'Ligamento anterior da cabeça da fíbula (une a fíbula à tíbia)', estruturas: ['fibulares', 'trato-iliotibial'] },
        { tipo: 'estacao', nome: 'Côndilo lateral da tíbia' },
        { tipo: 'trilho', nome: 'Trato iliotibial e músculos abdutores (glúteo médio, com o mínimo por baixo)', estruturas: ['trato-iliotibial', 'gluteo-medio', 'gluteo-minimo'] },
        { tipo: 'trilho', nome: 'Tensor da fáscia lata', estruturas: ['tensor-da-fascia-lata'] },
        { tipo: 'trilho', nome: 'Glúteo máximo (fibras superficiais, que entram no trato iliotibial)', estruturas: ['gluteo-maximo'] },
        { tipo: 'estacao', nome: 'Crista ilíaca, espinha ilíaca anterossuperior e espinha ilíaca posterossuperior' },
        { tipo: 'trilho', nome: 'Oblíquos externo e interno do abdome, na parte lateral', estruturas: ['obliquo-externo', 'obliquo-interno'] },
        { tipo: 'estacao', nome: 'Costelas' },
        { tipo: 'trilho', nome: 'Intercostais externos e internos', estruturas: ['intercostais'] },
        { tipo: 'estacao', nome: '1ª e 2ª costelas' },
        { tipo: 'trilho', nome: 'Esplênio da cabeça e esternocleidomastóideo', estruturas: ['esplenios', 'esternocleidomastoideo'] },
        { tipo: 'estacao', nome: 'Crista occipital e processo mastoide' }
      ],
      vistaPrincipal: 'anterior',
      lado: 'bilateral',
      sinais: [
        'De frente para o espelho, a caixa torácica aparece deslocada para um lado em relação à pelve.',
        'Uma crista ilíaca ou um ombro mais alto que o outro, com a cintura mais marcada de um lado.',
        'No apoio em uma perna só, a pelve cai do lado oposto ou o tronco se inclina para compensar.',
        'A inclinação lateral do tronco vai claramente menos para um dos lados.',
        'Um pé desaba para dentro ou apoia mais na borda de fora.'
      ],
      experimento: {
        titulo: 'Compare os dois lados',
        passos: [
          'Em pé, pés na largura do quadril, deslize a mão direita pela lateral da coxa direita, sem girar o tronco nem dobrar à frente. Marque até onde os dedos chegam.',
          'Repita para a esquerda. Compare a altura e o lugar da tensão: cintura, costelas ou lateral do quadril.',
          'Cruze a perna direita por trás da esquerda, eleve o braço direito e incline o tronco para a esquerda. Note a tensão correr do tornozelo às costelas. Troque de lado. Se faltar equilíbrio, apoie a mão livre numa parede.'
        ],
        nota: 'Diferença entre os lados é comum e, sozinha, não indica problema. A sensação contínua vem do alongamento somado de músculos vizinhos. Só parte das ligações desta linha foi confirmada em dissecação.'
      },
      emCasa: {
        soltar: [
          'Bolinha no tensor da fáscia lata e na lateral do glúteo: contra a parede, 30 a 60 s por ponto. Rolar o trato iliotibial não o solta: ele é rígido demais. O alvo são os músculos que o tensionam.',
          'Rolo ou garrafa nos fibulares: deitada de lado, role a face lateral da perna, 30 a 60 s por perna. Comece uns quatro dedos abaixo do joelho: junto à cabeça da fíbula passa o nervo fibular comum, que não deve ser comprimido.'
        ],
        alongar: [
          'Em pé, com a mão esquerda numa cadeira firme: cruze a perna direita por trás, eleve o braço direito e incline o tronco para a esquerda, 30 a 60 s. Troque de lado.',
          'Sentada na cadeira: segure o assento com uma mão e incline o tronco para o lado oposto, com o outro braço acima da cabeça, 30 a 60 s por lado.'
        ],
        fortalecer: [
          'Prancha lateral: apoio no antebraço e nos joelhos ou nos pés, corpo em linha reta, isometria de 20 a 40 s por lado.',
          'Abdução de quadril deitada de lado: perna de cima estendida e um pouco atrás do tronco, suba e desça em 3 s, perto da falha. Um elástico acima dos joelhos aumenta a carga.',
          'Caminhada com peso de um lado só: leve um galão ou a mochila numa das mãos e caminhe 20 a 40 s sem deixar o tronco inclinar. Troque de mão.'
        ]
      },
      evidencia: {
        nivel: 'moderada',
        texto: 'A revisão de Wilke e colegas (2016) confirmou 2 das 5 transições: trato iliotibial com glúteo máximo e tensor da fáscia lata, e oblíquo externo com a fáscia lata, que continua no tensor (um só estudo). Não achou dissecações confirmando fibulares com trato iliotibial, oblíquos com intercostais nem intercostais com os músculos do pescoço. Um estudo posterior do mesmo grupo viu o trato iliotibial se fundir à fáscia da perna, colada à do fibular longo. Das costelas para cima, a linha segue sem confirmação.',
        fontes: [
          'Wilke J, Krause F, Vogt L, Banzer W. What is evidence-based about myofascial chains: a systematic review. Arch Phys Med Rehabil. 2016;97(3):454-461.',
          'Wilke J, Engeroff T, Nürnberger F, Vogt L, Banzer W. Anatomical study of the morphological continuity between iliotibial tract and the fibularis longus fascia. Surg Radiol Anat. 2016;38(3):349-352.',
          'Myers TW. Anatomy Trains: myofascial meridians for manual and movement therapists. 3rd ed. Churchill Livingstone Elsevier; 2014.'
        ]
      },
      movimento3d: 'inclinacao-lateral'
    },

    /* ---------- Linha Espiral ----------
       Myers descreve a linha como um laço: crânio, espiral até o arco do pé, volta por trás até o crânio.
       Aqui ela vem de baixo para cima, em duas vias que sobem do arco do pé (via espiral e via posterior). */
    {
      id: 'le', sigla: 'LE', nome: 'Linha Espiral', grupo: 'principais',
      nomeEn: 'Spiral Line', siglaEn: 'SPL',
      resumo: 'Envolve o corpo em espiral: liga um lado do crânio ao ombro oposto, cruza o abdome até o quadril do lado inicial, desce ao arco do pé e volta por trás até a nuca. Cria e controla as rotações.',
      descricao: 'A Linha Espiral (LE) envolve o corpo como uma dupla hélice, uma para cada lado. Myers a descreve como um laço: sai de um lado do crânio, cruza as costas até a escápula oposta, contorna as costelas, cruza o abdome na linha alba e chega ao quadril do lado em que começou. Dali desce pela lateral da coxa e pela frente da canela, passa por baixo do arco do pé como um estribo e volta a subir pelo fibular longo, pelo bíceps femoral e pelos eretores, até a nuca. Aqui o trajeto aparece de baixo para cima, em duas vias que sobem do estribo. Vários trechos pertencem também a outras linhas, então ela raramente age sozinha.',
      funcaoPostural: 'Abraça o tronco com duas espirais de sentidos opostos, o que ajuda no equilíbrio em todos os planos. Conecta o arco do pé à posição da pelve e participa do alinhamento do joelho ao andar. Quando um lado domina, a linha cria ou sustenta torções e desvios laterais.',
      funcaoMovimento: 'Produz e transmite as rotações e os movimentos em espiral. Também trabalha de forma excêntrica e isométrica para firmar tronco e perna e impedir que o corpo gire demais, por exemplo a cada passo.',
      trajeto: [
        { tipo: 'estacao', nome: 'Base do 1º metatarsal e cuneiforme medial, no arco do pé (o "estribo")' },
        { tipo: 'trilho', nome: 'Via espiral: tibial anterior', estruturas: ['tibial-anterior'] },
        { tipo: 'estacao', nome: 'Côndilo lateral da tíbia' },
        { tipo: 'trilho', nome: 'Via espiral: trato iliotibial e tensor da fáscia lata', estruturas: ['trato-iliotibial', 'tensor-da-fascia-lata'] },
        { tipo: 'estacao', nome: 'Espinha ilíaca anterossuperior e crista ilíaca' },
        { tipo: 'trilho', nome: 'Via espiral: oblíquo interno do abdome', estruturas: ['obliquo-interno'] },
        { tipo: 'trilho', nome: 'Via espiral: aponeurose abdominal e linha alba (a linha cruza para o outro lado)', estruturas: ['bainha-do-reto'] },
        { tipo: 'trilho', nome: 'Via espiral: oblíquo externo do abdome, já do lado oposto', estruturas: ['obliquo-externo'] },
        { tipo: 'estacao', nome: 'Costelas, na lateral do tórax' },
        { tipo: 'trilho', nome: 'Via espiral: serrátil anterior', estruturas: ['serratil-anterior'] },
        { tipo: 'estacao', nome: 'Margem medial da escápula' },
        { tipo: 'trilho', nome: 'Via espiral: romboides maior e menor', estruturas: ['romboides'] },
        { tipo: 'estacao', nome: 'Processos espinhosos das últimas vértebras cervicais e das primeiras torácicas (a linha cruza de volta)' },
        { tipo: 'trilho', nome: 'Via espiral: esplênios da cabeça e do pescoço', estruturas: ['esplenios'] },
        { tipo: 'estacao', nome: 'Crista occipital, processo mastoide e processos transversos do atlas e do áxis' },
        { tipo: 'estacao', nome: 'De volta ao arco do pé: base do 1º metatarsal, de onde sobe a via posterior' },
        { tipo: 'trilho', nome: 'Via posterior: fibular longo', estruturas: ['fibulares'] },
        { tipo: 'estacao', nome: 'Cabeça da fíbula' },
        { tipo: 'trilho', nome: 'Via posterior: bíceps femoral', estruturas: ['biceps-femoral'] },
        { tipo: 'estacao', nome: 'Túber isquiático' },
        { tipo: 'trilho', nome: 'Via posterior: ligamento sacrotuberal', estruturas: ['ligamento-sacrotuberal'] },
        { tipo: 'estacao', nome: 'Sacro' },
        { tipo: 'trilho', nome: 'Via posterior: fáscia toracolombar (sacrolombar) e eretores da espinha', estruturas: ['fascia-toracolombar', 'eretores-da-espinha'] },
        { tipo: 'estacao', nome: 'Crista occipital, perto de onde a via espiral termina' }
      ],
      vistaPrincipal: 'anterior',
      lado: 'cruzada',
      sinais: [
        'Vista de cima, a caixa torácica aparece girada em relação à pelve: um lado das costelas fica mais à frente.',
        'Um ombro mais à frente ou mais alto que o outro, com a escápula afastada da coluna.',
        'Cabeça inclinada ou girada de leve para um lado na postura habitual.',
        'A rotação do tronco vai claramente menos para um lado do que para o outro.',
        'Um pé desaba para dentro enquanto o outro apoia mais na borda de fora, ou um joelho gira para dentro ao agachar.'
      ],
      experimento: {
        titulo: 'Compare as duas espirais',
        passos: [
          'Sente-se na ponta de uma cadeira firme, pés no chão, braços cruzados no peito. Gire o tronco para a direita e depois para a esquerda, sem mover o quadril. Note qual lado vai menos.',
          'No lado mais difícil, repare onde a tensão aparece: costelas, cintura ou entre as escápulas.',
          'Em pé, dê um passo largo com o pé direito e leve o braço esquerdo à frente, como numa caminhada exagerada. Sinta o abdome aproximar o ombro esquerdo do quadril direito.',
          'Troque o lado e compare.'
        ],
        nota: 'É comum girar um pouco melhor para um lado. Sozinha, a diferença não indica problema. Só parte das ligações desta linha foi confirmada em dissecação.'
      },
      emCasa: {
        soltar: [
          'Bolinha entre a escápula e a coluna (romboides): contra a parede, role devagar, 30 a 60 s por lado. Não pressione sobre a coluna.',
          'Bolinha no tensor da fáscia lata: contra a parede, logo abaixo da espinha ilíaca anterossuperior, na lateral da frente do quadril, 30 a 60 s por lado.',
          'Rolo na lateral das costelas (serrátil anterior): deitada de lado, braço acima da cabeça, role devagar abaixo da axila, com pouca pressão e sem entrar no oco da axila, 30 a 60 s por lado.'
        ],
        alongar: [
          'Torção deitada: de costas, leve um joelho dobrado para o lado oposto e mantenha no chão o ombro do lado desse joelho, 30 a 60 s por lado.',
          'Torção sentada na cadeira: gire o tronco e segure o encosto, alongando a coluna para cima a cada expiração, 30 a 60 s por lado.'
        ],
        fortalecer: [
          'Rotação com elástico: prenda o elástico na altura do peito, braços estendidos, gire o tronco para longe do ponto fixo e volte em 3 s, perto da falha.',
          'Antirrotação: de lado para o elástico preso, estenda os braços à frente do peito e não deixe o tronco girar, isometria de 20 a 40 s por lado.',
          'Lenhador com galão: leve o galão de fora de um quadril até acima do ombro oposto, girando sobre os pés, e volte em 3 s, perto da falha.'
        ]
      },
      evidencia: {
        nivel: 'moderada',
        texto: 'A revisão de Wilke e colegas (2016) confirmou 5 das 9 transições, com evidência moderada: romboides com serrátil anterior, serrátil com oblíquo externo, oblíquo externo com oblíquo interno do lado oposto, fibular longo com bíceps femoral e bíceps femoral com eretores. Não confirmou esplênio com romboides, oblíquo interno com tensor da fáscia lata, tensor e trato iliotibial com tibial anterior nem tibial anterior com fibular longo. O laço completo, portanto, não está demonstrado.',
        fontes: [
          'Wilke J, Krause F, Vogt L, Banzer W. What is evidence-based about myofascial chains: a systematic review. Arch Phys Med Rehabil. 2016;97(3):454-461.',
          'Myers TW. Anatomy Trains: myofascial meridians for manual and movement therapists. 3rd ed. Churchill Livingstone Elsevier; 2014.'
        ]
      },
      movimento3d: 'rotacao-tronco'
    },

    /* ---------- Linha Profunda Anterior ----------
       A linha se divide: duas vias na coxa (posterior e anterior) e três no tronco (posterior, média e anterior).
       Estruturas de Myers sem id no registro ficam citadas no nome do trilho, ligado à estrutura vizinha mais próxima. */
    {
      id: 'lpa', sigla: 'LPA', nome: 'Linha Profunda Anterior', grupo: 'principais',
      nomeEn: 'Deep Front Line', siglaEn: 'DFL',
      resumo: 'É o eixo profundo do corpo: sobe do arco do pé por dentro da perna e da coxa, passa por assoalho pélvico, psoas e diafragma e chega ao pescoço e à mandíbula. Sustenta por dentro e acompanha a respiração.',
      descricao: 'A Linha Profunda Anterior (LPA) é o miolo do corpo, entre as linhas da frente, de trás e dos lados. Ocupa um volume, não uma faixa. Começa na planta do pé, sobe por trás da tíbia com o tibial posterior e os flexores longos dos dedos, passa por trás do joelho e segue pela face interna da coxa com os adutores. Na pelve, liga-se ao assoalho pélvico e ao iliopsoas, que a levam à frente da coluna lombar. Dali continua pelo diafragma, pelos tecidos em volta do coração e dos pulmões e pelos músculos profundos do pescoço, até a base do crânio e a mandíbula. No modelo, é a linha da sustentação de fundo, mais do que do gesto. No trajeto, cada via paralela vem identificada.',
      funcaoPostural: 'Sustenta o corpo por dentro: levanta o arco medial do pé, estabiliza cada segmento da perna, apoia a coluna lombar pela frente e equilibra o pescoço e a cabeça. Também firma o tórax enquanto ele se expande e relaxa na respiração.',
      funcaoMovimento: 'Não comanda sozinha nenhum movimento, com exceção da adução do quadril e da ação do diafragma na respiração. Em compensação, participa de quase todos: dá estabilidade e ajustes finos para que as linhas superficiais façam o gesto.',
      trajeto: [
        { tipo: 'estacao', nome: 'Ossos do tarso, pela face plantar, e face plantar dos dedos do pé' },
        { tipo: 'trilho', nome: 'Tibial posterior e flexores longos dos dedos e do hálux', estruturas: ['tibial-posterior', 'flexores-longos-dos-dedos'] },
        { tipo: 'estacao', nome: 'Parte superior e posterior da tíbia e da fíbula' },
        { tipo: 'trilho', nome: 'Fáscia do poplíteo e cápsula do joelho', estruturas: ['popliteo'] },
        { tipo: 'estacao', nome: 'Epicôndilo medial do fêmur (daqui sobem duas vias pela coxa)' },
        { tipo: 'trilho', nome: 'Coxa, via posterior: septo intermuscular posterior, adutor magno e adutor mínimo', estruturas: ['adutor-magno'] },
        { tipo: 'estacao', nome: 'Ramo do ísquio' },
        { tipo: 'trilho', nome: 'Pelve, via posterior: fáscia do assoalho pélvico, levantador do ânus e fáscia do obturador interno', estruturas: ['assoalho-pelvico', 'rotadores-profundos-do-quadril'] },
        { tipo: 'estacao', nome: 'Cóccix e face anterior do sacro, de onde a fáscia sacral anterior e o ligamento longitudinal anterior sobem até a lombar' },
        { tipo: 'estacao', nome: 'Linha áspera do fêmur (começo da via anterior da coxa, que também sai do epicôndilo medial)' },
        { tipo: 'trilho', nome: 'Coxa, via anterior: septo intermuscular medial, adutor curto e adutor longo', estruturas: ['adutor-curto', 'adutor-longo'] },
        { tipo: 'estacao', nome: 'Trocanter menor do fêmur' },
        { tipo: 'trilho', nome: 'Pelve, via anterior: psoas maior, ilíaco, pectíneo e trígono femoral, com o quadrado do lombo por fora', estruturas: ['psoas-maior', 'iliaco', 'pectineo', 'quadrado-do-lombo'] },
        { tipo: 'estacao', nome: 'Corpos e processos transversos das vértebras lombares (as vias da coxa se reúnem; daqui sobem três vias pelo tronco)' },
        { tipo: 'trilho', nome: 'Tronco, via posterior: ligamento longitudinal anterior, longo do pescoço e longo da cabeça', estruturas: ['longo-do-pescoco'] },
        { tipo: 'estacao', nome: 'Parte basilar do occipital' },
        { tipo: 'trilho', nome: 'Tronco, via média: parte posterior do diafragma (pilares e centro tendíneo), pericárdio, mediastino e pleura parietal', estruturas: ['diafragma'] },
        { tipo: 'trilho', nome: 'Tronco, via média: fáscia pré-vertebral, rafe da faringe, escalenos e fáscia do escaleno médio', estruturas: ['escalenos'] },
        { tipo: 'estacao', nome: 'Parte basilar do occipital e processos transversos das vértebras cervicais' },
        { tipo: 'trilho', nome: 'Tronco, via anterior: parte anterior do diafragma', estruturas: ['diafragma'] },
        { tipo: 'estacao', nome: 'Face posterior das cartilagens costais inferiores e processo xifoide' },
        { tipo: 'trilho', nome: 'Tronco, via anterior: fáscia endotorácica e transverso do tórax, por trás do esterno', estruturas: ['diafragma'] },
        { tipo: 'estacao', nome: 'Face posterior do manúbrio do esterno' },
        { tipo: 'trilho', nome: 'Pescoço, via anterior: músculos infra-hióideos e fáscia pré-traqueal', estruturas: ['longo-do-pescoco'] },
        { tipo: 'estacao', nome: 'Osso hioide' },
        { tipo: 'trilho', nome: 'Pescoço, via anterior: músculos supra-hióideos', estruturas: ['longo-do-pescoco'] },
        { tipo: 'estacao', nome: 'Mandíbula' }
      ],
      vistaPrincipal: 'anterior',
      lado: 'bilateral',
      sinais: [
        'Arco medial do pé desabado ou, ao contrário, muito alto e rígido.',
        'Joelhos que caem para dentro ao agachar ou ao descer um degrau.',
        'Pelve tombada à frente e lombar arqueada em pé. O iliopsoas encurtado costuma acompanhar esse padrão, mas não é a única explicação: o teste confirma.',
        'Respiração curta e alta, com os ombros subindo e pouca abertura das costelas de baixo.',
        'Cabeça projetada à frente, com o queixo avançado e a mandíbula apertada.'
      ],
      experimento: {
        titulo: 'Sinta o eixo profundo',
        passos: [
          'Deite de costas, joelhos dobrados, com as mãos nas costelas de baixo. Inspire pelo nariz e sinta as costelas abrirem para os lados e para trás.',
          'Solte o ar devagar pela boca, até o fim. Perceba o baixo ventre e o assoalho pélvico subirem de leve, sem você forçar.',
          'Fique em pé, descalça. Sem dobrar os dedos, aproxime a base do dedão do calcanhar para levantar o arco do pé (pé curto).',
          'Mantenha o arco e repita a respiração. Note se a parte interna das coxas e o baixo ventre firmam junto.'
        ],
        nota: 'É um exercício de percepção. A sensação de conexão vem da coordenação entre músculos profundos, não de uma faixa única. A revisão de dissecações não avaliou a continuidade desta linha.'
      },
      emCasa: {
        soltar: [
          'Bolinha na planta do pé, perto do arco medial: em pé, role devagar, 30 a 60 s por pé.',
          'Rolo ou garrafa na parte interna da coxa: de bruços, com a perna aberta para o lado e o joelho dobrado, role os adutores devagar, 30 a 60 s por perna. Pare um palmo antes da virilha, onde passam a artéria e o nervo femorais.',
          'Respiração lenta deitada, com as mãos nas costelas de baixo: 5 a 10 ciclos, soltando o ar por mais tempo do que inspira.'
        ],
        alongar: [
          'Afundo ajoelhado para o iliopsoas: joelho de trás numa toalha, glúteo contraído, pelve levemente encaixada, sem arquear a lombar, 30 a 60 s por lado.',
          'Adutores: sentada, com as plantas dos pés unidas, ou em pé, com as pernas afastadas e o peso deslocado para um lado, 30 a 60 s.',
          'Panturrilha profunda: no degrau ou na parede, com o joelho levemente dobrado e o arco do pé ativo, 30 a 60 s por lado.'
        ],
        fortalecer: [
          'Pé curto: em pé, levante o arco sem dobrar os dedos, isometria de 20 a 40 s. Evolua para o apoio em uma perna só.',
          'Adução isométrica: deitada, joelhos dobrados, aperte uma toalha enrolada ou uma bolinha entre os joelhos, 20 a 40 s.',
          'Flexão profunda do pescoço: deitada, recolha o queixo num "sim" pequeno, sem tirar a cabeça do chão, 10 a 15 repetições lentas ou isometria de 20 a 40 s.'
        ]
      },
      evidencia: {
        nivel: 'limitada',
        texto: 'A revisão de Wilke e colegas (2016) não avaliou esta linha. As estruturas são bem conhecidas, e algumas ligações têm descrição clássica na anatomia: o diafragma se prende à fáscia do psoas, e seus pilares se fundem com o ligamento longitudinal anterior. Falta, porém, uma revisão sistemática de dissecações que confirme o trajeto inteiro proposto por Myers, do pé à mandíbula. Trate como modelo útil para pensar o corpo, não como estrutura demonstrada.',
        fontes: [
          'Wilke J, Krause F, Vogt L, Banzer W. What is evidence-based about myofascial chains: a systematic review. Arch Phys Med Rehabil. 2016;97(3):454-461.',
          'Myers TW. Anatomy Trains: myofascial meridians for manual and movement therapists. 3rd ed. Churchill Livingstone Elsevier; 2014.'
        ]
      },
      movimento3d: 'respiracao'
    }
  ]);
})(window.CinesiAtlas);
