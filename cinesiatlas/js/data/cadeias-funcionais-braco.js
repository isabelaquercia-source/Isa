/* CinesiAtlas · cadeias miofasciais: as 3 linhas funcionais e as 4 linhas do braço
   (modelo de Thomas Myers, "Trilhos Anatômicos").
   Trajeto das linhas funcionais: de baixo para cima. Trajeto das linhas do braço: do tronco para a mão.
   Quando uma estrutura do percurso não existe no registro (septos intermusculares, periósteo, ligamentos
   do carpo), o trilho cita a estrutura no nome e aponta para a estrutura registrada mais próxima. */
(function (CA) {
  'use strict';

  var WILKE_2016 = 'Wilke J, Krause F, Vogt L, Banzer W. What is evidence-based about myofascial chains: a systematic review. Arch Phys Med Rehabil. 2016;97(3):454-461.';
  var KRAUSE_2016 = 'Krause F, Wilke J, Vogt L, Banzer W. Intermuscular force transmission along myofascial chains: a systematic review. J Anat. 2016;228(6):910-918.';
  var WILKE_2019 = 'Wilke J, Krause F. Myofascial chains of the upper limb: a systematic review of anatomical studies. Clin Anat. 2019;32(7):934-940.';
  var MYERS = 'Myers TW. Anatomy Trains: Myofascial Meridians for Manual and Movement Therapists. 3rd ed. Edinburgh: Churchill Livingstone; 2014.';

  CA.data.add('cadeias', [

    /* ---------- Linhas funcionais ---------- */
    {
      id: 'lfp', sigla: 'LFP', nome: 'Linha Funcional Posterior', grupo: 'funcionais',
      nomeEn: 'Back Functional Line', siglaEn: 'BFL',
      resumo: 'Cruza as costas em diagonal, do joelho de um lado ao úmero do outro: vasto lateral, glúteo máximo, fáscia toracolombar e latíssimo do dorso. Une a força de um braço à do quadril oposto.',
      descricao: 'A Linha Funcional Posterior cruza as costas em diagonal. Começa na tuberosidade da tíbia, sobe pelo ligamento da patela e pelo vasto lateral até o fêmur, onde se prendem as fibras mais baixas do glúteo máximo. O glúteo máximo leva a linha ao sacro. Ali a fáscia toracolombar atravessa para o outro lado e continua no latíssimo do dorso, que termina no úmero. A ideia é de continuidade: quando um braço puxa ou arremessa, o quadril oposto participa, e a fáscia entre eles pode transmitir parte da tensão. As linhas funcionais quase não aparecem na postura parada. Elas entram em cena no movimento: caminhar, correr, remar, lançar. As linhas dos dois lados formam um X nas costas, com o cruzamento na altura do sacro.',
      funcaoPostural: 'Tem pouco papel na postura parada. Entra como estabilizadora quando um braço sustenta ou puxa uma carga: o glúteo máximo do lado oposto serve de âncora e a fáscia toracolombar fica tensa entre os dois.',
      funcaoMovimento: 'Estende e roda o tronco, ligando um ombro ao quadril oposto. Dá força a puxadas, remadas e arremessos, freia o braço no fim do gesto e participa do balanço oposto de braço e perna na marcha e na corrida.',
      trajeto: [
        { tipo: 'estacao', nome: 'Tuberosidade da tíbia' },
        { tipo: 'trilho', nome: 'Ligamento da patela (tendão infrapatelar)', estruturas: ['ligamento-da-patela'] },
        { tipo: 'estacao', nome: 'Patela' },
        { tipo: 'trilho', nome: 'Vasto lateral', estruturas: ['vasto-lateral'] },
        { tipo: 'estacao', nome: 'Diáfise do fêmur (linha áspera e tuberosidade glútea)' },
        { tipo: 'trilho', nome: 'Glúteo máximo, fibras inferiores', estruturas: ['gluteo-maximo'] },
        { tipo: 'estacao', nome: 'Sacro' },
        { tipo: 'trilho', nome: 'Fáscia sacral e fáscia toracolombar (cruzam a linha média)', estruturas: ['fascia-toracolombar'] },
        { tipo: 'trilho', nome: 'Latíssimo do dorso do lado oposto', estruturas: ['latissimo-do-dorso'] },
        { tipo: 'estacao', nome: 'Diáfise do úmero (assoalho do sulco intertubercular)' }
      ],
      vistaPrincipal: 'posterior',
      lado: 'cruzada',
      sinais: [
        'Ao caminhar, um braço quase não balança para trás, ou o balanço é bem diferente entre os lados.',
        'Na remada com um braço, o tronco roda cedo para ajudar a puxada, em vez de ficar firme sobre o quadril oposto.',
        'Em quatro apoios, ao estender um braço e a perna oposta, a pelve roda ou cai para um lado.',
        'Ao levar os braços acima da cabeça, a lombar arqueia e as costelas sobem. Pouca folga no latíssimo do dorso costuma participar.',
        'Arremessos e saques saem só do braço, sem a ajuda do quadril oposto.'
      ],
      experimento: {
        titulo: 'Sinta a diagonal das costas',
        passos: [
          'Deite de barriga para baixo, com os braços estendidos à frente e a testa apoiada numa toalha dobrada.',
          'Levante o braço direito e a perna esquerda poucos centímetros do chão, sem rodar a pelve. Segure 5 segundos e note a faixa de tensão que cruza a lombar em diagonal.',
          'Repita com o braço esquerdo e a perna direita e compare as duas diagonais.',
          'Agora levante o braço e a perna do mesmo lado. Costuma ser mais instável: falta o apoio em diagonal.'
        ],
        nota: 'Sentir a tensão em diagonal não prova que a força passa pela fáscia. O exercício mostra que o latíssimo do dorso e o glúteo máximo do lado oposto trabalham juntos.'
      },
      emCasa: {
        soltar: [
          'Latíssimo do dorso: deite de lado com o rolo logo abaixo da axila e o braço de baixo estendido. Role devagar por 30 a 60 s de cada lado.',
          'Glúteo máximo: sente no chão sobre uma bolinha, cruze o tornozelo sobre o joelho oposto e fique 30 a 60 s nos pontos mais sensíveis.'
        ],
        alongar: [
          'Posição da criança em diagonal: sente nos calcanhares, estenda os braços à frente e leve as duas mãos para a esquerda para alongar o latíssimo do dorso direito. Segure 30 a 60 s e troque.',
          'Glúteo em figura de quatro: deitada de costas, cruze um tornozelo sobre o joelho oposto e puxe a coxa de baixo em direção ao peito. Segure 30 a 60 s de cada lado.'
        ],
        fortalecer: [
          'Perdigueiro (bird dog): em quatro apoios, estenda um braço e a perna oposta sem deixar a pelve rodar. Faça 10 a 15 repetições lentas de cada lado.',
          'Remada com um braço: pé esquerdo à frente, tronco inclinado, mão esquerda numa cadeira firme. Puxe um galão com o braço direito até a costela e desça em 3 s. Vá até perto da falha e troque.',
          'Ponte de glúteo com uma perna: suba o quadril apoiada em um pé, segure 2 s no alto e desça em 3 s. Repita até perto da falha de cada lado.'
        ]
      },
      evidencia: {
        nivel: 'forte',
        texto: 'A revisão de Wilke e colegas (2016) achou evidência forte: as três transições da linha, do latíssimo do dorso ao vasto lateral, foram confirmadas em 8 estudos de dissecação. Continuidade anatômica não garante função. Para a transmissão de força, a revisão de Krause e colegas (2016) achou evidência moderada em uma das duas transições testadas.',
        fontes: [WILKE_2016, KRAUSE_2016, MYERS]
      },
      movimento3d: 'marcha'
    },

    {
      id: 'lfa', sigla: 'LFA', nome: 'Linha Funcional Anterior', grupo: 'funcionais',
      nomeEn: 'Front Functional Line', siglaEn: 'FFL',
      resumo: 'Cruza a frente do tronco em diagonal, do fêmur de um lado ao úmero do outro: adutor longo, bainha do reto do abdome e fibras inferiores do peitoral maior. Trabalha em arremessos, saques e chutes.',
      descricao: 'A Linha Funcional Anterior é o par da frente da linha posterior. Começa na linha áspera do fêmur, sobe pelo adutor longo até o púbis e atravessa a sínfise púbica para o outro lado. Dali segue pela borda lateral da bainha do reto do abdome até a 5ª e a 6ª costelas, onde encontra as fibras mais baixas do peitoral maior, que terminam no úmero. Na prática, ela une um ombro à virilha oposta. Quando você arremessa, saca ou chuta, a linha se alonga na preparação e encurta na execução, aproximando o ombro do quadril contrário. Como a linha posterior, quase não participa da postura parada. Aparece quando um braço e a perna oposta precisam trabalhar juntos pela frente do tronco.',
      funcaoPostural: 'Contribui pouco para a postura parada. Dá estabilidade em diagonal pela frente quando um braço empurra ou sustenta carga, ancorando o ombro na pelve do lado oposto.',
      funcaoMovimento: 'Aproxima um ombro do quadril oposto, somando flexão e rotação do tronco à adução do braço e da coxa. Dá potência a arremessos, saques, chutes e socos. No fim do gesto, quem freia é a Linha Funcional Posterior.',
      trajeto: [
        { tipo: 'estacao', nome: 'Linha áspera do fêmur (terço médio)' },
        { tipo: 'trilho', nome: 'Adutor longo', estruturas: ['adutor-longo'] },
        { tipo: 'estacao', nome: 'Tubérculo púbico e sínfise púbica (a linha cruza para o outro lado)' },
        { tipo: 'trilho', nome: 'Bainha do reto do abdome, borda lateral', estruturas: ['bainha-do-reto', 'reto-do-abdome'] },
        { tipo: 'estacao', nome: '5ª costela e cartilagem da 6ª costela' },
        { tipo: 'trilho', nome: 'Peitoral maior, fibras inferiores', estruturas: ['peitoral-maior'] },
        { tipo: 'estacao', nome: 'Diáfise do úmero (crista do tubérculo maior)' }
      ],
      vistaPrincipal: 'anterior',
      lado: 'cruzada',
      sinais: [
        'Em quem pratica muito um esporte de um lado só, um ombro pode ficar mais à frente e mais perto do quadril oposto.',
        'Ao levar o braço para trás e para o alto, como na preparação de um saque, as costelas sobem e a lombar arqueia cedo.',
        'Na prancha com toque no ombro, a pelve roda ou balança muito a cada troca de apoio.',
        'Arremesso ou chute com pouca participação do tronco: o gesto sai só do braço ou só da perna.'
      ],
      experimento: {
        titulo: 'Sinta a diagonal da frente',
        passos: [
          'Fique em posição de afundo, com o joelho esquerdo no chão sobre uma toalha dobrada e o pé direito à frente.',
          'Leve o braço direito para cima e para trás, em diagonal, abrindo o peito. Note onde estica: peito direito, abdome ou virilha esquerda.',
          'Troque de lado e compare as duas diagonais.',
          'Para comparar, repita com o braço do mesmo lado do joelho apoiado. O alongamento costuma sair da diagonal e ir para a lateral do tronco.'
        ],
        nota: 'A sensação de estiramento contínuo vem de vários tecidos ao mesmo tempo, inclusive pele e nervos. Ela mostra a diagonal em uso, não prova a continuidade.'
      },
      emCasa: {
        soltar: [
          'Peitoral maior: em pé, prenda uma bolinha entre o peito e a parede, abaixo da clavícula e perto do ombro. Faça pequenos movimentos por 30 a 60 s de cada lado.',
          'Adutores: de barriga para baixo, com a coxa aberta e o joelho dobrado, apoie a parte interna da coxa no rolo e role devagar por 30 a 60 s.'
        ],
        alongar: [
          'Peitoral no batente da porta: antebraço apoiado, cotovelo um pouco acima do ombro. Dê um passo à frente e gire o tronco para o lado oposto. Segure 30 a 60 s.',
          'Diagonal em afundo: joelho esquerdo no chão, braço direito para cima e para trás, peito aberto. Segure 30 a 60 s respirando devagar e troque.'
        ],
        fortalecer: [
          'Inseto morto (dead bug): deitada de costas, desça um braço e a perna oposta sem tirar a lombar do chão. Faça 10 a 15 repetições lentas de cada lado.',
          'Diagonal com elástico: prenda o elástico no alto de uma porta fechada, puxe com as duas mãos em direção ao quadril oposto e volte em 3 s. Vá até perto da falha.',
          'Aperto de adutores: deitada de costas, joelhos dobrados, aperte uma toalha enrolada entre os joelhos por 20 a 40 s.'
        ]
      },
      evidencia: {
        nivel: 'forte',
        texto: 'A revisão de Wilke e colegas (2016) achou evidência forte: as duas transições da linha, entre peitoral maior, reto do abdome e adutor longo, foram confirmadas em 6 estudos de dissecação. Sobre a transmissão de força, a revisão de Krause e colegas (2016) achou um único estudo, com efeito pequeno e não significativo. A anatomia está bem descrita; o efeito no movimento, ainda não.',
        fontes: [WILKE_2016, KRAUSE_2016, MYERS]
      },
      movimento3d: 'alcance-cruzado'
    },

    {
      id: 'lfi', sigla: 'LFI', nome: 'Linha Funcional Ipsilateral', grupo: 'funcionais',
      nomeEn: 'Ipsilateral Functional Line', siglaEn: 'IFL',
      resumo: 'Corre do joelho ao úmero do mesmo lado, pela lateral do tronco: sartório, oblíquo externo do abdome e fibras laterais do latíssimo do dorso. Aparece em puxadas e na braçada da natação.',
      descricao: 'A Linha Funcional Ipsilateral é a única das três que não cruza a linha média. Ela sai da pata de ganso, na face medial da tíbia, sobe pelo sartório até a espinha ilíaca anterossuperior e continua no oblíquo externo do abdome até as pontas das últimas costelas. Ali encontra as fibras mais laterais do latíssimo do dorso, que sobem até o úmero. O resultado é uma faixa que vai do ombro à face interna do joelho do mesmo lado, passando pela lateral do tronco. Myers descreveu esta linha depois das outras duas, pensando em gestos como a braçada do nado crawl e a puxada na barra. Neles o braço puxa, e o tronco do mesmo lado precisa ficar firme sobre o quadril.',
      funcaoPostural: 'Tem papel pequeno na postura parada. Ajuda a manter o tronco firme sobre o quadril do mesmo lado quando o braço sustenta o peso do corpo ou puxa uma carga.',
      funcaoMovimento: 'Liga a puxada do braço ao tronco e ao quadril do mesmo lado. Trabalha na braçada do nado crawl, na puxada na barra, na escalada e ao se pendurar por um braço.',
      trajeto: [
        { tipo: 'estacao', nome: 'Face medial da tíbia, abaixo do côndilo medial (pata de ganso)' },
        { tipo: 'trilho', nome: 'Sartório', estruturas: ['sartorio'] },
        { tipo: 'estacao', nome: 'Espinha ilíaca anterossuperior' },
        { tipo: 'trilho', nome: 'Oblíquo externo do abdome, fibras posteriores', estruturas: ['obliquo-externo'] },
        { tipo: 'estacao', nome: 'Extremidades das costelas 10 a 12' },
        { tipo: 'trilho', nome: 'Latíssimo do dorso, fibras mais laterais', estruturas: ['latissimo-do-dorso'] },
        { tipo: 'estacao', nome: 'Diáfise do úmero (assoalho do sulco intertubercular)' }
      ],
      vistaPrincipal: 'anterior',
      lado: 'bilateral',
      sinais: [
        'Ao esticar um braço acima da cabeça ou se pendurar, um lado do tronco parece mais curto que o outro.',
        'Na inclinação lateral com o braço acima da cabeça, um lado vai bem menos longe.',
        'Ao levar o braço acima da cabeça, as costelas de baixo sobem e abrem para a frente.',
        'Na prancha lateral, o quadril cai ou roda para a frente, sem firmeza na lateral da cintura.'
      ],
      experimento: {
        titulo: 'Sinta a faixa do mesmo lado',
        passos: [
          'Ajoelhe com o joelho direito no chão, sobre uma toalha dobrada, e o pé esquerdo à frente.',
          'Eleve o braço direito e incline o tronco para a esquerda, sem rodar. Guarde até onde foi e onde sentiu esticar: axila, cintura ou frente do quadril.',
          'Role o latíssimo do dorso direito no rolo, logo abaixo da axila, por 1 minuto.',
          'Repita a inclinação e compare com a primeira tentativa e com o outro lado.'
        ],
        nota: 'Se houver ganho, ele dura minutos e vem do sistema nervoso, que passa a tolerar mais o alongamento. Serve para sentir a ligação entre axila, cintura e quadril, não como prova.'
      },
      emCasa: {
        soltar: [
          'Latíssimo do dorso: de lado, com o rolo logo abaixo da axila e o braço de baixo estendido, role devagar por 30 a 60 s.',
          'Frente do quadril, na região do sartório: de barriga para baixo, apoie a parte alta e anterior da coxa no rolo e role devagar por 30 a 60 s. Fique abaixo da dobra da virilha.'
        ],
        alongar: [
          'Inclinação lateral ajoelhada: joelho direito no chão, braço direito acima da cabeça, incline o tronco para a esquerda. Segure 30 a 60 s e troque.',
          'Prece na cadeira: ajoelhe diante de uma cadeira firme, apoie os cotovelos no assento e leve o peito em direção ao chão. Segure 30 a 60 s.'
        ],
        fortalecer: [
          'Prancha lateral: apoie o antebraço e a lateral do pé, ou do joelho, com o corpo em linha. Segure 20 a 40 s de cada lado.',
          'Puxada com elástico: prenda o elástico no alto de uma porta fechada, ajoelhe e puxe o cotovelo em direção à cintura do mesmo lado. Volte em 3 s e vá até perto da falha.'
        ]
      },
      evidencia: {
        nivel: 'limitada',
        texto: 'A revisão de Wilke e colegas (2016) não avaliou esta linha: das linhas funcionais, examinou só a posterior e a anterior. A anatomia clássica descreve as fibras costais do latíssimo do dorso entrelaçadas com o oblíquo externo, e a espinha ilíaca anterossuperior como ponto comum ao ligamento inguinal e ao sartório. Faltam estudos de dissecação e de transmissão de força para a linha inteira.',
        fontes: [WILKE_2016, MYERS]
      },
      movimento3d: 'inclinacao-lateral'
    },

    /* ---------- Linhas do braço ---------- */
    {
      id: 'lsab', sigla: 'LSAB', nome: 'Linha Superficial Anterior do Braço', grupo: 'braco',
      nomeEn: 'Superficial Front Arm Line', siglaEn: 'SFAL',
      resumo: 'Vai do tronco à face palmar dos dedos: peitoral maior e latíssimo do dorso, septo intermuscular medial do braço, flexores do antebraço e túnel do carpo. Traz o braço para perto do corpo e fecha a mão.',
      descricao: 'A Linha Superficial Anterior do Braço começa larga no tronco. O peitoral maior, pela frente, e o latíssimo do dorso, por trás, convergem para a face anterior do úmero, junto ao sulco intertubercular. Dali a linha desce pelo septo intermuscular medial, uma lâmina de fáscia entre o braquial e o tríceps, até o epicôndilo medial. Nesse ponto nascem os flexores superficiais do punho e dos dedos. Os tendões longos dos dedos atravessam o túnel do carpo e terminam na face palmar dos dedos. No braço, a linha é só fáscia: os músculos ficam no ombro e no antebraço. É a linha de quem agarra, puxa, empurra e carrega. Ela controla a posição do braço à frente e ao lado do corpo e dá força ao aperto da mão.',
      funcaoPostural: 'Posiciona o braço à frente e ao lado do tronco. Quando o peitoral maior e o latíssimo do dorso têm pouca folga, o úmero costuma ficar rodado para dentro e o ombro, mais à frente.',
      funcaoMovimento: 'Aduz o úmero e roda o braço para dentro, flexiona o punho e os dedos. Trabalha ao agarrar, puxar, empurrar, arremessar e sustentar o corpo pendurado.',
      trajeto: [
        { tipo: 'estacao', nome: 'Metade medial da clavícula, esterno e cartilagens costais; fáscia toracolombar, crista ilíaca e costelas inferiores' },
        { tipo: 'trilho', nome: 'Peitoral maior e latíssimo do dorso', estruturas: ['peitoral-maior', 'latissimo-do-dorso'] },
        { tipo: 'estacao', nome: 'Linha medial do úmero (sulco intertubercular e suas cristas)' },
        { tipo: 'trilho', nome: 'Septo intermuscular medial do braço (fáscia entre o braquial e o tríceps)', estruturas: ['braquial'] },
        { tipo: 'estacao', nome: 'Epicôndilo medial do úmero' },
        { tipo: 'trilho', nome: 'Flexores do punho e dos dedos', estruturas: ['flexores-do-antebraco'] },
        { tipo: 'trilho', nome: 'Túnel do carpo (tendões dos flexores dos dedos sob o retináculo dos flexores)', estruturas: ['flexores-do-antebraco'] },
        { tipo: 'estacao', nome: 'Face palmar dos dedos' }
      ],
      vistaPrincipal: 'anterior',
      lado: 'bilateral',
      sinais: [
        'Ombros rodados para dentro, com as palmas das mãos viradas para trás quando os braços pendem soltos.',
        'Ao estender o punho, por exemplo ao apoiar as mãos no chão, os dedos tendem a fechar ou a palma não encosta por inteiro.',
        'Ao levar os braços acima da cabeça, as costelas abrem e a lombar arqueia para compensar.',
        'Antebraço tenso e cansado ao digitar, carregar sacolas ou segurar uma barra, com sensibilidade perto do epicôndilo medial.'
      ],
      experimento: {
        titulo: 'Sinta a linha da palma ao peito',
        passos: [
          'Em pé, de lado para a parede, apoie nela a palma da mão, com o braço na altura do ombro, o cotovelo esticado e os dedos apontando para trás.',
          'Gire o tronco devagar para longe da parede. Note por onde o alongamento passa: palma, antebraço, parte interna do braço, peito.',
          'Agora feche a mão e apoie na parede só a mão fechada. Gire de novo: sem estender o punho e os dedos, a tensão costuma diminuir no antebraço e mudar no peito.',
          'Compare os dois lados.'
        ],
        nota: 'Parte dessa sensação vem do nervo mediano, que é tensionado na mesma posição. Se formigar, alivie. O teste mostra a região da linha, não prova a continuidade.'
      },
      emCasa: {
        soltar: [
          'Peitoral maior: bolinha entre o peito e a parede, abaixo da clavícula e perto do ombro. Faça pequenos movimentos por 30 a 60 s de cada lado.',
          'Flexores do antebraço: apoie o antebraço numa mesa, palma para cima, e role uma bolinha do punho ao cotovelo por 30 a 60 s.'
        ],
        alongar: [
          'Flexores do punho: braço à frente, cotovelo esticado, palma para cima. Com a outra mão, puxe os dedos para baixo e para trás. Segure 30 a 60 s.',
          'Peitoral no batente da porta: antebraço apoiado, cotovelo na altura do ombro, um passo à frente. Segure 30 a 60 s de cada lado.'
        ],
        fortalecer: [
          'Flexão de braço, no chão ou com as mãos numa cadeira firme: desça em 3 s com o corpo em linha e vá até perto da falha.',
          'Remada com mochila: tronco inclinado, costas retas, puxe a mochila até o abdome e desça em 3 s. Vá até perto da falha.',
          'Caminhada com galões: caminhe segurando um galão em cada mão por 20 a 40 s, com os ombros longe das orelhas. Treina o aperto da mão.'
        ]
      },
      evidencia: {
        nivel: 'limitada',
        texto: 'A revisão de Wilke e colegas (2016) não avaliou as linhas do braço. Uma revisão posterior de dissecações (Wilke e Krause, 2019) descreveu, em 5 estudos, uma cadeia ventral: a fáscia do peitoral maior continua na fáscia braquial, onde o bíceps se prende, e a aponeurose do bíceps se une a músculos do antebraço. O percurso coincide só em parte com o de Myers, que põe o bíceps na linha profunda. Para os autores, os achados não sustentam esta linha como foi traçada. Nenhum estudo confirmou o trajeto até os dedos.',
        fontes: [WILKE_2016, WILKE_2019, MYERS]
      },
      movimento3d: 'bracos-acima'
    },

    {
      id: 'lpab', sigla: 'LPAB', nome: 'Linha Profunda Anterior do Braço', grupo: 'braco',
      nomeEn: 'Deep Front Arm Line', siglaEn: 'DFAL',
      resumo: 'Vai das costelas ao polegar: peitoral menor, bíceps braquial, periósteo do rádio e músculos tenares. Ajusta o ângulo do braço e da mão pelo lado do polegar.',
      descricao: 'A Linha Profunda Anterior do Braço fica por baixo da superficial. Começa no peitoral menor, que sobe da 3ª à 5ª costela até o processo coracoide da escápula, envolto pela fáscia clavipeitoral. Do coracoide parte a cabeça curta do bíceps braquial, que desce até a tuberosidade do rádio. Por baixo dele ficam o coracobraquial, no alto, e o braquial, junto ao cotovelo. A linha segue pelo periósteo do rádio, onde o supinador e o pronador redondo giram o antebraço, passa pelo processo estiloide e chega aos músculos da base do polegar. Aqui a ordem se inverte em relação à linha superficial: o músculo grande está no braço, e o antebraço é quase só osso e fáscia. Myers a compara à borda da frente de uma asa: ela ajusta o ângulo do polegar e, com ele, o da mão inteira.',
      funcaoPostural: 'Posiciona a escápula sobre as costelas e define o quanto o cotovelo fica dobrado em repouso. Peitoral menor com pouca folga costuma inclinar a escápula para a frente e levar o ombro junto.',
      funcaoMovimento: 'Flexiona o cotovelo, supina e prona o antebraço e posiciona o polegar. Dá firmeza ao lado do polegar ao segurar, torcer e trazer objetos em direção ao corpo.',
      trajeto: [
        { tipo: 'estacao', nome: '3ª, 4ª e 5ª costelas' },
        { tipo: 'trilho', nome: 'Peitoral menor e fáscia clavipeitoral', estruturas: ['peitoral-menor'] },
        { tipo: 'estacao', nome: 'Processo coracoide da escápula' },
        { tipo: 'trilho', nome: 'Bíceps braquial, com o coracobraquial e o braquial por baixo', estruturas: ['biceps-braquial', 'braquial'] },
        { tipo: 'estacao', nome: 'Tuberosidade do rádio' },
        { tipo: 'trilho', nome: 'Periósteo do rádio, margem anterior, com o supinador e o pronador redondo', estruturas: ['pronador-redondo'] },
        { tipo: 'estacao', nome: 'Processo estiloide do rádio' },
        { tipo: 'trilho', nome: 'Ligamento colateral radial do carpo', estruturas: ['musculos-tenares'] },
        { tipo: 'estacao', nome: 'Escafoide e trapézio' },
        { tipo: 'trilho', nome: 'Músculos tenares', estruturas: ['musculos-tenares'] },
        { tipo: 'estacao', nome: 'Face lateral (radial) do polegar' }
      ],
      vistaPrincipal: 'anterior',
      lado: 'bilateral',
      sinais: [
        'Ombro projetado para a frente, com a ponta de baixo da escápula saliente nas costas.',
        'Cotovelos que ficam bem dobrados quando os braços pendem soltos. Uma leve flexão é normal.',
        'Dificuldade de virar a palma totalmente para cima com o cotovelo junto ao corpo, ou diferença clara entre os lados.',
        'Base do polegar tensa e cansada depois de muito tempo no celular ou segurando objetos pequenos.'
      ],
      experimento: {
        titulo: 'Sinta o polegar comandar o ombro',
        passos: [
          'Em pé, deixe os braços soltos ao lado do corpo. Gire o polegar direito para fora e para trás, como quem pede carona.',
          'Continue o giro: o antebraço supina, o úmero roda para fora e a frente do ombro abre. Note o peito alargar abaixo da clavícula.',
          'Agora gire o polegar para dentro e para trás. O ombro roda para a frente e o peito fecha.',
          'Repita do outro lado e compare.'
        ],
        nota: 'O teste mostra que a posição do polegar e do rádio acompanha a do ombro. É um efeito de articulações em sequência e de vários músculos, não só da linha descrita.'
      },
      emCasa: {
        soltar: [
          'Peitoral menor: bolinha entre a parede e a parte de fora do peito, logo abaixo do processo coracoide. Use pressão leve por 30 a 60 s: por baixo passam nervos e vasos do braço.',
          'Bíceps e base do polegar: massageie com a outra mão, ou com uma bolinha sobre a mesa, por 30 a 60 s em cada região.'
        ],
        alongar: [
          'Bíceps na parede: de lado para a parede, apoie a mão atrás do corpo, um pouco abaixo do ombro, com o polegar para baixo e o cotovelo esticado. Gire o tronco para longe. Segure 30 a 60 s.',
          'Peitoral menor no batente da porta: antebraço apoiado, cotovelo um pouco acima do ombro. Leve o peito à frente sem deixar o ombro subir. Segure 30 a 60 s.'
        ],
        fortalecer: [
          'Rosca com galão ou mochila: cotovelos junto ao corpo, suba virando a palma para cima e desça em 3 s. Vá até perto da falha.',
          'Torcer a toalha: segure uma toalha enrolada com as duas mãos e torça devagar nos dois sentidos, 10 a 15 vezes. Trabalha supinação, pronação e a base do polegar.'
        ]
      },
      evidencia: {
        nivel: 'limitada',
        texto: 'A revisão de Wilke e colegas (2016) não avaliou as linhas do braço. Na revisão de Wilke e Krause (2019), o bíceps braquial aparece numa cadeia ventral, mas ligado ao peitoral maior pela fáscia braquial, e não ao peitoral menor. O peitoral menor e a cabeça curta do bíceps dividem o processo coracoide, mas a revisão não descreve continuidade entre eles. O trecho pelo periósteo do rádio até os músculos tenares também não consta. Para os autores, os achados não sustentam esta linha como Myers a traçou.',
        fontes: [WILKE_2016, WILKE_2019, MYERS]
      },
      movimento3d: 'bracos-abertos'
    },

    {
      id: 'lspb', sigla: 'LSPB', nome: 'Linha Superficial Posterior do Braço', grupo: 'braco',
      nomeEn: 'Superficial Back Arm Line', siglaEn: 'SBAL',
      resumo: 'Vai da nuca ao dorso dos dedos: trapézio, deltoide, septo intermuscular lateral do braço e extensores do antebraço. Levanta o braço e abre a mão.',
      descricao: 'A Linha Superficial Posterior do Braço começa no occipital, no ligamento nucal e nos processos espinhosos torácicos, de onde sai o trapézio. Ele termina na espinha da escápula, no acrômio e no terço lateral da clavícula, exatamente onde nasce o deltoide. O deltoide desce até a sua tuberosidade no úmero, e a linha continua pelo septo intermuscular lateral até o epicôndilo lateral. Dali partem os extensores do punho e dos dedos, que terminam no dorso da mão e dos dedos. Trapézio e deltoide funcionam como um só leque, que cobre o ombro e sustenta o braço contra a gravidade. É a linha que levanta o braço para o lado e para trás, estende o punho e abre a mão. Costuma trabalhar demais em quem passa horas com os braços suspensos à frente, no teclado ou no volante.',
      funcaoPostural: 'Sustenta o peso do braço e da cintura escapular contra a gravidade. Com a cabeça à frente e os braços suspensos por horas, o trapézio descendente costuma ficar em trabalho contínuo.',
      funcaoMovimento: 'Eleva o ombro, abduz o braço e estende o punho e os dedos. Também controla a descida do braço. Trabalha ao alcançar para o lado e para trás, ao erguer objetos e em gestos de revés, como no tênis.',
      trajeto: [
        { tipo: 'estacao', nome: 'Linha nucal superior do occipital, ligamento nucal e processos espinhosos torácicos' },
        { tipo: 'trilho', nome: 'Trapézio', estruturas: ['trapezio-descendente', 'trapezio-transverso', 'trapezio-ascendente'] },
        { tipo: 'estacao', nome: 'Espinha da escápula, acrômio e terço lateral da clavícula' },
        { tipo: 'trilho', nome: 'Deltoide', estruturas: ['deltoide'] },
        { tipo: 'estacao', nome: 'Tuberosidade para o músculo deltoide, no úmero' },
        { tipo: 'trilho', nome: 'Septo intermuscular lateral do braço (dá origem a fibras do braquiorradial)', estruturas: ['braquiorradial'] },
        { tipo: 'estacao', nome: 'Epicôndilo lateral do úmero' },
        { tipo: 'trilho', nome: 'Extensores do punho e dos dedos', estruturas: ['extensores-do-antebraco'] },
        { tipo: 'estacao', nome: 'Face dorsal dos dedos' }
      ],
      vistaPrincipal: 'posterior',
      lado: 'bilateral',
      sinais: [
        'Ombros elevados em direção às orelhas, de um lado ou dos dois, mesmo em repouso.',
        'Ao abrir os braços para o lado, o ombro sobe antes de o braço sair do corpo.',
        'Punho que fica estendido e dedos tensos ao digitar, com os cotovelos sem apoio.',
        'Antebraço cansado e sensível perto do epicôndilo lateral depois de digitar, usar o mouse ou segurar ferramentas.'
      ],
      experimento: {
        titulo: 'Sinta a linha do dorso da mão à nuca',
        passos: [
          'Sentada, incline a cabeça para a esquerda, levando a orelha em direção ao ombro. Guarde até onde foi.',
          'Volte ao centro. Estenda o braço direito para baixo e um pouco para trás, feche a mão, dobre o punho para a frente e gire o braço para dentro.',
          'Com o braço assim, incline a cabeça para a esquerda de novo, devagar. Costuma ir menos longe, e a tensão aparece do pescoço ao antebraço.',
          'Solte o punho e os dedos e repita: a cabeça costuma ir mais longe.'
        ],
        nota: 'A diferença vem do trapézio e dos extensores, mas também do nervo radial, que é tensionado nessa posição. Faça com suavidade e pare se formigar. Não é prova de continuidade da fáscia.'
      },
      emCasa: {
        soltar: [
          'Trapézio descendente: bolinha entre a parede e o músculo, entre o pescoço e o ombro. Incline o corpo contra a bolinha por 30 a 60 s de cada lado.',
          'Extensores do antebraço: antebraço apoiado na mesa, palma para baixo. Role uma bolinha do cotovelo ao punho por 30 a 60 s.'
        ],
        alongar: [
          'Extensores do punho: braço à frente, cotovelo esticado, palma para baixo. Com a outra mão, dobre o punho para baixo com os dedos fechados. Segure 30 a 60 s.',
          'Trapézio descendente: sentada, segure o assento da cadeira com uma mão e incline a cabeça para o lado oposto, com o queixo levemente para baixo. Segure 30 a 60 s.'
        ],
        fortalecer: [
          'Elevação lateral com garrafas ou galões: suba até a altura dos ombros sem encolhê-los e desça em 3 s. Vá até perto da falha.',
          'Extensão de punho com garrafa: antebraço apoiado na coxa, palma para baixo. Suba o dorso da mão e desça em 3 s. Vá até perto da falha.',
          'Y na parede: de frente para a parede, deslize os braços em Y e afaste as mãos da parede sem arquear a lombar. Faça 10 a 15 repetições lentas.'
        ]
      },
      evidencia: {
        nivel: 'moderada',
        texto: 'A revisão de Wilke e colegas (2016) não avaliou as linhas do braço. A revisão de Wilke e Krause (2019) encontrou, em 4 estudos de dissecação, uma cadeia lateral que une trapézio, deltoide, septo intermuscular lateral e braquiorradial. Um estudo viu parte do extensor radial curto do carpo nascer do septo. Para os autores, o achado coincide quase exatamente com esta linha, a única das quatro do braço com esse apoio. A revisão não descreve ligação com os extensores dos dedos, e falta medir a transmissão de força.',
        fontes: [WILKE_2016, WILKE_2019, MYERS]
      },
      movimento3d: 'bracos-abertos'
    },

    {
      id: 'lppb', sigla: 'LPPB', nome: 'Linha Profunda Posterior do Braço', grupo: 'braco',
      nomeEn: 'Deep Back Arm Line', siglaEn: 'DBAL',
      resumo: 'Vai da coluna ao dedo mínimo: romboides e levantador da escápula, manguito rotador, tríceps braquial, periósteo da ulna e músculos hipotenares. Firma o ombro e o braço por trás.',
      descricao: 'A Linha Profunda Posterior do Braço começa na coluna. Os romboides saem dos processos espinhosos de C7 a T5, e o levantador da escápula, dos processos transversos de C1 a C4. Os dois chegam à margem medial da escápula. A partir dessa margem, os músculos do manguito rotador cobrem as duas faces da escápula e terminam nos tubérculos do úmero, junto à cabeça. Logo abaixo, a cabeça longa do tríceps braquial parte da escápula e desce até o olécrano. A linha segue pelo periósteo da ulna até o processo estiloide, cruza o punho pelo ligamento colateral ulnar e termina nos músculos da base do dedo mínimo. É a linha de sustentação do braço por trás. Ela centra a cabeça do úmero, estende o cotovelo e firma o lado do dedo mínimo quando a mão apoia ou empurra.',
      funcaoPostural: 'Mantém a escápula junto às costelas e a cabeça do úmero centrada na cavidade glenoidal. Quando a escápula perde esse apoio, é comum a sensação de tensão entre a coluna e a escápula.',
      funcaoMovimento: 'Roda o úmero, estende o cotovelo e firma o lado do dedo mínimo. Trabalha ao empurrar, ao apoiar o peso nas mãos, ao frear o braço no fim de um arremesso e ao golpear com a borda da mão.',
      trajeto: [
        { tipo: 'estacao', nome: 'Processos espinhosos das vértebras cervicais inferiores e torácicas superiores; processos transversos de C1 a C4' },
        { tipo: 'trilho', nome: 'Romboides e levantador da escápula', estruturas: ['romboides', 'levantador-da-escapula'] },
        { tipo: 'estacao', nome: 'Margem medial da escápula' },
        { tipo: 'trilho', nome: 'Manguito rotador', estruturas: ['infraespinal', 'redondo-menor', 'supraespinal', 'subescapular'] },
        { tipo: 'estacao', nome: 'Cabeça do úmero (tubérculos maior e menor)' },
        { tipo: 'trilho', nome: 'Tríceps braquial', estruturas: ['triceps-braquial'] },
        { tipo: 'estacao', nome: 'Olécrano da ulna' },
        { tipo: 'trilho', nome: 'Fáscia ao longo do periósteo da ulna (margem posterior, junto ao extensor ulnar do carpo)', estruturas: ['extensores-do-antebraco'] },
        { tipo: 'estacao', nome: 'Processo estiloide da ulna' },
        { tipo: 'trilho', nome: 'Ligamento colateral ulnar do carpo', estruturas: ['musculos-hipotenares'] },
        { tipo: 'estacao', nome: 'Piramidal e hamato' },
        { tipo: 'trilho', nome: 'Músculos hipotenares', estruturas: ['musculos-hipotenares'] },
        { tipo: 'estacao', nome: 'Face medial (ulnar) do dedo mínimo' }
      ],
      vistaPrincipal: 'posterior',
      lado: 'bilateral',
      sinais: [
        'Escápula inclinada para a frente ou afastada das costelas, com sensação de tensão entre a coluna e a margem medial da escápula.',
        'Ao levar uma mão às costas e a outra atrás da cabeça, um lado alcança bem menos que o outro.',
        'Em apoios como prancha e flexão de braço, o cotovelo cede cedo e o ombro sobe em direção à orelha.',
        'Pescoço tenso do ângulo superior da escápula até a nuca, o que costuma piorar ao carregar bolsa no ombro.'
      ],
      experimento: {
        titulo: 'Sinta o apoio pelo lado do dedo mínimo',
        passos: [
          'Em pé, apoie as duas mãos na parede na altura do peito, com os cotovelos esticados, como numa prancha inclinada.',
          'Empurre a parede com mais força pela base do polegar e do indicador. Note quais músculos respondem: costuma ser a frente do ombro e o peito.',
          'Agora empurre mais pela base do dedo mínimo, sem tirar o polegar da parede. O tríceps e a parte de trás do ombro costumam responder mais.',
          'Compare os dois lados e as duas formas de apoiar.'
        ],
        nota: 'É uma percepção, não uma medida. A mudança vem de como o apoio da mão organiza a rotação do ombro. Não prova que a tensão viaja pela fáscia.'
      },
      emCasa: {
        soltar: [
          'Infraespinal e redondo menor: bolinha entre a parede e a parte de trás da escápula, abaixo da espinha. Faça pequenos movimentos por 30 a 60 s de cada lado.',
          'Romboides e levantador da escápula: bolinha entre a parede e a região entre a coluna e a escápula, sem pressionar a coluna. Fique 30 a 60 s de cada lado.',
          'Tríceps: deitada de lado, braço de baixo estendido acima da cabeça, com a parte de trás do braço sobre o rolo. Role devagar por 30 a 60 s.'
        ],
        alongar: [
          'Tríceps: leve um braço acima da cabeça, dobre o cotovelo com a mão entre as escápulas e, com a outra mão, puxe o cotovelo para trás. Segure 30 a 60 s.',
          'Levantador da escápula: sentada, segure o assento com uma mão, gire o rosto 45 graus para o lado oposto e leve o nariz em direção à axila. Segure 30 a 60 s.'
        ],
        fortalecer: [
          'Rotação externa com elástico: cotovelo dobrado a 90 graus junto ao corpo, toalha enrolada entre o cotovelo e a cintura. Gire o antebraço para fora, 10 a 15 repetições lentas.',
          'Flexão de braço fechada, no chão ou com as mãos numa cadeira firme: cotovelos junto ao corpo, desça em 3 s e vá até perto da falha.',
          'Remada com elástico ou mochila: junte as escápulas no fim da puxada e volte em 3 s. Vá até perto da falha.'
        ]
      },
      evidencia: {
        nivel: 'limitada',
        texto: 'A revisão de Wilke e colegas (2016) não avaliou as linhas do braço. A revisão de Wilke e Krause (2019) descreveu, em 6 estudos de dissecação, uma cadeia dorsal que une infraespinal, redondo menor e latíssimo do dorso ao tríceps, ao ancôneo e ao extensor ulnar do carpo. O percurso lembra o meio desta linha, do ombro ao antebraço, mas os autores não o tomam como confirmação do traçado de Myers. O começo, nos romboides, e o fim, nos músculos hipotenares, não constam dessa revisão.',
        fontes: [WILKE_2016, WILKE_2019, MYERS]
      },
      movimento3d: 'bracos-acima'
    }
  ]);
})(window.CinesiAtlas);
