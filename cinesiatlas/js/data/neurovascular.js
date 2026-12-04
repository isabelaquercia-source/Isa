/* CinesiAtlas · nervos e artérias principais da camada neurovascular do mapa.
   Mesma ordem do registro (js/data/registry.js): primeiro os nervos, depois as artérias.
   Conteúdo educativo: trajeto com marcos fáceis de localizar, o que cada um supre e onde costuma aparecer no dia a dia.
   estruturas = ids do registro que o nervo inerva ou a artéria irriga (só as principais). */
(function (CA) {
  'use strict';
  CA.data.add('neurovascular', [
    /* ---------- Nervos do membro superior ---------- */
    {
      id: 'plexo-braquial',
      nome: 'Plexo braquial',
      tipo: 'nervo',
      latim: 'Plexus brachialis',
      origem: 'Ramos anteriores dos nervos espinais C5–T1, que são as raízes do plexo',
      trajeto: 'Sai do pescoço entre os escalenos anterior e médio, junto com a artéria subclávia. Passa por trás da clavícula, por cima da primeira costela, e entra na axila, onde segue por trás do peitoral menor. No caminho, as cinco raízes formam três troncos, que se dividem e se reagrupam em três fascículos, dispostos em volta da artéria axilar.',
      supre: 'Dá a inervação motora de quase todos os músculos do ombro e de todos os do braço, do antebraço e da mão (o trapézio é exceção: nervo acessório), além da maior parte da sensibilidade do membro superior. Seus ramos terminais são os nervos musculocutâneo, axilar, radial, mediano e ulnar.',
      relevancia: 'Atravessa três passagens estreitas: entre os escalenos, entre a clavícula e a primeira costela e sob o peitoral menor. Braço mantido acima da cabeça por muito tempo ou alça pesada de mochila sobre o ombro podem dar formigamento passageiro na mão. Por isso rolo e bolinha não vão na fossa acima da clavícula nem no fundo da axila.',
      /* Músculos dos ramos colaterais e dos nervos axilar e musculocutâneo; mediano, ulnar e radial têm ficha própria. */
      estruturas: ['romboides', 'levantador-da-escapula', 'serratil-anterior', 'supraespinal', 'infraespinal', 'subescapular', 'redondo-maior', 'latissimo-do-dorso', 'peitoral-maior', 'peitoral-menor', 'deltoide', 'redondo-menor', 'biceps-braquial', 'braquial']
    },
    {
      id: 'nervo-mediano',
      nome: 'Nervo mediano',
      tipo: 'nervo',
      latim: 'Nervus medianus',
      origem: 'Plexo braquial, pela união de uma raiz do fascículo lateral com uma do fascículo medial. Raízes C6–T1, com contribuição variável de C5',
      trajeto: 'Desce pela face medial do braço junto à artéria braquial e cruza a frente do cotovelo medialmente ao tendão do bíceps. Passa entre as duas cabeças do pronador redondo, segue pelo meio do antebraço entre os flexores superficial e profundo dos dedos e entra na mão pelo túnel do carpo (canal do carpo).',
      supre: 'Motor: pronadores e a maior parte dos flexores do punho e dos dedos, a maior parte dos músculos tenares e os dois primeiros lumbricais. Sensitivo: palma do lado do polegar e face palmar do polegar, do indicador, do dedo médio e da metade vizinha do anular.',
      relevancia: 'O túnel do carpo é seu ponto estreito mais conhecido: ali o nervo divide o espaço com nove tendões flexores. Formigamento no polegar, no indicador e no dedo médio, que costuma piorar à noite ou com o punho dobrado por muito tempo, é a queixa típica dessa região. Mais acima, o nervo também pode ser pressionado ao atravessar o pronador redondo.',
      estruturas: ['pronador-redondo', 'flexores-do-antebraco', 'musculos-tenares']
    },
    {
      id: 'nervo-ulnar',
      nome: 'Nervo ulnar',
      tipo: 'nervo',
      latim: 'Nervus ulnaris',
      origem: 'Plexo braquial, fascículo medial. Raízes C8–T1, com fibras de C7 em muitas pessoas',
      trajeto: 'Desce pela face medial do braço e contorna o cotovelo por trás do epicôndilo medial, no sulco do nervo ulnar. Entra no antebraço entre as duas cabeças do flexor ulnar do carpo, desce sob esse músculo ao lado da artéria ulnar e chega à mão pelo canal ulnar (de Guyon), ao lado do osso pisiforme, por fora do túnel do carpo.',
      supre: 'Motor: flexor ulnar do carpo, metade medial do flexor profundo dos dedos e a maioria dos músculos intrínsecos da mão (hipotenares, interósseos, adutor do polegar e os dois últimos lumbricais). Sensitivo: dedo mínimo, metade vizinha do anular e borda medial da mão, na palma e no dorso.',
      relevancia: 'No cotovelo fica entre a pele e o osso, quase sem proteção: é ele que dá o "choque" quando se bate o cotovelo. Cotovelo dobrado por muito tempo ou apoiado em superfície dura costuma dar formigamento no dedo mínimo e no anular. No punho, pode ser pressionado contra o guidão da bicicleta.',
      estruturas: ['flexores-do-antebraco', 'musculos-hipotenares']
    },
    {
      id: 'nervo-radial',
      nome: 'Nervo radial',
      tipo: 'nervo',
      latim: 'Nervus radialis',
      origem: 'Plexo braquial, fascículo posterior, do qual é o maior ramo. Raízes C5–T1',
      trajeto: 'Sai da axila por trás do úmero e desce em espiral pelo sulco do nervo radial, entre as cabeças do tríceps. Perfura o septo intermuscular lateral e passa à frente do epicôndilo lateral, entre o braquial e o braquiorradial. Ali se divide em ramo superficial, sensitivo, e ramo profundo, que atravessa o supinador e segue como nervo interósseo posterior.',
      supre: 'Motor: todo o compartimento posterior do braço e do antebraço, ou seja, tríceps, ancôneo, braquiorradial, supinador e extensores do punho e dos dedos. Sensitivo: parte de trás do braço e do antebraço e dorso da mão do lado do polegar.',
      relevancia: 'No meio do braço corre encostado no úmero. Pressão prolongada nesse ponto, como dormir com o braço pendurado sobre o encosto de uma cadeira, pode deixar o punho e os dedos fracos para estender. Perto do cotovelo, o ramo profundo passa por dentro do supinador, outro ponto estreito do trajeto.',
      estruturas: ['triceps-braquial', 'braquiorradial', 'extensores-do-antebraco']
    },

    /* ---------- Nervos do membro inferior ---------- */
    {
      id: 'nervo-femoral',
      nome: 'Nervo femoral',
      tipo: 'nervo',
      latim: 'Nervus femoralis',
      origem: 'Plexo lombar, raízes L2–L4',
      trajeto: 'Forma-se dentro do psoas maior, sai pela borda lateral dele e desce no sulco entre o psoas e o ilíaco. Passa por baixo do ligamento inguinal, lateralmente à artéria femoral, e logo abaixo, no trígono femoral, abre-se em vários ramos. O mais longo, o nervo safeno, acompanha os vasos no canal dos adutores e desce pela face medial da perna até o pé.',
      supre: 'Motor: ilíaco, pectíneo, sartório e quadríceps femoral. Sensitivo: frente e parte medial da coxa e, pelo nervo safeno, face medial do joelho, da perna e do tornozelo.',
      relevancia: 'É o nervo do quadríceps, o músculo que estende o joelho e freia a descida no agachamento e na escada. O reflexo patelar, o do martelinho logo abaixo da patela, testa esse nervo e as raízes L3–L4. Na virilha, a ordem de fora para dentro é nervo, artéria e veia femorais.',
      estruturas: ['iliaco', 'pectineo', 'sartorio', 'reto-femoral', 'vasto-lateral', 'vasto-medial', 'vasto-intermedio']
    },
    {
      id: 'nervo-isquiatico',
      nome: 'Nervo isquiático',
      tipo: 'nervo',
      latim: 'Nervus ischiadicus',
      origem: 'Plexo sacral, raízes L4–S3',
      trajeto: 'Sai da pelve pelo forame isquiático maior, em geral por baixo do piriforme, e desce sob o glúteo máximo, entre o túber isquiático e o trocanter maior. Percorre a parte de trás da coxa apoiado no adutor magno e coberto pela cabeça longa do bíceps femoral. Costuma se dividir em nervo tibial e nervo fibular comum pouco acima da fossa poplítea.',
      supre: 'Motor: isquiotibiais (bíceps femoral, semitendíneo e semimembranáceo) e a parte posterior do adutor magno; pelos dois ramos terminais, todos os músculos da perna e do pé. Sensitivo: quase toda a perna e o pé, menos a faixa medial, que é do nervo safeno.',
      relevancia: 'É o nervo mais longo e mais grosso do corpo. Dor que desce pela parte de trás da coxa e da perna costuma ser chamada de "ciática", mas a origem varia: pode estar na coluna lombar, na região glútea profunda ou nem envolver o nervo. Em uma minoria das pessoas, parte dele atravessa o piriforme em vez de passar por baixo.',
      estruturas: ['biceps-femoral', 'semitendineo', 'semimembranaceo', 'adutor-magno']
    },
    {
      id: 'nervo-tibial',
      nome: 'Nervo tibial',
      tipo: 'nervo',
      latim: 'Nervus tibialis',
      origem: 'Ramo terminal maior do nervo isquiático (plexo sacral), raízes L4–S3',
      trajeto: 'Atravessa o meio da fossa poplítea, atrás do joelho, mais superficial que os vasos poplíteos, e mergulha sob o arco tendíneo do sóleo. Desce pela parte profunda da panturrilha junto à artéria tibial posterior, contorna o maléolo medial por trás, dentro do túnel do tarso, e se divide em nervos plantar medial e plantar lateral.',
      supre: 'Motor: todos os músculos posteriores da perna (gastrocnêmio, sóleo, plantar, poplíteo, tibial posterior e flexores longos dos dedos e do hálux) e os músculos da planta do pé. Sensitivo: calcanhar e planta do pé; ajuda a formar o nervo sural, da parte de trás da perna e da borda lateral do pé.',
      relevancia: 'É o nervo da panturrilha e da impulsão: é ele que comanda a subida na ponta dos pés. O reflexo aquileu, o do martelinho no tendão do calcâneo, testa esse nervo e principalmente a raiz S1. O túnel do tarso, atrás do maléolo medial, é o ponto estreito mais conhecido do trajeto: ali ele passa junto com tendões e vasos.',
      estruturas: ['gastrocnemio', 'soleo', 'popliteo', 'tibial-posterior', 'flexores-longos-dos-dedos', 'intrinsecos-do-pe']
    },
    {
      id: 'nervo-fibular-comum',
      nome: 'Nervo fibular comum',
      tipo: 'nervo',
      latim: 'Nervus fibularis communis',
      origem: 'Ramo terminal menor do nervo isquiático (plexo sacral), raízes L4–S2',
      trajeto: 'Segue a borda medial do tendão do bíceps femoral, na margem lateral da fossa poplítea, e passa por trás da cabeça da fíbula, coberto só por pele e fáscia. Contorna então o colo desse osso por baixo do fibular longo e ali se divide em nervo fibular superficial, que desce pelo compartimento lateral da perna, e nervo fibular profundo, que desce pelo compartimento anterior junto à artéria tibial anterior.',
      supre: 'Motor: fibulares longo e curto (ramo superficial); tibial anterior, extensores longos dos dedos e do hálux, fibular terceiro e extensores curtos do pé (ramo profundo). Na coxa, a parte fibular do isquiático inerva a cabeça curta do bíceps femoral. Sensitivo: face lateral da perna e dorso do pé.',
      relevancia: 'Junto à cabeça e ao colo da fíbula, antes de entrar sob o fibular longo, fica entre a pele e o osso: é o ponto mais exposto dos nervos do membro inferior. Cruzar as pernas por muito tempo ou apoiar a lateral do joelho em algo duro costuma dar formigamento no dorso do pé. Comanda os músculos que levantam a ponta do pé, para ela não arrastar no chão durante o passo.',
      estruturas: ['tibial-anterior', 'extensores-longos-dos-dedos', 'fibulares', 'biceps-femoral']
    },

    /* ---------- Artérias do tronco e do pescoço ---------- */
    {
      id: 'aorta',
      nome: 'Aorta',
      tipo: 'arteria',
      latim: 'Aorta',
      origem: 'Ventrículo esquerdo do coração, de onde sai pela valva da aorta',
      trajeto: 'Sai do coração subindo atrás do esterno, faz o arco da aorta atrás do manúbrio (a parte de cima do esterno), curvando-se para trás e para a esquerda, e desce encostada na coluna torácica. Passa por trás do diafragma na altura de T12, segue à frente da coluna lombar e termina em L4, na altura do topo das cristas ilíacas, perto do umbigo, onde se divide nas duas artérias ilíacas comuns.',
      supre: 'Distribui sangue oxigenado para o corpo todo. Do arco saem os ramos para a cabeça e os braços. Da parte descendente saem os ramos para as vísceras, as artérias frênicas, que irrigam o diafragma, e as artérias intercostais posteriores e lombares, que irrigam a parede do tronco e os músculos das costas.',
      relevancia: 'É a maior artéria do corpo: tem cerca de 3 cm de diâmetro na saída do coração e 2 cm no abdome. A parede elástica estica a cada batimento e recolhe em seguida, o que mantém o sangue correndo entre um batimento e outro. Como ela passa por trás do diafragma, e não por dentro dele, a respiração não a aperta.',
      estruturas: ['intercostais', 'diafragma', 'eretores-da-espinha', 'multifidos', 'quadrado-do-lombo', 'psoas-maior']
    },
    {
      id: 'arteria-carotida-comum',
      nome: 'Artéria carótida comum',
      tipo: 'arteria',
      latim: 'Arteria carotis communis',
      origem: 'À direita, tronco braquiocefálico, atrás da articulação esternoclavicular. À esquerda, direto do arco da aorta',
      trajeto: 'Sobe pelo lado do pescoço dentro da bainha carótica, com a veia jugular interna e o nervo vago, ao lado da traqueia e da laringe e coberta pelo esternocleidomastóideo. Na altura da borda superior da cartilagem tireóidea (vértebras C3–C4), divide-se em carótida interna e carótida externa.',
      supre: 'Em geral não dá ramos antes de se dividir. A carótida interna irriga a maior parte do cérebro e o olho. A externa irriga o rosto, o couro cabeludo, a língua, a tireoide e músculos do pescoço, entre eles o esternocleidomastóideo.',
      relevancia: 'O pulso carotídeo se sente no sulco entre a laringe e a borda da frente do esternocleidomastóideo. Use toque leve e um lado de cada vez: na bifurcação fica o seio carótico, um sensor de pressão, e apertar ou massagear ali pode baixar os batimentos e dar tontura. Por isso rolo e bolinha não vão na frente nem no lado do pescoço.',
      estruturas: ['esternocleidomastoideo', 'occipitofrontal', 'aponeurose-epicranica']
    },

    /* ---------- Artérias do membro superior ---------- */
    {
      id: 'arteria-subclavia-axilar',
      nome: 'Artérias subclávia e axilar',
      tipo: 'arteria',
      latim: 'Arteria subclavia et arteria axillaris',
      origem: 'Subclávia direita: tronco braquiocefálico. Subclávia esquerda: arco da aorta. A axilar é a continuação da subclávia a partir da borda lateral da primeira costela',
      trajeto: 'A subclávia faz um arco sobre a primeira costela, atrás do escaleno anterior e junto aos troncos do plexo braquial. Na borda lateral dessa costela, sob a clavícula, passa a se chamar axilar. A axilar cruza a axila por trás do peitoral menor, cercada pelos fascículos do plexo, e vira artéria braquial na borda inferior do redondo maior.',
      supre: 'A subclávia manda ramos para o encéfalo (artéria vertebral), a parede anterior do tórax (torácica interna), a tireoide e músculos do pescoço e da escápula. A axilar irriga os músculos do ombro, da axila e da parede lateral do tórax: peitorais, serrátil anterior, deltoide, subescapular e latíssimo do dorso.',
      relevancia: 'Divide com o plexo braquial as mesmas passagens estreitas: entre os escalenos, entre a clavícula e a primeira costela e sob o peitoral menor. O pulso da subclávia se sente na fossa acima da clavícula, pressionando para baixo contra a primeira costela. O da axilar, no fundo da axila, contra o úmero.',
      estruturas: ['escalenos', 'romboides', 'supraespinal', 'infraespinal', 'peitoral-maior', 'peitoral-menor', 'serratil-anterior', 'deltoide', 'subescapular', 'redondo-menor', 'redondo-maior', 'latissimo-do-dorso']
    },
    {
      id: 'arteria-braquial',
      nome: 'Artéria braquial',
      tipo: 'arteria',
      latim: 'Arteria brachialis',
      origem: 'Continuação da artéria axilar, a partir da borda inferior do redondo maior',
      trajeto: 'Desce pela face medial do braço, no sulco entre o bíceps e o tríceps, acompanhada pelo nervo mediano. Passa para a frente do cotovelo, medialmente ao tendão do bíceps e por baixo da aponeurose bicipital, e se divide em artérias radial e ulnar na altura do colo do rádio.',
      supre: 'Irriga os músculos do braço. Ramos diretos vão para o bíceps braquial, o braquial e o coracobraquial. A artéria profunda do braço (braquial profunda), que acompanha o nervo radial, vai para o tríceps. Dá também a artéria nutrícia do úmero e os ramos que formam a rede arterial em volta do cotovelo.',
      relevancia: 'É a artéria usada para medir a pressão: o manguito do aparelho a comprime contra o úmero e o estetoscópio fica na dobra do cotovelo, medialmente ao tendão do bíceps. O pulso braquial se sente nesse mesmo ponto ou na face medial do braço, no sulco entre o bíceps e o tríceps.',
      estruturas: ['biceps-braquial', 'braquial', 'triceps-braquial']
    },
    {
      id: 'arterias-radial-e-ulnar',
      nome: 'Artérias radial e ulnar',
      tipo: 'arteria',
      latim: 'Arteria radialis et arteria ulnaris',
      origem: 'Ramos terminais da artéria braquial, na fossa cubital, na altura do colo do rádio',
      trajeto: 'A radial desce pelo lado do polegar, sob o braquiorradial, fica superficial no punho, sobre o rádio, lateralmente ao tendão do flexor radial do carpo, cruza a tabaqueira anatômica e volta à palma entre o primeiro e o segundo metacarpais. A ulnar desce pelo lado do dedo mínimo, sob o flexor ulnar do carpo e junto ao nervo ulnar, e entra na mão ao lado do pisiforme, por fora do túnel do carpo.',
      supre: 'Irrigam os músculos do antebraço e a mão. A ulnar dá as artérias interósseas, que suprem os flexores profundos e os extensores. Na palma, as duas se unem em dois arcos: o superficial, formado principalmente pela ulnar, e o profundo, principalmente pela radial. Dos arcos saem as artérias dos dedos.',
      relevancia: 'O pulso radial, o mais usado para contar os batimentos, se sente no punho, sobre o rádio, entre o tendão do flexor radial do carpo e a borda do lado do polegar. Use o indicador e o dedo médio, não o polegar, que tem pulso próprio. Como os arcos da palma se comunicam, a mão costuma receber sangue por duas vias.',
      estruturas: ['braquiorradial', 'pronador-redondo', 'flexores-do-antebraco', 'extensores-do-antebraco', 'musculos-tenares', 'musculos-hipotenares']
    },

    /* ---------- Artérias do membro inferior ---------- */
    {
      id: 'arteria-femoral',
      nome: 'Artérias ilíaca externa e femoral',
      tipo: 'arteria',
      latim: 'Arteria iliaca externa et arteria femoralis',
      origem: 'A ilíaca externa nasce da artéria ilíaca comum, à frente da articulação sacroilíaca. A femoral é a continuação dela a partir do ligamento inguinal',
      trajeto: 'A ilíaca externa acompanha a borda medial do psoas maior até o ligamento inguinal. Passa por baixo dele a meio caminho entre a espinha ilíaca anterossuperior e a sínfise púbica e vira femoral. A femoral desce pelo trígono femoral, segue no canal dos adutores, sob o sartório, e atravessa o hiato dos adutores, no adutor magno, onde passa a se chamar poplítea.',
      supre: 'É a principal via de sangue do membro inferior. Pela artéria profunda da coxa (femoral profunda), seu maior ramo, irriga quase toda a coxa: quadríceps, adutores e, pelos ramos perfurantes, os isquiotibiais. A ilíaca externa dá ainda a artéria epigástrica inferior, que sobe por trás do reto do abdome.',
      relevancia: 'O pulso femoral se sente na dobra da virilha, logo abaixo do ligamento inguinal, a meio caminho entre a espinha ilíaca anterossuperior e a sínfise púbica. Ali a artéria é superficial, com a veia do lado de dentro e o nervo do lado de fora. Por isso a virilha é uma região para poupar de pressão forte com rolo ou bolinha.',
      estruturas: ['sartorio', 'reto-femoral', 'vasto-lateral', 'vasto-medial', 'vasto-intermedio', 'pectineo', 'adutor-longo', 'adutor-curto', 'adutor-magno', 'gracil', 'biceps-femoral', 'semitendineo', 'semimembranaceo', 'reto-do-abdome']
    },
    {
      id: 'arteria-poplitea',
      nome: 'Artéria poplítea',
      tipo: 'arteria',
      latim: 'Arteria poplitea',
      origem: 'Continuação da artéria femoral, a partir do hiato dos adutores (abertura no adutor magno)',
      trajeto: 'Desce pelo fundo da fossa poplítea, encostada no fêmur, na cápsula do joelho e no músculo poplíteo. É a estrutura mais profunda da fossa: a veia poplítea e o nervo tibial ficam por cima dela. Termina na borda inferior do músculo poplíteo, onde se divide em artérias tibial anterior e tibial posterior.',
      supre: 'Dá cinco artérias do joelho (geniculares), que formam uma rede em volta da articulação e irrigam a cápsula, os ligamentos e a patela. Seus ramos musculares vão para a parte de baixo dos isquiotibiais e, pelas artérias surais, para o gastrocnêmio, o sóleo e o plantar.',
      relevancia: 'O pulso poplíteo é o mais difícil de achar entre os pulsos dos membros, porque a artéria é funda. Sente-se com o joelho um pouco dobrado e a musculatura relaxada, afundando os dedos no meio da fossa. Por ali passam também a veia e os nervos: a parte de trás do joelho é uma região para poupar de pressão forte com rolo ou bolinha.',
      estruturas: ['gastrocnemio', 'soleo', 'popliteo', 'biceps-femoral', 'semitendineo', 'semimembranaceo']
    },
    {
      id: 'arterias-tibiais',
      nome: 'Artérias tibiais anterior e posterior',
      tipo: 'arteria',
      latim: 'Arteria tibialis anterior et arteria tibialis posterior',
      origem: 'Ramos terminais da artéria poplítea, na borda inferior do músculo poplíteo',
      trajeto: 'A tibial anterior passa por uma abertura no alto da membrana interóssea, desce pela frente da perna com o nervo fibular profundo e, à frente do tornozelo, vira artéria dorsal do pé. A tibial posterior desce pela parte profunda da panturrilha com o nervo tibial, dá a artéria fibular e passa atrás do maléolo medial, onde se divide em artérias plantares medial e lateral.',
      supre: 'A tibial anterior irriga o compartimento anterior da perna (tibial anterior e extensores longos) e o dorso do pé. A tibial posterior irriga o compartimento posterior e a planta do pé. Seu ramo, a artéria fibular, irriga a parte lateral e profunda da panturrilha e manda ramos para os fibulares.',
      relevancia: 'Dois pulsos mostram essas artérias no pé. O da artéria dorsal do pé (pulso pedioso) se sente no dorso, logo ao lado do tendão do extensor longo do hálux, do lado dos outros dedos. O tibial posterior se sente entre o maléolo medial e o tendão do calcâneo. O pedioso pode faltar em pessoas saudáveis, por variação anatômica.',
      estruturas: ['tibial-anterior', 'extensores-longos-dos-dedos', 'fibulares', 'soleo', 'tibial-posterior', 'flexores-longos-dos-dedos', 'tendao-calcaneo', 'intrinsecos-do-pe']
    }
  ]);
})(window.CinesiAtlas);
