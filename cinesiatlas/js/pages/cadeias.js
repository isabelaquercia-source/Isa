/* CinesiAtlas · página Cadeias miofasciais (css/cadeias.css, prefixo .cd-).
   Esquerda: as 12 cadeias em três grupos. Centro: a prancha com o mapa (CA.Atlas), pintada com a cadeia ativa e,
   se houver, a secundária. Direita: a ficha da cadeia. Rota: #cadeias-<id>.
   Funciona com qualquer quantidade de desenhos: estrutura sem desenho na vista fica marcada no trajeto e fora do fluxo. */
(function (CA) {
  'use strict';
  var h = CA.h, U = CA.util;
  var GRUPOS = [{ id: 'principais', rotulo: 'Principais' }, { id: 'funcionais', rotulo: 'Funcionais' }, { id: 'braco', rotulo: 'Do braço' }];
  var NIVEIS = {
    'forte': { rotulo: 'Evidência forte', classe: 'chip--brand' },
    'moderada': { rotulo: 'Evidência moderada', classe: 'chip--indigo' },
    'limitada': { rotulo: 'Evidência limitada', classe: 'chip--accent' },
    'sem-evidencia': { rotulo: 'Sem evidência', classe: 'chip--danger' }
  };
  var CHAVE = 'cadeias:ultima', MAX_ROTULOS = 6;
  var S = { id: null, sec: null, vista: 'anterior', tocando: false, fixo: null };
  var E = {}, atlas = null, rig = null, gaveta = null, acesas = [];

  function cadeia(id) { return id ? CA.data.get('cadeias', id) : null; }
  function nomeEst(id) { var e = CA.data.get('estruturas', id); return e ? e.nome : id; }
  function curto(nome) { var s = String(nome).split(' (')[0].split(', ')[0]; return s.length > 24 && s.indexOf(' e ') > 0 ? s.split(' e ')[0] : s; }
  function frases(txt) {
    var out = [], re = /([.!?])\s+(?=[A-ZÀ-Þ"(0-9])/g, last = 0, m;
    while ((m = re.exec(txt))) { out.push(txt.slice(last, m.index + 1)); last = re.lastIndex; }
    if (txt.slice(last).trim()) out.push(txt.slice(last).trim());
    return out;
  }
  function tem(id) { return !!(atlas && atlas.has(id, S.vista)); }
  /* trechos (itens do trajeto com estruturas), numerados na ordem */
  function trechos(c) {
    var out = [];
    (c.trajeto || []).forEach(function (t) { if (t.estruturas && t.estruturas.length) out.push({ n: out.length + 1, nome: t.nome, ids: t.estruturas }); });
    return out;
  }
  function lista(itens, classe) { return h('ul', { class: classe || 'bullets' }, itens.map(function (t) { return h('li', null, t); })); }
  function bloco(rotulo, conteudo, variante) {
    return h('section', { class: 'bloco bloco--fio' }, h('h3', { class: 'section-label' + (variante ? ' section-label--' + variante : '') }, rotulo), conteudo);
  }

  /* ================= mapa: pintura, rótulos, fluxo ================= */
  function pintar() {
    var c = cadeia(S.id), sec = cadeia(S.sec), mapa = {}, fundo = false;
    if (sec) sec.estruturas.forEach(function (id) { mapa[id] = 'secundaria'; });
    c.estruturas.forEach(function (id) { mapa[id] = 'ativa'; });
    Object.keys(mapa).forEach(function (id) { var e = CA.data.get('estruturas', id); if (e && e.camada === 'profunda') fundo = true; });
    atlas.setLayers({ pele: true, musculos: true, conectivo: true, profundos: fundo });
    atlas.paint(mapa, { fade: true });
    rotular();
  }
  function rotular() {
    var c = cadeia(S.id), sec = cadeia(S.sec), rot = [];
    if (sec) {
      rot.push({ ids: c.estruturas, text: c.sigla, sub: c.nome, role: 'ativa', side: 'esq' });
      rot.push({ ids: sec.estruturas.filter(function (id) { return c.estruturas.indexOf(id) < 0; }), text: sec.sigla, sub: sec.nome, role: 'secundaria', side: 'dir' });
    } else {
      var usados = {}, cand = [];
      trechos(c).forEach(function (t) {
        var id = t.ids.filter(function (x) { return tem(x) && !usados[x]; })[0];
        if (id) { usados[id] = 1; cand.push({ id: id, text: t.n + ' · ' + curto(nomeEst(id)), role: 'ativa', trecho: t.n }); }
      });
      var passo = Math.max(1, (cand.length - 1) / (MAX_ROTULOS - 1));
      for (var i = 0; i < cand.length && rot.length < MAX_ROTULOS; i += passo) rot.push(cand[Math.round(i)]);
    }
    atlas.setLabels(rot);
  }
  function idsFluxo() { return cadeia(S.id).estruturas.filter(tem); }
  function tocar(laco) {
    var ids = idsFluxo();
    S.tocando = ids.length > 0;
    atlas.flow(ids.length ? ids : null, { loop: !!laco, role: 'ativa' });
    botaoTocar();
  }
  function parar() { S.tocando = false; if (atlas) atlas.flow(null); botaoTocar(); }
  function botaoTocar() {
    if (!E.tocar) return;
    CA.clear(E.tocar);
    E.tocar.appendChild(CA.icon(S.tocando ? 'pause' : 'play', { size: 18 }));
    E.tocar.appendChild(h('span', null, S.tocando ? 'Pausar' : 'Tocar trajeto'));
    E.tocar.setAttribute('aria-pressed', String(S.tocando));
  }
  /* destaque de um trecho no mapa (o motor não tem realce por grupo de ids: atributo próprio, estilo em cadeias.css) */
  function acender(ids) {
    acesas.forEach(function (el) { el.removeAttribute('data-cd-luz'); });
    acesas = [];
    (ids || []).forEach(function (id) {
      var els = E.mapa.querySelectorAll('.atl-p[data-id="' + id + '"]');
      for (var i = 0; i < els.length; i++) { els[i].setAttribute('data-cd-luz', ''); acesas.push(els[i]); }
    });
    if (acesas.length) E.mapa.setAttribute('data-foco', 'true'); else E.mapa.removeAttribute('data-foco');
  }
  function fixar(n) {
    S.fixo = n;
    var alvo = null;
    E.ficha.querySelectorAll('.cd-trecho').forEach(function (li) {
      var on = n != null && Number(li.dataset.n) === n;
      if (on) { li.setAttribute('data-atual', 'true'); alvo = li; } else li.removeAttribute('data-atual');
    });
    acender(n == null ? null : (trechos(cadeia(S.id))[n - 1] || {}).ids);
    return alvo;
  }
  function aoSelecionar(id) {
    var n = null;
    if (id) trechos(cadeia(S.id)).some(function (t) { if (t.ids.indexOf(id) >= 0) { n = t.n; return true; } return false; });
    var li = fixar(n);
    if (li && !U.isMobile()) li.scrollIntoView({ block: 'nearest' });
    if (id && n == null) CA.ui.toast(nomeEst(id) + ': fora desta cadeia');
  }

  /* ================= lista e faixa de siglas ================= */
  function montarLista() {
    CA.clear(E.listaCorpo); CA.clear(E.faixa);
    E.faixa.appendChild(h('button', { type: 'button', class: 'btn btn--sm cd-faixa__lista', 'aria-label': 'Abrir a lista de cadeias', onClick: function () { gaveta.open(); } }, CA.icon('list', { size: 18 }), h('span', null, 'Lista')));
    GRUPOS.forEach(function (g) {
      var itens = CA.data.cadeias.filter(function (c) { return c.grupo === g.id; });
      if (!itens.length) return;
      E.listaCorpo.appendChild(h('h3', { class: 'section-label cd-grupo' }, g.rotulo));
      itens.forEach(function (c) {
        var f = frases(c.resumo);
        E.listaCorpo.appendChild(h('div', { class: 'cd-item', dataset: { id: c.id } },
          h('button', { type: 'button', class: 'list-row cd-item__btn', onClick: function () { gaveta.close(); escolher(c.id, true); } },
            CA.ui.sigla(c.id), h('span', { class: 'cd-item__txt' }, h('span', { class: 'list-row__title' }, c.nome), h('span', { class: 'list-row__sub' }, f[f.length - 1]))),
          CA.ui.favBtn('cadeias', c.id, { small: true })));
        E.faixa.appendChild(h('button', { type: 'button', class: 'cd-faixa__btn', title: c.nome, 'aria-label': c.nome, dataset: { id: c.id }, onClick: function () { escolher(c.id, true); } }, c.sigla));
      });
    });
  }
  function marcarAtiva() {
    E.root.querySelectorAll('.cd-item, .cd-faixa__btn').forEach(function (el) {
      var on = el.dataset.id === S.id, alvo = el.classList.contains('cd-item') ? el.querySelector('.cd-item__btn') : el;
      if (on) alvo.setAttribute('aria-current', 'true'); else alvo.removeAttribute('aria-current');
      el.setAttribute('data-sec', String(el.dataset.id === S.sec));
    });
    var b = E.faixa.querySelector('[aria-current="true"]');
    if (b) E.faixa.scrollLeft = Math.max(0, b.offsetLeft - E.faixa.clientWidth / 2 + b.offsetWidth / 2);
  }

  /* ================= legenda e comparação ================= */
  function legenda() {
    var c = cadeia(S.id);
    CA.clear(E.pe);
    var sel = h('select', { class: 'input select cd-comp__sel', 'aria-label': 'Cadeia secundária, para comparar', onChange: function () { comparar(sel.value || null); } },
      h('option', { value: '' }, 'Comparar com…'));
    GRUPOS.forEach(function (g) {
      var og = h('optgroup', { label: g.rotulo });
      CA.data.cadeias.forEach(function (x) { if (x.grupo === g.id && x.id !== S.id) og.appendChild(h('option', { value: x.id }, x.sigla + ' · ' + x.nome)); });
      sel.appendChild(og);
    });
    sel.value = S.sec || '';
    E.pe.appendChild(h('div', { class: 'legend cd-legenda' },
      h('span', { class: 'legend__item' }, h('span', { class: 'legend__swatch sw-ativa' }), 'Cadeia ativa', CA.ui.sigla(c.id, 'ativa')),
      h('span', { class: 'legend__item' }, h('span', { class: 'legend__swatch sw-secundaria' }), 'Cadeia secundária', S.sec ? CA.ui.sigla(S.sec, 'secundaria') : null),
      h('span', { class: 'legend__item' }, h('span', { class: 'legend__swatch sw-outras' }), 'Outras estruturas')));
    E.pe.appendChild(sel);
  }
  function comparar(id) {
    S.sec = id && id !== S.id && cadeia(id) ? id : null;
    pintar(); legenda(); marcarAtiva();
  }

  /* ================= ficha ================= */
  function blocoTrajeto(c) {
    var ol = h('ol', { class: 'cd-trajeto' }), falta = false;
    var n = 0;
    (c.trajeto || []).forEach(function (t) {
      if (!t.estruturas || !t.estruturas.length) { ol.appendChild(h('li', { class: 'cd-osso' }, t.nome)); return; }
      n += 1;
      var num = n, ids = t.estruturas;
      var li = h('li', { class: 'cd-trecho', dataset: { n: num } },
        h('span', { class: 'cd-trecho__n', 'aria-hidden': 'true' }, String(num)),
        h('div', { class: 'cd-trecho__corpo' },
          h('p', { class: 'cd-trecho__nome' }, t.nome),
          h('div', { class: 'cd-trecho__ests' }, ids.map(function (id) {
            var ok = tem(id);
            if (!ok) falta = true;
            return h('button', { type: 'button', class: 'chip chip--outline cd-est', dataset: { desenho: String(ok) }, title: ok ? 'Abrir a ficha da estrutura' : 'Sem desenho nesta vista. Abrir a ficha da estrutura',
              onClick: function () { CA.go('anatomia', id); } }, ok ? null : CA.icon('eye-off', { size: 14 }), curto(nomeEst(id)), ok ? null : h('span', { class: 'sr-only' }, ' (sem desenho nesta vista)'));
          }))));
      function entra() { if (S.fixo == null) acender(ids); }
      function sai() { if (S.fixo == null) acender(null); }
      li.addEventListener('mouseenter', entra); li.addEventListener('mouseleave', sai);
      li.addEventListener('focusin', entra); li.addEventListener('focusout', sai);
      ol.appendChild(li);
    });
    var corpo = [h('p', { class: 'cd-nota' }, (c.grupo === 'braco' ? 'Do tronco para a mão. ' : 'De baixo para cima. ') + 'Os números são os trechos de músculo e fáscia; os pontos, os ossos onde a linha se prende.'), ol];
    if (falta) corpo.push(h('p', { class: 'cd-nota cd-nota--marca' }, CA.icon('eye-off', { size: 16 }), 'Sem desenho nesta vista: a estrutura fica fora do fluxo, mas a ficha abre.'));
    if (c.lado === 'cruzada') corpo.push(h('p', { class: 'cd-nota' }, 'Esta linha cruza o corpo de um lado para o outro. O mapa pinta os dois lados ao mesmo tempo.'));
    return bloco('Trajeto', corpo);
  }
  function blocoCasa(c) {
    var partes = [['soltar', 'Soltar'], ['alongar', 'Alongar'], ['fortalecer', 'Fortalecer']], dl = h('dl', { class: 'dl' });
    partes.forEach(function (p) {
      var itens = (c.emCasa || {})[p[0]] || [];
      if (itens.length) dl.appendChild(h('div', null, h('dt', null, p[1]), h('dd', null, lista(itens))));
    });
    return dl.firstChild ? bloco('Em casa', dl) : null;
  }
  function blocoMovimento(c) {
    if (rig) { try { rig.destroy(); } catch (e) { /* segue */ } rig = null; }
    if (!CA.Rig || !CA.Rig.supported || !CA.Rig.supported() || !CA.RigDemos || !CA.RigDemos[c.movimento3d]) return null;
    var palco = h('div', { class: 'cd-rig' });
    setTimeout(function () {
      if (!palco.isConnected || S.id !== c.id) return;
      try { rig = CA.Rig.create(palco, {}); rig.setDemo(c.movimento3d); if (rig.mostrarCadeia) rig.mostrarCadeia(c.id); }
      catch (e) { rig = null; palco.parentNode.hidden = true; }
    }, 0);
    return bloco('Veja em movimento', palco);
  }
  function ficha() {
    var c = cadeia(S.id), nv = NIVEIS[c.evidencia.nivel] || NIVEIS.limitada, ex = c.experimento || {};
    CA.clear(E.ficha);
    E.ficha.appendChild(h('header', { class: 'cd-cab' },
      h('div', { class: 'cd-cab__topo' }, h('span', { class: 'cd-cab__sigla' }, c.sigla), CA.ui.favBtn('cadeias', c.id)),
      h('h2', { class: 'cd-cab__nome' }, c.nome),
      h('p', { class: 'latim' }, c.nomeEn),
      h('div', null, h('span', { class: 'chip ' + nv.classe }, nv.rotulo))));
    E.ficha.appendChild(h('div', { class: 'prosa prosa--forte cd-resumo' }, frases(c.resumo).map(function (f) { return h('p', null, f); })));
    [blocoTrajeto(c),
      bloco('Função na postura', lista(frases(c.funcaoPostural))),
      bloco('Função no movimento', lista(frases(c.funcaoMovimento))),
      blocoMovimento(c),
      bloco('Sinais de que ela pede atenção', lista(c.sinais || []), 'accent'),
      bloco('Experimente', [h('p', { class: 'cd-sub' }, ex.titulo || ''),
        h('div', { class: 'cd-passos' }, (ex.passos || []).map(function (p, i) { return h('div', { class: 'passo' }, h('span', { class: 'passo__n' }, String(i + 1)), h('p', { class: 'cd-passo__txt' }, p)); })),
        ex.nota ? h('div', { class: 'callout callout--tip' }, CA.icon('info', { size: 18 }), h('p', null, ex.nota)) : null]),
      blocoCasa(c),
      bloco('Evidência', [h('div', null, h('span', { class: 'chip ' + nv.classe }, nv.rotulo)), lista(frases(c.evidencia.texto)),
        h('p', { class: 'cd-sub' }, 'Referências'), lista(c.evidencia.fontes || [], 'bullets cd-fontes')], 'indigo')
    ].forEach(function (b) { if (b) E.ficha.appendChild(b); });
    E.ficha.appendChild(h('p', { class: 'cd-nota cd-modelo' }, 'As cadeias seguem o modelo das linhas de Thomas Myers. O apoio em estudos de dissecação varia de linha para linha. Conteúdo educativo: não substitui avaliação profissional.'));
  }

  /* ================= escolher a cadeia ================= */
  function escolher(id, fluxo) {
    var c = cadeia(id) || cadeia('lsp') || CA.data.cadeias[0];
    if (!c) return;
    parar();
    S.id = c.id; S.fixo = null; acesas = [];
    if (S.sec === c.id) S.sec = null;
    CA.store.set(CHAVE, c.id);
    CA.router.replace('cadeias', c.id);
    S.vista = c.vistaPrincipal === 'posterior' ? 'posterior' : 'anterior';
    atlas.setView(S.vista); E.seg.setValue(S.vista);
    atlas.select(null, { silent: true }); atlas.reset();
    pintar(); ficha(); legenda(); marcarAtiva();
    E.fichaCorpo.scrollTop = 0;
    if (U.isMobile()) E.root.scrollTop = 0;
    if (fluxo && !U.reducedMotion()) tocar(false);
  }

  CA.registerPage('cadeias', {
    titulo: 'Cadeias',
    init: function (root) {
      E.root = root; root.classList.add('cd-page');
      E.listaCorpo = h('div', { class: 'cd-lista__corpo scroll-y' });
      E.lista = h('aside', { class: 'panel cd-lista', 'aria-label': 'Lista de cadeias' },
        h('div', { class: 'cd-lista__cab' },
          h('div', null, h('h1', { class: 'cd-lista__titulo' }, 'Cadeias miofasciais'), h('p', { class: 'cd-lista__sub' }, 'As doze linhas que ligam os músculos da cabeça aos pés.')),
          h('button', { type: 'button', class: 'icon-btn icon-btn--plain cd-lista__fechar', 'aria-label': 'Fechar a lista', onClick: function () { gaveta.close(); } }, CA.icon('x'))),
        E.listaCorpo);
      gaveta = CA.ui.sheet(E.lista);
      E.faixa = h('div', { class: 'cd-faixa', role: 'group', 'aria-label': 'Cadeias, por sigla' });
      E.seg = CA.ui.seg({ label: 'Vista', value: 'anterior', upper: true, options: [{ value: 'anterior', label: 'Anterior' }, { value: 'posterior', label: 'Posterior' }],
        onChange: function (v) { atlas.setView(v); } });
      E.tocar = h('button', { type: 'button', class: 'btn cd-tocar', onClick: function () { if (S.tocando) parar(); else tocar(true); } });
      E.mapa = h('div', { class: 'cd-mapa' });
      E.pe = h('div', { class: 'cd-pe' });
      E.fichaCorpo = h('div', { class: 'cd-ficha__corpo scroll-y' }, (E.ficha = h('div', { class: 'cd-ficha__dentro' })));
      root.appendChild(h('div', { class: 'cd' },
        E.lista,
        h('div', { class: 'cd-centro' },
          E.faixa,
          h('section', { class: 'plate cd-prancha', 'aria-label': 'Mapa da cadeia' },
            h('div', { class: 'cd-barra' }, E.seg, h('span', { class: 'grow' }), E.tocar,
              h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Redefinir', title: 'Redefinir', onClick: function () { S.sec = null; escolher(S.id, false); } }, CA.icon('rotate-ccw'))),
            E.mapa, E.pe)),
        h('article', { class: 'panel cd-ficha', 'aria-label': 'Ficha da cadeia' }, E.fichaCorpo)));
      atlas = CA.Atlas.create(E.mapa, { view: 'anterior' });
      atlas.on('select', function (ev) { aoSelecionar(ev.id); });
      atlas.on('label', function (ev) { if (ev.item && ev.item.trecho) { var li = fixar(ev.item.trecho); if (li && !U.isMobile()) li.scrollIntoView({ block: 'nearest' }); } });
      atlas.on('flowend', function () { S.tocando = false; botaoTocar(); });
      atlas.on('view', function (ev) {
        S.vista = ev.view; E.seg.setValue(ev.view);
        if (!S.id) return;
        var tocava = S.tocando;
        parar(); rotular(); ficha(); S.fixo = null;
        if (tocava) tocar(true);
      });
      montarLista(); botaoTocar();
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && gaveta.isOpen()) gaveta.close(); });
    },
    enter: function (arg) {
      var id = cadeia(arg) ? arg : (S.id || CA.store.get(CHAVE, 'lsp'));
      atlas.resize();
      if (id !== S.id) escolher(id, true); else { CA.router.replace('cadeias', S.id); if (rig && rig.play && !U.reducedMotion()) rig.play(); }
    },
    leave: function () {
      parar();
      if (rig && rig.pause) rig.pause();
      if (gaveta) gaveta.close();
    }
  });
})(window.CinesiAtlas);
