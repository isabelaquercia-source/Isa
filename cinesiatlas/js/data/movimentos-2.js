/* CinesiAtlas · movimentos, parte 2: afundo, prancha e flexão de braço.
   Ids de movimentos, compensações, estruturas e articulações vêm de js/data/registry.js.
   Conteúdo educativo: padrões frequentes ("costuma"), nunca diagnóstico. */
(function (CA) {
  'use strict';
  CA.data.add('movimentos', [

    /* ============================== AFUNDO ============================== */
    {
      id: 'afundo',
      nome: 'Afundo',
      nomeCurto: 'Afundo',
      padrao: 'Unilateral de perna',
      descricao: 'Agachamento em base alternada: um pé à frente, outro atrás, e os dois joelhos dobram até perto de 90 graus. A perna da frente sustenta e empurra. A de trás equilibra, com o quadril em extensão. Vale observar porque mostra diferenças entre os lados e pede, ao mesmo tempo, mobilidade de tornozelo e quadril e controle da pelve.',
      comoFazer: [
        'Em pé, dê um passo largo à frente e pare. Pés na largura do quadril, como em dois trilhos, e calcanhar de trás fora do chão.',
        'Desça na vertical, dobrando os dois joelhos, até o de trás ficar perto do chão.',
        'Mantenha o tronco alto, a pelve de frente e o joelho da frente na linha do segundo dedo do pé.',
        'Empurre o chão com o pé da frente inteiro e suba pelo mesmo caminho.',
        'Complete as repetições de um lado e depois troque a perna.'
      ],
      ideal: {
        pontos: [
          'Tronco alto, coluna neutra',
          'Pelve nivelada e de frente',
          'Joelho na linha do segundo dedo',
          'Pé da frente inteiro no chão',
          'Descida vertical e controlada'
        ],
        explicacao: 'A perna da frente recebe a maior parte da carga. Glúteo máximo e quadríceps freiam a descida e empurram a subida, com ajuda do adutor magno. Glúteo médio e glúteo mínimo mantêm a pelve nivelada e o fêmur alinhado sobre o pé. Na perna de trás, o quadril estende e os flexores do quadril alongam, enquanto o abdome mantém costelas e pelve empilhadas.',
        ativacao: {
          principais: ['gluteo-maximo', 'vasto-lateral', 'vasto-medial', 'vasto-intermedio', 'reto-femoral', 'adutor-magno'],
          estabilizadores: ['gluteo-medio', 'gluteo-minimo', 'transverso-do-abdome', 'obliquo-externo', 'obliquo-interno', 'multifidos', 'soleo', 'tibial-posterior']
        }
      },
      compensacoes: [
        {
          id: 'joelho-para-dentro',
          nome: 'Joelho da frente cai para dentro',
          oQueSeVe: 'Na descida ou na subida, o joelho da frente foge para dentro da linha do dedão. O fêmur aduz e roda para dentro, e o arco do pé costuma achatar junto.',
          pontos: [
            'Joelho passa para dentro do dedão',
            'Fêmur aduz e roda para dentro',
            'Arco do pé achata',
            'Pelve cai ou gira junto',
            'Piora no fundo e no início da subida'
          ],
          porQue: 'O valgo dinâmico do joelho soma adução e rotação medial do quadril com queda do arco do pé. Costuma aparecer quando glúteo médio e glúteo máximo não seguram o fêmur, ou quando o tornozelo dobra pouco e o pé desaba para ganhar amplitude. O joelho, articulação de estabilidade, fica no meio e recebe a torção. Adutores e tensor da fáscia lata mais tensos puxam na mesma direção. O teste ajuda a separar quadril de tornozelo.',
          presos: ['adutor-longo', 'adutor-curto', 'tensor-da-fascia-lata', 'gastrocnemio', 'soleo'],
          fracos: ['gluteo-medio', 'gluteo-maximo', 'rotadores-profundos-do-quadril', 'intrinsecos-do-pe'],
          sobrecarga: ['ligamento-da-patela', 'tibial-posterior'],
          articulacaoChave: 'quadril',
          correcao: [
            { passo: 'soltar', titulo: 'Solte adutores e lateral do quadril', texto: 'Rolo na parte interna da coxa. Depois, bolinha na parede logo abaixo e atrás da espinha ilíaca anterossuperior, a ponta da bacia na frente. 30 a 60 s por região, devagar. O efeito dura minutos: siga logo para o próximo passo.', estruturas: ['adutor-longo', 'adutor-magno', 'tensor-da-fascia-lata'] },
            { passo: 'mobilizar', titulo: 'Joelho na parede', texto: 'De frente para a parede, ponta do pé a uns 5 cm dela. Leve o joelho até a parede na direção do segundo dedo, sem tirar o calcanhar do chão nem deixar o arco do pé cair. Se ficar fácil, afaste o pé aos poucos. 10 a 15 repetições por lado.', estruturas: ['soleo'] },
            { passo: 'ativar', titulo: 'Ostra com elástico', texto: 'Deitada de lado, joelhos dobrados e pés juntos, elástico acima dos joelhos. Abra o joelho de cima sem rolar a pelve para trás. 10 a 15 repetições lentas por lado, segurando 2 s aberto.', estruturas: ['gluteo-medio', 'gluteo-maximo', 'rotadores-profundos-do-quadril'] },
            { passo: 'integrar', titulo: 'Afundo parado com elástico no joelho', texto: 'Prenda um elástico num móvel firme e passe por fora do joelho da frente, de modo que ele puxe o joelho para dentro. Faça o afundo parado resistindo ao puxão, com descida de 3 s. 5 a 8 repetições por lado.', estruturas: ['gluteo-medio', 'gluteo-maximo'] }
          ],
          dicas: [
            { titulo: 'Joelho no segundo dedo', texto: 'Confira no espelho: o meio do joelho aponta para o segundo dedo do pé, na descida e na subida.' },
            { titulo: 'Tripé do pé', texto: 'Pese em três pontos: calcanhar, base do dedão e base do dedinho. O arco fica vivo, sem desabar.' },
            { titulo: 'Pés em dois trilhos', texto: 'Mantenha os pés na largura do quadril. Um na frente do outro, como numa corda, o equilíbrio piora.' },
            { titulo: 'Desça devagar', texto: 'Use 3 segundos na descida. Devagar, o glúteo tem tempo de segurar o fêmur no lugar.' }
          ],
          teste: {
            nome: 'Descida do degrau numa perna',
            como: 'De frente para o espelho, fique com um pé num degrau baixo. Dobre o joelho de apoio devagar até o calcanhar da outra perna tocar o chão à frente e volte. Faça 5 vezes de cada lado. Se o joelho cair, meça também o joelho na parede: a maior distância entre o dedão e a parede em que o joelho ainda encosta, sem o calcanhar subir.',
            referencia: 'Bom: joelho na linha do segundo dedo e pelve nivelada. Se o joelho cai, veja o joelho na parede: menos de 10 cm do dedão à parede aponta para o tornozelo. Com 10 cm ou mais, o suspeito é o quadril.'
          }
        },
        {
          id: 'tronco-inclina',
          nome: 'Tronco desaba à frente',
          oQueSeVe: 'O peito cai em direção à coxa da frente e a coluna perde a posição neutra. O peso vai para a ponta do pé da frente e o quadril de trás fica dobrado, sem estender.',
          pontos: [
            'Peito cai sobre a coxa da frente',
            'Coluna perde a posição neutra',
            'Quadril de trás não estende',
            'Peso na ponta do pé da frente',
            'Pelve tomba para a frente'
          ],
          porQue: 'O quadril de trás precisa estender. Se reto femoral e iliopsoas estão curtos, puxam a pelve para a frente e o tronco vai junto. Na perna da frente, tornozelo que dobra pouco empurra o peso para a ponta do pé. Cair à frente também tira carga do quadríceps e passa para o quadril e a lombar, saída comum quando a coxa cansa. Se glúteo máximo e abdome não seguram pelve e costelas, a coluna perde o neutro e os eretores da espinha assumem o tronco.',
          presos: ['reto-femoral', 'psoas-maior', 'iliaco', 'soleo'],
          fracos: ['transverso-do-abdome', 'gluteo-maximo', 'vasto-medial', 'vasto-lateral'],
          sobrecarga: ['eretores-da-espinha', 'quadrado-do-lombo'],
          articulacaoChave: 'quadril',
          correcao: [
            { passo: 'soltar', titulo: 'Solte a frente da coxa', texto: 'Rolo na frente da coxa, do quadril até acima do joelho, devagar, 30 a 60 s por lado. Pare alguns segundos nos pontos mais sensíveis, sem prender a respiração.', estruturas: ['reto-femoral', 'tensor-da-fascia-lata'] },
            { passo: 'mobilizar', titulo: 'Alongue o flexor do quadril ajoelhada', texto: 'Um joelho no chão sobre uma toalha dobrada, o outro pé à frente. Encaixe a pelve, levando o cóccix para baixo, aperte o glúteo do lado de trás e avance um pouco. 30 a 60 s por lado, sem arquear a lombar.', estruturas: ['psoas-maior', 'iliaco', 'reto-femoral'] },
            { passo: 'ativar', titulo: 'Ponte de glúteo com costelas baixas', texto: 'Deitada, pés apoiados no chão. Solte o ar, desça as costelas e suba o quadril apertando os glúteos. 10 a 15 repetições lentas, 2 s no alto, sem arquear a lombar.', estruturas: ['gluteo-maximo', 'transverso-do-abdome'] },
            { passo: 'integrar', titulo: 'Afundo parado com cabo de vassoura', texto: 'Segure um cabo de vassoura ao longo das costas, tocando a cabeça, o meio das costas e o sacro. Faça o afundo parado sem perder os três contatos, com descida de 3 s. 5 a 8 repetições por lado.', estruturas: ['gluteo-maximo', 'vasto-lateral', 'vasto-medial'] }
          ],
          dicas: [
            { titulo: 'Desça como um elevador', texto: 'Pense em descer na vertical, não em avançar. O joelho de trás vai em direção ao chão.' },
            { titulo: 'Costelas sobre a pelve', texto: 'Mantenha as costelas empilhadas sobre a bacia, com o abdome levemente firme.' },
            { titulo: 'Aperte o glúteo de trás', texto: 'Contrair o glúteo da perna de trás encaixa a pelve e alonga a frente desse quadril.' },
            { titulo: 'Inclinar não é desabar', texto: 'Tronco um pouco à frente, com a coluna reta, é variação válida e pede mais glúteo. O erro é perder a coluna neutra.' }
          ],
          teste: {
            nome: 'Teste de Thomas em casa',
            como: 'Sente na beirada de uma cama firme. Deite abraçando um joelho junto ao peito, com a lombar apoiada, e deixe a outra perna pender relaxada para fora da cama.',
            referencia: 'Bom: a coxa solta fica na horizontal ou abaixo, com o joelho dobrado em cerca de 80 graus ou mais. Coxa acima da horizontal sugere iliopsoas curto. Joelho que estica sugere reto femoral curto.'
          }
        },
        {
          id: 'pelve-cai',
          nome: 'Pelve cai para um lado',
          oQueSeVe: 'Vista de frente, a linha da cintura deixa de ficar horizontal: o lado da perna de trás desce e o quadril da frente escapa para fora. O tronco costuma inclinar para o lado para compensar.',
          pontos: [
            'Bacia desce do lado da perna de trás',
            'Quadril da frente escapa para o lado',
            'Tronco inclina para compensar',
            'Joelho da frente tende a cair para dentro',
            'Corpo balança de um lado para o outro'
          ],
          porQue: 'No afundo a base é estreita e a perna da frente segura a maior parte do peso. Quem mantém a pelve nivelada são os abdutores desse quadril, sobretudo glúteo médio e glúteo mínimo. Se eles não dão conta, a pelve cai do lado oposto, e o quadrado do lombo e o tensor da fáscia lata tentam segurar. Adutores curtos na perna da frente e oblíquos sem controle aumentam o desvio.',
          presos: ['adutor-longo', 'adutor-curto', 'tensor-da-fascia-lata'],
          fracos: ['gluteo-medio', 'gluteo-minimo', 'gluteo-maximo', 'obliquo-interno', 'obliquo-externo'],
          sobrecarga: ['quadrado-do-lombo', 'trato-iliotibial'],
          articulacaoChave: 'quadril',
          correcao: [
            { passo: 'soltar', titulo: 'Solte adutores e tensor da fáscia lata', texto: 'Rolo na parte interna da coxa e bolinha na parede na lateral do quadril, logo abaixo da crista ilíaca, mais para a frente. 30 a 60 s por região. Não insista sobre o trato iliotibial: ele é rígido demais para soltar.', estruturas: ['adutor-longo', 'adutor-magno', 'tensor-da-fascia-lata'] },
            { passo: 'mobilizar', titulo: 'Alongue os adutores em quatro apoios', texto: 'Em quatro apoios, estenda uma perna para o lado, com o pé inteiro no chão. Leve o quadril para trás, com a coluna reta, até sentir a parte interna da coxa. 30 a 60 s por lado.', estruturas: ['adutor-longo', 'adutor-magno', 'gracil'] },
            { passo: 'ativar', titulo: 'Sobe e desce da bacia no degrau', texto: 'De lado num degrau, uma perna solta no ar. Com o joelho de apoio estendido, deixe a bacia do lado solto descer e traga de volta ao nível, devagar. 10 a 15 repetições por lado. Quem trabalha é a lateral do quadril de apoio.', estruturas: ['gluteo-medio', 'gluteo-minimo'] },
            { passo: 'integrar', titulo: 'Afundo com peso do lado oposto', texto: 'Afundo parado diante do espelho, vigiando a linha da cintura. Descida de 3 s, 5 a 8 repetições por lado. Quando ficar fácil, passe ao afundo com passo à frente, com uma garrafa ou galão na mão oposta à perna que avança: o peso desse lado tende a pedir mais do glúteo médio da perna da frente.', estruturas: ['gluteo-medio', 'gluteo-maximo', 'obliquo-externo'] }
          ],
          dicas: [
            { titulo: 'Bacia como uma bandeja', texto: 'Imagine a bacia como uma bandeja com copos cheios. Ela desce e sobe sem entornar para os lados.' },
            { titulo: 'Mãos na cintura', texto: 'Apoie as mãos nas cristas ilíacas para sentir se um lado desce antes do outro.' },
            { titulo: 'Base na largura do quadril', texto: 'Pés na largura do quadril dão apoio para a pelve. Estreite a base só quando o controle estiver bom.' },
            { titulo: 'Cresça para cima', texto: 'Na subida, empurre o chão com o pé da frente inteiro e cresça para cima, sem jogar o quadril de lado.' }
          ],
          teste: {
            nome: 'Apoio numa perna (sinal de Trendelenburg)',
            como: 'Em pé diante do espelho, mãos nas cristas ilíacas. Tire um pé do chão dobrando o joelho e fique 30 s parada. Repita do outro lado e compare.',
            referencia: 'Bom: a bacia fica nivelada e o tronco não inclina por 30 s. Queda da bacia do lado da perna suspensa sugere falta de força ou de controle dos abdutores do quadril de apoio.'
          }
        }
      ]
    },

    /* ============================== PRANCHA ============================== */
    {
      id: 'prancha',
      nome: 'Prancha',
      nomeCurto: 'Prancha',
      padrao: 'Core',
      descricao: 'Isometria em apoio de antebraços e pontas dos pés, com o corpo em linha reta. O desafio não é dobrar o tronco, e sim impedir que a gravidade arqueie a lombar. Vale observar porque mostra de uma vez o controle do abdome, da pelve, das escápulas e do pescoço.',
      comoFazer: [
        'Apoie os antebraços no chão, com os cotovelos embaixo dos ombros, e estenda as pernas para trás.',
        'Empurre o chão com os antebraços, afastando o peito do chão e abrindo as escápulas.',
        'Encaixe a pelve de leve (retroversão), aperte os glúteos e aproxime as costelas da bacia.',
        'Alinhe orelha, ombro, quadril e tornozelo. Olhe para o chão, entre as mãos.',
        'Respire normalmente e encerre quando a forma começar a mudar.'
      ],
      ideal: {
        pontos: [
          'Corpo em linha reta',
          'Lombar neutra, sem afundar',
          'Cotovelos embaixo dos ombros',
          'Escápulas abertas, peito longe do chão',
          'Pescoço longo, olhar no chão'
        ],
        explicacao: 'A gravidade puxa o quadril para o chão e tenta arquear a lombar. Reto do abdome e oblíquos resistem a essa extensão, com o transverso do abdome firmando a cintura. O glúteo máximo segura a pelve e o quadríceps mantém os joelhos estendidos. O serrátil anterior prende as escápulas contra as costelas, e os músculos do pescoço sustentam a cabeça alinhada.',
        ativacao: {
          principais: ['reto-do-abdome', 'obliquo-externo', 'obliquo-interno', 'transverso-do-abdome'],
          estabilizadores: ['serratil-anterior', 'gluteo-maximo', 'reto-femoral', 'vasto-lateral', 'deltoide', 'peitoral-maior', 'longo-do-pescoco', 'esplenios']
        }
      },
      compensacoes: [
        {
          id: 'lombar-afunda',
          nome: 'Lombar afunda',
          oQueSeVe: 'O quadril desce abaixo da linha entre ombros e tornozelos e a lombar forma um arco fundo. A barriga pende em direção ao chão e as costelas de baixo abrem.',
          pontos: [
            'Quadril abaixo da linha do corpo',
            'Arco fundo na lombar',
            'Pelve em anteversão, tombada à frente',
            'Costelas de baixo abertas',
            'Barriga pende em direção ao chão'
          ],
          porQue: 'Na prancha, a gravidade estende a lombar. Quando reto do abdome, oblíquos e transverso cansam ou não entram na hora certa, a pelve tomba para a frente. O corpo passa a se pendurar nas estruturas passivas da coluna, como as articulações posteriores das vértebras (zigapofisárias) e os ligamentos. Glúteos pouco ativos deixam de segurar a pelve, e flexores do quadril curtos podem puxá-la na mesma direção.',
          presos: ['psoas-maior', 'iliaco', 'reto-femoral'],
          fracos: ['reto-do-abdome', 'obliquo-externo', 'obliquo-interno', 'transverso-do-abdome', 'gluteo-maximo'],
          sobrecarga: ['eretores-da-espinha'],
          articulacaoChave: 'lombar',
          correcao: [
            { passo: 'soltar', titulo: 'Solte a frente da coxa', texto: 'Rolo na frente da coxa, do quadril até acima do joelho, 30 a 60 s por lado. Devagar e respirando. O alívio dura minutos: siga logo para os próximos passos.', estruturas: ['reto-femoral', 'tensor-da-fascia-lata'] },
            { passo: 'mobilizar', titulo: 'Alongue o flexor do quadril ajoelhada', texto: 'Um joelho no chão sobre uma toalha dobrada, o outro pé à frente. Encaixe a pelve, aperte o glúteo do lado de trás e avance um pouco, sem arquear a lombar. 30 a 60 s por lado.', estruturas: ['psoas-maior', 'iliaco', 'reto-femoral'] },
            { passo: 'ativar', titulo: 'Dead bug (inseto morto)', texto: 'Deitada de costas, braços para o teto, quadris e joelhos a 90 graus. Solte o ar, mantenha a lombar apoiada e estenda devagar uma perna e o braço oposto. 10 a 15 repetições lentas, alternando os lados.', estruturas: ['transverso-do-abdome', 'reto-do-abdome', 'obliquo-interno', 'obliquo-externo'] },
            { passo: 'integrar', titulo: 'Prancha curta e alinhada', texto: 'Comece com os joelhos no chão ou com os antebraços numa cadeira firme encostada na parede. Encaixe a pelve, aperte os glúteos e segure 20 a 40 s com a lombar neutra. Encerre a série antes de a lombar ceder.', estruturas: ['reto-do-abdome', 'transverso-do-abdome', 'gluteo-maximo'] }
          ],
          dicas: [
            { titulo: 'Encaixe a pelve', texto: 'Aproxime o púbis do umbigo, de leve, antes de tirar os joelhos do chão.' },
            { titulo: 'Aperte os glúteos', texto: 'Glúteo contraído segura a pelve e desfaz o arco exagerado da lombar.' },
            { titulo: 'Costelas para baixo', texto: 'Solte o ar e sinta as costelas de baixo descerem em direção à bacia.' },
            { titulo: 'Qualidade antes do tempo', texto: 'Dez segundos alinhada valem mais que um minuto pendurada na lombar.' }
          ],
          teste: {
            nome: 'Descida da perna com a mão na lombar',
            como: 'Deitada de costas, quadris e joelhos a 90 graus, ponha uma mão sob a lombar. Estenda uma perna devagar até perto do chão, sem deixar a pressão sobre a mão mudar, e volte.',
            referencia: 'Bom: 5 repetições por lado com a pressão constante. Se a lombar descola da mão antes de a perna estender, o abdome ainda não controla a pelve contra o peso das pernas.'
          }
        },
        {
          id: 'quadril-alto',
          nome: 'Quadril alto demais',
          oQueSeVe: 'O quadril sobe acima da linha entre ombros e tornozelos e o corpo forma um V invertido. Os quadris ficam dobrados em vez de estendidos, e os ombros costumam recuar para trás dos cotovelos.',
          pontos: [
            'Quadril acima da linha do corpo',
            'Corpo em V invertido',
            'Quadris dobrados em vez de estendidos',
            'Ombros recuam para trás dos cotovelos',
            'Tronco inclinado, cabeça abaixo do quadril'
          ],
          porQue: 'Subir o quadril encurta a alavanca e alivia o abdome: é a saída mais comum quando o tronco cansa. Os flexores do quadril, que já ajudam a sustentar a prancha, dobram o quadril e levam a bacia para cima, e o glúteo deixa de mantê-lo estendido. O esforço migra para os ombros, que passam a trabalhar com o braço mais elevado. Costuma ser estratégia, não falta de mobilidade, embora flexores do quadril curtos favoreçam. Também pode ser falta de referência: sem espelho, é difícil sentir onde o quadril está.',
          presos: ['psoas-maior', 'iliaco', 'reto-femoral', 'tensor-da-fascia-lata'],
          fracos: ['reto-do-abdome', 'obliquo-externo', 'transverso-do-abdome', 'gluteo-maximo'],
          sobrecarga: ['deltoide', 'trapezio-descendente'],
          articulacaoChave: 'quadril',
          correcao: [
            { passo: 'soltar', titulo: 'Solte a frente do quadril', texto: 'Bolinha na parede ou no chão, na frente do quadril, logo abaixo da ponta da bacia, onde começam o tensor da fáscia lata e o reto femoral. Fique mais para fora, longe da virilha, onde passam nervos e vasos. 30 a 60 s por lado, com pressão tolerável.', estruturas: ['tensor-da-fascia-lata', 'reto-femoral'] },
            { passo: 'mobilizar', titulo: 'Alongamento com o pé no sofá', texto: 'De costas para o sofá, um joelho no chão sobre uma toalha e o peito desse pé apoiado no assento. Encaixe a pelve e suba o tronco até sentir a frente da coxa. 30 a 60 s por lado. Se for forte demais, afaste o joelho do sofá.', estruturas: ['reto-femoral', 'iliaco', 'psoas-maior'] },
            { passo: 'ativar', titulo: 'Ponte de glúteo com isometria', texto: 'Deitada, pés apoiados no chão. Suba o quadril até alinhar joelho, quadril e ombro, aperte os glúteos e segure 20 a 40 s. Sinta a frente do quadril aberta: é a posição que a prancha pede.', estruturas: ['gluteo-maximo'] },
            { passo: 'integrar', titulo: 'Prancha com espelho ou vídeo', texto: 'Faça a prancha de lado para um espelho ou filmando. Desça o quadril até alinhar ombro, quadril e tornozelo, aperte os glúteos e segure 20 a 40 s. Se o quadril voltar a subir, encerre a série.', estruturas: ['reto-do-abdome', 'gluteo-maximo'] }
          ],
          dicas: [
            { titulo: 'Use o espelho ou o celular', texto: 'Filme de lado. Sem referência visual, quase ninguém sente onde o quadril está.' },
            { titulo: 'Abra a frente do quadril', texto: 'Aperte os glúteos e leve o quadril para a linha do corpo, alongando a região da virilha.' },
            { titulo: 'Ombros sobre os cotovelos', texto: 'Se os ombros recuam para trás dos cotovelos, o quadril sobe junto. Traga o peito à frente.' },
            { titulo: 'Séries mais curtas', texto: 'Quadril subindo costuma ser sinal de cansaço. Prefira várias séries curtas e alinhadas.' }
          ],
          teste: {
            nome: 'Prancha filmada de lado',
            como: 'Apoie o celular no chão, de lado para você, e filme 20 s de prancha. Pause o vídeo e trace uma linha imaginária do ombro ao tornozelo.',
            referencia: 'Bom: o quadril fica sobre a linha durante os 20 s. Quadril acima da linha logo no início sugere falta de referência. Subindo só no fim, cansaço do abdome.'
          }
        },
        {
          id: 'cabeca-cai',
          nome: 'Cabeça cai e ombros afundam',
          oQueSeVe: 'A cabeça pende para o chão ou o queixo avança, e o peito afunda entre os braços. As escápulas se aproximam e ficam salientes nas costas, e os ombros sobem para perto das orelhas.',
          pontos: [
            'Cabeça pendurada ou queixo à frente',
            'Peito afunda entre os ombros',
            'Escápulas juntas e salientes (aladas)',
            'Ombros perto das orelhas',
            'Orelha sai da linha do ombro'
          ],
          porQue: 'Na prancha, o tronco fica suspenso entre as escápulas. Quem o afasta do chão é o serrátil anterior, que puxa as escápulas para a frente, em volta das costelas. Quando ele cede, o peito afunda, as escápulas se juntam e o corpo se pendura nas estruturas passivas do ombro. Na cabeça, os extensores do pescoço deixam de sustentá-la e ela pende, ou o queixo avança sem o freio dos flexores profundos, e os suboccipitais encurtam.',
          presos: ['peitoral-menor', 'suboccipitais'],
          fracos: ['serratil-anterior', 'trapezio-ascendente', 'longo-do-pescoco', 'esplenios'],
          sobrecarga: ['trapezio-descendente', 'levantador-da-escapula'],
          articulacaoChave: 'escapula',
          correcao: [
            { passo: 'soltar', titulo: 'Solte o peitoral e o topo do ombro', texto: 'Bolinha na parede, na frente do ombro, logo abaixo da clavícula. Depois, entre o pescoço e o ombro, na parte descendente (superior) do trapézio. 30 a 60 s por região, com pressão leve. Se formigar o braço, mude o ponto.', estruturas: ['peitoral-menor', 'peitoral-maior', 'trapezio-descendente'] },
            { passo: 'mobilizar', titulo: 'Alongue o peitoral no batente da porta', texto: 'Antebraço apoiado no batente, cotovelo na altura do ombro. Dê um passo à frente e gire o tronco para o lado oposto, sem deixar o ombro subir. 30 a 60 s por lado.', estruturas: ['peitoral-maior', 'peitoral-menor'] },
            { passo: 'ativar', titulo: 'Empurre a parede com as escápulas', texto: 'Mãos na parede, braços esticados. Sem dobrar os cotovelos, deixe o peito ir à parede juntando as escápulas. Depois empurre, afastando-as ao máximo, com o queixo levemente recolhido. 10 a 15 repetições lentas.', estruturas: ['serratil-anterior', 'longo-do-pescoco'] },
            { passo: 'integrar', titulo: 'Prancha empurrando o chão', texto: 'Na prancha, empurre o chão com os antebraços até o peito se afastar e as escápulas abrirem. Recolha o queixo de leve e olhe para o chão, entre as mãos. Segure 20 a 40 s.', estruturas: ['serratil-anterior', 'longo-do-pescoco'] }
          ],
          dicas: [
            { titulo: 'Empurre o chão', texto: 'Afaste o peito do chão o tempo todo, como se quisesse deixar as costas largas.' },
            { titulo: 'Pescoço longo', texto: 'Cresça pelo topo da cabeça e recolha o queixo de leve, como um queixo duplo discreto.' },
            { titulo: 'Olhar entre as mãos', texto: 'Olhe para o chão, entre as mãos. Nem para a frente, nem para os pés.' },
            { titulo: 'Ombros longe das orelhas', texto: 'Deslize os ombros em direção ao quadril antes de começar e mantenha esse espaço.' }
          ],
          teste: {
            nome: 'Flexão na parede (escápula alada)',
            como: 'De frente para a parede, mãos apoiadas na altura dos ombros. Faça 10 flexões lentas enquanto alguém observa ou filma suas costas, com as escápulas à mostra.',
            referencia: 'Bom: as escápulas deslizam coladas às costelas. Borda interna saltando sugere serrátil anterior sem controle. Diferença grande entre os lados merece avaliação profissional.'
          }
        }
      ]
    },

    /* ========================== FLEXÃO DE BRAÇO ========================== */
    {
      id: 'flexao-de-braco',
      nome: 'Flexão de braço',
      nomeCurto: 'Flexão de braço',
      padrao: 'Empurrar',
      descricao: 'Empurrar horizontal com o peso do corpo: uma prancha que se move. Peitoral maior, deltoide e tríceps braquial fazem a força, enquanto abdome, glúteos e serrátil anterior mantêm o corpo em bloco. Vale observar porque mostra se o tronco e as escápulas sustentam o trabalho dos braços.',
      comoFazer: [
        'Mãos no chão, um pouco mais abertas que os ombros, dedos para a frente e corpo em prancha.',
        'Firme abdome e glúteos e desça em bloco, com os cotovelos a cerca de 45 graus do tronco.',
        'Leve o peito até perto do chão, sem deixar a cabeça ou o quadril chegarem antes.',
        'Empurre o chão até estender os cotovelos e afastar as escápulas no alto.',
        'Se ainda não der no chão, apoie as mãos na parede ou numa cadeira firme encostada na parede.'
      ],
      ideal: {
        pontos: [
          'Corpo em bloco, da cabeça ao calcanhar',
          'Cotovelos a cerca de 45 graus',
          'Escápulas deslizam nas costelas',
          'Pescoço longo, queixo recolhido',
          'Antebraços verticais no fundo'
        ],
        explicacao: 'Na descida, peitoral maior, parte anterior do deltoide e tríceps braquial freiam o corpo. Na subida, empurram. As escápulas se aproximam na descida e se afastam na subida, levadas pelo serrátil anterior. Abdome e glúteos impedem que a lombar afunde. Assim a carga se divide entre ombro, cotovelo e punho, sem concentrar em um só.',
        ativacao: {
          principais: ['peitoral-maior', 'deltoide', 'triceps-braquial', 'serratil-anterior'],
          estabilizadores: ['reto-do-abdome', 'obliquo-externo', 'transverso-do-abdome', 'gluteo-maximo', 'infraespinal', 'subescapular', 'trapezio-ascendente', 'longo-do-pescoco']
        }
      },
      compensacoes: [
        {
          id: 'lombar-afunda',
          nome: 'Lombar afunda',
          oQueSeVe: 'O quadril desce antes do peito e a lombar forma um arco. Na subida, os ombros sobem primeiro e o quadril vem depois, como uma onda.',
          pontos: [
            'Quadril desce antes do peito',
            'Lombar em arco fundo',
            'Sobe em onda, ombros primeiro',
            'Costelas abertas, barriga solta',
            'Pelve tomba para a frente'
          ],
          porQue: 'A flexão é uma prancha em movimento. Se reto do abdome, oblíquos e glúteos não mantêm costelas e pelve alinhadas, a lombar estende e o tronco deixa de transmitir a força dos braços. Também acontece quando os braços ainda não dão conta do peso: o corpo sobe em partes para facilitar. Flexores do quadril curtos podem puxar a pelve para a frente e somar. O teste separa falta de controle do tronco de falta de força de empurrar.',
          presos: ['psoas-maior', 'iliaco', 'reto-femoral'],
          fracos: ['reto-do-abdome', 'obliquo-externo', 'obliquo-interno', 'transverso-do-abdome', 'gluteo-maximo'],
          sobrecarga: ['eretores-da-espinha'],
          articulacaoChave: 'lombar',
          correcao: [
            { passo: 'soltar', titulo: 'Solte a frente do quadril', texto: 'Bolinha na frente do quadril, logo abaixo da ponta da bacia, na parede ou deitada de bruços. Fique mais para fora, longe da virilha, onde passam nervos e vasos. 30 a 60 s por lado, com pressão tolerável e respiração solta.', estruturas: ['tensor-da-fascia-lata', 'reto-femoral'] },
            { passo: 'mobilizar', titulo: 'Gato e vaca com foco na pelve', texto: 'Em quatro apoios, arredonde a lombar levando o cóccix para baixo, soltando o ar. Volte só até a posição neutra, sem afundar. 10 a 15 repetições lentas, para aprender o encaixe da pelve.', estruturas: ['eretores-da-espinha', 'multifidos'] },
            { passo: 'ativar', titulo: 'Prancha alta com pelve encaixada', texto: 'Na posição alta da flexão, mãos sob os ombros. Encaixe a pelve, aperte os glúteos e aproxime as costelas da bacia. Segure 20 a 40 s sem deixar o quadril descer.', estruturas: ['reto-do-abdome', 'obliquo-externo', 'transverso-do-abdome', 'gluteo-maximo'] },
            { passo: 'integrar', titulo: 'Flexão inclinada em bloco', texto: 'Mãos numa cadeira firme encostada na parede. Desça em 3 s, com peito e quadril juntos, e suba em bloco. Faça 5 a 8 repetições. Quando ficar fácil, use um apoio mais baixo, como um degrau.', estruturas: ['peitoral-maior', 'triceps-braquial', 'reto-do-abdome'] }
          ],
          dicas: [
            { titulo: 'Prancha que se move', texto: 'Monte a prancha antes da primeira repetição e mantenha até a última.' },
            { titulo: 'Peito e quadril juntos', texto: 'Peito e quadril descem e sobem ao mesmo tempo, como uma tábua.' },
            { titulo: 'Aperte os glúteos', texto: 'Glúteos firmes seguram a pelve e evitam o arco exagerado da lombar.' },
            { titulo: 'Facilite sem perder a forma', texto: 'Se a lombar cede, suba o apoio das mãos. Flexão inclinada bem alinhada treina mais que flexão torta no chão.' }
          ],
          teste: {
            nome: 'Prancha alta por 30 s',
            como: 'Fique na posição alta da flexão, mãos sob os ombros e corpo em linha. Filme de lado ou use um espelho e segure 30 s.',
            referencia: 'Bom: 30 s sem o quadril descer nem subir. Se a linha se perde parada, o limite está no tronco. Se só se perde ao dobrar os braços, falta força de empurrar: use a flexão inclinada.'
          }
        },
        {
          id: 'cotovelos-abertos',
          nome: 'Cotovelos abertos demais',
          oQueSeVe: 'Os cotovelos apontam para os lados, perto de 90 graus em relação ao tronco, e o corpo visto de cima forma um T. As mãos costumam ficar altas, na linha do pescoço, e os ombros sobem em direção às orelhas.',
          pontos: [
            'Cotovelos a 90 graus do tronco, em T',
            'Mãos altas, na linha do pescoço',
            'Ombros sobem para as orelhas',
            'Dedos virados para dentro',
            'Ombro rola para a frente no fundo'
          ],
          porQue: 'Com o braço aberto a 90 graus, o ombro recebe a carga em abdução, com a frente da articulação esticada no fundo. Essa posição tende a deixar menos espaço para os tendões do manguito rotador sob o acrômio, sobretudo se as mãos giram para dentro, e costuma incomodar ombros sensíveis. Aparece quando as mãos ficam altas ou abertas demais, quando peitorais e latíssimo do dorso puxam o braço em rotação medial, ou quando tríceps e serrátil anterior são o elo fraco.',
          presos: ['peitoral-maior', 'peitoral-menor', 'latissimo-do-dorso'],
          fracos: ['triceps-braquial', 'serratil-anterior', 'trapezio-ascendente', 'infraespinal', 'redondo-menor'],
          sobrecarga: ['supraespinal', 'biceps-braquial', 'trapezio-descendente'],
          articulacaoChave: 'ombro',
          correcao: [
            { passo: 'soltar', titulo: 'Solte peitoral e latíssimo do dorso', texto: 'Bolinha na parede, na frente do ombro, abaixo da clavícula. Depois, rolo na lateral das costas, abaixo da axila. 30 a 60 s por região, com pressão leve perto da axila, onde passam nervos e vasos.', estruturas: ['peitoral-maior', 'peitoral-menor', 'latissimo-do-dorso'] },
            { passo: 'mobilizar', titulo: 'Rotação lateral com cabo de vassoura', texto: 'Cotovelos dobrados a 90 graus e colados ao corpo, cabo de vassoura nas duas mãos. Com uma mão, empurre o cabo para girar o outro antebraço para fora, sem afastar o cotovelo das costelas. 10 a 15 por lado, devagar.', estruturas: ['subescapular', 'peitoral-maior'] },
            { passo: 'ativar', titulo: 'Rotação lateral com elástico', texto: 'Cotovelo dobrado a 90 graus, com uma toalha enrolada entre o braço e as costelas. Gire o antebraço para fora contra o elástico, sem deixar a toalha cair. 10 a 15 repetições lentas por lado.', estruturas: ['infraespinal', 'redondo-menor'] },
            { passo: 'integrar', titulo: 'Flexão inclinada em flecha', texto: 'Mãos numa cadeira firme encostada na parede, na linha do peito. Faça força como se fosse girar as mãos para fora, sem movê-las, e desça em 3 s com os cotovelos a cerca de 45 graus do tronco. 5 a 8 repetições.', estruturas: ['triceps-braquial', 'peitoral-maior', 'serratil-anterior'] }
          ],
          dicas: [
            { titulo: 'Flecha, não T', texto: 'Vistos de cima, braços e tronco formam uma seta. Cotovelos a cerca de 45 graus do corpo.' },
            { titulo: 'Parafuse as mãos no chão', texto: 'Sem mover as mãos, faça força para girá-las para fora. O braço roda e o cotovelo se aproxima do tronco.' },
            { titulo: 'Mãos na linha do peito', texto: 'No fundo da descida, as mãos ficam ao lado do peito, não ao lado do pescoço.' },
            { titulo: 'Ombros longe das orelhas', texto: 'Mantenha o pescoço livre. Se os ombros sobem, facilite o exercício.' }
          ],
          teste: {
            nome: 'Braços na parede',
            como: 'Encoste calcanhares, quadril, costas e cabeça na parede. Abra os braços em forma de cacto, cotovelos a 90 graus na altura dos ombros, e tente encostar cotovelos e dorso das mãos na parede sem arquear a lombar.',
            referencia: 'Bom: cotovelos e punhos tocam a parede com as costelas baixas. Se não tocam, falta rotação lateral do ombro ou extensão da coluna torácica, o que pode favorecer o cotovelo aberto.'
          }
        },
        {
          id: 'cabeca-projetada',
          nome: 'Cabeça projetada à frente',
          oQueSeVe: 'O queixo avança e o nariz chega ao chão muito antes do peito. O pescoço estica para a frente, a nuca dobra e a parte alta das costas arredonda.',
          pontos: [
            'Queixo avança em direção ao chão',
            'Nariz chega antes do peito',
            'Nuca dobrada e encurtada',
            'Parte alta das costas arredonda',
            'Cotovelos dobram pouco, peito fica alto'
          ],
          porQue: 'Levar a cabeça ao chão dá a sensação de descer mais sem que os braços dobrem tanto: é um atalho quando falta força no fundo. Nessa protração da cabeça, a parte baixa do pescoço flete e a parte alta estende. Suboccipitais e esternocleidomastóideo encurtam, e os flexores profundos (longo do pescoço e longo da cabeça) deixam de segurar o queixo. Coluna torácica rígida e serrátil anterior que cede levam o peito a afundar, e a cabeça vai junto.',
          presos: ['suboccipitais', 'esternocleidomastoideo', 'peitoral-menor'],
          fracos: ['longo-do-pescoco', 'serratil-anterior', 'trapezio-ascendente'],
          sobrecarga: ['levantador-da-escapula', 'trapezio-descendente', 'esplenios'],
          articulacaoChave: 'cervical',
          correcao: [
            { passo: 'soltar', titulo: 'Solte a base do crânio', texto: 'Deitada de costas, bolinha sob a base do crânio, um pouco ao lado da linha média. Deixe o peso da cabeça agir e faça um aceno de sim bem pequeno. 30 a 60 s por lado, com pressão leve. Se der tontura, pare.', estruturas: ['suboccipitais'] },
            { passo: 'mobilizar', titulo: 'Extensão torácica no rolo', texto: 'Deitada com o rolo atravessado sob a parte alta das costas, mãos apoiando a cabeça. Estenda a coluna sobre o rolo e volte, 10 a 15 vezes, sem arquear a lombar. Mude o rolo de altura duas ou três vezes.', estruturas: [] },
            { passo: 'ativar', titulo: 'Aceno de queixo deitada', texto: 'Deitada de costas, cabeça no chão ou numa toalha fina. Faça um sim pequeno, alongando a nuca, sem tirar a cabeça do apoio nem saltar os músculos da frente do pescoço. 10 a 15 repetições lentas, 3 s em cada.', estruturas: ['longo-do-pescoco'] },
            { passo: 'integrar', titulo: 'Flexão com alvo para o peito', texto: 'Ponha uma toalha dobrada no chão, na linha do peito. Com o queixo recolhido, desça em 3 s até o peito tocar a toalha antes do nariz. 5 a 8 repetições. Se pesar, faça com as mãos numa cadeira firme encostada na parede.', estruturas: ['longo-do-pescoco', 'serratil-anterior', 'peitoral-maior'] }
          ],
          dicas: [
            { titulo: 'Peito chega primeiro', texto: 'O alvo é o peito, não o nariz. Se a cabeça chega antes, o pescoço está fazendo o caminho dos braços.' },
            { titulo: 'Queixo duplo discreto', texto: 'Recolha o queixo de leve e mantenha a nuca longa durante toda a repetição.' },
            { titulo: 'Olhar à frente das mãos', texto: 'Olhe para o chão, um palmo à frente das mãos. Olhar para a frente dobra a nuca.' },
            { titulo: 'Menos amplitude, mais controle', texto: 'Desça só até onde o pescoço continua alinhado. A amplitude cresce junto com a força.' }
          ],
          teste: {
            nome: 'Cabeça na parede',
            como: 'Em pé, encoste calcanhares, quadril e escápulas na parede e olhe para a frente. Veja se a parte de trás da cabeça encosta na parede sem você levantar o queixo.',
            referencia: 'Bom: a cabeça encosta com o olhar na horizontal. Se sobra distância, ou só encosta levantando o queixo, a cabeça costuma ficar à frente também em repouso.'
          }
        }
      ]
    }
  ]);
})(window.CinesiAtlas);
