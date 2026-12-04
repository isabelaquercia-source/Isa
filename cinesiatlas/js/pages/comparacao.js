/* CinesiAtlas · página Comparação biomecânica.
   O movimento bem feito ao lado da compensação, em dois bonecos 3D sincronizados (CA.Rig), com uma barra de
   controles única. Ao lado (ou embaixo, em telas estreitas) fica a ficha da compensação: o que se vê, por que
   acontece, músculos envolvidos (mini mapas do CA.Atlas), dicas, sequência de correção, teste rápido e o
   passo a passo do movimento.

   Rota: #comparacao-<id do movimento>. A compensação escolhida em cada movimento, a vista e as opções ficam em
   CA.store('comparacao').

   A tela não depende de a biblioteca de movimentos do boneco estar completa: se CA.RigMovs[id] não existe, ou a
   compensação não está em def.compensacoes, o painel mostra "animação em preparação" e todo o texto continua
   funcionando. Sem WebGL, um aviso ocupa o lugar dos bonecos.

   Composição (css/comparacao.css):
     >= 1080 px  palco à esquerda (sempre visível) e ficha rolando à direita;
     <  1080 px  uma coluna; os bonecos ficam lado a lado nos movimentos em pé e empilhados nos deitados.
   As listas de conferência ficam sob cada boneco quando há espaço (janela larga e alta); senão abrem a ficha. */
(function (CA) {
  'use strict';
  var h = CA.h, U = CA.util;

  var CHAVE = 'comparacao';
  var VISTAS = [
    { value: 'lateral', label: 'Lateral' },
    { value: 'frontal', label: 'Frontal' },
    { value: 'posterior', label: 'Posterior' },
    { value: 'tres-quartos', label: '3/4', nome: 'Três quartos' }
  ];
  var VISTA_EXTRA = { value: 'superior', label: 'De cima' };
  var NOME_VISTA = { 'lateral': 'lateral', 'frontal': 'frontal', 'posterior': 'posterior', 'tres-quartos': 'três quartos', 'superior': 'de cima' };
  /* movimentos feitos no chão (usado só quando a definição do boneco ainda não chegou) */
  var DEITADOS = { 'prancha': 1, 'flexao-de-braco': 1, 'ponte-de-gluteo': 1 };
  var PASSOS = {
    soltar: { rotulo: 'Soltar', tom: 'accent' },
    mobilizar: { rotulo: 'Mobilizar', tom: 'accent' },
    ativar: { rotulo: 'Ativar', tom: 'indigo' },
    integrar: { rotulo: 'Integrar', tom: 'brand' }
  };
  var TOM_PAPEL = { sobrecarga: 'danger', preso: 'accent', fraco: 'indigo', ideal: 'brand' };
  var PAPEL_ART = { mobilidade: 'Pede mobilidade', estabilidade: 'Pede estabilidade' };

  var pref = null;                                        // preferências guardadas
  var E = { mov: null, comp: null, vista: 'lateral', intensidade: 1 };
  var el = {};                                            // referências do DOM
  var rigs = null;                                        // { a, b, chaveA, chaveB } ou null (sem WebGL)
  var minis = {};                                         // { anterior, posterior } do CA.Atlas
  var pickers = [];
  var mqAmplo = null, mqColuna = null;
  var tocava = null, arrastando = false, retomar = false, primeira = true;
  var cacheDeitado = {};
  var ultimoTempo = '', ultimoScrub = -1;

  /* ---------------- preferências ---------------- */
  function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function lerPref() {
    var p = obj(CA.store.get(CHAVE, null)), s = obj(p.sobre);
    return {
      mov: typeof p.mov === 'string' ? p.mov : null,
      comps: obj(p.comps), vistas: obj(p.vistas),
      sobre: { linhas: s.linhas !== false, marcadores: s.marcadores !== false, angulos: !!s.angulos },
      cores: p.cores !== false,
      vel: p.vel === 0.5 ? 0.5 : 1,
      opcoes: !!p.opcoes,
      orbita: typeof p.orbita === 'boolean' ? p.orbita : null      // null = automático (ligado quando a página não rola)
    };
  }
  function gravar() { CA.store.set(CHAVE, pref); }

  /* ---------------- conteúdo ---------------- */
  function lista(v) { return Array.isArray(v) ? v : []; }
  function movDe(id) { return id ? CA.data.get('movimentos', id) : null; }
  function compDe(m, id) { return lista(m && m.compensacoes).filter(function (c) { return c.id === id; })[0] || null; }
  function movAtual() { return movDe(E.mov); }
  function compAtual() { return compDe(movAtual(), E.comp); }
  function nomeEstrutura(id) { var e = CA.data.get('estruturas', id); return e ? e.nome : id; }
  function mapaComp(c) {
    var m = {};
    function por(ids, papel) { lista(ids).forEach(function (id) { if (!m[id]) m[id] = papel; }); }
    if (c) { por(c.sobrecarga, 'sobrecarga'); por(c.presos, 'preso'); por(c.fracos, 'fraco'); }
    return m;
  }
  function mapaIdeal(mv) {
    var m = {};
    lista(mv && mv.ideal && mv.ideal.ativacao && mv.ideal.ativacao.principais).forEach(function (id) { m[id] = 'ideal'; });
    return m;
  }
  /* Separa um texto em frases, para o parágrafo longo virar lista (REGRAS DE TEXTO, item 4). */
  function frases(txt) {
    var partes = String(txt || '').split(/([.!?]+)\s+(?=[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ0-9"“(])/), out = [];
    for (var i = 0; i < partes.length; i += 2) { var s = (partes[i] + (partes[i + 1] || '')).trim(); if (s) out.push(s); }
    return out;
  }
  function corpo(txt, classe) {
    var fr = frases(txt);
    if (fr.length >= 3 || (fr.length === 2 && String(txt).length > 170)) return h('ul', { class: 'bullets' + (classe ? ' ' + classe : '') }, fr.map(function (f) { return h('li', null, f); }));
    return h('p', { class: classe || null }, String(txt || ''));
  }

  /* ---------------- boneco: o que já tem animação ---------------- */
  function defRig(movId) { return (CA.RigMovs || {})[movId] || null; }
  function disponivel() {
    var d = defRig(E.mov);
    return { ideal: !!d, comp: !!(d && d.compensacoes && d.compensacoes[E.comp]) };
  }
  function vistaIndicada() {
    var d = defRig(E.mov), v = d ? ((d.vistas && d.vistas[E.comp]) || d.vista) : null;
    return v && NOME_VISTA[v] ? v : 'lateral';
  }
  function ehDeitado(movId) {
    if (movId in cacheDeitado) return cacheDeitado[movId];
    var d = defRig(movId), r = null;
    if (d) {
      try {
        var p = d.pose(d.repouso != null ? d.repouso : 0.5, { id: 'ideal', k: 0 }, d.params || {});
        if (p && p.base) r = p.base === 'prono' || p.base === 'supino';
      } catch (e) { /* decide pelo enquadre */ }
      if (r == null && d.enquadre && d.enquadre.largura && d.enquadre.altura) r = d.enquadre.largura / d.enquadre.altura > 1.25;
    }
    if (r == null) return !!DEITADOS[movId];          // sem definição: não guarda, ela pode chegar depois
    cacheDeitado[movId] = r; return r;
  }

  /* Os seletores mostram só o que o boneco já sabe animar; se nada chegou ainda, mostram tudo (em preparação). */
  function movsVisiveis() {
    var todos = CA.data.movimentos, com = todos.filter(function (m) { return !!defRig(m.id); });
    return com.length ? com : todos;
  }
  function compsVisiveis(mv) {
    var d = defRig(mv && mv.id), cs = lista(mv && mv.compensacoes);
    var com = d && d.compensacoes ? cs.filter(function (c) { return !!d.compensacoes[c.id]; }) : [];
    return com.length ? com : cs;
  }

  /* ---------------- pequenos construtores ---------------- */
  function rotulo(texto, tom, tag) {
    return h(tag || 'h3', { class: 'section-label' + (tom ? ' section-label--' + tom : '') }, texto);
  }
  function etiqueta(id, tom) {
    var nome = nomeEstrutura(id);
    return h('button', { type: 'button', class: 'chip cp-tag' + (tom ? ' chip--' + tom : ' chip--outline'), title: 'Abrir a ficha de ' + nome,
      onClick: function () { CA.go('anatomia', id); } }, h('span', null, nome));
  }
  function etiquetas(ids, tomDe) {
    return h('div', { class: 'cp-tags' }, lista(ids).map(function (id) { return etiqueta(id, typeof tomDe === 'function' ? tomDe(id) : tomDe); }));
  }
  function itemCheck(texto, ok) {
    return h('li', null, h('span', { class: 'cp-marca' }, CA.icon(ok ? 'check' : 'x', { size: ok ? 14 : 18, stroke: ok ? 3 : 2.6 })), h('span', null, texto));
  }

  /* Seletor em lista suspensa: botão com rótulo e valor + lista de opções com subtítulo.
     api: el, setItens([{ value, titulo, sub, nota }], valor), setValor(valor), fechar() */
  function seletor(o) {
    var idLista = U.uid('cp-lista'), itens = [], valor = null;
    var valorEl = h('span', { class: 'cp-pick__valor' });
    var btn = h('button', { type: 'button', class: 'cp-pick__btn', 'aria-haspopup': 'true', 'aria-expanded': 'false', 'aria-controls': idLista },
      h('span', { class: 'cp-pick__texto' }, h('span', { class: 'cp-pick__rotulo' }, o.rotulo), valorEl),
      CA.icon('chevrons-up-down', { size: 18 }));
    var listaEl = h('div', { class: 'cp-pick__lista', id: idLista, role: 'group', 'aria-label': o.rotulo, hidden: true });
    var box = h('div', { class: 'cp-pick' + (o.classe ? ' ' + o.classe : '') }, btn, listaEl);
    function botoes() { return Array.prototype.slice.call(listaEl.querySelectorAll('button')); }
    function aberto() { return !listaEl.hidden; }
    function fechar(foco) {
      if (!aberto()) return;
      listaEl.hidden = true; btn.setAttribute('aria-expanded', 'false');
      if (foco) btn.focus();
    }
    function abrir() {
      pickers.forEach(function (p) { if (p !== api) p.fechar(); });
      listaEl.hidden = false; btn.setAttribute('aria-expanded', 'true');
      var atual = listaEl.querySelector('[aria-current="true"]') || botoes()[0];
      if (atual) { atual.focus(); if (atual.scrollIntoView) atual.scrollIntoView({ block: 'nearest' }); }
    }
    function pintar() {
      var it = itens.filter(function (i) { return i.value === valor; })[0];
      valorEl.textContent = it ? it.titulo : '';
      botoes().forEach(function (b) { if (b.dataset.value === valor) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    }
    btn.addEventListener('click', function () { if (aberto()) fechar(); else abrir(); });
    box.addEventListener('keydown', function (e) {
      if (!aberto()) { if (e.target === btn && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); abrir(); } return; }
      var bs = botoes(), i = bs.indexOf(document.activeElement);
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); fechar(true); }
      else if (e.key === 'Tab') fechar();
      else if (e.key === 'ArrowDown') { e.preventDefault(); bs[(i + 1) % bs.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); bs[(i - 1 + bs.length) % bs.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); bs[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); bs[bs.length - 1].focus(); }
    });
    document.addEventListener('pointerdown', function (e) { if (aberto() && !box.contains(e.target)) fechar(); });
    var api = {
      el: box, fechar: fechar,
      setItens: function (novos, v) {
        itens = novos; valor = v; CA.clear(listaEl);
        itens.forEach(function (it) {
          listaEl.appendChild(h('button', { type: 'button', class: 'list-row cp-pick__item', dataset: { value: it.value },
            onClick: function () { fechar(true); if (it.value !== valor) o.aoEscolher(it.value); } },
            h('span', { class: 'grow' },
              h('span', { class: 'list-row__title' }, it.titulo),
              it.sub ? h('span', { class: 'list-row__sub' }, it.sub) : null),
            it.nota ? h('span', { class: 'cp-pick__nota' }, it.nota) : null,
            CA.icon('check', { size: 18, class: 'cp-pick__check' })));
        });
        pintar();
      },
      setValor: function (v) { valor = v; pintar(); }
    };
    pickers.push(api);
    return api;
  }

  /* ---------------- cabeçalho ---------------- */
  function cabecalho() {
    el.pickMov = seletor({ rotulo: 'Movimento', classe: 'cp-pick--mov', aoEscolher: function (id) { selecionar(id, null); } });
    el.pickComp = seletor({ rotulo: 'Compensação', classe: 'cp-pick--comp', aoEscolher: function (id) { selecionar(E.mov, id); } });
    function passo(d) {
      var cs = compsVisiveis(movAtual()); if (cs.length < 2) return;
      var i = cs.map(function (c) { return c.id; }).indexOf(E.comp);
      selecionar(E.mov, cs[(i + d + cs.length) % cs.length].id);
    }
    el.anterior = h('button', { type: 'button', class: 'icon-btn cp-seta', 'aria-label': 'Compensação anterior', title: 'Compensação anterior', onClick: function () { passo(-1); } }, CA.icon('chevron-left'));
    el.proxima = h('button', { type: 'button', class: 'icon-btn cp-seta', 'aria-label': 'Próxima compensação', title: 'Próxima compensação', onClick: function () { passo(1); } }, CA.icon('chevron-right'));
    return h('header', { class: 'cp-head' },
      h('h1', { class: 'page-title cp-titulo' }, 'Comparação ', h('span', null, 'biomecânica')),
      h('div', { class: 'cp-pickers' },
        el.pickMov.el,
        h('div', { class: 'cp-pickers__comp' }, el.pickComp.el, el.anterior, el.proxima)));
  }

  /* ---------------- palco ---------------- */
  function painelCab(tipo) {
    var sub = h('p', { class: 'cp-cab__sub' });
    el[tipo === 'ideal' ? 'subIdeal' : 'subComp'] = sub;
    return h('div', { class: 'cp-cab cp-cab--' + tipo },
      h('span', { class: 'cp-cab__icone' }, CA.icon(tipo === 'ideal' ? 'circle-check' : 'triangle-alert', { size: 22 })),
      h('div', { class: 'cp-cab__texto' },
        h('h2', { class: 'cp-cab__titulo' }, tipo === 'ideal' ? 'Movimento correto' : 'Compensação'), sub));
  }
  function prancha(tipo) {
    var host = h('div', { class: 'cp-rig' });
    var espera = h('div', { class: 'cp-espera', hidden: true },
      CA.icon('timer', { size: 22 }),
      h('strong', null, 'Animação em preparação'),
      h('span', null, 'As listas e os textos desta comparação já estão completos.'));
    var p = h('div', { class: 'plate cp-plate cp-plate--' + tipo, role: 'img' }, host, espera);
    p._host = host; p._espera = espera;
    return p;
  }
  function listaConferencia(tipo) {
    var ul = h('ul', { class: 'checks cp-checks ' + (tipo === 'ideal' ? 'checks--ok' : 'checks--bad') });
    var box = h('div', { class: 'cp-conf__lista cp-conf__lista--' + tipo },
      rotulo(tipo === 'ideal' ? 'Pontos certos' : 'Sinais da compensação', tipo === 'ideal' ? null : 'danger', 'h3'), ul);
    box._ul = ul;
    return box;
  }

  function interruptor(texto, ligado, aoMudar) {
    var id = U.uid('cp-sw');
    var sw = CA.ui.switch({ id: id, label: texto, checked: ligado, onChange: aoMudar });
    var box = h('div', { class: 'cp-sw' }, h('label', { class: 'cp-sw__txt', for: id }, texto), sw);
    box.input = sw.input;
    return box;
  }
  function pintarFaixa(input) {
    var min = Number(input.min) || 0, max = Number(input.max) || 100;
    input.style.setProperty('--fill', ((Number(input.value) - min) / (max - min) * 100).toFixed(1) + '%');
  }

  function barra() {
    el.play = h('button', { type: 'button', class: 'icon-btn icon-btn--solid cp-play', 'aria-label': 'Tocar', onClick: function () { if (rigs && !el.play.disabled) rigs.a.toggle(); } }, CA.icon('play', { size: 22 }));
    el.scrub = h('input', { type: 'range', class: 'range cp-scrub', min: 0, max: 1000, step: 1, value: 0, 'aria-label': 'Posição no ciclo do movimento' });
    el.tempo = h('span', { class: 'cp-tempo mono num', 'aria-hidden': 'true' }, '0:00 / 0:00');
    function soltar() { if (!arrastando) return; arrastando = false; if (retomar && rigs) rigs.a.play(); retomar = false; }
    el.scrub.addEventListener('pointerdown', function () { if (!rigs || arrastando) return; arrastando = true; retomar = rigs.a.isPlaying(); rigs.a.pause(); });
    el.scrub.addEventListener('input', function () {
      var t = Number(el.scrub.value) / 1000; pintarFaixa(el.scrub);
      if (rigs) rigs.a.seek(Math.min(t, 0.9995));
      pintarTempo(t);
    });
    ['pointerup', 'pointercancel', 'change'].forEach(function (ev) { el.scrub.addEventListener(ev, soltar); });

    el.vistasHost = h('div', { class: 'cp-vista__seg' });
    el.vistaBox = h('div', { class: 'cp-vista' }, h('span', { class: 'field__label', 'aria-hidden': 'true' }, 'Vista'), el.vistasHost);

    el.intens = h('input', { type: 'range', class: 'range range--danger', min: 0, max: 100, step: 5, value: 100, id: 'cp-intens' });
    el.intensValor = h('span', { class: 'cp-intens__valor mono num' }, '100%');
    el.intens.addEventListener('input', function () {
      E.intensidade = Number(el.intens.value) / 100; pintarIntensidade();
      if (rigs) rigs.b.setIntensidade(E.intensidade);
    });
    el.intensBox = h('div', { class: 'cp-intens' },
      h('div', { class: 'cp-intens__topo' }, h('label', { class: 'field__label', for: 'cp-intens' }, 'Intensidade', h('span', { class: 'sr-only' }, ' da compensação')), el.intensValor),
      el.intens);

    el.opcBtn = h('button', { type: 'button', class: 'btn cp-opc-btn', 'aria-expanded': 'false', 'aria-controls': 'cp-opcoes',
      onClick: function () { pref.opcoes = !pref.opcoes; gravar(); pintarOpcoes(); } },
      CA.icon('sliders-horizontal', { size: 18 }), h('span', null, 'Opções'));

    el.vel = CA.ui.seg({ label: 'Velocidade', value: String(pref.vel), options: [{ value: '0.5', label: '0,5×' }, { value: '1', label: '1×' }],
      onChange: function (v) { pref.vel = v === '0.5' ? 0.5 : 1; gravar(); if (rigs) rigs.a.setVelocidade(pref.vel); } });
    el.swLinhas = interruptor('Linhas', pref.sobre.linhas, function (on) { pref.sobre.linhas = on; gravar(); aplicarSobre(); });
    el.swMarcas = interruptor('Marcadores', pref.sobre.marcadores, function (on) { pref.sobre.marcadores = on; gravar(); aplicarSobre(); });
    el.swAngulos = interruptor('Ângulos', pref.sobre.angulos, function (on) { pref.sobre.angulos = on; gravar(); aplicarSobre(); });
    el.swCores = interruptor('Cores dos músculos', pref.cores, function (on) { pref.cores = on; gravar(); aplicarCores(); });
    el.swOrbita = interruptor('Arrastar para girar', orbitaLigada(), function (on) { pref.orbita = on; gravar(); aplicarOrbita(); });
    el.opc = h('div', { class: 'cp-opc', id: 'cp-opcoes', hidden: true },
      h('div', { class: 'cp-opc__vel' }, h('span', { class: 'field__label', 'aria-hidden': 'true' }, 'Velocidade'), el.vel),
      h('div', { class: 'cp-opc__sws' }, el.swLinhas, el.swMarcas, el.swAngulos, el.swCores, el.swOrbita),
      el.dicaOrbita = h('p', { class: 'cp-opc__dica' }, 'Arraste um boneco para girar os dois. Dois toques voltam à vista escolhida.'));

    return h('div', { class: 'cp-ctrl', role: 'group', 'aria-label': 'Controles dos dois bonecos' },
      h('div', { class: 'cp-ctrl__tempo' }, el.play, el.scrub, el.tempo),
      h('div', { class: 'cp-ctrl__linha' }, el.vistaBox, el.intensBox, el.opcBtn),
      el.opc);
  }
  function montarVistas() {
    var ind = vistaIndicada(), ops = VISTAS.slice();
    if (ind === 'superior' || E.vista === 'superior') ops.push(VISTA_EXTRA);
    var assinatura = ops.length + ':' + ind;
    if (el.vistas && el.vistas._assinatura === assinatura) { el.vistas.setValue(E.vista); return; }
    el.vistas = CA.ui.seg({ label: 'Vista', value: E.vista, block: true, options: ops.map(function (v) { return { value: v.value, label: v.label }; }),
      onChange: function (v) {
        E.vista = v;
        var k = E.mov + ':' + E.comp;
        if (v === vistaIndicada()) delete pref.vistas[k]; else pref.vistas[k] = v;
        gravar(); aplicarVista(true);
      } });
    el.vistas._assinatura = assinatura;
    Array.prototype.forEach.call(el.vistas.querySelectorAll('.seg__btn'), function (b) {
      var v = ops.filter(function (x) { return x.value === b.dataset.value; })[0];
      var nome = (v && v.nome) || (v && v.label) || '';
      if (b.dataset.value === ind) { b.dataset.indicada = 'true'; b.title = 'Vista ' + NOME_VISTA[ind] + ': a indicada para esta compensação'; b.setAttribute('aria-label', nome + ' (vista indicada)'); }
      else if (v && v.nome) { b.title = v.nome; b.setAttribute('aria-label', v.nome); }
    });
    CA.clear(el.vistasHost).appendChild(el.vistas);
  }

  function palco() {
    el.plateA = prancha('ideal'); el.plateB = prancha('comp');
    el.slotA = h('div', { class: 'cp-slot cp-slot--ideal' }); el.slotB = h('div', { class: 'cp-slot cp-slot--comp' });
    el.sem3d = h('div', { class: 'callout callout--info cp-sem3d', hidden: true }, CA.icon('info'),
      h('div', null, h('strong', null, 'Este navegador não abriu a visualização 3D. '), 'As listas de conferência e os textos descrevem o movimento certo e a compensação.'));
    el.ctrl = barra();
    el.stage = h('section', { class: 'card cp-stage', 'aria-label': 'Os dois bonecos, lado a lado' },
      painelCab('ideal'), el.plateA, el.slotA,
      painelCab('comp'), el.plateB, el.slotB,
      el.sem3d, el.ctrl);
    return el.stage;
  }

  /* ---------------- ficha ---------------- */
  function bloco(chave, titulo, tom, extra) {
    var corpoEl = h('div', { class: 'cp-bloco__corpo' });
    el[chave] = corpoEl;
    return h('section', { class: 'bloco bloco--fio cp-bloco cp-bloco--' + chave }, rotulo(titulo, tom), corpoEl, extra || null);
  }
  function ficha() {
    el.listaA = listaConferencia('ideal'); el.listaB = listaConferencia('comp');
    el.confListas = h('div', { class: 'cp-conf__listas' });
    el.conf = h('section', { class: 'bloco bloco--fio cp-bloco cp-conf' }, rotulo('Pontos de conferência'), el.confListas);

    /* mini mapas: criados uma vez; a pintura muda a cada compensação */
    el.miniA = h('div', { class: 'cp-mini__fig' }); el.miniP = h('div', { class: 'cp-mini__fig' });
    el.minis = h('div', { class: 'cp-minis', 'aria-hidden': 'true' },
      h('figure', { class: 'cp-mini' }, el.miniA, h('figcaption', null, 'Frente')),
      h('figure', { class: 'cp-mini' }, el.miniP, h('figcaption', null, 'Costas')));
    el.grupos = h('div', { class: 'cp-grupos' });
    var musculos = h('section', { class: 'bloco bloco--fio cp-bloco cp-bloco--musculos' }, rotulo('Músculos envolvidos', 'danger'),
      h('div', { class: 'cp-musculos' }, el.minis, el.grupos),
      h('p', { class: 'cp-nota' }, 'São padrões frequentes, não regras. O teste rápido, mais abaixo, ajuda a conferir.'));

    var aviso = h('div', { class: 'callout cp-aviso' }, CA.icon('shield-check'),
      h('div', null, h('strong', null, 'Conteúdo educativo. '), 'Não substitui avaliação de fisioterapeuta, profissional de educação física ou médico. ',
        h('button', { type: 'button', class: 'cp-link', onClick: function () { CA.ui.sobre(); } }, 'Saiba mais')));

    el.fichaRolo = h('div', { class: 'cp-ficha__rolo scroll-y', tabindex: '0', role: 'region', 'aria-label': 'Ficha da compensação' },
      el.conf,
      bloco('oque', 'O que se vê', 'danger'),
      bloco('porque', 'Por que acontece', 'danger'),
      musculos,
      bloco('dicas', 'Dicas de correção', 'accent'),
      bloco('sequencia', 'Sequência de correção', 'accent'),
      bloco('teste', 'Teste rápido', 'accent'),
      bloco('sobre', 'Sobre o movimento'),
      bloco('como', 'Como fazer o movimento'),
      bloco('ideal', 'O padrão ideal'),
      bloco('trabalham', 'Músculos que trabalham'),
      aviso);
    el.ficha = h('section', { class: 'panel cp-ficha', 'aria-label': 'Ficha da compensação' }, el.fichaRolo);
    return el.ficha;
  }
  function montarMinis() {
    if (!CA.Atlas || !CA.Atlas.mini) { el.minis.hidden = true; return; }
    try {
      minis.anterior = CA.Atlas.mini(el.miniA, { view: 'anterior' });
      minis.posterior = CA.Atlas.mini(el.miniP, { view: 'posterior' });
    } catch (e) { if (window.console) console.error(e); el.minis.hidden = true; }
  }
  function pintarMinis(mapa) {
    ['anterior', 'posterior'].forEach(function (vista) {
      var a = minis[vista]; if (!a) return;
      try {
        /* estrutura profunda com desenho nesta vista: liga a camada profunda e deixa as de cima em contorno */
        var fundo = Object.keys(mapa).some(function (id) {
          var e = CA.data.get('estruturas', id);
          return e && e.camada === 'profunda' && CA.Atlas.has && CA.Atlas.has(id, vista);
        });
        if (a.setDepth) a.setDepth(fundo ? 2 : 1);
        a.paint(mapa, { fade: true });
      } catch (e) { if (window.console) console.error(e); }
    });
  }

  function preencherFicha(mv, c) {
    var papeis = mapaComp(c);
    function tomDe(id) { return TOM_PAPEL[papeis[id]] || null; }

    /* listas de conferência */
    CA.clear(el.listaA._ul); lista(mv.ideal && mv.ideal.pontos).forEach(function (p) { el.listaA._ul.appendChild(itemCheck(p, true)); });
    CA.clear(el.listaB._ul); lista(c.pontos).forEach(function (p) { el.listaB._ul.appendChild(itemCheck(p, false)); });

    CA.clear(el.oque).appendChild(corpo(c.oQueSeVe, 'cp-prosa'));

    /* por que acontece + articulação-chave */
    CA.clear(el.porque).appendChild(corpo(c.porQue, 'cp-prosa'));
    var art = c.articulacaoChave ? CA.data.get('articulacoes', c.articulacaoChave) : null;
    if (art) {
      el.porque.appendChild(h('button', { type: 'button', class: 'cp-chave', title: 'Abrir a ficha da articulação', onClick: function () { CA.go('anatomia', art.id); } },
        h('span', { class: 'cp-chave__icone' }, CA.icon('target', { size: 22 })),
        h('span', { class: 'cp-chave__texto' },
          h('span', { class: 'cp-chave__rotulo' }, 'Articulação-chave'),
          h('span', { class: 'cp-chave__nome' }, art.nome),
          PAPEL_ART[art.papel] ? h('span', { class: 'cp-chave__papel' }, PAPEL_ART[art.papel]) : null),
        CA.icon('arrow-right', { size: 20 })));
    }

    /* músculos envolvidos */
    CA.clear(el.grupos);
    [['sobrecarga', 'Sobrecarrega', c.sobrecarga], ['preso', 'Costuma prender', c.presos], ['fraco', 'Costuma enfraquecer', c.fracos]].forEach(function (g) {
      if (!lista(g[2]).length) return;
      el.grupos.appendChild(h('div', { class: 'cp-grupo' },
        h('h4', { class: 'cp-grupo__rotulo' }, h('span', { class: 'legend__swatch legend__swatch--dot sw-' + g[0] }), g[1]),
        etiquetas(g[2], TOM_PAPEL[g[0]])));
    });
    pintarMinis(papeis);

    /* dicas */
    CA.clear(el.dicas).appendChild(h('ol', { class: 'cp-dicas' }, lista(c.dicas).map(function (d, i) {
      return h('li', { class: 'cp-dica' },
        h('span', { class: 'passo__n' }, String(i + 1)),
        h('div', { class: 'cp-dica__texto' }, h('h4', { class: 'passo__titulo' }, d.titulo), h('p', null, d.texto)));
    })));

    /* sequência de correção */
    CA.clear(el.sequencia).appendChild(h('ol', { class: 'cp-seq' }, lista(c.correcao).map(function (p, i) {
      var info = PASSOS[p.passo] || { rotulo: p.passo, tom: 'brand' };
      return h('li', { class: 'cp-seq__passo cp-seq__passo--' + info.tom },
        h('span', { class: 'cp-seq__n' }, String(i + 1)),
        h('div', { class: 'cp-seq__corpo' },
          h('span', { class: 'cp-seq__fase' }, info.rotulo),
          h('h4', { class: 'passo__titulo' }, p.titulo),
          corpo(p.texto, 'cp-seq__texto'),
          lista(p.estruturas).length ? etiquetas(p.estruturas, tomDe) : null));
    })));

    /* teste rápido */
    CA.clear(el.teste);
    if (c.teste) {
      el.teste.appendChild(h('div', { class: 'cp-teste' },
        h('h4', { class: 'cp-teste__nome' }, CA.icon('flask-conical', { size: 20 }), h('span', null, c.teste.nome)),
        h('dl', { class: 'dl' },
          h('div', null, h('dt', null, 'Como fazer'), h('dd', null, corpo(c.teste.como))),
          h('div', null, h('dt', null, 'Referência'), h('dd', null, corpo(c.teste.referencia))))));
    }

    /* o movimento */
    CA.clear(el.sobre);
    el.sobre.appendChild(h('div', { class: 'cp-sobre__topo' },
      h('div', { class: 'cp-sobre__nome' }, h('h4', { class: 'passo__titulo' }, mv.nome), mv.padrao ? h('span', { class: 'chip chip--brand' }, 'Padrão: ' + mv.padrao) : null),
      CA.ui.favBtn('movimentos', mv.id)));
    el.sobre.appendChild(corpo(mv.descricao, 'cp-prosa'));

    CA.clear(el.como).appendChild(h('ol', { class: 'cp-como' }, lista(mv.comoFazer).map(function (t, i) {
      return h('li', { class: 'passo' }, h('span', { class: 'passo__n' }, String(i + 1)), h('p', { class: 'cp-como__texto' }, t));
    })));

    CA.clear(el.ideal).appendChild(corpo(mv.ideal && mv.ideal.explicacao, 'cp-prosa'));

    CA.clear(el.trabalham);
    var at = (mv.ideal && mv.ideal.ativacao) || {};
    [['Principais', at.principais, 'brand', 'sw-ideal'], ['Estabilizadores', at.estabilizadores, null, 'sw-outras']].forEach(function (g) {
      if (!lista(g[1]).length) return;
      el.trabalham.appendChild(h('div', { class: 'cp-grupo' },
        h('h4', { class: 'cp-grupo__rotulo' }, h('span', { class: 'legend__swatch legend__swatch--dot ' + g[3] }), g[0]),
        etiquetas(g[1], g[2])));
    });
  }

  /* ---------------- bonecos ---------------- */
  function criarRigs() {
    if (!CA.Rig || !CA.Rig.supported || !CA.Rig.supported()) { semBonecos(); return; }
    try {
      var o = { vista: E.vista, vistaFixa: true, orbita: orbitaLigada() };
      var a = CA.Rig.create(el.plateA._host, o), b = CA.Rig.create(el.plateB._host, o);
      if (a.semWebGL || b.semWebGL) { a.destroy(); b.destroy(); semBonecos(); return; }
      CA.Rig.vincular([a, b]);
      rigs = { a: a, b: b, chaveA: null, chaveB: null };
      a.setVelocidade(pref.vel);
      a.on('tempo', aoTempo); b.on('tempo', aoTempo);
      a.on('estado', pintarPlay);
    } catch (e) {
      if (window.console) console.error(e);
      rigs = null; semBonecos();
    }
  }
  function semBonecos() {
    rigs = null;
    el.stage.classList.add('cp-stage--sem3d');
    el.sem3d.hidden = false; el.ctrl.hidden = true;
    el.plateA.hidden = true; el.plateB.hidden = true;
  }
  function orbitaLigada() { return pref.orbita == null ? !(mqColuna && mqColuna.matches) : pref.orbita; }
  function aplicarOrbita() {
    var on = orbitaLigada();
    if (el.swOrbita) el.swOrbita.input.checked = on;
    if (el.dicaOrbita) el.dicaOrbita.hidden = !on;
    if (rigs) { rigs.a.setOrbita(on); rigs.b.setOrbita(on); }
  }
  function aplicarSobre() { if (rigs) { rigs.a.setSobreposicao(pref.sobre); rigs.b.setSobreposicao(pref.sobre); } }
  function aplicarCores() {
    if (!rigs) return;
    var tem = disponivel(), mv = movAtual(), c = compAtual();
    rigs.a.pintarEstruturas(pref.cores && tem.ideal ? mapaIdeal(mv) : null);
    rigs.b.pintarEstruturas(pref.cores && tem.comp ? mapaComp(c) : null);
  }
  function aplicarVista(animar) { if (rigs) { rigs.a.setVista(E.vista, { animar: !!animar }); rigs.b.setVista(E.vista, { animar: !!animar }); } }
  function aplicarRigs() {
    var tem = disponivel(), mv = movAtual(), c = compAtual();
    /* painéis: rótulos acessíveis e estado "em preparação" */
    el.plateA.setAttribute('aria-label', 'Boneco 3D do movimento correto: ' + (mv.nomeCurto || mv.nome) + (tem.ideal ? '' : '. Animação em preparação'));
    el.plateB.setAttribute('aria-label', 'Boneco 3D da compensação: ' + c.nome + (tem.comp ? '' : '. Animação em preparação'));
    el.plateA.classList.toggle('cp-plate--espera', !tem.ideal); el.plateA._espera.hidden = tem.ideal;
    el.plateB.classList.toggle('cp-plate--espera', !tem.comp); el.plateB._espera.hidden = tem.comp;
    /* controles */
    el.play.disabled = !tem.ideal; el.scrub.disabled = !tem.ideal;
    el.intens.disabled = !tem.comp; el.intensBox.classList.toggle('cp-intens--off', !tem.comp);
    el.ctrl.classList.toggle('cp-ctrl--parado', !tem.ideal);
    el.intens.value = String(Math.round(E.intensidade * 100)); pintarIntensidade();
    montarVistas();
    if (!rigs) return;
    var chaveA = tem.ideal ? E.mov + '|ideal' : 'parado', chaveB = tem.comp ? E.mov + '|' + E.comp : 'parado';
    if (rigs.chaveA !== chaveA) { rigs.chaveA = chaveA; if (tem.ideal) rigs.a.setMovimento(E.mov, 'ideal'); else rigs.a.setDemo('parado'); }
    if (rigs.chaveB !== chaveB) { rigs.chaveB = chaveB; if (tem.comp) rigs.b.setMovimento(E.mov, E.comp); else rigs.b.setDemo('parado'); }
    rigs.b.setIntensidade(E.intensidade);
    aplicarVista(!primeira); aplicarSobre(); aplicarCores();
    pintarPlay(); aoTempo(rigs.a.getTempo());
  }

  /* ---------------- pintura dos controles ---------------- */
  function duracao() { var d = defRig(E.mov); return d ? d.duracao || 4 : 0; }
  function pintarTempo(t) {
    var d = duracao(), txt = U.fmtTime(t * d) + ' / ' + U.fmtTime(d);
    if (txt !== ultimoTempo) { ultimoTempo = txt; el.tempo.textContent = txt; }
  }
  function aoTempo(e) {
    if (!e) return;
    pintarTempo(e.t);
    if (arrastando) return;
    var v = Math.round(e.t * 1000);
    if (v !== ultimoScrub) {
      ultimoScrub = v; el.scrub.value = String(v); pintarFaixa(el.scrub);
      el.scrub.setAttribute('aria-valuetext', U.fmtTime(e.t * duracao()) + ' de ' + U.fmtTime(duracao()));
    }
  }
  function pintarPlay() {
    var on = !!(rigs && rigs.a.isPlaying() && !el.play.disabled);
    CA.clear(el.play).appendChild(CA.icon(on ? 'pause' : 'play', { size: 22 }));
    el.play.setAttribute('aria-label', on ? 'Pausar' : 'Tocar'); el.play.title = on ? 'Pausar' : 'Tocar';
  }
  function pintarIntensidade() { el.intensValor.textContent = Math.round(E.intensidade * 100) + '%'; pintarFaixa(el.intens); }
  function pintarOpcoes() {
    el.opc.hidden = !pref.opcoes;
    el.opcBtn.setAttribute('aria-expanded', String(!!pref.opcoes));
    el.opcBtn.classList.toggle('cp-opc-btn--aberto', !!pref.opcoes);
  }

  /* ---------------- composição: onde ficam as listas de conferência ---------------- */
  function compor() {
    /* sob os bonecos só nos movimentos em pé: nos deitados os bonecos ficam empilhados e a altura não sobra */
    var amplo = rigs ? !!(mqAmplo && mqAmplo.matches) && el.stage.dataset.pose !== 'deitado' : true;   // sem 3D, as listas ocupam o palco
    el.raiz.dataset.amplo = String(amplo);
    var a = amplo ? el.slotA : el.confListas, b = amplo ? el.slotB : el.confListas;
    if (el.listaA.parentNode !== a) a.appendChild(el.listaA);
    if (el.listaB.parentNode !== b) b.appendChild(el.listaB);
    el.conf.hidden = amplo;
  }

  /* Em uma coluna a página inteira rola (a ficha deixa de ser região rolável) e o giro com o dedo fica desligado
     por padrão, para o arrasto sobre o boneco rolar a página. */
  function aoMudarColuna() {
    var coluna = !!(mqColuna && mqColuna.matches);
    if (coluna) el.fichaRolo.removeAttribute('tabindex'); else el.fichaRolo.setAttribute('tabindex', '0');
    if (pref.orbita == null) aplicarOrbita();
  }

  /* ---------------- seleção ---------------- */
  function selecionar(movId, compId, o) {
    o = o || {};
    var todos = movsVisiveis();
    function visivel(m) { return m && todos.indexOf(m) >= 0 ? m : null; }
    var mv = visivel(movDe(movId)) || visivel(movDe(E.mov)) || visivel(movDe(pref.mov)) || todos[0];
    if (!mv) return;
    var comps = compsVisiveis(mv);
    function compVisivel(id) { return comps.filter(function (x) { return x.id === id; })[0] || null; }
    var c = compVisivel(compId) || compVisivel(mv.id === E.mov ? E.comp : null) || compVisivel(pref.comps[mv.id]) || comps[0];
    if (!c) c = { id: '', nome: 'Sem compensações cadastradas', pontos: [], dicas: [], correcao: [] };
    var mudouMov = mv.id !== E.mov, mudou = mudouMov || c.id !== E.comp;
    if (!mudou && !o.forcar) return;
    E.mov = mv.id; E.comp = c.id; E.intensidade = 1;
    pref.mov = mv.id; if (c.id) pref.comps[mv.id] = c.id; gravar();
    var guardada = pref.vistas[E.mov + ':' + E.comp];
    E.vista = guardada && NOME_VISTA[guardada] ? guardada : vistaIndicada();

    /* cabeçalho */
    if (mudouMov || o.forcar) {
      el.pickMov.setItens(todos.map(function (m) {
        var n = lista(m.compensacoes).length;
        return { value: m.id, titulo: m.nomeCurto || m.nome, sub: (m.padrao ? m.padrao + ' · ' : '') + n + (n === 1 ? ' compensação' : ' compensações'), nota: defRig(m.id) ? null : 'Animação em preparação' };
      }), mv.id);
      var d = defRig(mv.id);
      el.pickComp.setItens(comps.map(function (x, i) {
        var art = x.articulacaoChave ? CA.data.get('articulacoes', x.articulacaoChave) : null;
        return { value: x.id, titulo: x.nome, sub: (i + 1) + ' de ' + comps.length + (art ? ' · ' + art.nome : ''), nota: d && !(d.compensacoes && d.compensacoes[x.id]) ? 'Animação em preparação' : null };
      }), c.id);
    } else el.pickComp.setValor(c.id);
    var varias = comps.length > 1;
    el.anterior.disabled = !varias; el.proxima.disabled = !varias;

    /* palco e ficha */
    el.subIdeal.textContent = mv.nomeCurto || mv.nome;
    el.subComp.textContent = c.nome;
    el.stage.dataset.pose = ehDeitado(mv.id) ? 'deitado' : 'em-pe';
    compor();
    preencherFicha(mv, c);
    aplicarRigs();
    el.fichaRolo.scrollTop = 0;
    if (CA.router.current === 'comparacao') CA.router.replace('comparacao', mv.id);
    primeira = false;
  }

  /* ---------------- página ---------------- */
  CA.registerPage('comparacao', {
    titulo: 'Comparação',
    init: function (root) {
      root.classList.add('cp-page');
      pref = lerPref();
      if (!CA.data.movimentos.length) {
        root.appendChild(h('div', { class: 'empty' }, CA.icon('person-standing', { size: 28 }), h('p', null, 'Os movimentos ainda não foram carregados.')));
        return;
      }
      if (window.matchMedia) {
        /* os mesmos limites de css/comparacao.css */
        mqColuna = window.matchMedia('(max-width: 999px), (max-height: 599px)');
        mqAmplo = window.matchMedia('(min-width: 1280px) and (min-height: 820px), (min-width: 640px) and (max-width: 999px)');
      }
      el.raiz = h('div', { class: 'cp' }, cabecalho(), h('div', { class: 'cp-body' }, palco(), ficha()));
      root.appendChild(el.raiz);
      montarMinis();
      criarRigs();
      el.stage.dataset.pose = 'em-pe';
      compor(); pintarOpcoes(); aplicarOrbita(); aoMudarColuna();
      function ouvir(mq, fn) { if (!mq) return; if (mq.addEventListener) mq.addEventListener('change', fn); else if (mq.addListener) mq.addListener(fn); }
      ouvir(mqAmplo, compor);
      ouvir(mqColuna, aoMudarColuna);
    },
    enter: function (arg) {
      if (!el.raiz) return;
      var alvo = arg && movDe(arg) ? arg : (E.mov || pref.mov);
      selecionar(alvo, null, { forcar: primeira });
      if (CA.router.arg !== E.mov) CA.router.replace('comparacao', E.mov);
      if (rigs) {
        rigs.a.resize(); rigs.b.resize();
        if (tocava) rigs.a.play();
        tocava = null;
      }
      Object.keys(minis).forEach(function (k) { try { minis[k].resize(); } catch (e) { /* figura ainda sem tamanho */ } });
    },
    leave: function () {
      pickers.forEach(function (p) { p.fechar(); });
      if (rigs) { tocava = rigs.a.isPlaying(); rigs.a.pause(); }
    }
  });
})(window.CinesiAtlas);
