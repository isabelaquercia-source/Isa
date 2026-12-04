/* CinesiAtlas · fichas de estruturas: perna e pé.
   Ordem igual à do registro (js/data/registry.js). Os campos tipo, regiao, camada, vistas e cadeias
   são derivados do registro em CA.data.finalize(); não aparecem aqui. */
(function (CA) {
  'use strict';
  CA.data.add('estruturas', [
    {
      id: 'tibial-anterior',
      nome: 'Tibial anterior',
      latim: 'Musculus tibialis anterior',
      grupo: 'Compartimento anterior da perna (dorsiflexores)',
      onde: 'Na frente da perna, logo ao lado de fora da canela (margem anterior da tíbia). O tendão cruza a frente do tornozelo até a borda interna do pé.',
      origem: [
        'Côndilo lateral da tíbia',
        'Metade superior a dois terços superiores da face lateral da tíbia',
        'Membrana interóssea e fáscia da perna'
      ],
      insercao: [
        'Faces medial e plantar do cuneiforme medial',
        'Base do primeiro metatarsal'
      ],
      acoes: [
        'Dorsiflexão do tornozelo (é o dorsiflexor mais forte)',
        'Inversão do pé',
        'Freia a descida da ponta do pé logo depois que o calcanhar toca o chão (contração excêntrica)',
        'Ajuda a sustentar o arco longitudinal medial',
        'Com o pé fixo no chão, puxa a tíbia para a frente sobre o pé, como na descida do agachamento'
      ],
      inervacao: { nervo: 'Nervo fibular profundo', raizes: 'L4–L5' },
      articulacoes: ['tornozelo', 'pe'],
      funcaoSimples: 'Levanta a ponta do pé e vira a planta um pouco para dentro. Na caminhada, tira os dedos do chão e amortece a descida do pé depois que o calcanhar apoia.',
      relevancia: 'É o principal músculo que levanta a ponta do pé. Quando falta força nele, o pé bate no chão depois do apoio do calcanhar e os dedos arrastam no passo. Trabalha freando, e não só levantando: por isso costuma aparecer em queixas na frente da canela em quem aumenta de repente a caminhada, a corrida ou as descidas. A força dele é usada em exames como referência da raiz L4.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma ficar fraco e pouco usado em quem passa muito tempo sentado ou usa salto com frequência, enquanto a panturrilha encurta. Não é regra: andar alguns metros só sobre os calcanhares ajuda a confirmar.',
      sinais: [
        'Ponta do pé arrasta ou tropeça com facilidade no passo',
        'Pé bate no chão com barulho logo depois do apoio do calcanhar',
        'Dificuldade para andar sobre os calcanhares com a ponta dos pés alta',
        'Ao puxar a ponta do pé para cima, os dedos sobem muito antes de o tornozelo dobrar'
      ],
      emCasa: {
        soltar: 'Sentada, role uma bolinha ou o rolo na parte carnuda ao lado de fora da canela, nunca sobre o osso. 30 a 60 s por lado.',
        alongar: 'Ajoelhada sobre uma toalha, peito dos pés no chão, sente devagar em direção aos calcanhares. Se incomodar o joelho, faça em pé: apoie o dorso dos dedos no chão atrás do corpo e leve o tornozelo à frente. 30 a 60 s.',
        ativar: 'Sentada, calcanhares no chão: levante a ponta dos pés o máximo que der, sem deixar os dedos subirem primeiro. Segure 2 s e desça devagar. 10 a 15 repetições lentas.',
        fortalecer: 'Em pé, costas e quadril apoiados na parede e pés um passo à frente: levante a ponta dos pés e desça em 3 s, perto da falha. Outra opção: elástico preso num móvel firme, puxando o dorso do pé contra a resistência.'
      },
      sinergistas: ['extensores-longos-dos-dedos', 'tibial-posterior'],
      antagonistas: ['gastrocnemio', 'soleo', 'fibulares', 'flexores-longos-dos-dedos'],
      curiosidade: 'O tendão dele e o do fibular longo chegam ao mesmo ponto do pé por lados opostos (cuneiforme medial e primeiro metatarsal). Juntos formam uma espécie de estribo por baixo do arco.'
    },
    {
      id: 'extensores-longos-dos-dedos',
      nome: 'Extensores longos dos dedos e do hálux',
      latim: 'Musculus extensor digitorum longus; Musculus extensor hallucis longus',
      grupo: 'Compartimento anterior da perna (extensores dos dedos)',
      onde: 'Na frente da perna, por fora do tibial anterior. São dois: o extensor longo dos dedos, mais lateral, e o extensor longo do hálux, mais fundo, entre ele e o tibial anterior.',
      origem: [
        'Extensor longo dos dedos: côndilo lateral da tíbia, três quartos superiores da face medial da fíbula (a faixa estreita voltada para a frente) e membrana interóssea',
        'Extensor longo do hálux: parte média da face medial da fíbula e membrana interóssea',
        'Fibular terceiro (parte inferior do extensor longo dos dedos, ausente em algumas pessoas): terço inferior da face medial da fíbula e membrana interóssea'
      ],
      insercao: [
        'Extensor longo dos dedos: falanges média e distal do segundo ao quinto dedo, pela expansão extensora (aponeurose dorsal)',
        'Extensor longo do hálux: face dorsal da base da falange distal do hálux',
        'Fibular terceiro: dorso da base do quinto metatarsal'
      ],
      acoes: [
        'Extensão do segundo ao quinto dedo (extensor longo dos dedos)',
        'Extensão do hálux (extensor longo do hálux)',
        'Dorsiflexão do tornozelo, ajudando o tibial anterior',
        'Eversão do pé pelo extensor longo dos dedos e pelo fibular terceiro',
        'Inversão fraca pelo extensor longo do hálux',
        'Na caminhada, mantêm os dedos longe do chão enquanto a perna vai para a frente'
      ],
      inervacao: { nervo: 'Nervo fibular profundo', raizes: 'L5–S1' },
      articulacoes: ['tornozelo', 'pe'],
      funcaoSimples: 'Levantam os dedos e ajudam a levantar a ponta do pé. Na caminhada, impedem que os dedos raspem no chão quando a perna vai para a frente.',
      relevancia: 'Os tendões deles são os cordões que aparecem no dorso do pé quando você levanta os dedos. Quando o tibial anterior está fraco, costumam assumir a dorsiflexão, e os dedos sobem demais a cada passo. A força de levantar o hálux é usada em exames como referência da raiz L5. Calçado apertado no peito do pé pode irritar esses tendões, que ficam logo abaixo da pele.',
      tendencia: 'variavel',
      tendenciaTexto: 'Não há padrão fixo. Em quem tem o tibial anterior fraco ou a panturrilha encurtada, costumam trabalhar demais, e os tendões ficam saltados no dorso do pé. Observar os dedos durante a dorsiflexão ajuda a confirmar.',
      sinais: [
        'Ao puxar a ponta do pé para cima, os dedos sobem muito antes de o tornozelo dobrar',
        'Tendões saltados no dorso do pé mesmo em pé parada',
        'Dedos erguidos ou em garra dentro do calçado',
        'Dedos raspam no chão ao caminhar, quando estão fracos'
      ],
      emCasa: {
        soltar: 'Sentada, role uma bolinha na parte carnuda da frente da perna, por fora da canela, sem pressionar o osso. 30 a 60 s por lado.',
        alongar: 'Sentada, cruze a perna, segure os dedos e dobre-os para baixo enquanto aponta o pé. 30 a 60 s por lado.',
        ativar: 'Sentada, pé inteiro no chão: levante só o hálux mantendo os outros dedos apoiados. Depois faça o inverso. 10 a 15 repetições lentas de cada.',
        fortalecer: 'Elástico em volta dos dedos, preso sob o outro pé ou num móvel firme: levante os dedos e a ponta do pé contra a resistência e volte em 3 s, perto da falha.'
      },
      sinergistas: ['tibial-anterior', 'fibulares'],
      antagonistas: ['flexores-longos-dos-dedos', 'gastrocnemio', 'soleo', 'tibial-posterior'],
      curiosidade: 'O fibular terceiro é uma tira do extensor longo dos dedos que termina no quinto metatarsal. Apesar do nome, fica no compartimento anterior, e nem todo mundo tem.'
    },
    {
      id: 'fibulares',
      nome: 'Fibulares longo e curto',
      latim: 'Musculus fibularis longus; Musculus fibularis brevis',
      grupo: 'Compartimento lateral da perna (eversores)',
      onde: 'Na face de fora da perna, sobre a fíbula. Os dois tendões passam por trás do maléolo lateral: o curto termina na borda de fora do pé, o longo cruza a planta até o lado de dentro.',
      origem: [
        'Fibular longo: cabeça da fíbula e dois terços superiores da face lateral da fíbula',
        'Fibular curto: dois terços inferiores da face lateral da fíbula',
        'Os dois também nascem dos septos intermusculares da perna'
      ],
      insercao: [
        'Fibular longo: cruza a planta pelo sulco do cuboide e termina, pelo lado plantar, na base do primeiro metatarsal e no cuneiforme medial',
        'Fibular curto: tuberosidade da base do quinto metatarsal'
      ],
      acoes: [
        'Eversão do pé (são os principais eversores)',
        'Flexão plantar do tornozelo, fraca',
        'Fibular longo: abaixa o primeiro metatarsal e mantém a base do hálux firme no chão no impulso',
        'Fibular longo: ajuda a sustentar os arcos transverso e longitudinal lateral do pé',
        'Freiam a inversão brusca: ajudam a proteger contra a entorse em que a planta do pé vira para dentro',
        'No apoio numa perna só, pressionam a borda interna do pé contra o chão e evitam que a perna caia para dentro'
      ],
      inervacao: { nervo: 'Nervo fibular superficial', raizes: 'L5–S2' },
      articulacoes: ['tornozelo', 'pe'],
      funcaoSimples: 'Viram a planta do pé para fora e ajudam a apontar o pé. Ajudam a proteger o tornozelo da torção em que a planta vira para dentro e mantêm a base do dedão firme no chão no impulso.',
      relevancia: 'São a principal proteção muscular contra a entorse mais comum do tornozelo, a que vira a planta do pé para dentro. Depois de uma entorse, costumam ficar mais fracos e lentos para reagir, e o equilíbrio numa perna só piora. O fibular curto se prende na base do quinto metatarsal, ponto que costuma doer depois de uma torção forte. O fibular longo cruza a planta e controla o apoio da base do hálux.',
      tendencia: 'variavel',
      tendenciaTexto: 'Depende do pé. Em quem pisa para dentro, com o pé achatado e virado para fora, costumam ficar tensos. Em quem já torceu o tornozelo, costumam estar fracos e lentos para reagir. O apoio numa perna só e a força de virar o pé para fora contra a mão ajudam a diferenciar.',
      sinais: [
        'No apoio numa perna só, o peso foge para a borda de fora do pé e o tornozelo ameaça torcer',
        'Na ponta dos pés, o peso foge para os dedos menores e o tornozelo abre para fora',
        'Base do hálux perde contato com o chão no impulso',
        'Pés virados para fora e achatados no agachamento, quando estão tensos'
      ],
      emCasa: {
        soltar: 'Deitada de lado, rolo ou bolinha na parte carnuda da face de fora da perna, entre o joelho e o tornozelo. Não pressione logo abaixo da cabeça da fíbula, onde o nervo fibular comum passa rente ao osso, nem sobre o maléolo. 30 a 60 s por lado.',
        alongar: 'Sentada, cruze a perna, segure o pé e vire a planta para dentro, na direção do teto. 30 a 60 s por lado, sem forçar o tornozelo.',
        ativar: 'Sentada, elástico em volta dos dois pés perto dos dedos, calcanhares no chão: vire a planta de um pé para fora sem girar o joelho. Segure 2 s e volte devagar. 10 a 15 repetições lentas.',
        fortalecer: 'Elevação de calcanhar no degrau apertando a base do hálux contra o degrau, sem deixar o tornozelo abrir para fora. Desça em 3 s, perto da falha. Evolua para uma perna só.'
      },
      sinergistas: ['extensores-longos-dos-dedos', 'gastrocnemio', 'soleo'],
      antagonistas: ['tibial-anterior', 'tibial-posterior', 'flexores-longos-dos-dedos'],
      curiosidade: 'O tendão do fibular longo muda de direção duas vezes: atrás do maléolo lateral e no cuboide. Nesse segundo ponto, parte das pessoas tem um pequeno osso sesamoide dentro do tendão, chamado os peroneum.'
    },
    {
      id: 'gastrocnemio',
      nome: 'Gastrocnêmio',
      latim: 'Musculus gastrocnemius',
      grupo: 'Tríceps sural (panturrilha)',
      onde: 'Na parte de trás da perna. É a camada mais superficial da panturrilha, com duas cabeças que formam o volume visível logo abaixo do joelho.',
      origem: [
        'Cabeça medial: face poplítea do fêmur, logo acima do côndilo medial',
        'Cabeça lateral: face lateral do côndilo lateral do fêmur',
        'As duas cabeças também se prendem à cápsula posterior do joelho'
      ],
      insercao: ['Túber do calcâneo, pelo tendão do calcâneo (de Aquiles), junto com o sóleo'],
      acoes: [
        'Flexão plantar do tornozelo, mais forte com o joelho estendido',
        'Flexão do joelho, como auxiliar',
        'Impulso na caminhada rápida, na corrida e no salto',
        'Com o pé no chão, freia o avanço da tíbia sobre o pé',
        'Com o sóleo, vira o calcanhar um pouco para dentro (inversão) no fim do impulso'
      ],
      inervacao: { nervo: 'Nervo tibial', raizes: 'S1–S2' },
      articulacoes: ['joelho', 'tornozelo'],
      funcaoSimples: 'Aponta o pé para baixo e ajuda a dobrar o joelho. Dá o impulso para andar depressa, correr, saltar e ficar na ponta dos pés.',
      relevancia: 'Cruza o joelho e o tornozelo, por isso só alonga por completo com o joelho estendido. Comparar a dorsiflexão com o joelho reto e dobrado ajuda a separar o gastrocnêmio do sóleo. Encurtado, limita a dorsiflexão, sobretudo com o joelho estendido: o calcanhar sobe cedo no passo, ou o pé gira para fora e achata para compensar. No fundo do agachamento, com o joelho dobrado, pesa mais o sóleo. A cabeça medial é o local típico da distensão em arrancadas.',
      tendencia: 'prender',
      tendenciaTexto: 'Costuma prender em quem passa muito tempo sentado ou usa salto com frequência. Preso não quer dizer forte: é comum estar encurtado e fraco ao mesmo tempo. Se a dorsiflexão é curta com o joelho estendido e melhora com o joelho dobrado, o limite costuma ser dele.',
      sinais: [
        'Calcanhar sobe cedo no passo, com o joelho ainda estendido, antes de o corpo passar à frente do pé',
        'Pés giram para fora e o arco achata ao caminhar',
        'No alongamento na parede com o joelho estendido, o calcanhar de trás descola cedo',
        'Dorsiflexão menor com o joelho estendido do que com o joelho dobrado'
      ],
      emCasa: {
        soltar: 'Sentada no chão, panturrilha sobre o rolo, a outra perna cruzada por cima para dar peso. Role devagar do tornozelo até abaixo do joelho, sem pressionar a dobra de trás do joelho. 30 a 60 s por lado.',
        alongar: 'Mãos na parede, uma perna atrás com o joelho estendido, calcanhar no chão e pé apontando para a frente. Leve o quadril à frente. 30 a 60 s por lado.',
        ativar: 'Em pé, com apoio na parede: suba na ponta dos pés com os joelhos estendidos, segure 2 s no alto e desça devagar. 10 a 15 repetições lentas.',
        fortalecer: 'Elevação de calcanhar no degrau com o joelho estendido, numa perna só quando der, com mochila com peso. Desça em 3 s até o calcanhar passar abaixo do degrau, perto da falha.'
      },
      sinergistas: ['soleo', 'tibial-posterior', 'flexores-longos-dos-dedos', 'fibulares', 'biceps-femoral'],
      antagonistas: ['tibial-anterior', 'extensores-longos-dos-dedos'],
      curiosidade: 'O nome vem do grego e quer dizer "ventre da perna". Em parte das pessoas existe um pequeno osso sesamoide, a fabela, dentro do tendão da cabeça lateral.'
    },
    {
      id: 'soleo',
      nome: 'Sóleo',
      latim: 'Musculus soleus',
      grupo: 'Tríceps sural (panturrilha)',
      onde: 'Na parte de trás da perna, por baixo do gastrocnêmio. É largo e achatado, e aparece nas laterais da panturrilha, mais perto do tornozelo.',
      origem: [
        'Face posterior da cabeça da fíbula e do terço superior do corpo da fíbula',
        'Linha do músculo sóleo e terço médio da margem medial da tíbia',
        'Arco tendíneo do músculo sóleo, estendido entre a tíbia e a fíbula'
      ],
      insercao: ['Túber do calcâneo, pelo tendão do calcâneo (de Aquiles), junto com o gastrocnêmio'],
      acoes: [
        'Flexão plantar do tornozelo, em qualquer posição do joelho',
        'Em pé, impede que a tíbia caia para a frente sobre o pé (músculo postural)',
        'Freia o avanço da tíbia na fase de apoio da caminhada e da corrida',
        'Ao contrair, comprime as veias profundas da perna e ajuda o sangue a voltar (bomba da panturrilha)'
      ],
      inervacao: { nervo: 'Nervo tibial', raizes: 'S1–S2' },
      articulacoes: ['tornozelo'],
      funcaoSimples: 'Aponta o pé para baixo e segura a perna na vertical quando você está em pé. Trabalha o tempo todo na postura, na caminhada e na corrida.',
      relevancia: 'Não cruza o joelho. Com o joelho dobrado, o gastrocnêmio perde tensão e o sóleo faz quase toda a flexão plantar. É resistente à fadiga, com predomínio de fibras lentas, e na corrida é o músculo da panturrilha que mais produz força. Encurtado, limita a dorsiflexão mesmo com o joelho dobrado, como no fundo do agachamento.',
      tendencia: 'prender',
      tendenciaTexto: 'Costuma prender em quem passa muito tempo sentado ou usa salto com frequência, junto com o gastrocnêmio. Se a dorsiflexão continua curta com o joelho dobrado, o limite costuma estar nele ou na própria articulação. O teste do joelho na parede ajuda a confirmar.',
      sinais: [
        'Calcanhar sobe no fundo do agachamento',
        'No teste do joelho na parede, com o dedão a 10 cm dela, o joelho não encosta sem o calcanhar descolar do chão',
        'Pé gira para fora e o arco achata para ganhar amplitude',
        'Em pé, joelhos empurrados para trás (hiperextensão) quando o tornozelo dobra pouco'
      ],
      emCasa: {
        soltar: 'Sentada no chão, rolo ou bolinha na metade de baixo da panturrilha, mais para os lados. Dobre e estique o tornozelo devagar sobre o ponto. 30 a 60 s por lado.',
        alongar: 'Mãos na parede, perna de trás com o joelho dobrado e o calcanhar no chão. Leve o joelho à frente, na direção do segundo dedo. 30 a 60 s por lado.',
        ativar: 'Sentada na cadeira, pés no chão e um galão ou mochila sobre os joelhos: suba os calcanhares, segure 2 s e desça devagar. 10 a 15 repetições lentas.',
        fortalecer: 'Elevação de calcanhar com os joelhos dobrados: sentada com mochila pesada sobre as coxas, ou em pé no degrau com apoio na parede. Desça em 3 s, perto da falha.'
      },
      sinergistas: ['gastrocnemio', 'tibial-posterior', 'flexores-longos-dos-dedos', 'fibulares'],
      antagonistas: ['tibial-anterior', 'extensores-longos-dos-dedos'],
      curiosidade: 'O nome vem do latim solea, que quer dizer sandália e também o peixe linguado, pela forma achatada. Pela ajuda no retorno do sangue, a panturrilha é chamada de coração periférico.'
    },
    {
      id: 'popliteo',
      nome: 'Poplíteo',
      latim: 'Musculus popliteus',
      grupo: 'Compartimento posterior profundo da perna (joelho)',
      onde: 'No fundo da parte de trás do joelho. É pequeno e triangular, e cruza em diagonal do lado de fora do fêmur até a parte de trás da tíbia.',
      origem: [
        'Face lateral do côndilo lateral do fêmur, por um tendão que passa por dentro da cápsula do joelho',
        'Fibras ligadas ao menisco lateral e à cabeça da fíbula (ligamento popliteofibular)'
      ],
      insercao: ['Face posterior da tíbia, acima da linha do músculo sóleo'],
      acoes: [
        'Com o pé livre, rotação medial da tíbia sobre o fêmur',
        'Com o pé no chão, rotação lateral do fêmur sobre a tíbia: destrava o joelho estendido no início da flexão',
        'Flexão do joelho, fraca',
        'Puxa o menisco lateral para trás durante a flexão',
        'Estabiliza o canto posterolateral do joelho, sobretudo em descidas e no agachamento'
      ],
      inervacao: { nervo: 'Nervo tibial', raizes: 'L4–S1' },
      articulacoes: ['joelho'],
      funcaoSimples: 'Destrava o joelho. Quando o joelho está todo esticado, ele gira um pouco a tíbia e o fêmur um sobre o outro para a flexão começar.',
      relevancia: 'No fim da extensão, o joelho trava com uma pequena rotação (mecanismo de parafuso). O poplíteo desfaz essa rotação e libera a flexão. Também segura o canto posterolateral do joelho e ajuda o ligamento cruzado posterior a impedir que o fêmur escorregue para a frente sobre a tíbia, como ao descer ladeira ou escada. Costuma aparecer em queixas na parte de trás e de fora do joelho em quem corre muito em descida.',
      tendencia: 'variavel',
      tendenciaTexto: 'Não há padrão fixo. Pode ficar sobrecarregado em quem trava os joelhos em hiperextensão ao ficar em pé ou faz muita descida. Não existe teste caseiro confiável para ele: observe se o joelho destrava suave quando começa a dobrar.',
      sinais: [
        'Joelhos travados em hiperextensão ao ficar em pé',
        'Joelho que gira ou parece instável ao descer escada ou ladeira',
        'Início do agachamento duro, como se o joelho custasse a destravar'
      ],
      emCasa: {
        soltar: null, // fica no fundo da fossa poplítea, sob o nervo tibial e os vasos poplíteos: não se pressiona ali
        alongar: null, // não há alongamento que o isole
        ativar: 'Sentada na cadeira, joelho a 90 graus e calcanhar no chão: gire a ponta do pé para dentro levando a canela junto, com a coxa parada, e volte. 10 a 15 repetições lentas.',
        fortalecer: 'A mesma rotação da canela para dentro, com elástico preso num móvel firme e passado pela ponta do pé. Acrescente descidas de degrau lentas, de 3 s, com o joelho alinhado sobre o pé, perto da falha.'
      },
      sinergistas: ['semitendineo', 'semimembranaceo', 'gracil', 'sartorio'],
      antagonistas: ['biceps-femoral'],
      curiosidade: 'O tendão dele nasce dentro da cápsula do joelho e passa entre o menisco lateral e o ligamento colateral fibular. Poucos tendões do corpo correm por dentro de uma cápsula articular.'
    },
    {
      id: 'tibial-posterior',
      nome: 'Tibial posterior',
      latim: 'Musculus tibialis posterior',
      grupo: 'Compartimento posterior profundo da perna',
      onde: 'É o músculo mais profundo da parte de trás da perna, entre a tíbia e a fíbula. O tendão passa por trás do maléolo medial e se abre em leque na planta do pé.',
      origem: [
        'Membrana interóssea',
        'Face posterior da tíbia, abaixo da linha do músculo sóleo',
        'Face posterior da fíbula, nos dois terços superiores'
      ],
      insercao: [
        'Tuberosidade do navicular (inserção principal)',
        'Expansões para os três cuneiformes, o cuboide e as bases do segundo, terceiro e quarto metatarsais',
        'Uma tira chega ao sustentáculo do tálus, no calcâneo'
      ],
      acoes: [
        'Inversão do pé (é o inversor mais forte)',
        'Flexão plantar do tornozelo, como auxiliar',
        'Sustenta o arco longitudinal medial de forma ativa',
        'Freia a pronação do pé logo depois do apoio do calcanhar (contração excêntrica)',
        'No impulso, vira o calcanhar para dentro e trava os ossos do meio do pé, deixando o pé rígido'
      ],
      inervacao: { nervo: 'Nervo tibial', raizes: 'L4–L5' },
      articulacoes: ['tornozelo', 'pe'],
      funcaoSimples: 'Vira a planta do pé para dentro e segura o arco do pé. A cada passo, controla o quanto o pé desaba para dentro e depois o deixa firme para o impulso.',
      relevancia: 'É o principal sustentador ativo do arco medial. Quando sustenta pouco, o arco desaba, o tornozelo cai para dentro (calcanhar em valgo) e o joelho tende a acompanhar. O tendão faz uma curva fechada atrás do maléolo medial e é a estrutura mais ligada ao pé plano que surge na vida adulta. Também costuma aparecer em queixas na borda interna da canela em quem corre ou caminha muito.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costuma ficar fraco e sobrecarregado em quem tem o arco baixo e passa o dia sentado e calçado. Não é regra. Subir na ponta de um pé só ajuda a confirmar: vista de trás, a subida deve ser alta e o calcanhar deve virar um pouco para dentro.',
      sinais: [
        'Arco desaba no apoio e o osso navicular desce em direção ao chão',
        'Visto de trás, o tornozelo cai para dentro (calcanhar em valgo) e aparecem mais dedos pelo lado de fora do pé',
        'Na ponta de um pé só, o calcanhar não vira para dentro ou a subida fica baixa',
        'Joelho cai para dentro no agachamento ou no apoio numa perna só'
      ],
      emCasa: {
        soltar: 'Sentada, bolinha na parte interna da panturrilha, logo atrás da borda da tíbia, com pressão leve. Ele é profundo: a pressão chega mais aos músculos de cima. 30 a 60 s por lado.',
        alongar: null, // costuma faltar força, não comprimento
        ativar: 'Em pé, com apoio na parede e uma bolinha presa entre os calcanhares: suba na ponta dos pés apertando a bolinha, segure 2 s e desça devagar. 10 a 15 repetições lentas.',
        fortalecer: 'Elevação de calcanhar numa perna só no degrau, deixando o calcanhar virar um pouco para dentro no alto. Desça em 3 s, perto da falha. Com elástico, vire a planta do pé para dentro e para baixo contra a resistência.'
      },
      sinergistas: ['tibial-anterior', 'flexores-longos-dos-dedos', 'soleo', 'gastrocnemio', 'intrinsecos-do-pe'],
      antagonistas: ['fibulares', 'extensores-longos-dos-dedos'],
      curiosidade: 'Na perna, o flexor longo dos dedos cruza por cima dele. Por isso, atrás do maléolo medial, o tendão do tibial posterior é o que fica mais à frente, colado ao osso.'
    },
    {
      id: 'flexores-longos-dos-dedos',
      nome: 'Flexores longos dos dedos e do hálux',
      latim: 'Musculus flexor digitorum longus; Musculus flexor hallucis longus',
      grupo: 'Compartimento posterior profundo da perna',
      onde: 'No fundo da parte de trás da perna: o flexor longo dos dedos do lado da tíbia, o flexor longo do hálux do lado da fíbula. Os tendões passam atrás do maléolo medial e se cruzam na planta.',
      origem: [
        'Flexor longo dos dedos: parte medial da face posterior da tíbia, abaixo da linha do músculo sóleo',
        'Flexor longo do hálux: dois terços inferiores da face posterior da fíbula e parte inferior da membrana interóssea'
      ],
      insercao: [
        'Flexor longo dos dedos: face plantar da base das falanges distais do segundo ao quinto dedo',
        'Flexor longo do hálux: face plantar da base da falange distal do hálux'
      ],
      acoes: [
        'Flexão do segundo ao quinto dedo, até a última articulação (flexor longo dos dedos)',
        'Flexão do hálux, até a última articulação (flexor longo do hálux)',
        'Flexão plantar do tornozelo e inversão do pé, como auxiliares',
        'Ajudam a sustentar o arco longitudinal medial',
        'Mantêm os dedos firmes no chão e dão o empurrão final do passo, com o hálux por último',
        'Em pé, pressionam os dedos contra o chão quando o corpo oscila para a frente'
      ],
      inervacao: { nervo: 'Nervo tibial', raizes: 'L5–S2 (alguns autores citam S2–S3)' },
      articulacoes: ['tornozelo', 'pe'],
      funcaoSimples: 'Dobram os dedos e o dedão, como ao agarrar o chão. Dão o empurrão final do passo e ajudam a segurar o arco do pé.',
      relevancia: 'O flexor longo do hálux é o mais forte dos dois e dá o último empurrão do passo. O tendão dele corre num túnel estreito atrás do tálus e sob o sustentáculo do tálus, ponto que costuma incomodar em quem trabalha muito na ponta dos pés, como bailarinas. Na planta, os dois tendões se cruzam e trocam fibras. Dedos sempre em garra costumam indicar que os flexores longos trabalham no lugar dos músculos intrínsecos do pé.',
      tendencia: 'variavel',
      tendenciaTexto: 'Não há padrão fixo. Em quem tem os músculos intrínsecos fracos ou pouco equilíbrio, costumam trabalhar demais, e os dedos agarram o chão. Em quem usa sempre calçado rígido, a força do hálux costuma ser baixa. Observe os dedos no apoio numa perna só.',
      sinais: [
        'Dedos em garra, agarrando o chão no apoio numa perna só',
        'Pontas dos dedos esbranquiçadas de tanto apertar o chão no agachamento',
        'Fim do passo sem empurrar o chão com o hálux',
        'Na ponta dos pés, os dedos enrolam em vez de ficarem longos e apoiados'
      ],
      emCasa: {
        soltar: 'Sentada, role uma bolinha na planta do pé e depois na parte interna da panturrilha, logo atrás da tíbia, com pressão leve. 30 a 60 s por região.',
        alongar: 'De frente para a parede, apoie os dedos dobrados para cima contra o rodapé, com a planta no chão, e leve o joelho à frente. 30 a 60 s por lado. O hálux deve ficar bem apoiado na parede.',
        ativar: 'Sentada, pé sobre uma toalha no chão: puxe a toalha com os dedos, dobrando-os até a ponta, e solte devagar. 10 a 15 repetições lentas.',
        fortalecer: 'Elevação de calcanhar no degrau com os dedos sobre uma toalha enrolada, empurrando o chão com o hálux no alto. Desça em 3 s, perto da falha.'
      },
      sinergistas: ['tibial-posterior', 'intrinsecos-do-pe', 'soleo', 'gastrocnemio'],
      antagonistas: ['extensores-longos-dos-dedos', 'tibial-anterior'],
      curiosidade: 'O quadrado plantar, um músculo intrínseco, se prende ao tendão do flexor longo dos dedos e corrige a direção oblíqua do puxão, para os dedos dobrarem retos.'
    },
    {
      id: 'tendao-calcaneo',
      nome: 'Tendão do calcâneo (de Aquiles)',
      latim: 'Tendo calcaneus',
      grupo: 'Tendão do tríceps sural',
      onde: 'Atrás do tornozelo. É o cordão grosso que você pega com os dedos entre a panturrilha e o calcanhar.',
      origem: [
        'Aponeurose das duas cabeças do gastrocnêmio, a partir do meio da panturrilha',
        'Aponeurose do sóleo, que se junta por baixo; as fibras musculares do sóleo descem até perto do tornozelo'
      ],
      insercao: [
        'Parte média da face posterior do calcâneo (túber do calcâneo)',
        'Uma bolsa sinovial separa o tendão da parte de cima do calcâneo e reduz o atrito'
      ],
      acoes: [
        'Transmite a força do gastrocnêmio e do sóleo ao calcâneo, para a flexão plantar',
        'Armazena energia elástica quando é esticado e a devolve no impulso, como uma mola',
        'Suporta cargas de várias vezes o peso do corpo na corrida e no salto',
        'Com a panturrilha, controla o avanço da tíbia sobre o pé no apoio'
      ],
      inervacao: null,
      articulacoes: ['tornozelo'],
      funcaoSimples: 'Liga a panturrilha ao calcanhar. Passa a força dos músculos para o pé e funciona como mola na caminhada, na corrida e no salto.',
      relevancia: 'É o tendão mais espesso e forte do corpo. As fibras giram cerca de 90 graus no trajeto, o que contribui para o efeito de mola. A faixa entre 2 e 6 cm acima do calcâneo é descrita como a de irrigação mais pobre, e é onde costumam aparecer dor e espessamento em quem aumenta a carga depressa. Tendão se adapta devagar, ao longo de meses, e o estímulo que o fortalece é carga lenta, aumentada aos poucos.',
      tendencia: 'variavel',
      tendenciaTexto: 'O tendão em si quase não muda de comprimento: quem prende é a panturrilha. Em quem fica muito sentado e treina pouco, ele costuma estar menos preparado para carga súbita, como voltar a correr ou saltar de uma vez.',
      sinais: [
        'Calcanhar sobe cedo no agachamento, quando a panturrilha está encurtada',
        'Pouca mola em saltitos: o calcanhar bate no chão a cada pulo',
        'Subida na ponta de um pé só mais baixa ou mais trêmula de um lado',
        'Visto de trás, tendão mais grosso de um lado que do outro'
      ],
      emCasa: {
        soltar: 'Não role sobre o tendão. Solte a panturrilha acima dele com rolo ou bolinha, 30 a 60 s por lado, com efeito de minutos.',
        alongar: 'Alongamento de panturrilha na parede, com o joelho estendido e depois dobrado, calcanhar no chão. 30 a 60 s cada. Quem cede é o músculo: o tendão quase não muda de comprimento.',
        ativar: 'Isometria na ponta dos pés: com apoio na parede, suba até a metade da altura e segure 20 a 40 s.',
        fortalecer: 'Elevação de calcanhar no degrau, lenta, com mochila com peso: suba, desça em 3 s até o calcanhar passar abaixo do degrau, perto da falha. Evolua para uma perna só e aumente a carga aos poucos, ao longo de semanas.'
      },
      sinergistas: ['gastrocnemio', 'soleo', 'fascia-plantar'],
      antagonistas: [],
      curiosidade: 'O nome vem de Aquiles, o herói grego vulnerável só no calcanhar. O músculo plantar, fino e ausente em parte das pessoas, tem um tendão longo que desce junto à borda medial dele.'
    },
    {
      id: 'fascia-plantar',
      nome: 'Fáscia plantar (aponeurose plantar)',
      latim: 'Aponeurosis plantaris',
      grupo: 'Fáscia da planta do pé',
      onde: 'Na planta do pé, logo abaixo da pele e da gordura. É uma faixa fibrosa grossa que vai do calcanhar até a base dos dedos.',
      origem: [
        'Processo medial do túber do calcâneo (parte central, a mais espessa)',
        'As partes medial e lateral, mais finas, cobrem os músculos do hálux e do dedo mínimo'
      ],
      insercao: [
        'Na frente, divide-se em cinco tiras, uma para cada dedo',
        'Cada tira se prende à bainha dos tendões flexores e à placa plantar da articulação metatarsofalângica, e por elas à base da falange proximal',
        'Fibras superficiais se prendem à pele da parte da frente da planta'
      ],
      acoes: [
        'Sustenta o arco longitudinal do pé de forma passiva, como a corda que une as pontas de um arco',
        'Mecanismo de molinete: quando os dedos dobram para cima no impulso, ela é tensionada, o arco sobe e o pé fica rígido',
        'Absorve e devolve parte da energia do apoio',
        'Protege vasos, nervos e músculos da planta',
        'Dá origem a parte dos músculos intrínsecos, como o flexor curto dos dedos'
      ],
      inervacao: null,
      articulacoes: ['pe'],
      funcaoSimples: 'Segura o arco do pé por baixo, como uma corda esticada entre o calcanhar e os dedos. Deixa o pé firme na hora de empurrar o chão.',
      relevancia: 'É a principal estrutura passiva de sustentação do arco. O ponto em que se prende ao calcâneo, na parte interna do calcanhar, é o local típico da dor da fasciopatia plantar (a "fascite"), que costuma ser pior nos primeiros passos da manhã. A carga sobre ela aumenta quando a panturrilha está encurtada ou quando os músculos do pé sustentam pouco o arco. É um tecido muito rígido: rolo e bolinha mudam a sensibilidade por alguns minutos, não o comprimento dela.',
      tendencia: 'variavel',
      tendenciaTexto: 'Não prende nem enfraquece como um músculo. A carga sobre ela costuma aumentar em quem tem a panturrilha encurtada, pouca dorsiflexão e pés pouco usados. O teste do joelho na parede e o levantar do hálux com o pé apoiado ajudam a observar esses fatores.',
      sinais: [
        'Com o pé apoiado, o arco não sobe quando o hálux é levantado (molinete pouco eficiente)',
        'Arco desaba no apoio e não se refaz no impulso',
        'Hálux dobra pouco para cima no fim do passo, e o pé gira para fora para compensar',
        'Calcanhar sobe cedo no agachamento, por pouca dorsiflexão'
      ],
      emCasa: {
        soltar: 'Sentada, ou em pé com apoio, role uma bolinha ou garrafa sob a planta, do calcanhar à base dos dedos, com pressão tolerável. 30 a 60 s por pé. Alivia a sensação por alguns minutos; não remodela a fáscia.',
        alongar: 'Sentada, cruze a perna e puxe os dedos, principalmente o hálux, em direção à canela, até sentir a planta esticar. 30 a 60 s. Acrescente o alongamento de panturrilha na parede.',
        ativar: null,
        fortalecer: 'Elevação de calcanhar no degrau com os dedos sobre uma toalha enrolada, para que fiquem dobrados para cima. Suba, segure 2 s e desça em 3 s, perto da falha. A carga lenta, aumentada aos poucos, é o estímulo a que esse tecido se adapta.'
      },
      sinergistas: ['intrinsecos-do-pe', 'tibial-posterior', 'flexores-longos-dos-dedos', 'tendao-calcaneo'],
      antagonistas: [],
      curiosidade: 'O mecanismo de molinete foi descrito por Hicks em 1954: ao levantar o hálux com o pé no chão, o arco sobe sem que nenhum músculo precise contrair.'
    },
    {
      id: 'intrinsecos-do-pe',
      nome: 'Músculos intrínsecos do pé',
      latim: 'Musculi pedis (M. abductor hallucis, M. flexor digitorum brevis, M. quadratus plantae, Mm. lumbricales, Mm. interossei et alii)',
      grupo: 'Musculatura intrínseca do pé (4 camadas plantares e dorso)',
      onde: 'Dentro do próprio pé: começam e terminam nele. A maioria fica na planta, em quatro camadas por baixo da fáscia plantar. Dois ficam no dorso (extensores curtos).',
      origem: [
        '1ª camada (abdutor do hálux, flexor curto dos dedos, abdutor do dedo mínimo): túber do calcâneo e fáscia plantar',
        '2ª camada: quadrado plantar no calcâneo; lumbricais nos tendões do flexor longo dos dedos',
        '3ª camada (flexor curto do hálux, adutor do hálux, flexor curto do dedo mínimo): cuboide, cuneiforme lateral, bases dos metatarsais e ligamentos da planta',
        '4ª camada (interósseos plantares e dorsais): corpos dos metatarsais',
        'Dorso (extensor curto dos dedos e extensor curto do hálux): face superior do calcâneo'
      ],
      insercao: [
        'Abdutores, flexores curtos do hálux e do dedo mínimo, adutor do hálux e interósseos: base das falanges proximais',
        'Flexor curto dos dedos: falanges médias do segundo ao quinto dedo',
        'Quadrado plantar: tendão do flexor longo dos dedos',
        'Lumbricais e parte dos interósseos: expansão extensora dos dedos',
        'Flexor curto do hálux: falange proximal do hálux, pelos dois ossos sesamoides (o abdutor chega junto ao medial, o adutor ao lateral)',
        'Extensores curtos: falange proximal do hálux e tendões do extensor longo do segundo ao quarto dedo'
      ],
      acoes: [
        'Sustentam os arcos do pé de forma ativa e ajustam a rigidez do pé a cada passo',
        'Flexionam os dedos na articulação metatarsofalângica, mantendo-os longos e apoiados no chão',
        'Abrem e fecham os dedos: interósseos dorsais abduzem, plantares aduzem, em relação ao segundo dedo',
        'Estabilizam os dedos para os músculos longos agirem no impulso',
        'Fazem ajustes finos de equilíbrio, sobretudo no apoio numa perna só',
        'Extensores curtos: ajudam a estender os quatro primeiros dedos'
      ],
      inervacao: {
        nervo: 'Nervos plantar medial e plantar lateral, ramos do nervo tibial. Extensores curtos, no dorso: nervo fibular profundo',
        raizes: 'S1–S3 (plantares); L5–S1 (extensores curtos)'
      },
      articulacoes: ['pe'],
      funcaoSimples: 'Seguram o arco do pé por dentro e mantêm os dedos firmes no chão. Fazem os ajustes finos de equilíbrio a cada passo.',
      relevancia: 'São chamados de "core" do pé: músculos curtos que controlam a forma do arco enquanto os músculos longos da perna movem o pé. Quando sustentam pouco, o arco desaba mais, e a fáscia plantar e o tibial posterior recebem mais carga. Dedos em garra costumam aparecer quando os flexores longos trabalham sem o apoio dos lumbricais e dos interósseos. Costumam ganhar força e volume com treino e com mais tempo descalça.',
      tendencia: 'enfraquecer',
      tendenciaTexto: 'Costumam enfraquecer em quem passa o dia sentado e calçado, sobretudo com calçado rígido ou estreito. Não é regra. Ficar numa perna só, descalça, observando o arco e os dedos, ajuda a confirmar.',
      sinais: [
        'Arco desaba e o pé achata no apoio numa perna só',
        'Dedos em garra, agarrando o chão para equilibrar',
        'Não consegue abrir os dedos em leque nem levantar o hálux separado dos outros',
        'Tornozelo e pé oscilam muito no equilíbrio numa perna só'
      ],
      emCasa: {
        soltar: 'Role uma bolinha sob a planta do pé, do calcanhar à base dos dedos, com pressão tolerável. 30 a 60 s por pé.',
        alongar: 'Sentada, entrelace os dedos da mão entre os dedos do pé para afastá-los e mova a parte da frente do pé em círculos. Depois puxe os dedos em direção à canela. 30 a 60 s por pé.',
        ativar: 'Pé curto: sentada, pé inteiro no chão, aproxime a base do hálux do calcanhar para erguer o arco, sem dobrar os dedos. Segure 20 a 40 s. Depois abra os dedos em leque, 10 a 15 repetições lentas.',
        fortalecer: 'Pé curto em pé e depois numa perna só, descalça, 20 a 40 s. Elevação de calcanhar com os dedos longos e apoiados, descendo em 3 s, perto da falha. Andar descalça em casa soma estímulo.'
      },
      sinergistas: ['flexores-longos-dos-dedos', 'tibial-posterior', 'fascia-plantar', 'fibulares'],
      antagonistas: ['extensores-longos-dos-dedos'],
      curiosidade: 'Cada pé tem cerca de 20 músculos intrínsecos. O nervo plantar lateral supre a maioria. O plantar medial fica com quatro: abdutor do hálux, flexor curto do hálux, flexor curto dos dedos e primeiro lumbrical.'
    }
  ]);
})(window.CinesiAtlas);
