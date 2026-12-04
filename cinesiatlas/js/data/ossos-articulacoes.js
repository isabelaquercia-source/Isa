/* CinesiAtlas · ossos da camada do esqueleto e articulações do modelo "articulação por articulação".
   Ordem igual à do registro (js/data/registry.js).
   ossos.estruturas: as principais estruturas do registro que se fixam no osso (não é lista completa).
   ossos.marcos: acidentes ósseos; citam também músculos sem ficha no atlas quando ajudam a entender o osso. */
(function (CA) {
  'use strict';

  CA.data.add('ossos', [
    {
      id: 'cranio',
      nome: 'Crânio',
      latim: 'Cranium',
      descricao: 'Caixa óssea que protege o encéfalo e sustenta a face. Apoia-se sobre o atlas (C1) pelos côndilos occipitais. Os músculos da nuca e do pescoço se prendem à sua base para equilibrar e mover a cabeça, que pesa cerca de 4 a 5 kg.',
      marcos: [
        'Processo mastoide (osso temporal, atrás da orelha): fixação do esternocleidomastóideo, do esplênio da cabeça e do longuíssimo da cabeça',
        'Linha nucal superior e protuberância occipital externa: fixação do trapézio (parte descendente) e, mais para o lado, do esternocleidomastóideo e do esplênio da cabeça',
        'Linha nucal suprema: fixação do ventre occipital do occipitofrontal e da aponeurose epicrânica',
        'Linha nucal inferior e área entre as linhas nucais: fixação dos suboccipitais e do semiespinal da cabeça',
        'Parte basilar do occipital, à frente do forame magno: fixação do longo da cabeça',
        'Côndilos occipitais: articulam-se com o atlas (C1). É aí que acontece o aceno curto do sim',
        'Calvária (abóbada do crânio): recoberta pela aponeurose epicrânica, que desliza sobre o osso'
      ],
      estruturas: ['occipitofrontal', 'aponeurose-epicranica', 'esternocleidomastoideo', 'trapezio-descendente', 'esplenios', 'suboccipitais', 'longo-do-pescoco', 'eretores-da-espinha', 'multifidos']
    },
    {
      id: 'mandibula',
      nome: 'Mandíbula',
      latim: 'Mandibula',
      descricao: 'Osso do queixo, que sustenta os dentes de baixo. É o único osso do crânio com movimento amplo: articula-se com o osso temporal nas duas articulações temporomandibulares (ATM), logo à frente das orelhas, e abre, fecha e desliza para mastigar e falar.',
      marcos: [
        'Processo condilar (cabeça da mandíbula): articula-se com o osso temporal na ATM. No colo, logo abaixo, fixa-se o pterigóideo lateral',
        'Processo coronoide: fixação do músculo temporal',
        'Ramo e ângulo da mandíbula: fixação do masseter por fora e do pterigóideo medial por dentro',
        'Linha milo-hióidea e fossa digástrica (face interna do corpo): fixação do milo-hióideo e do ventre anterior do digástrico, que ligam a mandíbula ao osso hioide',
        'Base da mandíbula (margem inferior): fixação do platisma, músculo fino sob a pele do pescoço'
      ],
      estruturas: [] // os músculos da mastigação e os supra-hióideos não têm ficha no atlas
    },
    {
      id: 'coluna-cervical',
      nome: 'Coluna cervical',
      latim: 'Vertebrae cervicales (C I–C VII)',
      descricao: 'Sete vértebras que sustentam a cabeça e formam o trecho mais móvel da coluna, com uma curva suave que avança para a frente (lordose). As duas primeiras são especiais: o atlas (C1) apoia o crânio e gira em torno do dente do áxis (C2). As artérias vertebrais sobem pelos forames dos processos transversos.',
      marcos: [
        'Atlas (C1): não tem corpo nem processo espinhoso. Nos processos transversos fixam-se o levantador da escápula, o esplênio do pescoço e os oblíquos da cabeça (suboccipitais)',
        'Áxis (C2): o dente serve de pivô para a rotação da cabeça. No processo espinhoso fixam-se o reto posterior maior e o oblíquo inferior da cabeça (suboccipitais)',
        'Tubérculos anteriores dos processos transversos (C3 a C6): fixação do escaleno anterior, do longo da cabeça e do longo do pescoço',
        'Tubérculos posteriores dos processos transversos: fixação dos escalenos médio e posterior, do levantador da escápula (C3 e C4) e do esplênio do pescoço (até C3)',
        'Corpos vertebrais (C2 a C7): fixação da parte vertical do longo do pescoço',
        'Processos espinhosos e ligamento nucal: fixação do trapézio, do romboide menor (C7), do esplênio da cabeça, do semiespinal do pescoço e dos multífidos',
        'Processos articulares (C4 a C7): fixação dos multífidos, do semiespinal da cabeça e do longuíssimo da cabeça',
        'C7 (vértebra proeminente): processo espinhoso longo, fácil de palpar na base do pescoço. Serve de referência para contar vértebras'
      ],
      estruturas: ['escalenos', 'longo-do-pescoco', 'levantador-da-escapula', 'esplenios', 'suboccipitais', 'trapezio-descendente', 'trapezio-transverso', 'romboides', 'eretores-da-espinha', 'multifidos']
    },
    {
      id: 'coluna-toracica',
      nome: 'Coluna torácica',
      latim: 'Vertebrae thoracicae (T I–T XII)',
      descricao: 'Doze vértebras, cada uma articulada com um par de costelas. Formam a curva arredondada para trás (cifose) do meio das costas e a parede posterior da caixa torácica. As facetas favorecem a rotação do tronco; as costelas dão firmeza e limitam um pouco os outros movimentos.',
      marcos: [
        'Processos espinhosos (longos e inclinados para baixo): fixação do trapézio (partes transversa e ascendente), dos romboides (até T5), dos esplênios (até T6) e do latíssimo do dorso (T7 a T12)',
        'Processos transversos: fixação do longuíssimo (eretores da espinha), dos multífidos e dos semiespinais',
        'Fóveas costais (nos corpos e nos processos transversos): articulam-se com a cabeça e o tubérculo das costelas',
        'Corpos de T1 a T3: fixação das fibras mais baixas do longo do pescoço',
        'Corpo de T12: fixação das fibras mais altas do psoas maior',
        'Processos articulares (facetas) quase no plano frontal: favorecem a rotação e a inclinação lateral'
      ],
      estruturas: ['trapezio-transverso', 'trapezio-ascendente', 'romboides', 'esplenios', 'latissimo-do-dorso', 'eretores-da-espinha', 'multifidos', 'longo-do-pescoco', 'psoas-maior']
    },
    {
      id: 'coluna-lombar',
      nome: 'Coluna lombar',
      latim: 'Vertebrae lumbales (L I–L V)',
      descricao: 'Cinco vértebras grandes, que sustentam o peso do tronco e o passam ao sacro. Formam a curva que avança para a frente (lordose) na parte baixa das costas. Dobram e estendem bem, mas rodam pouco: as facetas, alinhadas quase de frente para trás (plano sagital), travam a rotação.',
      marcos: [
        'Corpos vertebrais e discos: fixação do psoas maior e dos pilares do diafragma (até L3 à direita, até L2 à esquerda)',
        'Processos costiformes (transversos): fixação do psoas maior, do quadrado do lombo (L1 a L4) e da fáscia toracolombar, por onde chegam o transverso do abdome e o oblíquo interno',
        'Processos espinhosos: fixação dos multífidos, da aponeurose dos eretores da espinha e da fáscia toracolombar, por onde chega o latíssimo do dorso',
        'Processos mamilares e acessórios: fixação dos multífidos e do longuíssimo (eretores da espinha)',
        'Processos articulares (facetas) quase no plano sagital: permitem flexão e extensão e limitam a rotação',
        'Processo costiforme de L5: fixação do ligamento iliolombar, que prende a coluna ao osso do quadril'
      ],
      estruturas: ['psoas-maior', 'diafragma', 'quadrado-do-lombo', 'eretores-da-espinha', 'multifidos', 'fascia-toracolombar', 'latissimo-do-dorso', 'transverso-do-abdome', 'obliquo-interno']
    },
    {
      id: 'sacro',
      nome: 'Sacro e cóccix',
      latim: 'Os sacrum et os coccygis',
      descricao: 'O sacro são cinco vértebras fundidas em forma de cunha, encaixadas entre os dois ossos do quadril nas articulações sacroilíacas. Recebe o peso da coluna e o reparte para a pelve. O cóccix, na ponta, reúne de três a cinco vértebras pequenas e ancora parte do assoalho pélvico.',
      marcos: [
        'Base e promontório: recebem o disco L5–S1 e o peso do tronco',
        'Face auricular: articula-se com o ílio na articulação sacroilíaca, que se move só poucos graus',
        'Asa do sacro: fixação de fibras do ilíaco',
        'Face pélvica (anterior), entre os forames de S2 a S4: fixação do piriforme',
        'Face dorsal e crista sacral mediana: fixação dos multífidos, da aponeurose dos eretores da espinha e da fáscia toracolombar',
        'Margem lateral da parte baixa do sacro e do cóccix: fixação do glúteo máximo e do ligamento sacrotuberal',
        'Cóccix: fixação do levantador do ânus e do isquiococcígeo (assoalho pélvico) e das fibras mais baixas do glúteo máximo'
      ],
      estruturas: ['iliaco', 'piriforme', 'multifidos', 'eretores-da-espinha', 'fascia-toracolombar', 'gluteo-maximo', 'ligamento-sacrotuberal', 'assoalho-pelvico']
    },
    {
      id: 'costelas',
      nome: 'Costelas',
      latim: 'Costae (I–XII)',
      descricao: 'Doze pares de arcos ósseos que formam a caixa torácica, protegem coração e pulmões e se movem a cada respiração. As sete primeiras ligam-se ao esterno por cartilagem própria; da 8ª à 10ª, pela cartilagem da costela de cima; a 11ª e a 12ª são flutuantes.',
      marcos: [
        '1ª e 2ª costelas: fixação dos escalenos (anterior e médio na 1ª, posterior na 2ª). Entre o anterior e o médio passam o plexo braquial e a artéria subclávia',
        'Faces externas das costelas 1 a 8 ou 9: fixação do serrátil anterior, em digitações na lateral do tórax',
        'Costelas 3 a 5: fixação do peitoral menor. Cartilagens costais 1 a 6: fixação do peitoral maior (parte esternocostal)',
        'Cartilagens costais 5 a 7: fixação do reto do abdome',
        'Faces externas das costelas 5 a 12: fixação do oblíquo externo. Margem inferior das três ou quatro últimas: fixação do oblíquo interno',
        'Face interna das seis últimas costelas e de suas cartilagens: fixação do diafragma e do transverso do abdome',
        'Margens superior e inferior de cada costela: fixação dos intercostais. Ângulos das costelas: fixação do iliocostal (eretores da espinha)',
        '12ª costela: fixação do quadrado do lombo. Três ou quatro últimas costelas: fixação do latíssimo do dorso'
      ],
      estruturas: ['escalenos', 'serratil-anterior', 'peitoral-menor', 'peitoral-maior', 'reto-do-abdome', 'obliquo-externo', 'obliquo-interno', 'transverso-do-abdome', 'diafragma', 'intercostais', 'eretores-da-espinha', 'quadrado-do-lombo', 'latissimo-do-dorso']
    },
    {
      id: 'esterno',
      nome: 'Esterno',
      latim: 'Sternum',
      descricao: 'Osso plano no centro do peito, em três partes: manúbrio, corpo e processo xifoide. Fecha a caixa torácica pela frente e recebe as clavículas e as cartilagens das sete primeiras costelas. A articulação esternoclavicular é a única ligação óssea do membro superior com o tronco.',
      marcos: [
        'Manúbrio: fixação da cabeça esternal do esternocleidomastóideo. Nas incisuras claviculares, articula-se com as clavículas',
        'Incisura jugular: margem superior do manúbrio, fácil de palpar entre as clavículas',
        'Ângulo do esterno: junção do manúbrio com o corpo, na altura da 2ª costela. Serve de referência para contar costelas',
        'Face anterior do manúbrio e do corpo: fixação do peitoral maior (parte esternocostal), recoberta pela fáscia esternal',
        'Incisuras costais: recebem as cartilagens das costelas 1 a 7',
        'Processo xifoide: fixação do reto do abdome, da linha alba e, por trás, da parte esternal do diafragma'
      ],
      estruturas: ['esternocleidomastoideo', 'peitoral-maior', 'fascia-esternal', 'reto-do-abdome', 'bainha-do-reto', 'diafragma']
    },
    {
      id: 'clavicula',
      nome: 'Clavícula',
      latim: 'Clavicula',
      descricao: 'Osso em S deitado que liga o esterno à escápula e mantém o ombro afastado do tronco, como uma escora. É a única ponte óssea entre o braço e o tronco. Sobe e gira sobre o próprio eixo quando o braço se eleva.',
      marcos: [
        'Extremidade esternal: articula-se com o manúbrio (articulação esternoclavicular)',
        'Terço medial, face superior: fixação da cabeça clavicular do esternocleidomastóideo',
        'Metade medial, face anterior: fixação da parte clavicular do peitoral maior',
        'Terço lateral, margem anterior: fixação da parte clavicular (anterior) do deltoide',
        'Terço lateral, margem posterior: fixação do trapézio (parte descendente)',
        'Tubérculo conoide e linha trapezóidea (face inferior): fixação do ligamento coracoclavicular, que suspende a escápula',
        'Extremidade acromial: articula-se com o acrômio (articulação acromioclavicular)'
      ],
      estruturas: ['esternocleidomastoideo', 'peitoral-maior', 'deltoide', 'trapezio-descendente']
    },
    {
      id: 'escapula',
      nome: 'Escápula',
      latim: 'Scapula',
      descricao: 'Osso plano e triangular que desliza sobre as costelas, na parte alta das costas. Liga-se ao esqueleto do tronco só pela clavícula; o resto é músculo. Orienta a cavidade glenoidal para o braço e dá origem ao manguito rotador.',
      marcos: [
        'Espinha da escápula e acrômio: fixação do trapézio (partes transversa e ascendente) e do deltoide (partes acromial e espinal)',
        'Processo coracoide: fixação do peitoral menor, da cabeça curta do bíceps braquial e do coracobraquial',
        'Tubérculos supraglenoidal e infraglenoidal: fixação da cabeça longa do bíceps braquial (acima da glenoide) e da cabeça longa do tríceps braquial (abaixo)',
        'Fossas supraespinal e infraespinal (face posterior): fixação do supraespinal e do infraespinal',
        'Fossa subescapular (face costal): fixação do subescapular',
        'Margem medial: fixação do levantador da escápula (no alto), dos romboides (por trás) e do serrátil anterior (pela frente, em toda a extensão)',
        'Margem lateral: fixação do redondo menor (dois terços de cima) e do redondo maior (parte de baixo)',
        'Ângulo inferior: fixação do redondo maior, das digitações mais fortes do serrátil anterior e, em parte das pessoas, de fibras do latíssimo do dorso'
      ],
      estruturas: ['trapezio-transverso', 'trapezio-ascendente', 'deltoide', 'peitoral-menor', 'biceps-braquial', 'triceps-braquial', 'supraespinal', 'infraespinal', 'subescapular', 'levantador-da-escapula', 'romboides', 'serratil-anterior', 'redondo-menor', 'redondo-maior', 'latissimo-do-dorso']
    },
    {
      id: 'umero',
      nome: 'Úmero',
      latim: 'Humerus',
      descricao: 'Osso único do braço, do ombro ao cotovelo. A cabeça, grande e arredondada, apoia-se na cavidade glenoidal rasa da escápula: muita mobilidade, pouca estabilidade óssea. Embaixo, articula-se com a ulna (pela tróclea) e com o rádio (pelo capítulo).',
      marcos: [
        'Tubérculo maior: fixação do supraespinal, do infraespinal e do redondo menor, nessa ordem, de cima para trás',
        'Tubérculo menor: fixação do subescapular',
        'Sulco intertubercular: passagem do tendão da cabeça longa do bíceps. Fixação do peitoral maior (borda lateral), do latíssimo do dorso (assoalho) e do redondo maior (borda medial)',
        'Tuberosidade para o músculo deltoide: fixação do deltoide, perto do meio da face lateral',
        'Face anterior da metade distal: fixação do braquial. Face posterior: fixação das cabeças lateral e medial do tríceps braquial, separadas pelo sulco do nervo radial',
        'Crista supraepicondilar lateral: fixação do braquiorradial e do extensor radial longo do carpo',
        'Epicôndilo lateral: origem comum dos extensores do punho e dos dedos',
        'Epicôndilo medial: origem comum dos flexores do punho e dos dedos e da cabeça umeral do pronador redondo. O nervo ulnar passa logo atrás'
      ],
      estruturas: ['supraespinal', 'infraespinal', 'redondo-menor', 'subescapular', 'peitoral-maior', 'latissimo-do-dorso', 'redondo-maior', 'deltoide', 'braquial', 'triceps-braquial', 'braquiorradial', 'extensores-do-antebraco', 'flexores-do-antebraco', 'pronador-redondo']
    },
    {
      id: 'radio',
      nome: 'Rádio',
      latim: 'Radius',
      descricao: 'Osso lateral do antebraço, do lado do polegar. Gira em torno da ulna para virar a palma para cima (supinação) e para baixo (pronação). Embaixo é largo e forma a maior parte da articulação do punho.',
      marcos: [
        'Cabeça do rádio: gira dentro do ligamento anular, contra o capítulo do úmero e a ulna, na pronação e na supinação',
        'Tuberosidade do rádio: fixação do bíceps braquial',
        'Meio da face lateral (tuberosidade para o músculo pronador): fixação do pronador redondo',
        'Face anterior: fixação do flexor longo do polegar e da cabeça radial do flexor superficial dos dedos',
        'Face posterior: fixação de músculos profundos do polegar (abdutor longo e extensor curto). O tubérculo dorsal serve de polia ao extensor longo do polegar',
        'Base do processo estiloide: fixação do braquiorradial',
        'Face articular carpal: articula-se com o escafoide e o semilunar e recebe a maior parte da carga que vem da mão'
      ],
      estruturas: ['biceps-braquial', 'pronador-redondo', 'braquiorradial', 'flexores-do-antebraco', 'extensores-do-antebraco']
    },
    {
      id: 'ulna',
      nome: 'Ulna',
      latim: 'Ulna',
      descricao: 'Osso medial do antebraço, do lado do dedo mínimo. Em cima, abraça a tróclea do úmero e forma a dobradiça do cotovelo. Embaixo é fina e participa pouco do punho: um disco articular a separa dos ossos do carpo.',
      marcos: [
        'Olécrano: fixação do tríceps braquial. É a ponta do cotovelo',
        'Incisura troclear: encaixa na tróclea do úmero e forma a dobradiça do cotovelo',
        'Processo coronoide e tuberosidade da ulna: fixação do braquial. No coronoide também se fixam a cabeça ulnar do pronador redondo e parte do flexor superficial dos dedos',
        'Incisura radial: recebe a cabeça do rádio (articulação radiulnar proximal)',
        'Faces anterior e medial, nos três quartos proximais: fixação do flexor profundo dos dedos',
        'Margem posterior (palpável sob a pele): fixação do flexor ulnar do carpo e do extensor ulnar do carpo',
        'Cabeça da ulna e processo estiloide: extremidade distal, saliente no dorso do punho do lado do dedo mínimo'
      ],
      estruturas: ['triceps-braquial', 'braquial', 'pronador-redondo', 'flexores-do-antebraco', 'extensores-do-antebraco']
    },
    {
      id: 'ossos-da-mao',
      nome: 'Ossos da mão',
      latim: 'Ossa manus (ossa carpi, ossa metacarpi, phalanges)',
      descricao: 'São 27 ossos: 8 do carpo, em duas fileiras, 5 metacarpais e 14 falanges. O carpo forma um arco que, fechado pelo retináculo dos músculos flexores, vira o túnel do carpo. Na base do polegar, uma articulação em sela permite a oposição, que dá a pinça e a preensão.',
      marcos: [
        'Escafoide e semilunar: articulam-se com o rádio e recebem a maior parte da carga do punho',
        'Tubérculos do escafoide e do trapézio: fixação do retináculo dos músculos flexores e dos músculos tenares',
        'Pisiforme: osso sesamoide no tendão do flexor ulnar do carpo. Dá origem ao abdutor do dedo mínimo',
        'Hâmulo do hamato: fixação do retináculo dos músculos flexores e de músculos hipotenares (flexor curto e oponente do dedo mínimo)',
        'Trapézio e base do 1º metacarpal: formam a articulação em sela do polegar (carpometacarpal)',
        'Bases dos metacarpais: fixação dos flexores e extensores do punho (2º e 3º do lado radial, 5º do lado ulnar) e do abdutor longo do polegar (1º)',
        '1º e 5º metacarpais e falanges proximais do polegar e do dedo mínimo: fixação dos músculos tenares e hipotenares',
        'Falanges médias e distais: fixação do flexor superficial (médias) e do flexor profundo dos dedos (distais) e, pelo dorso, da expansão extensora'
      ],
      estruturas: ['flexores-do-antebraco', 'extensores-do-antebraco', 'musculos-tenares', 'musculos-hipotenares']
    },
    {
      id: 'osso-do-quadril',
      nome: 'Osso do quadril',
      latim: 'Os coxae',
      descricao: 'Cada osso do quadril nasce da fusão de três: ílio, ísquio e púbis, que se encontram no acetábulo. Os dois, com o sacro e o cóccix, formam a pelve, que passa o peso do tronco para as pernas e dá fixação a músculos do abdome, das costas e da coxa.',
      marcos: [
        'Crista ilíaca: fixação dos oblíquos externo e interno, do transverso do abdome, do quadrado do lombo, do latíssimo do dorso, dos eretores da espinha e, no tubérculo ilíaco, do trato iliotibial',
        'Espinha ilíaca anterossuperior: fixação do sartório e do tensor da fáscia lata. Espinha ilíaca anteroinferior: fixação do reto femoral',
        'Face glútea do ílio (por fora): fixação dos glúteos máximo, médio e mínimo. Fossa ilíaca (por dentro): fixação do ilíaco',
        'Túber isquiático: fixação do semitendíneo, do semimembranáceo, da cabeça longa do bíceps femoral, de parte do adutor magno e do ligamento sacrotuberal. É o osso sobre o qual você senta',
        'Corpo e ramos do púbis e ramo do ísquio: fixação do pectíneo, dos adutores longo, curto e magno e do grácil',
        'Crista púbica e sínfise púbica: fixação do reto do abdome e da linha alba',
        'Espinha isquiática, contorno do forame obturado e face interna do púbis: fixação dos rotadores profundos do quadril e do assoalho pélvico',
        'Acetábulo: cavidade funda, ampliada pelo lábio do acetábulo, que recebe a cabeça do fêmur'
      ],
      estruturas: ['obliquo-externo', 'obliquo-interno', 'transverso-do-abdome', 'quadrado-do-lombo', 'latissimo-do-dorso', 'iliaco', 'sartorio', 'tensor-da-fascia-lata', 'reto-femoral', 'gluteo-maximo', 'gluteo-medio', 'gluteo-minimo', 'rotadores-profundos-do-quadril', 'ligamento-sacrotuberal', 'semitendineo', 'semimembranaceo', 'biceps-femoral', 'adutor-magno', 'adutor-longo', 'adutor-curto', 'gracil', 'pectineo', 'reto-do-abdome', 'bainha-do-reto', 'assoalho-pelvico', 'trato-iliotibial', 'eretores-da-espinha', 'fascia-toracolombar']
    },
    {
      id: 'femur',
      nome: 'Fêmur',
      latim: 'Femur',
      descricao: 'Osso da coxa, o mais longo e forte do corpo. A cabeça encaixa fundo no acetábulo. O colo, inclinado, afasta o corpo do osso da pelve e dá alavanca aos glúteos. Embaixo, os côndilos formam o joelho com a tíbia e a patela.',
      marcos: [
        'Trocanter maior: fixação dos glúteos médio e mínimo, do piriforme e dos rotadores profundos do quadril',
        'Trocanter menor: fixação do iliopsoas (psoas maior e ilíaco)',
        'Tuberosidade glútea: fixação das fibras inferiores e profundas do glúteo máximo',
        'Linha pectínea: fixação do pectíneo, logo abaixo do trocanter menor',
        'Linha áspera: fixação dos adutores longo, curto e magno, dos vastos lateral e medial e da cabeça curta do bíceps femoral',
        'Faces anterior e lateral do corpo do fêmur: fixação do vasto intermédio',
        'Tubérculo do adutor, acima do epicôndilo medial: fixação da parte isquiocondilar do adutor magno',
        'Côndilos: fixação das duas cabeças do gastrocnêmio (logo acima, por trás) e do poplíteo (face lateral do côndilo lateral)'
      ],
      estruturas: ['gluteo-medio', 'gluteo-minimo', 'gluteo-maximo', 'piriforme', 'rotadores-profundos-do-quadril', 'psoas-maior', 'iliaco', 'pectineo', 'adutor-longo', 'adutor-curto', 'adutor-magno', 'vasto-lateral', 'vasto-medial', 'vasto-intermedio', 'biceps-femoral', 'gastrocnemio', 'popliteo']
    },
    {
      id: 'patela',
      nome: 'Patela',
      latim: 'Patella',
      descricao: 'Maior osso sesamoide do corpo, embutido no tendão do quadríceps, na frente do joelho. Desliza no sulco do fêmur e aumenta a alavanca do quadríceps para estender o joelho.',
      marcos: [
        'Base (margem superior): fixação do tendão do quadríceps',
        'Margens medial e lateral: fixação de fibras dos vastos medial e lateral e dos retináculos da patela',
        'Ápice (ponta inferior): origem do ligamento da patela, que desce até a tuberosidade da tíbia',
        'Face articular (posterior): coberta por cartilagem espessa, com facetas medial e lateral que deslizam na face patelar do fêmur'
      ],
      estruturas: ['ligamento-da-patela', 'reto-femoral', 'vasto-lateral', 'vasto-medial', 'vasto-intermedio']
    },
    {
      id: 'tibia',
      nome: 'Tíbia',
      latim: 'Tibia',
      descricao: 'Osso medial e mais grosso da perna, a canela. É ela que sustenta o peso: recebe os côndilos do fêmur em cima, no joelho, e apoia-se sobre o tálus embaixo, no tornozelo. A margem anterior e a face medial ficam logo sob a pele.',
      marcos: [
        'Face articular superior (platô tibial): apoio dos meniscos e dos côndilos do fêmur. Na área entre os côndilos fixam-se os ligamentos cruzados',
        'Tuberosidade da tíbia: fixação do ligamento da patela, por onde chega a força do quadríceps',
        'Face medial, logo abaixo do côndilo medial (pata de ganso): fixação do sartório, do grácil e do semitendíneo',
        'Côndilo medial, face posterior: fixação do semimembranáceo',
        'Côndilo lateral: fixação do trato iliotibial, no tubérculo anterolateral (de Gerdy), e de parte do extensor longo dos dedos. Dali para baixo, na face lateral, fixação do tibial anterior',
        'Linha do músculo sóleo (face posterior): fixação do sóleo. Acima dela, fixação do poplíteo',
        'Face posterior, abaixo da linha do músculo sóleo: fixação do tibial posterior e do flexor longo dos dedos',
        'Maléolo medial: saliência interna do tornozelo. Atrás dele passam os tendões do tibial posterior e dos flexores longos'
      ],
      estruturas: ['ligamento-da-patela', 'sartorio', 'gracil', 'semitendineo', 'semimembranaceo', 'trato-iliotibial', 'tibial-anterior', 'extensores-longos-dos-dedos', 'soleo', 'popliteo', 'tibial-posterior', 'flexores-longos-dos-dedos']
    },
    {
      id: 'fibula',
      nome: 'Fíbula',
      latim: 'Fibula',
      descricao: 'Osso fino e lateral da perna. Transmite só uma pequena parte do peso do corpo. Serve principalmente de fixação para músculos e forma, com o maléolo lateral, a parede de fora do encaixe do tornozelo.',
      marcos: [
        'Cabeça da fíbula: fixação do bíceps femoral e do ligamento colateral fibular. O nervo fibular comum contorna o colo, logo abaixo',
        'Face lateral: fixação do fibular longo (dois terços de cima) e do fibular curto (dois terços de baixo)',
        'Face medial (voltada para a frente da perna): fixação do extensor longo dos dedos, do extensor longo do hálux e do fibular terceiro',
        'Face posterior: fixação do sóleo (cabeça e terço superior), do flexor longo do hálux (dois terços de baixo) e de parte do tibial posterior',
        'Margem interóssea: fixação da membrana interóssea, que une a fíbula à tíbia',
        'Maléolo lateral: saliência externa do tornozelo, mais baixa que a medial. Atrás dele passam os tendões dos fibulares; dele partem os ligamentos laterais do tornozelo'
      ],
      estruturas: ['biceps-femoral', 'fibulares', 'extensores-longos-dos-dedos', 'soleo', 'flexores-longos-dos-dedos', 'tibial-posterior']
    },
    {
      id: 'calcaneo',
      nome: 'Calcâneo',
      latim: 'Calcaneus',
      descricao: 'Maior osso do pé, forma o calcanhar. É o primeiro a tocar o chão na caminhada e recebe a tração da panturrilha pelo tendão do calcâneo. Com o tálus, logo acima, forma a articulação subtalar, que inclina o calcanhar para dentro e para fora.',
      marcos: [
        'Túber do calcâneo, face posterior: fixação do tendão do calcâneo (gastrocnêmio e sóleo)',
        'Processo medial do túber do calcâneo (face plantar): fixação da fáscia plantar, do abdutor do hálux e do flexor curto dos dedos',
        'Processo lateral do túber do calcâneo: fixação do abdutor do dedo mínimo',
        'Sustentáculo do tálus: prateleira medial que apoia o tálus. Por baixo dela corre o tendão do flexor longo do hálux',
        'Tróclea fibular (face lateral): separa os tendões do fibular curto (acima) e do fibular longo (abaixo)',
        'Faces articulares para o tálus: formam a articulação subtalar (inversão e eversão do calcanhar)',
        'Face superior, na parte da frente: fixação dos extensores curtos dos dedos e do hálux'
      ],
      estruturas: ['tendao-calcaneo', 'gastrocnemio', 'soleo', 'fascia-plantar', 'intrinsecos-do-pe']
    },
    {
      id: 'ossos-do-pe',
      nome: 'Ossos do pé',
      latim: 'Ossa pedis (ossa tarsi, ossa metatarsi, phalanges)',
      descricao: 'São 26 ossos: 7 do tarso (tálus, calcâneo, navicular, cuboide e três cuneiformes), 5 metatarsais e 14 falanges. Juntos formam arcos que cedem para absorver carga e enrijecem para impulsionar. O calcâneo tem ficha própria.',
      marcos: [
        'Tálus: encaixa entre os maléolos (tornozelo) e apoia-se sobre o calcâneo (subtalar). Nenhum músculo se fixa nele',
        'Tuberosidade do navicular: principal fixação do tibial posterior, no ponto alto do arco medial',
        'Cuneiforme medial e base do 1º metatarsal: fixação do tibial anterior (pelo lado de dentro) e do fibular longo (pela planta)',
        'Sulco do cuboide: polia do tendão do fibular longo, que cruza a planta do pé de fora para dentro',
        'Tuberosidade do 5º metatarsal: fixação do fibular curto',
        'Cabeças dos metatarsais: apoio da parte da frente do pé. Sob a cabeça do 1º ficam dois ossos sesamoides, nos tendões do flexor curto do hálux',
        'Bases das falanges proximais: fixação da maioria dos músculos intrínsecos e, pelas placas plantares, das tiras da fáscia plantar',
        'Falanges distais: fixação dos flexores longos (por baixo) e dos extensores longos (por cima) dos dedos e do hálux'
      ],
      estruturas: ['tibial-posterior', 'tibial-anterior', 'fibulares', 'flexores-longos-dos-dedos', 'extensores-longos-dos-dedos', 'fascia-plantar', 'intrinsecos-do-pe']
    }
  ]);

  /* Modelo "articulação por articulação": mobilidade e estabilidade se alternam de baixo para cima.
     É um mapa para pensar, não lei absoluta: toda articulação precisa das duas coisas em algum grau.
     prende / enfraquece: padrões frequentes em volta da articulação, não regra. O teste ajuda a confirmar.
     Os eretores da espinha aparecem em "prende" na lombar e em "enfraquece" na torácica: são trechos diferentes do mesmo grupo.
     Os fibulares aparecem em "prende" no pé (pé achatado) e em "enfraquece" no tornozelo (depois de entorse): o padrão depende do caso. */
  CA.data.add('articulacoes', [
    {
      id: 'pe',
      nome: 'Pé',
      papel: 'estabilidade',
      tipoArticular: 'Conjunto de sinoviais: subtalar, transversa do tarso ou mediotarsal (talocalcaneonavicular e calcaneocubóidea), tarsometatarsais, metatarsofalângicas (elipsóideas) e interfalângicas (gínglimos)',
      movimentos: [
        'Inversão e eversão (subtalar e transversa do tarso)',
        'Pronação: o arco baixa e o pé cede para absorver carga',
        'Supinação: o arco sobe e o pé enrijece para impulsionar',
        'Flexão e extensão dos dedos',
        'Extensão do hálux no impulso da passada'
      ],
      funcao: 'Ser uma base firme: manter o arco sob carga, com apoio no calcanhar e nas bases do dedão e do dedinho. Precisa ceder um pouco para absorver impacto e enrijecer para impulsionar. Estabilidade e mobilidade alternadas são um mapa para pensar, não uma lei: toda articulação precisa das duas coisas em algum grau.',
      quandoFalha: 'Quando perde controle, o arco desaba, o calcanhar tomba para dentro e a tíbia roda para dentro com ele: o joelho cai para dentro no agachamento e no apoio numa perna só. O oposto também existe: um pé rígido demais absorve mal o impacto e passa a carga para cima.',
      prende: ['gastrocnemio', 'soleo', 'fibulares', 'flexores-longos-dos-dedos'],
      enfraquece: ['intrinsecos-do-pe', 'tibial-posterior', 'tibial-anterior'],
      teste: {
        nome: 'Arco no apoio numa perna só',
        como: 'Descalça, fique em pé numa perna só, de frente para o espelho, por 30 s. Mantenha o apoio no calcanhar e nas bases do dedão e do dedinho, com os dedos relaxados. Observe o arco do pé, o calcanhar e o joelho.',
        referencia: 'Bom sinal: o arco se mantém, o calcanhar fica na vertical e o joelho aponta para o segundo dedo. Arco que desaba ou dedos que agarram o chão sugerem falta de controle do pé.'
      }
    },
    {
      id: 'tornozelo',
      nome: 'Tornozelo',
      papel: 'mobilidade',
      tipoArticular: 'Sinovial do tipo gínglimo (talocrural): a tíbia e a fíbula abraçam o tálus como uma pinça',
      movimentos: [
        'Dorsiflexão: a canela avança sobre o pé (cerca de 20° sem carga)',
        'Flexão plantar: ponta do pé para baixo (cerca de 50°)'
      ],
      funcao: 'Dobrar bem para a frente (dorsiflexão) com o calcanhar no chão. É isso que deixa o joelho avançar sobre o pé ao agachar, descer escada e caminhar. Também precisa de controle lateral, dado pelos ligamentos e pelos fibulares, para não torcer.',
      quandoFalha: 'Com pouca dorsiflexão, o corpo busca o movimento em outro lugar: o calcanhar sobe no agachamento, o pé gira para fora, o arco desaba e o joelho cai para dentro, ou o tronco inclina demais à frente. O limite pode estar na panturrilha ou na própria articulação.',
      prende: ['gastrocnemio', 'soleo'],
      enfraquece: ['tibial-anterior', 'fibulares', 'tibial-posterior'],
      teste: {
        nome: 'Joelho na parede',
        como: 'Descalça, de frente para a parede, um pé apontado para ela. Leve o joelho à frente, na linha do segundo dedo, até tocar a parede sem tirar o calcanhar do chão. Afaste o pé aos poucos e meça a maior distância entre o dedão e a parede em que o joelho ainda toca.',
        referencia: 'Cerca de 10 cm ou mais é bom. Bem menos que isso, ou diferença de mais de 2 cm entre os lados, sugere dorsiflexão limitada.'
      }
    },
    {
      id: 'joelho',
      nome: 'Joelho',
      papel: 'estabilidade',
      tipoArticular: 'Sinovial bicondilar entre fêmur e tíbia (funciona como gínglimo, com um pouco de rotação), mais a articulação entre a patela e o fêmur',
      movimentos: [
        'Flexão (cerca de 135° a 140°)',
        'Extensão (até 0°; alguns graus além em parte das pessoas)',
        'Rotação medial e lateral da tíbia, pequena e só com o joelho dobrado',
        'Deslizamento da patela no sulco do fêmur'
      ],
      funcao: 'Dobrar e estender alinhado, com a patela deslizando no centro do sulco do fêmur. Tem pouca defesa óssea contra torção e desvio lateral: depende dos ligamentos, dos meniscos e do controle que vem do quadril e do pé.',
      quandoFalha: 'O joelho costuma pagar a conta dos vizinhos. Se o tornozelo não dobra ou o quadril não segura o fêmur, ele cai para dentro (valgo dinâmico) no agachamento, no afundo e ao aterrissar de um salto. Por isso, quando o joelho desalinha, vale olhar também o pé, o tornozelo e o quadril.',
      prende: ['tensor-da-fascia-lata', 'reto-femoral', 'adutor-longo', 'biceps-femoral', 'gastrocnemio'],
      enfraquece: ['vasto-medial', 'gluteo-medio', 'gluteo-maximo'],
      teste: {
        nome: 'Descida do degrau numa perna só',
        como: 'De frente para o espelho, em pé sobre um degrau baixo. Dobre o joelho da perna de apoio devagar, até o calcanhar da outra perna tocar de leve o chão à frente, e volte. Faça 5 repetições de cada lado e observe o joelho, a pelve e o tronco.',
        referencia: 'Bom sinal: o joelho segue a linha do segundo dedo, a pelve fica nivelada e o tronco não tomba. Joelho que vai para dentro sugere falta de controle do quadril ou do pé.'
      }
    },
    {
      id: 'quadril',
      nome: 'Quadril',
      papel: 'mobilidade',
      tipoArticular: 'Sinovial esferóidea (bola e soquete): cabeça do fêmur no acetábulo, aprofundado pelo lábio do acetábulo',
      movimentos: [
        'Flexão (cerca de 120°)',
        'Extensão (cerca de 15° a 20°)',
        'Abdução (cerca de 40° a 45°)',
        'Adução (cerca de 25° a 30°)',
        'Rotação medial (cerca de 35° a 40°)',
        'Rotação lateral (cerca de 45°)',
        'Circundução'
      ],
      funcao: 'Mover-se com folga em todos os planos: dobrar fundo, estender atrás do corpo e rodar. Assim a lombar e o joelho não precisam ceder o movimento que é dele. Também precisa de força: os glúteos mantêm a pelve nivelada e o fêmur alinhado a cada passo.',
      quandoFalha: 'Se falta flexão ou rotação, a lombar arredonda no fundo do agachamento e ao dobrar o tronco. Se falta extensão, a lombar arqueia na passada e na ponte. Se os glúteos não seguram, a pelve cai para o lado oposto e o joelho vai para dentro no apoio numa perna só.',
      prende: ['psoas-maior', 'iliaco', 'reto-femoral', 'tensor-da-fascia-lata', 'adutor-longo', 'piriforme'],
      enfraquece: ['gluteo-maximo', 'gluteo-medio', 'gluteo-minimo', 'rotadores-profundos-do-quadril'],
      teste: {
        nome: 'Teste de Thomas (extensão do quadril)',
        como: 'Sente na beira de uma cama firme ou de uma mesa resistente. Deite de costas abraçando um joelho contra o peito, até a lombar encostar. Deixe a outra perna pender solta para fora da borda e observe a coxa e o joelho dessa perna.',
        referencia: 'Bom sinal: a coxa desce até a horizontal e o joelho fica dobrado perto de 80° a 90°. Coxa que fica no alto sugere iliopsoas preso; joelho que estica sugere reto femoral preso.'
      }
    },
    {
      id: 'lombar',
      nome: 'Coluna lombar e pelve',
      papel: 'estabilidade',
      tipoArticular: 'Sínfises entre os corpos vertebrais (discos), sinoviais planas entre as facetas e articulações sacroilíacas, quase imóveis',
      movimentos: [
        'Flexão (cerca de 50°)',
        'Extensão (cerca de 15° a 25°)',
        'Inclinação lateral (cerca de 20° para cada lado)',
        'Rotação pequena (cerca de 5° a 10° para cada lado, somando os cinco níveis)',
        'Anteversão e retroversão da pelve',
        'Movimento sacroilíaco de poucos graus (nutação e contranutação do sacro)'
      ],
      funcao: 'Transmitir força entre as pernas e o tronco sem ceder. A lombar se move, e deve se mover; mas, sob carga, o trabalho dela é manter a posição enquanto os quadris e a coluna torácica fazem o movimento grande. Abdome profundo, multífidos, diafragma e assoalho pélvico formam o cilindro que dá essa firmeza.',
      quandoFalha: 'Quando o quadril ou a torácica travam, a lombar cede o movimento que falta: arredonda no fundo do agachamento, arqueia ao elevar os braços ou ao estender o quadril, afunda na prancha. É uma região que aparece muito em queixas de desconforto, embora a origem nem sempre esteja nela.',
      prende: ['eretores-da-espinha', 'quadrado-do-lombo', 'psoas-maior', 'iliaco', 'latissimo-do-dorso'],
      enfraquece: ['transverso-do-abdome', 'obliquo-interno', 'obliquo-externo', 'reto-do-abdome', 'multifidos', 'gluteo-maximo'],
      teste: {
        nome: 'Dobrar o quadril com cabo de vassoura',
        como: 'Em pé, segure um cabo de vassoura ao longo das costas, encostado na parte de trás da cabeça, entre as escápulas e no sacro. Com os joelhos um pouco dobrados, leve o quadril para trás e incline o tronco até perto de 45°. Volte devagar.',
        referencia: 'Bom sinal: os três pontos de contato se mantêm o tempo todo. Cabo que descola do sacro indica que a lombar arredondou; vão maior entre o cabo e a lombar indica que ela arqueou.'
      }
    },
    {
      id: 'toracica',
      nome: 'Coluna torácica',
      papel: 'mobilidade',
      tipoArticular: 'Sínfises entre os corpos vertebrais (discos), sinoviais planas entre as facetas e articulações das costelas com as vértebras (costovertebrais e costotransversárias)',
      movimentos: [
        'Rotação (cerca de 30° a 35° para cada lado)',
        'Extensão (cerca de 20° a 25°)',
        'Flexão (cerca de 30° a 40°)',
        'Inclinação lateral (cerca de 25° a 30° para cada lado)',
        'Subida e descida das costelas na respiração'
      ],
      funcao: 'Rodar e estender. A maior parte da rotação do tronco acontece aqui. A extensão libera a elevação completa dos braços e deixa a cabeça equilibrada sobre o tronco. As costelas também precisam se mover para a respiração ser ampla.',
      quandoFalha: 'Quando endurece dobrada para a frente, os vizinhos compensam: a lombar arqueia e as costelas sobem ao elevar os braços, a cabeça vai para a frente e a escápula perde a base para girar. No agachamento com bastão acima da cabeça, os braços caem para a frente.',
      prende: ['peitoral-maior', 'peitoral-menor', 'latissimo-do-dorso', 'intercostais'],
      enfraquece: ['eretores-da-espinha', 'multifidos', 'trapezio-transverso', 'trapezio-ascendente', 'romboides'],
      teste: {
        nome: 'Rotação do tronco sentada',
        como: 'Sentada na cadeira firme, pés no chão e uma toalha dobrada presa entre os joelhos, para travar a pelve. Cruze os braços segurando um cabo de vassoura na frente dos ombros e gire o tronco para cada lado, sem inclinar. Uma foto tirada de cima ajuda a ver o ângulo.',
        referencia: 'Cerca de 45° para cada lado, somando torácica e lombar, com os dois lados parecidos, é uma boa referência. Bem menos que isso, ou diferença clara entre os lados, sugere rotação limitada.'
      }
    },
    {
      id: 'escapula',
      nome: 'Escápula',
      papel: 'estabilidade',
      tipoArticular: 'Escapulotorácica: articulação funcional, sem cápsula (a escápula desliza sobre as costelas). Liga-se ao tronco pelas articulações esternoclavicular (selar) e acromioclavicular (plana)',
      movimentos: [
        'Elevação e depressão',
        'Protração (abdução) e retração (adução)',
        'Rotação para cima e para baixo (a cavidade glenoidal aponta para cima ou para baixo)',
        'Inclinação anterior e posterior'
      ],
      funcao: 'Ser uma base firme e bem orientada para o braço. Ela precisa se mover, e muito: na elevação do braço, gira para cima, em média, 1° para cada 2° do ombro (ritmo escapuloumeral). Estabilidade aqui quer dizer movimento controlado, junto às costelas, e não escápula travada.',
      quandoFalha: 'Quando perde controle, a margem medial ou o ângulo inferior descolam das costelas (escápula alada), ou ela sobe em direção à orelha em vez de girar. O ombro perde a base, e o pescoço e a parte descendente do trapézio assumem o trabalho.',
      prende: ['trapezio-descendente', 'levantador-da-escapula', 'peitoral-menor', 'latissimo-do-dorso'],
      enfraquece: ['serratil-anterior', 'trapezio-ascendente', 'trapezio-transverso', 'romboides'],
      teste: {
        nome: 'Flexão de braço na parede',
        como: 'Peça para alguém filmar suas costas, com as escápulas à mostra ou com blusa justa. Apoie as mãos na parede, na altura dos ombros, e faça 10 flexões de braço lentas, descendo em 3 s. Observe as margens das escápulas na descida e na subida.',
        referencia: 'Bom sinal: as escápulas ficam junto às costelas e se movem iguais dos dois lados. Margem medial ou ponta de baixo saltando para fora sugere pouco controle do serrátil anterior.'
      }
    },
    {
      id: 'ombro',
      nome: 'Ombro',
      papel: 'mobilidade',
      tipoArticular: 'Sinovial esferóidea (glenoumeral): cabeça do úmero grande numa cavidade glenoidal rasa, ampliada pelo lábio glenoidal',
      movimentos: [
        'Flexão (até cerca de 180°, com a ajuda da escápula)',
        'Extensão (cerca de 45° a 60°)',
        'Abdução (até cerca de 180°, com a ajuda da escápula)',
        'Adução',
        'Rotação lateral (cerca de 90°)',
        'Rotação medial (cerca de 70°)',
        'Abdução e adução horizontais',
        'Circundução'
      ],
      funcao: 'Levar a mão a qualquer lugar: é a articulação mais móvel do corpo. O preço é a pouca estabilidade óssea. O manguito rotador (supraespinal, infraespinal, redondo menor e subescapular) mantém a cabeça do úmero centrada na cavidade glenoidal enquanto os músculos grandes movem o braço.',
      quandoFalha: 'Quando falta mobilidade, outro lugar completa a elevação do braço: a lombar arqueia, as costelas sobem ou o ombro encolhe em direção à orelha. Quando o manguito não centra bem a cabeça do úmero, ela escapa para a frente e para cima durante o movimento, e o ombro tende a ficar enrolado para dentro.',
      prende: ['peitoral-maior', 'latissimo-do-dorso', 'redondo-maior'],
      enfraquece: ['supraespinal', 'infraespinal', 'redondo-menor'],
      teste: {
        nome: 'Elevação dos braços na parede',
        como: 'Em pé, costas na parede, pés a um palmo dela e joelhos um pouco dobrados. Encoste a lombar e as costelas de baixo na parede. Com os cotovelos estendidos e os polegares para cima, eleve os braços à frente até onde der, sem a lombar descolar.',
        referencia: 'Bom sinal: os polegares tocam a parede acima da cabeça, com a lombar encostada e os cotovelos estendidos. Braços que param antes ou lombar que descola sugerem pouca mobilidade de ombro ou de torácica.'
      }
    },
    {
      id: 'cervical',
      nome: 'Pescoço',
      papel: 'estabilidade',
      tipoArticular: 'No alto: atlantoccipital (elipsóidea) e atlantoaxial (trocóidea, em pivô). De C2 a C7: sínfises (discos), facetas sinoviais planas e articulações uncovertebrais',
      movimentos: [
        'Flexão (cerca de 45° a 50°)',
        'Extensão (cerca de 60° a 75°)',
        'Inclinação lateral (cerca de 35° a 45° para cada lado)',
        'Rotação (cerca de 70° a 80° para cada lado; perto de metade vem de C1–C2)',
        'Movimento de sim, entre o crânio e o atlas (C1)',
        'Protração e retração da cabeça (queixo para a frente e para trás)'
      ],
      funcao: 'Sustentar a cabeça equilibrada sobre o tronco e orientar os olhos e os ouvidos. O modelo divide o pescoço em dois: a parte baixa (C3 a C7) pede estabilidade; a parte alta (crânio, C1 e C2) é móvel e faz boa parte do sim e do não. Por isso ele aparece como estabilidade, com essa ressalva.',
      quandoFalha: 'Com a torácica rígida e os flexores profundos sem resistência, a cabeça vai para a frente: a parte baixa do pescoço dobra e a parte alta estende para manter o olhar no horizonte. Suboccipitais, trapézio (parte descendente) e levantador da escápula trabalham sem descanso, e a região costuma aparecer em queixas de tensão.',
      prende: ['suboccipitais', 'trapezio-descendente', 'levantador-da-escapula', 'esternocleidomastoideo', 'escalenos'],
      enfraquece: ['longo-do-pescoco', 'trapezio-ascendente', 'trapezio-transverso'],
      teste: {
        nome: 'Queixo para dentro, deitada',
        como: 'Deitada de costas, joelhos dobrados, sem travesseiro. Faça um sim pequeno, levando o queixo em direção à garganta, e erga a cabeça só uns 2 cm. Segure com o queixo para dentro e conte os segundos até o queixo escapar para a frente ou a cabeça baixar.',
        referencia: 'Um estudo com adultos sem dor encontrou médias perto de 30 s em mulheres e 40 s em homens. Queixo que escapa logo, ou tremor em poucos segundos, sugere flexores profundos com pouca resistência.'
      }
    },
    {
      id: 'cotovelo',
      nome: 'Cotovelo',
      papel: 'estabilidade',
      tipoArticular: 'Sinovial composta: umeroulnar (gínglimo) e umerorradial (esferóidea), na mesma cápsula da radiulnar proximal (trocóidea), que gira o antebraço',
      movimentos: [
        'Flexão (cerca de 145° a 150°)',
        'Extensão (até 0°; alguns graus além em parte das pessoas)',
        'Pronação do antebraço (cerca de 80°, nas articulações radiulnares)',
        'Supinação do antebraço (cerca de 80° a 85°, nas articulações radiulnares)'
      ],
      funcao: 'Funcionar como dobradiça firme: dobrar e estender num plano só, transmitindo força entre o ombro e a mão. O encaixe da ulna no úmero dá boa parte dessa firmeza. O giro do antebraço (pronação e supinação) acontece entre o rádio e a ulna, não na dobradiça.',
      quandoFalha: 'Quando o ombro ou o punho não se movem o bastante, o cotovelo recebe torção e desvio lateral, como nos cotovelos muito abertos na flexão de braço. Os tendões que nascem nos epicôndilos (extensores por fora, flexores por dentro) costumam aparecer em queixas ligadas a esforço repetido de preensão.',
      prende: ['pronador-redondo', 'flexores-do-antebraco', 'biceps-braquial', 'braquial'],
      enfraquece: ['triceps-braquial', 'extensores-do-antebraco'],
      teste: {
        nome: 'Extensão do cotovelo e giro do antebraço',
        como: 'Em pé, estenda os dois cotovelos à frente e compare os lados. Depois dobre os cotovelos a 90°, colados ao tronco, com um lápis na vertical em cada mão fechada. Gire as palmas para cima e para baixo sem afastar os cotovelos do corpo.',
        referencia: 'Bom sinal: os cotovelos estendem até a linha reta, iguais dos dois lados, e os lápis chegam perto da horizontal nos dois sentidos (cerca de 80° a 90°).'
      }
    },
    {
      id: 'punho',
      nome: 'Punho e mão',
      papel: 'mobilidade',
      tipoArticular: 'Radiocarpal (elipsóidea) e mediocarpal. Na mão: carpometacarpal do polegar (selar), metacarpofalângicas (elipsóideas) e interfalângicas (gínglimos)',
      movimentos: [
        'Flexão do punho (cerca de 80°)',
        'Extensão do punho (cerca de 70°)',
        'Desvio radial (cerca de 20°)',
        'Desvio ulnar (cerca de 30°)',
        'Circundução do punho',
        'Flexão e extensão dos dedos',
        'Abdução e adução dos dedos',
        'Oposição do polegar'
      ],
      funcao: 'Posicionar a mão com liberdade e apoiar o peso do corpo em extensão, como na prancha e na flexão de braço. A mão pede movimento fino nos dedos e preensão forte. Como no resto do modelo, mobilidade com controle: os músculos do antebraço firmam o punho enquanto os dedos trabalham.',
      quandoFalha: 'Com pouca extensão do punho, o apoio no chão fica difícil: o peso cai na base da palma, os dedos levantam, as mãos giram para fora ou os cotovelos abrem para compensar. Punho que dobra ao segurar peso sugere extensores sem força para firmá-lo.',
      prende: ['flexores-do-antebraco'],
      enfraquece: ['extensores-do-antebraco'],
      teste: {
        nome: 'Mãos em prece e prece invertida',
        como: 'Junte as palmas na frente do peito, dedos para cima, e baixe as mãos sem separar as bases das palmas, até onde der sem forçar. Depois junte os dorsos das mãos abaixo do umbigo, dedos para baixo, e suba as mãos sem separar os dorsos nem erguer os cotovelos. Nos dois casos, veja quão perto da horizontal os antebraços chegam.',
        referencia: 'Bom sinal: antebraços perto da horizontal nas duas posições (cerca de 70° a 90° de extensão e de flexão do punho), sem diferença clara entre os lados.'
      }
    }
  ]);
})(window.CinesiAtlas);
