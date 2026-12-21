/* CinesiAtlas · registro canônico de ids.
   Fonte única dos ids usados por dados (js/data), geometria do atlas (js/atlas) e boneco 3D (js/rig).
   NÃO renomeie ids: outros arquivos dependem deles.

   estruturas: [id, nome, tipo, regiao, camada, vistas]
     tipo   : musculo | fascia | tendao | ligamento
     camada : superficial (aparece na superfície) | profunda (só com a camada profunda ligada)
     vistas : em quais vistas do mapa a estrutura tem desenho ('anterior', 'posterior'); [] = só ficha, sem desenho */
(function (CA) {
  'use strict';
  var A = ['anterior'], P = ['posterior'], AP = ['anterior', 'posterior'], N = [];
  function E(id, nome, tipo, regiao, camada, vistas) {
    return { id: id, nome: nome, tipo: tipo, regiao: regiao, camada: camada, vistas: vistas };
  }
  var M = 'musculo', F = 'fascia', T = 'tendao', L = 'ligamento', S = 'superficial', D = 'profunda';

  CA.registry = {
    regioes: [
      { id: 'cabeca-pescoco', nome: 'Cabeça e pescoço' },
      { id: 'ombro', nome: 'Ombro e escápula' },
      { id: 'braco', nome: 'Braço, antebraço e mão' },
      { id: 'tronco', nome: 'Tronco' },
      { id: 'quadril', nome: 'Quadril e pelve' },
      { id: 'coxa', nome: 'Coxa' },
      { id: 'perna', nome: 'Perna e pé' }
    ],

    estruturas: [
      /* Cabeça e pescoço */
      E('occipitofrontal', 'Occipitofrontal', M, 'cabeca-pescoco', S, AP),
      E('aponeurose-epicranica', 'Aponeurose epicrânica (gálea)', F, 'cabeca-pescoco', S, AP),
      E('esternocleidomastoideo', 'Esternocleidomastóideo', M, 'cabeca-pescoco', S, A),
      E('escalenos', 'Escalenos', M, 'cabeca-pescoco', D, A),
      E('longo-do-pescoco', 'Longo do pescoço e longo da cabeça', M, 'cabeca-pescoco', D, A),
      E('esplenios', 'Esplênios da cabeça e do pescoço', M, 'cabeca-pescoco', D, P),
      E('suboccipitais', 'Suboccipitais', M, 'cabeca-pescoco', D, P),
      E('levantador-da-escapula', 'Levantador da escápula', M, 'cabeca-pescoco', D, P),
      /* Ombro e escápula */
      E('trapezio-descendente', 'Trapézio, parte descendente (superior)', M, 'ombro', S, AP),
      E('trapezio-transverso', 'Trapézio, parte transversa (média)', M, 'ombro', S, P),
      E('trapezio-ascendente', 'Trapézio, parte ascendente (inferior)', M, 'ombro', S, P),
      E('deltoide', 'Deltoide', M, 'ombro', S, AP),
      E('peitoral-maior', 'Peitoral maior', M, 'ombro', S, A),
      E('peitoral-menor', 'Peitoral menor', M, 'ombro', D, A),
      E('serratil-anterior', 'Serrátil anterior', M, 'ombro', S, A),
      E('latissimo-do-dorso', 'Latíssimo do dorso', M, 'ombro', S, P),
      E('romboides', 'Romboides maior e menor', M, 'ombro', D, P),
      E('supraespinal', 'Supraespinal', M, 'ombro', D, P),
      E('infraespinal', 'Infraespinal', M, 'ombro', S, P),
      E('redondo-menor', 'Redondo menor', M, 'ombro', S, P),
      E('redondo-maior', 'Redondo maior', M, 'ombro', S, P),
      E('subescapular', 'Subescapular', M, 'ombro', D, A),
      /* Braço, antebraço e mão */
      E('biceps-braquial', 'Bíceps braquial', M, 'braco', S, A),
      E('braquial', 'Braquial', M, 'braco', S, A),
      E('triceps-braquial', 'Tríceps braquial', M, 'braco', S, P),
      E('braquiorradial', 'Braquiorradial', M, 'braco', S, AP),
      E('pronador-redondo', 'Pronador redondo', M, 'braco', S, A),
      E('flexores-do-antebraco', 'Flexores do punho e dos dedos', M, 'braco', S, AP),
      E('extensores-do-antebraco', 'Extensores do punho e dos dedos', M, 'braco', S, P),
      E('musculos-tenares', 'Músculos tenares (base do polegar)', M, 'braco', S, A),
      E('musculos-hipotenares', 'Músculos hipotenares (base do dedo mínimo)', M, 'braco', S, A),
      /* Tronco */
      E('reto-do-abdome', 'Reto do abdome', M, 'tronco', S, A),
      E('bainha-do-reto', 'Linha alba e bainha do reto', F, 'tronco', S, A),
      E('fascia-esternal', 'Fáscia esternal', F, 'tronco', S, A),
      E('obliquo-externo', 'Oblíquo externo do abdome', M, 'tronco', S, A),
      E('obliquo-interno', 'Oblíquo interno do abdome', M, 'tronco', D, A),
      E('transverso-do-abdome', 'Transverso do abdome', M, 'tronco', D, A),
      E('intercostais', 'Intercostais', M, 'tronco', D, A),
      E('diafragma', 'Diafragma', M, 'tronco', D, A),
      E('eretores-da-espinha', 'Eretores da espinha', M, 'tronco', D, P),
      E('multifidos', 'Multífidos e transversoespinais', M, 'tronco', D, P),
      E('quadrado-do-lombo', 'Quadrado do lombo', M, 'tronco', D, P),
      E('fascia-toracolombar', 'Fáscia toracolombar', F, 'tronco', S, P),
      E('assoalho-pelvico', 'Assoalho pélvico', M, 'tronco', D, A),
      /* Quadril e pelve */
      E('psoas-maior', 'Psoas maior', M, 'quadril', D, A),
      E('iliaco', 'Ilíaco', M, 'quadril', D, A),
      E('tensor-da-fascia-lata', 'Tensor da fáscia lata', M, 'quadril', S, A),
      E('gluteo-maximo', 'Glúteo máximo', M, 'quadril', S, P),
      E('gluteo-medio', 'Glúteo médio', M, 'quadril', S, P),
      E('gluteo-minimo', 'Glúteo mínimo', M, 'quadril', D, P),
      E('piriforme', 'Piriforme', M, 'quadril', D, P),
      E('rotadores-profundos-do-quadril', 'Rotadores profundos do quadril', M, 'quadril', D, P),
      E('ligamento-sacrotuberal', 'Ligamento sacrotuberal', L, 'quadril', D, P),
      /* Coxa */
      E('sartorio', 'Sartório', M, 'coxa', S, A),
      E('reto-femoral', 'Reto femoral', M, 'coxa', S, A),
      E('vasto-lateral', 'Vasto lateral', M, 'coxa', S, AP),
      E('vasto-medial', 'Vasto medial', M, 'coxa', S, A),
      E('vasto-intermedio', 'Vasto intermédio', M, 'coxa', D, A),
      E('pectineo', 'Pectíneo', M, 'coxa', S, A),
      E('adutor-longo', 'Adutor longo', M, 'coxa', S, A),
      E('adutor-curto', 'Adutor curto', M, 'coxa', D, A),
      E('adutor-magno', 'Adutor magno', M, 'coxa', S, P),
      E('gracil', 'Grácil', M, 'coxa', S, AP),
      E('biceps-femoral', 'Bíceps femoral', M, 'coxa', S, P),
      E('semitendineo', 'Semitendíneo', M, 'coxa', S, P),
      E('semimembranaceo', 'Semimembranáceo', M, 'coxa', S, P),
      E('trato-iliotibial', 'Trato iliotibial', F, 'coxa', S, AP),
      E('ligamento-da-patela', 'Tendão do quadríceps e ligamento da patela', T, 'coxa', S, A),
      /* Perna e pé */
      E('tibial-anterior', 'Tibial anterior', M, 'perna', S, A),
      E('extensores-longos-dos-dedos', 'Extensores longos dos dedos e do hálux', M, 'perna', S, A),
      E('fibulares', 'Fibulares longo e curto', M, 'perna', S, AP),
      E('gastrocnemio', 'Gastrocnêmio', M, 'perna', S, AP),
      E('soleo', 'Sóleo', M, 'perna', S, AP),
      E('popliteo', 'Poplíteo', M, 'perna', D, P),
      E('tibial-posterior', 'Tibial posterior', M, 'perna', D, P),
      E('flexores-longos-dos-dedos', 'Flexores longos dos dedos e do hálux', M, 'perna', D, P),
      E('tendao-calcaneo', 'Tendão do calcâneo (de Aquiles)', T, 'perna', S, P),
      E('fascia-plantar', 'Fáscia plantar (aponeurose plantar)', F, 'perna', S, P),
      E('intrinsecos-do-pe', 'Músculos intrínsecos do pé', M, 'perna', D, N)
    ],

    /* Cadeias miofasciais (linhas de Myers, "Trilhos Anatômicos"). grupo: principais | funcionais | braco */
    cadeias: [
      { id: 'lsp', sigla: 'LSP', nome: 'Linha Superficial Posterior', grupo: 'principais' },
      { id: 'lsa', sigla: 'LSA', nome: 'Linha Superficial Anterior', grupo: 'principais' },
      { id: 'll', sigla: 'LL', nome: 'Linha Lateral', grupo: 'principais' },
      { id: 'le', sigla: 'LE', nome: 'Linha Espiral', grupo: 'principais' },
      { id: 'lpa', sigla: 'LPA', nome: 'Linha Profunda Anterior', grupo: 'principais' },
      { id: 'lfp', sigla: 'LFP', nome: 'Linha Funcional Posterior', grupo: 'funcionais' },
      { id: 'lfa', sigla: 'LFA', nome: 'Linha Funcional Anterior', grupo: 'funcionais' },
      { id: 'lfi', sigla: 'LFI', nome: 'Linha Funcional Ipsilateral', grupo: 'funcionais' },
      { id: 'lsab', sigla: 'LSAB', nome: 'Linha Superficial Anterior do Braço', grupo: 'braco' },
      { id: 'lpab', sigla: 'LPAB', nome: 'Linha Profunda Anterior do Braço', grupo: 'braco' },
      { id: 'lspb', sigla: 'LSPB', nome: 'Linha Superficial Posterior do Braço', grupo: 'braco' },
      { id: 'lppb', sigla: 'LPPB', nome: 'Linha Profunda Posterior do Braço', grupo: 'braco' }
    ],

    /* Demonstrações de movimento das cadeias no boneco 3D (campo cadeia.movimento3d). */
    demosCadeia: ['flexao-anterior', 'extensao-tronco', 'inclinacao-lateral', 'rotacao-tronco', 'respiracao',
      'marcha', 'alcance-cruzado', 'bracos-abertos', 'bracos-acima'],

    /* Articulações (modelo "articulação por articulação"). */
    articulacoes: [
      { id: 'pe', nome: 'Pé' }, { id: 'tornozelo', nome: 'Tornozelo' }, { id: 'joelho', nome: 'Joelho' },
      { id: 'quadril', nome: 'Quadril' }, { id: 'lombar', nome: 'Coluna lombar e pelve' },
      { id: 'toracica', nome: 'Coluna torácica' }, { id: 'escapula', nome: 'Escápula' },
      { id: 'ombro', nome: 'Ombro' }, { id: 'cervical', nome: 'Pescoço' },
      { id: 'cotovelo', nome: 'Cotovelo' }, { id: 'punho', nome: 'Punho e mão' }
    ],

    /* Ossos desenhados na camada do esqueleto. */
    ossos: [
      { id: 'cranio', nome: 'Crânio' }, { id: 'mandibula', nome: 'Mandíbula' },
      { id: 'coluna-cervical', nome: 'Coluna cervical' }, { id: 'coluna-toracica', nome: 'Coluna torácica' },
      { id: 'coluna-lombar', nome: 'Coluna lombar' }, { id: 'sacro', nome: 'Sacro e cóccix' },
      { id: 'costelas', nome: 'Costelas' }, { id: 'esterno', nome: 'Esterno' },
      { id: 'clavicula', nome: 'Clavícula' }, { id: 'escapula', nome: 'Escápula' },
      { id: 'umero', nome: 'Úmero' }, { id: 'radio', nome: 'Rádio' }, { id: 'ulna', nome: 'Ulna' },
      { id: 'ossos-da-mao', nome: 'Ossos da mão' }, { id: 'osso-do-quadril', nome: 'Osso do quadril' },
      { id: 'femur', nome: 'Fêmur' }, { id: 'patela', nome: 'Patela' }, { id: 'tibia', nome: 'Tíbia' },
      { id: 'fibula', nome: 'Fíbula' }, { id: 'calcaneo', nome: 'Calcâneo' }, { id: 'ossos-do-pe', nome: 'Ossos do pé' }
    ],

    /* Nervos e artérias desenhados na camada neurovascular. */
    neurovascular: [
      { id: 'plexo-braquial', nome: 'Plexo braquial', tipo: 'nervo' },
      { id: 'nervo-mediano', nome: 'Nervo mediano', tipo: 'nervo' },
      { id: 'nervo-ulnar', nome: 'Nervo ulnar', tipo: 'nervo' },
      { id: 'nervo-radial', nome: 'Nervo radial', tipo: 'nervo' },
      { id: 'nervo-femoral', nome: 'Nervo femoral', tipo: 'nervo' },
      { id: 'nervo-isquiatico', nome: 'Nervo isquiático', tipo: 'nervo' },
      { id: 'nervo-tibial', nome: 'Nervo tibial', tipo: 'nervo' },
      { id: 'nervo-fibular-comum', nome: 'Nervo fibular comum', tipo: 'nervo' },
      { id: 'aorta', nome: 'Aorta', tipo: 'arteria' },
      { id: 'arteria-carotida-comum', nome: 'Artéria carótida comum', tipo: 'arteria' },
      { id: 'arteria-subclavia-axilar', nome: 'Artérias subclávia e axilar', tipo: 'arteria' },
      { id: 'arteria-braquial', nome: 'Artéria braquial', tipo: 'arteria' },
      { id: 'arterias-radial-e-ulnar', nome: 'Artérias radial e ulnar', tipo: 'arteria' },
      { id: 'arteria-femoral', nome: 'Artérias ilíaca externa e femoral', tipo: 'arteria' },
      { id: 'arteria-poplitea', nome: 'Artéria poplítea', tipo: 'arteria' },
      { id: 'arterias-tibiais', nome: 'Artérias tibiais anterior e posterior', tipo: 'arteria' }
    ],

    /* Movimentos da Comparação Biomecânica. vista: lateral | frontal | posterior | tres-quartos */
    movimentos: [
      { id: 'agachamento-overhead', nome: 'Agachamento com bastão acima da cabeça', vista: 'lateral', compensacoes: [
        { id: 'tronco-inclina', nome: 'Tronco inclina demais', vista: 'lateral' },
        { id: 'joelhos-para-dentro', nome: 'Joelhos caem para dentro', vista: 'frontal' },
        { id: 'calcanhar-sobe', nome: 'Calcanhar sobe', vista: 'lateral' },
        { id: 'lombar-arqueia', nome: 'Lombar arqueia', vista: 'lateral' },
        { id: 'lombar-arredonda', nome: 'Lombar arredonda no fundo', vista: 'lateral' },
        { id: 'bracos-caem', nome: 'Braços caem para a frente', vista: 'lateral' } ] },
      { id: 'dobrar-quadril', nome: 'Dobrar o quadril (levantamento terra romeno)', vista: 'lateral', compensacoes: [
        { id: 'lombar-arredonda', nome: 'Lombar arredonda', vista: 'lateral' },
        { id: 'vira-agachamento', nome: 'Vira agachamento', vista: 'lateral' },
        { id: 'hiperextensao-no-topo', nome: 'Lombar estende demais no topo', vista: 'lateral' } ] },
      { id: 'afundo', nome: 'Afundo', vista: 'lateral', compensacoes: [
        { id: 'joelho-para-dentro', nome: 'Joelho da frente cai para dentro', vista: 'frontal' },
        { id: 'tronco-inclina', nome: 'Tronco desaba à frente', vista: 'lateral' },
        { id: 'pelve-cai', nome: 'Pelve cai para um lado', vista: 'frontal' } ] },
      { id: 'prancha', nome: 'Prancha', vista: 'lateral', compensacoes: [
        { id: 'lombar-afunda', nome: 'Lombar afunda', vista: 'lateral' },
        { id: 'quadril-alto', nome: 'Quadril alto demais', vista: 'lateral' },
        { id: 'cabeca-cai', nome: 'Cabeça cai e ombros afundam', vista: 'lateral' } ] },
      { id: 'flexao-de-braco', nome: 'Flexão de braço', vista: 'lateral', compensacoes: [
        { id: 'lombar-afunda', nome: 'Lombar afunda', vista: 'lateral' },
        { id: 'cotovelos-abertos', nome: 'Cotovelos abertos demais', vista: 'tres-quartos' },
        { id: 'cabeca-projetada', nome: 'Cabeça projetada à frente', vista: 'lateral' } ] },
      { id: 'postura-em-pe', nome: 'Postura em pé', vista: 'lateral', compensacoes: [
        { id: 'cruzado-superior', nome: 'Cabeça à frente e ombros enrolados', vista: 'lateral' },
        { id: 'cruzado-inferior', nome: 'Pelve tombada à frente e lombar arqueada', vista: 'lateral' },
        { id: 'quadril-a-frente', nome: 'Quadril empurrado à frente (sway-back)', vista: 'lateral' } ] },
      { id: 'elevacao-dos-bracos', nome: 'Elevação dos braços acima da cabeça', vista: 'lateral', compensacoes: [
        { id: 'lombar-arqueia', nome: 'Lombar arqueia e costelas sobem', vista: 'lateral' },
        { id: 'ombros-sobem', nome: 'Ombros sobem até as orelhas', vista: 'posterior' } ] },
      { id: 'apoio-unipodal', nome: 'Apoio numa perna só', vista: 'frontal', compensacoes: [
        { id: 'pelve-cai', nome: 'Pelve cai do lado oposto', vista: 'frontal' },
        { id: 'joelho-para-dentro', nome: 'Joelho cai para dentro', vista: 'frontal' } ] },
      { id: 'ponte-de-gluteo', nome: 'Ponte de glúteo', vista: 'lateral', compensacoes: [
        { id: 'lombar-arqueia', nome: 'Lombar arqueia no topo', vista: 'lateral' },
        { id: 'posterior-domina', nome: 'Posterior de coxa domina', vista: 'lateral' } ] }
    ]
  };
})(window.CinesiAtlas);
