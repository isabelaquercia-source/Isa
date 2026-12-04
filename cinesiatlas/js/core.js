/* CinesiAtlas · núcleo: utilitários, DOM, armazenamento local, favoritos, roteador, páginas e pequenos
   componentes de interface. Tudo fica em window.CinesiAtlas (CA).

   CONTRATO PARA AS PÁGINAS (js/pages/<id>.js)
     CA.registerPage('<id>', {
       titulo: 'Anatomia',
       init(root, ctx) {},        // chamado uma vez, na primeira visita; root é a <section class="page"> vazia
       enter(arg, params) {},     // chamado em toda visita; arg vem do endereço (#anatomia-reto-femoral -> 'reto-femoral')
       leave() {}                 // chamado ao sair: pause animações, feche gavetas
     });
   Navegação: CA.go('anatomia', 'reto-femoral', { qualquer: 'coisa' })  ->  #anatomia-reto-femoral
   Os ids de página são palavras sem hífen: inicio, anatomia, cadeias, comparacao, pratica.
   O endereço só pode ser um #nome simples (letras, dígitos e hífens): não use "/", "?" nem "=". */
(function (CA) {
  'use strict';

  /* ---------------- utilitários ---------------- */
  var util = (CA.util = {});
  util.clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  util.lerp = function (a, b, t) { return a + (b - a) * t; };
  util.norm = function (s) {
    return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  };
  util.uid = (function () { var n = 0; return function (p) { n += 1; return (p || 'ca') + '-' + n; }; })();
  util.debounce = function (fn, ms) {
    var t; return function () { var a = arguments, c = this; clearTimeout(t); t = setTimeout(function () { fn.apply(c, a); }, ms || 150); };
  };
  util.fmtTime = function (sec) {
    sec = Math.max(0, sec || 0); var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  };
  /* gerador pseudoaleatório determinístico (mulberry32): util.rng(semente)() -> [0,1) */
  util.rng = function (seed) {
    var a = (seed >>> 0) || 1;
    return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  };
  util.shuffle = function (arr, rnd) {
    var a = arr.slice(), r = rnd || Math.random;
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  util.reducedMotion = function () {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };
  util.isMobile = function () { return !!(window.matchMedia && window.matchMedia('(max-width: 899px)').matches); };
  util.onResize = function (el, fn) {
    if (!window.ResizeObserver) { window.addEventListener('resize', fn); return function () { window.removeEventListener('resize', fn); }; }
    var ro = new ResizeObserver(function () { fn(); }); ro.observe(el); return function () { ro.disconnect(); };
  };
  util.cssVar = function (name, el) { return getComputedStyle(el || document.documentElement).getPropertyValue(name).trim(); };

  /* ---------------- DOM ---------------- */
  var SVGNS = 'http://www.w3.org/2000/svg';
  function append(el, kids) {
    for (var i = 0; i < kids.length; i++) {
      var k = kids[i];
      if (k == null || k === false || k === true) continue;
      if (Array.isArray(k)) append(el, k);
      else if (k.nodeType) el.appendChild(k);
      else el.appendChild(document.createTextNode(String(k)));
    }
  }
  function setProps(el, props, isSvg) {
    if (!props) return;
    Object.keys(props).forEach(function (key) {
      var v = props[key];
      if (v == null || v === false) return;
      if (key === 'class' || key === 'className') el.setAttribute('class', v);
      else if (key === 'text') el.textContent = v;
      else if (key === 'html') el.innerHTML = v;
      else if (key === 'style' && typeof v === 'object') Object.keys(v).forEach(function (p) { if (p.indexOf('--') === 0) el.style.setProperty(p, v[p]); else el.style[p] = v[p]; });
      else if (key === 'dataset') Object.keys(v).forEach(function (d) { if (v[d] != null) el.dataset[d] = v[d]; });
      else if (key.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(key.slice(2).toLowerCase(), v);
      else if (v === true) el.setAttribute(key, '');
      else if (!isSvg && key in el && key !== 'list' && key !== 'form' && typeof v !== 'string') { try { el[key] = v; } catch (e) { el.setAttribute(key, v); } }
      else el.setAttribute(key, v);
    });
  }
  /* CA.h('div', { class: 'card', onClick: fn, 'aria-label': 'x', dataset: { id: 1 } }, filho, 'texto', [mais]) */
  CA.h = function (tag, props) {
    var el = document.createElement(tag);
    var kids = Array.prototype.slice.call(arguments, 2);
    if (props && (props.nodeType || typeof props !== 'object' || Array.isArray(props))) { kids.unshift(props); props = null; }
    setProps(el, props, false); append(el, kids); return el;
  };
  /* CA.s('path', { d: '...', fill: 'none' }) cria elementos SVG */
  CA.s = function (tag, props) {
    var el = document.createElementNS(SVGNS, tag);
    var kids = Array.prototype.slice.call(arguments, 2);
    if (props && (props.nodeType || typeof props !== 'object' || Array.isArray(props))) { kids.unshift(props); props = null; }
    setProps(el, props, true); append(el, kids); return el;
  };
  CA.clear = function (el) { while (el.firstChild) el.removeChild(el.firstChild); return el; };

  /* ---------------- eventos ---------------- */
  CA.bus = (function () {
    var map = {};
    return {
      on: function (evt, fn) { (map[evt] = map[evt] || []).push(fn); return function () { CA.bus.off(evt, fn); }; },
      off: function (evt, fn) { map[evt] = (map[evt] || []).filter(function (f) { return f !== fn; }); },
      emit: function (evt, data) { (map[evt] || []).slice().forEach(function (f) { try { f(data); } catch (e) { if (window.console) console.error(e); } }); }
    };
  })();

  /* ---------------- armazenamento local (só conveniências deste navegador) ---------------- */
  CA.store = (function () {
    var mem = {}, PREFIX = 'cinesiatlas:';
    return {
      get: function (key, fallback) {
        try { var raw = window.localStorage.getItem(PREFIX + key); if (raw != null) return JSON.parse(raw); } catch (e) { /* sem armazenamento */ }
        return key in mem ? mem[key] : fallback;
      },
      set: function (key, value) {
        mem[key] = value;
        try { window.localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) { /* segue só na memória */ }
      }
    };
  })();

  /* Favoritos: CA.fav.has('estruturas', id), CA.fav.toggle('estruturas', id), CA.fav.list('estruturas'); evento 'fav' no CA.bus */
  CA.fav = {
    _all: function () { var v = CA.store.get('favoritos', {}); return v && typeof v === 'object' ? v : {}; },
    list: function (kind) { return (this._all()[kind] || []).slice(); },
    has: function (kind, id) { return this.list(kind).indexOf(id) >= 0; },
    toggle: function (kind, id) {
      var all = this._all(), list = all[kind] || [], i = list.indexOf(id);
      if (i >= 0) list.splice(i, 1); else list.push(id);
      all[kind] = list; CA.store.set('favoritos', all);
      CA.bus.emit('fav', { kind: kind, id: id, on: i < 0 });
      return i < 0;
    }
  };

  /* ---------------- busca no conteúdo ---------------- */
  /* CA.data.search('reto') -> [{ kind, id, nome, sub, score }] ordenado por relevância */
  CA.data.search = function (query, limit) {
    var q = util.norm(query); if (!q) return [];
    var out = [];
    function scan(kind, list, subFn) {
      list.forEach(function (it) {
        var nome = util.norm(it.nome), extra = util.norm([it.latim, it.grupo, it.sigla, it.nomeEn, it.nomeCurto, it.padrao].filter(Boolean).join(' '));
        var score = 0;
        if (nome === q) score = 100; else if (nome.indexOf(q) === 0) score = 80; else if ((' ' + nome).indexOf(' ' + q) >= 0) score = 65;
        else if (nome.indexOf(q) >= 0) score = 50; else if (extra.indexOf(q) >= 0) score = 30;
        if (score) out.push({ kind: kind, id: it.id, nome: it.nome, sub: subFn(it), score: score });
      });
    }
    scan('estruturas', CA.data.estruturas, function (e) { return e.grupo || ''; });
    scan('cadeias', CA.data.cadeias, function (c) { return c.sigla + ' · cadeia miofascial'; });
    scan('ossos', CA.data.ossos, function () { return 'Osso'; });
    scan('articulacoes', CA.data.articulacoes, function () { return 'Articulação'; });
    scan('neurovascular', CA.data.neurovascular, function (n) { return n.tipo === 'nervo' ? 'Nervo' : 'Artéria'; });
    scan('movimentos', CA.data.movimentos, function (m) { return m.padrao || 'Movimento'; });
    out.sort(function (a, b) { return b.score - a.score || a.nome.localeCompare(b.nome, 'pt-BR'); });
    return out.slice(0, limit || 12);
  };
  CA.data.nomeRegiao = function (id) {
    var r = (CA.registry.regioes || []).filter(function (x) { return x.id === id; })[0];
    return r ? r.nome : '';
  };
  CA.data.rotuloTipo = function (tipo) {
    return { musculo: 'Músculo', fascia: 'Fáscia', tendao: 'Tendão', ligamento: 'Ligamento' }[tipo] || '';
  };

  /* ---------------- páginas e roteador ---------------- */
  CA.NAV = [
    { id: 'inicio', rotulo: 'Início', icone: 'house' },
    { id: 'anatomia', rotulo: 'Anatomia', icone: 'bone' },
    { id: 'cadeias', rotulo: 'Cadeias', icone: 'waypoints' },
    { id: 'comparacao', rotulo: 'Comparação', curto: 'Comparar', icone: 'git-compare-arrows' },
    { id: 'pratica', rotulo: 'Prática', icone: 'graduation-cap' }
  ];
  CA.pages = {};
  CA.registerPage = function (id, def) { CA.pages[id] = { def: def, root: null, ready: false }; };

  var router = (CA.router = { current: null, arg: null, _params: null });
  router.parse = function (hash) {
    var h = String(hash || '').replace(/^#/, '');
    if (!h) return { page: 'inicio', arg: null };
    var i = h.indexOf('-');
    var page = i < 0 ? h : h.slice(0, i), arg = i < 0 ? null : h.slice(i + 1) || null;
    if (!CA.pages[page]) return { page: 'inicio', arg: null };
    return { page: page, arg: arg };
  };
  router.href = function (page, arg) { return '#' + page + (arg ? '-' + arg : ''); };
  /* Atualiza o endereço sem disparar navegação (para refletir a seleção atual). */
  router.replace = function (page, arg) {
    router.arg = arg || null;
    var href = router.href(page, arg);
    try { if (window.location.hash !== href) window.history.replaceState(null, '', href); } catch (e) { /* visualizador sem history */ }
  };
  CA.go = function (page, arg, params) {
    router._params = params || null;
    var href = router.href(page, arg);
    if (window.location.hash === href) router.apply(); else window.location.hash = href;
  };
  router.apply = function () {
    var r = router.parse(window.location.hash), params = router._params; router._params = null;
    var entry = CA.pages[r.page]; if (!entry) return;
    var main = document.getElementById('main');
    if (router.current && router.current !== r.page) {
      var prev = CA.pages[router.current];
      if (prev && prev.ready && prev.def.leave) { try { prev.def.leave(); } catch (e) { if (window.console) console.error(e); } }
      if (prev && prev.root) prev.root.hidden = true;
    }
    if (!entry.root) {
      entry.root = CA.h('section', { class: 'page', id: 'pagina-' + r.page, dataset: { page: r.page }, 'aria-label': entry.def.titulo || r.page });
      main.appendChild(entry.root);
    }
    entry.root.hidden = false;
    if (!entry.ready) {
      try { if (entry.def.init) entry.def.init(entry.root, { id: r.page }); entry.ready = true; }
      catch (e) { if (window.console) console.error(e); entry.root.appendChild(CA.h('div', { class: 'empty' }, CA.icon('triangle-alert', { size: 28 }), CA.h('p', null, 'Esta página não carregou. Recarregue para tentar de novo.'))); }
    }
    router.current = r.page; router.arg = r.arg;
    if (entry.ready && entry.def.enter) { try { entry.def.enter(r.arg, params || {}); } catch (e) { if (window.console) console.error(e); } }
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      if (a.dataset.nav === r.page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = 'CinesiAtlas' + (entry.def.titulo && r.page !== 'inicio' ? ' · ' + entry.def.titulo : '');
    CA.bus.emit('route', { page: r.page, arg: r.arg });
  };

  /* ---------------- componentes de interface ---------------- */
  var ui = (CA.ui = {});

  /* Interruptor: CA.ui.switch({ id, checked, label, onChange(checked) }) -> <label class="switch"> */
  ui.switch = function (o) {
    var input = CA.h('input', { type: 'checkbox', role: 'switch', id: o.id || util.uid('sw'), 'aria-label': o.label });
    input.checked = !!o.checked;
    if (o.disabled) input.disabled = true;
    input.addEventListener('change', function () { if (o.onChange) o.onChange(input.checked); });
    var el = CA.h('label', { class: 'switch' }, input, CA.h('span', { class: 'switch__track' }));
    el.input = input;
    return el;
  };

  /* Controle segmentado: CA.ui.seg({ label, value, options: [{ value, label, icon }], onChange(value), block, upper })
     -> <div class="seg" role="group">; el.setValue(v) atualiza sem disparar onChange. */
  ui.seg = function (o) {
    var el = CA.h('div', { class: 'seg' + (o.block ? ' seg--block' : '') + (o.upper ? ' seg--upper' : ''), role: 'group', 'aria-label': o.label });
    var btns = o.options.map(function (opt) {
      var b = CA.h('button', { type: 'button', class: 'seg__btn', 'aria-pressed': String(opt.value === o.value), dataset: { value: opt.value }, title: opt.title || null },
        opt.icon ? CA.icon(opt.icon, { size: 18 }) : null, opt.label ? CA.h('span', null, opt.label) : null);
      if (!opt.label && opt.title) b.setAttribute('aria-label', opt.title);
      b.addEventListener('click', function () { if (el.value === opt.value) return; el.setValue(opt.value); if (o.onChange) o.onChange(opt.value); });
      el.appendChild(b); return b;
    });
    el.value = o.value;
    el.setValue = function (v) { el.value = v; btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.value === String(v))); }); };
    return el;
  };

  /* Sigla de cadeia: CA.ui.sigla('lsp', 'ativa'|'secundaria'|null) */
  ui.sigla = function (cadeiaId, papel) {
    var c = CA.data.get('cadeias', cadeiaId);
    return CA.h('span', { class: 'sigla' + (papel ? ' sigla--' + papel : ''), title: c ? c.nome : null }, c ? c.sigla : cadeiaId);
  };

  /* Botão de favorito: CA.ui.favBtn('estruturas', id) */
  ui.favBtn = function (kind, id, opts) {
    opts = opts || {};
    var b = CA.h('button', { type: 'button', class: 'icon-btn icon-btn--plain' + (opts.small ? ' icon-btn--sm' : '') });
    function paint() {
      var on = CA.fav.has(kind, id);
      CA.clear(b).appendChild(CA.icon(on ? 'bookmark-check' : 'bookmark', { size: opts.small ? 18 : 22 }));
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('aria-label', on ? 'Remover dos favoritos' : 'Guardar nos favoritos');
      b.title = on ? 'Remover dos favoritos' : 'Guardar nos favoritos';
      b.style.color = on ? 'var(--brand-ink)' : '';
      b.style.background = 'transparent'; b.style.borderColor = 'transparent';
    }
    b.addEventListener('click', function (e) { e.stopPropagation(); var on = CA.fav.toggle(kind, id); paint(); ui.toast(on ? 'Guardado nos favoritos' : 'Removido dos favoritos'); });
    paint(); return b;
  };

  /* Aviso rápido */
  ui.toast = function (text, ms) {
    var host = document.getElementById('toast-host');
    if (!host) { host = CA.h('div', { class: 'toast-host', id: 'toast-host', role: 'status', 'aria-live': 'polite' }); document.body.appendChild(host); }
    var t = CA.h('div', { class: 'toast' }, text); host.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, ms || 2200);
  };

  /* Diálogo: CA.ui.modal({ title, body: node|[nodes], wide }) -> { close(), el }. Fecha com Esc, clique fora ou no X. */
  ui.modal = function (o) {
    var prevFocus = document.activeElement;
    var titleId = util.uid('modal');
    var closeBtn = CA.h('button', { type: 'button', class: 'icon-btn icon-btn--plain', 'aria-label': 'Fechar' }, CA.icon('x'));
    var modal = CA.h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': titleId, style: o.wide ? { width: 'min(860px, 100%)' } : null },
      CA.h('div', { class: 'modal__head' }, CA.h('h2', { class: 'modal__title', id: titleId }, o.title), closeBtn),
      CA.h('div', { class: 'modal__body' }, o.body));
    var back = CA.h('div', { class: 'modal-backdrop' }, modal);
    function close() {
      document.removeEventListener('keydown', onKey, true);
      if (back.parentNode) back.parentNode.removeChild(back);
      if (prevFocus && prevFocus.focus) { try { prevFocus.focus(); } catch (e) { /* ignora */ } }
      if (o.onClose) o.onClose();
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'Tab') {
        var f = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    closeBtn.addEventListener('click', close);
    back.addEventListener('mousedown', function (e) { if (e.target === back) close(); });
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(back);
    closeBtn.focus();
    return { close: close, el: modal };
  };

  /* Gaveta: no celular, um .panel.sheet vira gaveta inferior. CA.ui.sheet(panelEl) -> { open(), close(), isOpen() }.
     No computador o painel fica sempre visível e open/close não fazem nada visível. */
  ui.sheet = function (panel) {
    panel.classList.add('sheet');
    if (!panel.querySelector('.sheet__grip')) panel.insertBefore(CA.h('span', { class: 'sheet__grip', 'aria-hidden': 'true' }), panel.firstChild);
    var api = {
      open: function () { panel.dataset.open = 'true'; },
      close: function () { panel.dataset.open = 'false'; },
      isOpen: function () { return panel.dataset.open === 'true'; }
    };
    panel.dataset.open = 'false';
    return api;
  };

  /* Sobre o CinesiAtlas (aberto pelo rodapé da barra lateral e pela página inicial) */
  ui.sobre = function () {
    var h = CA.h;
    return ui.modal({
      title: 'Sobre o CinesiAtlas',
      body: [
        h('p', null, 'O CinesiAtlas é um estúdio interativo de biomecânica para estudar o corpo em movimento: um mapa anatômico em camadas, as cadeias miofasciais e a comparação entre o movimento bem distribuído e as compensações mais comuns.'),
        h('div', { class: 'callout callout--warn' }, CA.icon('shield-check'), h('div', null, h('strong', null, 'Conteúdo educativo. '), 'Não substitui avaliação de fisioterapeuta, profissional de educação física ou médico. Dor aguda, formigamento ou perda de força pedem avaliação profissional.')),
        h('h3', { class: 'section-label' }, 'Como ler o conteúdo'),
        h('ul', { class: 'bullets' },
          h('li', null, 'O que "costuma prender" ou "costuma enfraquecer" são padrões frequentes, não regras. O teste confirma.'),
          h('li', null, 'As cadeias miofasciais seguem o modelo das linhas de Thomas Myers. O apoio em estudos de dissecação varia de linha para linha, e cada cadeia mostra o seu nível de evidência (Wilke e colaboradores, 2016).'),
          h('li', null, 'O modelo "articulação por articulação" (mobilidade e estabilidade alternadas) é um mapa para pensar, não uma lei.')),
        h('h3', { class: 'section-label' }, 'Seus dados'),
        h('p', null, 'Favoritos e progresso da prática ficam guardados apenas neste navegador.'),
        h('h3', { class: 'section-label' }, 'Créditos'),
        h('p', { class: 'muted' }, 'Ícones Lucide (licença ISC). Visualização 3D com three.js (licença MIT). Desenhos anatômicos, boneco e textos feitos para o CinesiAtlas.')
      ]
    });
  };

  /* ---------------- casca ---------------- */
  CA.boot = function () {
    if (CA._booted) return; CA._booted = true;
    CA.data.finalize();
    var nav = document.getElementById('nav'), tabbar = document.getElementById('tabbar');
    CA.NAV.forEach(function (n) {
      if (!CA.pages[n.id]) return;
      [nav, tabbar].forEach(function (host) {
        if (!host) return;
        host.appendChild(CA.h('a', { class: 'nav-item', href: router.href(n.id), dataset: { nav: n.id }, 'aria-label': n.rotulo }, CA.icon(n.icone, { size: 22 }), CA.h('span', null, host === tabbar && n.curto ? n.curto : n.rotulo)));
      });
    });
    var mi = document.getElementById('motto-icon');
    if (mi) { mi.appendChild(CA.icon('shield-check', { size: 22 })); mi.style.color = 'var(--brand-ink)'; mi.style.marginTop = '2px'; }
    var sobre = document.getElementById('btn-sobre');
    if (sobre) sobre.addEventListener('click', function () { ui.sobre(); });
    window.addEventListener('hashchange', router.apply);
    router.apply();
  };
})(window.CinesiAtlas);
