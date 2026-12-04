/* CinesiAtlas · página Início.
   Apresenta o estúdio e leva às quatro áreas: Mapa anatômico, Cadeias, Comparação e Prática.
   Tem busca geral (músculo, osso, nervo, artéria, cadeia, movimento), atalho para os favoritos e a sequência
   de correção em quatro passos (soltar, mobilizar, ativar, integrar) que organiza todo o conteúdo "em casa".
   As figuras dos cartões são o próprio mapa (CA.Atlas.mini), então acompanham os desenhos reais. */
(function (CA) {
  'use strict';
  var h = CA.h;
  var minis = [], favHost = null, resultsEl = null, inputEl = null, results = [], ativo = -1;

  /* destino de cada tipo de resultado da busca */
  function abrir(kind, id) {
    if (kind === 'cadeias') CA.go('cadeias', id);
    else if (kind === 'movimentos') CA.go('comparacao', id);
    else CA.go('anatomia', kind === 'articulacoes' ? 'articulacao-' + id : id);
  }
  var ICONE_TIPO = { estruturas: 'biceps-flexed', cadeias: 'waypoints', ossos: 'bone', articulacoes: 'circle-dot', neurovascular: 'activity', movimentos: 'person-standing' };

  /* ---------------- busca ---------------- */
  function fecharBusca() { results = []; ativo = -1; if (resultsEl) { CA.clear(resultsEl); resultsEl.hidden = true; } if (inputEl) inputEl.setAttribute('aria-expanded', 'false'); }
  function pintarAtivo() {
    if (!resultsEl) return;
    Array.prototype.forEach.call(resultsEl.querySelectorAll('.list-row'), function (el, i) {
      el.setAttribute('aria-selected', String(i === ativo));
      if (i === ativo && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    });
    if (inputEl) { if (ativo >= 0) inputEl.setAttribute('aria-activedescendant', 'hm-res-' + ativo); else inputEl.removeAttribute('aria-activedescendant'); }
  }
  function buscar() {
    var q = inputEl.value.trim();
    if (q.length < 2) { fecharBusca(); return; }
    results = CA.data.search(q, 8); ativo = -1;
    CA.clear(resultsEl); resultsEl.hidden = false; inputEl.setAttribute('aria-expanded', 'true');
    if (!results.length) {
      resultsEl.appendChild(h('p', { class: 'hm-search__vazio' }, 'Nada encontrado para "' + q + '". Tente o nome de um músculo, osso, cadeia ou movimento.'));
      return;
    }
    results.forEach(function (r, i) {
      var row = h('button', { type: 'button', class: 'list-row', id: 'hm-res-' + i, role: 'option', 'aria-selected': 'false' },
        h('span', { class: 'hm-search__ico' }, CA.icon(ICONE_TIPO[r.kind] || 'search', { size: 20 })),
        h('span', { class: 'grow' }, h('span', { class: 'list-row__title' }, r.nome), h('span', { class: 'list-row__sub', style: { display: 'block' } }, r.sub)),
        CA.icon('arrow-right', { size: 18 }));
      row.addEventListener('click', function () { var alvo = results[i]; inputEl.value = ''; fecharBusca(); abrir(alvo.kind, alvo.id); });
      resultsEl.appendChild(row);
    });
  }
  function busca() {
    inputEl = h('input', { class: 'input hm-search__input', type: 'search', id: 'hm-busca', placeholder: 'Ex.: glúteo médio, fêmur, linha lateral', autocomplete: 'off', spellcheck: 'false',
      role: 'combobox', 'aria-expanded': 'false', 'aria-controls': 'hm-resultados', 'aria-autocomplete': 'list' });
    resultsEl = h('div', { class: 'hm-search__results', id: 'hm-resultados', role: 'listbox', 'aria-label': 'Resultados da busca', hidden: true });
    inputEl.addEventListener('input', CA.util.debounce(buscar, 120));
    inputEl.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { inputEl.value = ''; fecharBusca(); return; }
      if (!results.length) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); ativo = (ativo + 1) % results.length; pintarAtivo(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); ativo = (ativo - 1 + results.length) % results.length; pintarAtivo(); }
      else if (e.key === 'Enter') { e.preventDefault(); var alvo = results[ativo < 0 ? 0 : ativo]; inputEl.value = ''; fecharBusca(); abrir(alvo.kind, alvo.id); }
    });
    var box = h('div', { class: 'hm-search' },
      h('label', { class: 'field__label', for: 'hm-busca' }, 'Buscar no atlas'),
      h('div', { class: 'input-wrap' }, CA.icon('search', { size: 20 }), inputEl),
      resultsEl);
    document.addEventListener('pointerdown', function (e) { if (resultsEl && !resultsEl.hidden && !box.contains(e.target)) fecharBusca(); });
    return box;
  }

  /* ---------------- figuras dos cartões ---------------- */
  function figura(view, opts) {
    var host = h('div', { class: 'hm-fig', 'aria-hidden': 'true' });
    opts = opts || {}; opts.view = view;
    host._opts = opts;
    return host;
  }
  function montarFiguras(root) {
    if (!CA.Atlas || !CA.Atlas.mini) return;
    Array.prototype.forEach.call(root.querySelectorAll('.hm-fig'), function (host) {
      try { minis.push(CA.Atlas.mini(host, host._opts)); } catch (e) { if (window.console) console.error(e); }
    });
  }
  function papel(ids, nome, mapa) { (ids || []).forEach(function (id) { if (!mapa[id]) mapa[id] = nome; }); return mapa; }

  /* ---------------- cartões ---------------- */
  function numero(n, rotulo) { return h('li', null, h('b', { class: 'num' }, String(n)), h('span', null, rotulo)); }
  function cartao(o) {
    return h('a', { class: 'card card--hover hm-card hm-card--' + o.tom, href: CA.router.href(o.pagina) },
      h('div', { class: 'hm-card__texto' },
        h('span', { class: 'hm-card__icone' }, CA.icon(o.icone, { size: 26 })),
        h('h2', { class: 'hm-card__titulo' }, o.titulo),
        h('p', { class: 'hm-card__desc' }, o.desc),
        h('ul', { class: 'hm-card__nums' }, o.nums)),
      h('div', { class: 'hm-card__arte' }, o.arte),
      h('span', { class: 'hm-card__cta' }, h('span', null, o.cta), CA.icon('arrow-right', { size: 20 })));
  }

  /* ---------------- favoritos ---------------- */
  function favoritos() {
    if (!favHost) return;
    CA.clear(favHost);
    var itens = [];
    CA.fav.list('estruturas').forEach(function (id) { var e = CA.data.get('estruturas', id); if (e) itens.push({ kind: 'estruturas', id: id, nome: e.nome }); });
    CA.fav.list('cadeias').forEach(function (id) { var c = CA.data.get('cadeias', id); if (c) itens.push({ kind: 'cadeias', id: id, nome: c.nome }); });
    CA.fav.list('movimentos').forEach(function (id) { var m = CA.data.get('movimentos', id); if (m) itens.push({ kind: 'movimentos', id: id, nome: m.nomeCurto || m.nome }); });
    favHost.hidden = !itens.length;
    if (!itens.length) return;
    favHost.appendChild(h('h2', { class: 'section-label' }, 'Seus favoritos'));
    favHost.appendChild(h('div', { class: 'hm-favs' }, itens.map(function (it) {
      return h('button', { type: 'button', class: 'chip chip--outline hm-fav', onClick: function () { abrir(it.kind, it.id); } },
        CA.icon(ICONE_TIPO[it.kind], { size: 16 }), h('span', null, it.nome));
    })));
  }

  var PASSOS = [
    { titulo: 'Soltar', texto: 'Aliviar o que está tenso demais, com rolo, bolinha ou as mãos.' },
    { titulo: 'Mobilizar', texto: 'Devolver amplitude à articulação que perdeu movimento.' },
    { titulo: 'Ativar', texto: 'Acordar o músculo que anda fraco ou atrasado.' },
    { titulo: 'Integrar', texto: 'Colocar tudo de volta no movimento inteiro.' }
  ];

  CA.registerPage('inicio', {
    titulo: 'Início',
    init: function (root) {
      root.classList.add('page--scroll');
      var D = CA.data;
      var nervos = D.neurovascular.filter(function (n) { return n.tipo === 'nervo'; }).length;
      var nComp = D.movimentos.reduce(function (s, m) { return s + (m.compensacoes || []).length; }, 0);

      /* pinturas das figuras */
      var lsp = D.get('cadeias', 'lsp'), mov = D.get('movimentos', 'agachamento-overhead');
      var pintaCadeia = papel(lsp ? lsp.estruturas : [], 'ativa', {});
      var pintaIdeal = {}, pintaComp = {};
      if (mov) {
        papel(mov.ideal.ativacao.principais, 'ideal', pintaIdeal);
        var comp = (mov.compensacoes || []).filter(function (c) { return c.id === 'joelhos-para-dentro'; })[0] || mov.compensacoes[0];
        if (comp) { papel(comp.sobrecarga, 'sobrecarga', pintaComp); papel(comp.presos, 'preso', pintaComp); papel(comp.fracos, 'fraco', pintaComp); }
      }

      var hero = h('header', { class: 'hm-hero' },
        h('div', { class: 'hm-hero__texto' },
          h('p', { class: 'eyebrow' }, 'Estúdio interativo de biomecânica'),
          h('h1', { class: 'hm-titulo' }, 'Cinesi', h('b', null, 'Atlas')),
          h('p', { class: 'hm-lead' }, 'Veja o corpo em camadas, siga as cadeias que ligam os músculos da cabeça aos pés e compare o movimento bem distribuído com as compensações mais comuns.')),
        busca());

      var cartoes = h('section', { class: 'hm-cards', 'aria-label': 'Áreas do estúdio' },
        cartao({
          tom: 'brand', pagina: 'anatomia', icone: 'layers', titulo: 'Mapa anatômico',
          desc: 'Pele, músculos, tendões, ossos, nervos e artérias. Toque em qualquer estrutura para abrir a ficha.',
          nums: [numero(D.estruturas.length, 'músculos e fáscias'), numero(D.ossos.length, 'ossos'), numero(D.neurovascular.length, 'nervos e artérias')],
          cta: 'Explorar anatomia',
          arte: figura('posterior', { layers: { pele: true, esqueleto: true, musculos: true, conectivo: true } })
        }),
        cartao({
          tom: 'accent', pagina: 'cadeias', icone: 'waypoints', titulo: 'Cadeias miofasciais',
          desc: 'As linhas que ligam um músculo ao outro, com o trajeto desenhado sobre o corpo e o que cada uma faz.',
          nums: [numero(D.cadeias.length, 'cadeias'), numero(D.articulacoes.length, 'articulações')],
          cta: 'Ver cadeias',
          arte: figura('posterior', { paint: pintaCadeia })
        }),
        cartao({
          tom: 'indigo', pagina: 'comparacao', icone: 'git-compare-arrows', titulo: 'Comparação biomecânica',
          desc: 'O movimento certo ao lado da compensação: o que se vê, por que acontece e como corrigir.',
          nums: [numero(D.movimentos.length, 'movimentos'), numero(nComp, 'compensações')],
          cta: 'Iniciar comparação',
          arte: h('div', { class: 'hm-duo' }, figura('anterior', { paint: pintaIdeal }), figura('anterior', { paint: pintaComp }))
        }));

      favHost = h('section', { class: 'hm-bloco', 'aria-label': 'Favoritos', hidden: true });

      var pratica = h('a', { class: 'card card--hover hm-pratica', href: CA.router.href('pratica') },
        h('span', { class: 'hm-card__icone' }, CA.icon('graduation-cap', { size: 26 })),
        h('div', { class: 'hm-pratica__texto' },
          h('h2', { class: 'hm-card__titulo' }, 'Prática'),
          h('p', { class: 'hm-card__desc' }, 'Teste o que aprendeu: localizar estruturas no mapa, reconhecer cadeias e identificar compensações.')),
        h('span', { class: 'hm-card__cta' }, h('span', null, 'Praticar'), CA.icon('arrow-right', { size: 20 })));

      var metodo = h('section', { class: 'card hm-metodo', 'aria-label': 'Sequência de correção' },
        h('div', { class: 'hm-metodo__head' },
          h('h2', { class: 'section-label section-label--accent' }, 'Sequência de correção'),
          h('span', { class: 'mono muted' }, '4 passos')),
        h('ol', { class: 'hm-passos' }, PASSOS.map(function (p, i) {
          return h('li', { class: 'passo' },
            h('span', { class: 'passo__n' }, String(i + 1)),
            h('span', { class: 'passo__titulo' }, p.titulo),
            h('p', { class: 'passo__texto' }, p.texto));
        })),
        h('p', { class: 'hm-metodo__nota' }, CA.icon('lightbulb', { size: 20 }), h('span', null, 'Cada compensação da tela Comparação traz estes quatro passos, com exercícios para fazer em casa.')));

      var faixa = h('section', { class: 'card hm-faixa' },
        h('span', { class: 'hm-faixa__icone' }, CA.icon('shield-check', { size: 28 })),
        h('div', { class: 'hm-faixa__texto' },
          h('h2', { class: 'hm-faixa__titulo' }, 'Ciência que move. Precisão que transforma.'),
          h('p', { class: 'muted' }, 'Conteúdo educativo, para estudar e treinar com mais consciência. Não substitui avaliação profissional.')),
        h('button', { type: 'button', class: 'btn btn--outline', onClick: function () { CA.ui.sobre(); } }, h('span', null, 'Sobre o CinesiAtlas'), CA.icon('arrow-right', { size: 18 })));

      root.appendChild(h('div', { class: 'hm' }, hero, cartoes, favHost, h('div', { class: 'hm-linha2' }, pratica, metodo), faixa));
      montarFiguras(root);
      CA.bus.on('fav', favoritos);
    },
    enter: function () {
      favoritos();
      minis.forEach(function (a) { try { a.resize(); } catch (e) { /* figura ainda sem tamanho */ } });
    },
    leave: function () { if (inputEl) inputEl.value = ''; fecharBusca(); }
  });
})(window.CinesiAtlas);
