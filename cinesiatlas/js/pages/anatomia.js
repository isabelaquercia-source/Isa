/* CinesiAtlas · página Anatomia: o MAPA ANATÔMICO.
   Composição
     >= 1400 px   três zonas lado a lado: lista (busca e modo) | prancha com o mapa | ficha
     900 a 1399   prancha + ficha; a lista vira um painel que desliza da esquerda (botão LISTA na barra da prancha)
     < 900 px     a prancha ocupa a tela; lista e ficha são gavetas inferiores (.sheet)
   Modos da prancha: cadeias | musculos | esqueleto | camadas.
   Rotas: #anatomia-<id> (estrutura, osso, nervo, artéria ou cadeia) e #anatomia-articulacao-<id>.
   Tudo o que aparece no mapa (camadas, pintura, rótulos, seleção) é derivado do estado em aplicarMapa().
   Preferências guardadas em CA.store('anatomia'): vista, modo, camadas, última cadeia, tendências, regiões abertas. */
(function (CA) {
  'use strict';
  var h = CA.h, U = CA.util, D = CA.data;

  var CAMADAS = [
    { k: 'pele', nome: 'Pele', cor: 'pele' },
    { k: 'musculos', nome: 'Músculos superficiais', cor: 'musculo' },
    { k: 'profundos', nome: 'Músculos profundos', cor: 'profundo' },
    { k: 'esqueleto', nome: 'Esqueleto', cor: 'osso' },
    { k: 'conectivo', nome: 'Tendões e fáscias', cor: 'conectivo' },
    { k: 'nervos', nome: 'Nervos', cor: 'nervo' },
    { k: 'arterias', nome: 'Artérias', cor: 'arteria' }
  ];
  var CHAVES = CAMADAS.map(function (c) { return c.k; });
  var CAMADAS_PADRAO = { pele: true, musculos: true, profundos: false, esqueleto: false, conectivo: true, nervos: false, arterias: false };
  var NIVEIS = ['Pele', 'Músculos superficiais', 'Músculos profundos', 'Esqueleto'];
  var MODOS = [
    { value: 'cadeias', label: 'Cadeias', icon: 'waypoints' },
    { value: 'musculos', label: 'Músculos', icon: 'biceps-flexed' },
    { value: 'esqueleto', label: 'Esqueleto', icon: 'bone' },
    { value: 'camadas', label: 'Camadas', icon: 'layers' }
  ];
  var GRUPOS_CADEIA = [
    { id: 'principais', nome: 'Principais' },
    { id: 'funcionais', nome: 'Funcionais' },
    { id: 'braco', nome: 'Do braço' }
  ];
  var GRUPOS_BUSCA = [
    { kind: 'estruturas', nome: 'Músculos e tecidos' },
    { kind: 'cadeias', nome: 'Cadeias' },
    { kind: 'ossos', nome: 'Ossos' },
    { kind: 'articulacoes', nome: 'Articulações' },
    { kind: 'neurovascular', nome: 'Nervos e artérias' }
  ];
  var TENDENCIA = {
    prender: { rotulo: 'Costuma prender', chip: 'chip--accent', papel: 'preso' },
    enfraquecer: { rotulo: 'Costuma enfraquecer', chip: 'chip--indigo', papel: 'fraco' },
    ambos: { rotulo: 'Os dois', chip: 'chip--outline', papel: null },
    variavel: { rotulo: 'Varia', chip: '', papel: null }
  };
  var EM_CASA = [
    { k: 'soltar', rotulo: 'Soltar', tom: 'soltar' },
    { k: 'alongar', rotulo: 'Alongar', tom: 'soltar' },
    { k: 'ativar', rotulo: 'Ativar', tom: 'ativar' },
    { k: 'fortalecer', rotulo: 'Fortalecer', tom: 'ativar' }
  ];
  var EVIDENCIA = { forte: 'Evidência forte', moderada: 'Evidência moderada', limitada: 'Evidência limitada', 'sem-evidencia': 'Sem evidência direta' };
  var SUGESTOES = ['gluteo-maximo', 'psoas-maior', 'trapezio-descendente', 'diafragma'];
  var ZOOM_MIN = 1.001, ZOOM_MAX = 5.99;

  var st = {
    modo: 'musculos', vista: 'anterior', camadas: copia(CAMADAS_PADRAO),
    sel: null,                    // { kind: 'estruturas' | 'ossos' | 'articulacoes' | 'neurovascular', id }
    cadeia: null, cadeia2: null, ultimaCadeia: 'lsp',
    contexto: false, tendencias: false, fluxo: false,
    busca: '', regioes: {}
  };
  var ui = {}, visivel = false, fantasma = {};

  /* ================= utilitários ================= */
  function copia(o) { var c = {}; Object.keys(o).forEach(function (k) { c[k] = o[k]; }); return c; }
  function semParenteses(s) { return String(s).replace(/\s*\([^)]*\)/g, '').trim(); }
  function nomeCurto(nome) { return semParenteses(nome); }
  function nomeRotulo(nome) { return semParenteses(nome).split(',')[0]; }
  function estrutura(id) { return D.get('estruturas', id); }
  function temDesenho(id, vista) { return !!(CA.Atlas && CA.Atlas.has(id, vista)); }
  function movel() { return U.isMobile(); }
  function listaFixa() { return !!(window.matchMedia && window.matchMedia('(min-width: 1400px)').matches); }
  function rotuloKind(kind, item) {
    if (kind === 'estruturas') return D.rotuloTipo(item.tipo) || 'Estrutura';
    if (kind === 'ossos') return 'Osso';
    if (kind === 'articulacoes') return 'Articulação';
    if (kind === 'neurovascular') return item.tipo === 'nervo' ? 'Nervo' : 'Artéria';
    return 'Cadeia miofascial';
  }
  function igual(a, b) { return !!a && !!b && a.kind === b.kind && a.id === b.id; }

  /* Divide um texto em frases, para transformar parágrafo longo em lista (regra de texto 4). */
  var ABREV = /(?:^|[\s(])(?:ex|p|pág|aprox|etc|cf|vs|n|art|fig|dr|dra|sr|sra|al|obs|[A-Z])\.$/i;
  function frases(t) {
    var partes = String(t).split(/([.!?]["”)]?)\s+(?=["“(]?[A-ZÀ-Ý0-9])/), out = [], buf = '';
    for (var i = 0; i < partes.length; i += 2) {
      buf += partes[i] + (partes[i + 1] || '');
      if (i + 2 >= partes.length || !ABREV.test(buf)) { if (buf.trim()) out.push(buf.trim()); buf = ''; } else buf += ' ';
    }
    return out;
  }
  function lista(arr) { return h('ul', { class: 'bullets' }, arr.map(function (t) { return h('li', null, t); })); }
  function texto(t) {
    var f = frases(t);
    return f.length > 1 && String(t).length > 120 ? lista(f) : h('p', null, t);
  }
  /* A frase de destaque da ficha: curta fica inteira em prosa forte; longa, a primeira frase forte e o resto normal. */
  function destaque(t) {
    var f = frases(t);
    if (f.length < 2 || String(t).length <= 120) return h('p', { class: 'prosa--forte an-ficha__lead' }, t);
    return h('div', { class: 'an-ficha__lead' }, h('p', { class: 'prosa--forte' }, f[0]), h('p', { class: 'an-ficha__lead-mais' }, f.slice(1).join(' ')));
  }
  function par(rotulo, conteudo) { return h('div', null, h('dt', null, rotulo), h('dd', null, conteudo)); }

  /* ================= preferências ================= */
  function carregar() {
    var s = CA.store.get('anatomia', null);
    if (!s || typeof s !== 'object') return;
    if (s.vista === 'posterior') st.vista = 'posterior';
    if (MODOS.some(function (m) { return m.value === s.modo; })) st.modo = s.modo;
    if (s.camadas && typeof s.camadas === 'object') CHAVES.forEach(function (k) { if (typeof s.camadas[k] === 'boolean') st.camadas[k] = s.camadas[k]; });
    if (D.get('cadeias', s.cadeia)) st.ultimaCadeia = s.cadeia;
    st.tendencias = !!s.tendencias;
    if (s.regioes && typeof s.regioes === 'object') (CA.registry.regioes || []).forEach(function (r) { if (s.regioes[r.id]) st.regioes[r.id] = true; });
  }
  function salvar() {
    CA.store.set('anatomia', { vista: st.vista, modo: st.modo, camadas: copia(st.camadas), cadeia: st.ultimaCadeia, tendencias: st.tendencias, regioes: copia(st.regioes) });
  }

  /* ================= rotas ================= */
  function argDe(sel) { return sel.kind === 'articulacoes' ? 'articulacao-' + sel.id : sel.id; }
  function lerArg(arg) {
    if (!arg) return null;
    if (arg.indexOf('articulacao-') === 0 && D.get('articulacoes', arg.slice(12))) return { kind: 'articulacoes', id: arg.slice(12) };
    var kinds = ['estruturas', 'ossos', 'neurovascular', 'cadeias', 'articulacoes'];
    for (var i = 0; i < kinds.length; i++) if (D.get(kinds[i], arg)) return { kind: kinds[i], id: arg };
    return null;
  }
  function syncRota() {
    if (!visivel || CA.router.current !== 'anatomia') return;
    CA.router.replace('anatomia', st.sel ? argDe(st.sel) : (st.modo === 'cadeias' && st.cadeia ? st.cadeia : null));
  }

  /* ================= mapa: tudo derivado do estado ================= */
  /* Pintura atual: { map, fade, todos: ids pintados, grupos } ou null. */
  function pintura() {
    var sel = st.sel, map = {}, item, c, c2;
    if (st.contexto && sel && sel.kind === 'estruturas' && (item = estrutura(sel.id))) {
      (item.antagonistas || []).forEach(function (id) { map[id] = 'fraco'; });
      (item.sinergistas || []).forEach(function (id) { map[id] = 'secundaria'; });
      map[item.id] = 'ativa';
      return { tipo: 'contexto', map: map, fade: true, todos: Object.keys(map), item: item };
    }
    if (sel && sel.kind === 'articulacoes' && (item = D.get('articulacoes', sel.id))) {
      (item.enfraquece || []).forEach(function (id) { map[id] = 'fraco'; });
      (item.prende || []).forEach(function (id) { map[id] = 'preso'; });
      return { tipo: 'articulacao', map: map, fade: false, todos: Object.keys(map), item: item };
    }
    if (st.modo === 'cadeias' && (c = D.get('cadeias', st.cadeia))) {
      c2 = D.get('cadeias', st.cadeia2);
      if (c2) c2.estruturas.forEach(function (id) { map[id] = 'secundaria'; });
      c.estruturas.forEach(function (id) { map[id] = 'ativa'; });
      return { tipo: 'cadeias', map: map, fade: true, todos: Object.keys(map), cadeia: c, cadeia2: c2 };
    }
    if (st.modo === 'musculos' && st.tendencias) {
      D.estruturas.forEach(function (e) { var t = TENDENCIA[e.tendencia]; if (t && t.papel) map[e.id] = t.papel; });
      return { tipo: 'tendencias', map: map, fade: false, todos: [] };
    }
    return null;
  }

  /* Camadas que o estado pede: um nível de "descascar" ({ depth }) ou um conjunto explícito ({ layers }). */
  function camadasAlvo(p) {
    if (st.modo === 'esqueleto') return { depth: 3 };
    var sel = st.sel, e = sel && sel.kind === 'estruturas' ? estrutura(sel.id) : null, funda = !!(e && e.camada === 'profunda');
    if (p && p.fade) {
      /* com o resto apagado (translúcido), as estruturas profundas pintadas aparecem por baixo das superficiais */
      p.todos.forEach(function (id) { var x = estrutura(id); if (x && x.camada === 'profunda') funda = true; });
      return { layers: { pele: true, musculos: true, conectivo: true, profundos: funda, esqueleto: false, nervos: false, arterias: false } };
    }
    return { depth: funda ? 2 : 1 };
  }
  function aplicarCamadas(alvo) {
    var a = ui.atlas, cur = a.getLayers();
    if (alvo.depth != null) {
      if (a.getDepth() !== alvo.depth) a.setDepth(alvo.depth);
      if (cur.nervos || cur.arterias) a.setLayers({ nervos: false, arterias: false });
      return;
    }
    var muda = CHAVES.some(function (k) { return !!cur[k] !== !!alvo.layers[k] || fantasma[k]; });
    if (muda) a.setLayers(alvo.layers);
  }

  /* Rótulos com linha de chamada: os trechos da cadeia, o conjunto do contexto ou os músculos da articulação. */
  function amostra(arr, max) {
    if (arr.length <= max) return arr;
    if (max <= 1) return arr.slice(0, Math.max(0, max));
    var out = [], usados = {};
    for (var i = 0; i < max; i++) { var j = Math.round(i * (arr.length - 1) / (max - 1)); if (!usados[j]) { usados[j] = 1; out.push(arr[j]); } }
    return out;
  }
  function rotulosDe(ids, max, sub, vistos) {
    var v = ui.atlas.getView(), out = [];
    ids.forEach(function (id) {
      var e = estrutura(id);
      if (!e || vistos[id] || !temDesenho(id, v)) return;
      vistos[id] = 1;
      out.push({ id: id, text: nomeRotulo(e.nome), sub: sub || null });
    });
    return amostra(out, max);
  }
  /* Um rótulo por trecho da cadeia (o primeiro músculo desenhado nesta vista); sobrando espaço, o segundo de cada trecho. */
  function rotulosCadeia(c, max, vistos, comSigla) {
    var v = ui.atlas.getView(), trilhos = c.trajeto.filter(function (seg) { return seg.tipo === 'trilho'; }), out = [];
    function passada() {
      trilhos.forEach(function (seg) {
        var id = (seg.estruturas || []).filter(function (x) { return !vistos[x] && temDesenho(x, v); })[0];
        if (!id) return;
        vistos[id] = 1;
        out.push({ id: id, text: nomeRotulo(estrutura(id).nome), sub: comSigla ? c.sigla : null });
      });
    }
    passada();
    if (out.length < max) passada();
    return amostra(out, max);
  }
  function rotulos(p) {
    if (!p || p.tipo === 'tendencias') return null;
    var vistos = {}, out;
    if (p.tipo === 'contexto') {
      out = rotulosDe([p.item.id], 1, 'Selecionada', vistos)
        .concat(rotulosDe(p.item.sinergistas || [], 3, 'Trabalha junto', vistos), rotulosDe(p.item.antagonistas || [], 3, 'Faz o contrário', vistos));
    } else if (p.tipo === 'articulacao') {
      out = rotulosDe(p.item.prende || [], 3, 'Costuma prender', vistos).concat(rotulosDe(p.item.enfraquece || [], 3, 'Costuma enfraquecer', vistos));
    } else {
      out = rotulosCadeia(p.cadeia, p.cadeia2 ? 5 : 6, vistos, !!p.cadeia2);
      if (p.cadeia2) {
        p.cadeia.estruturas.forEach(function (id) { vistos[id] = 1; });   // onde as duas passam, vale a cor da ativa
        out = out.concat(rotulosCadeia(p.cadeia2, 3, vistos, true));
      }
    }
    return out.length ? out : null;
  }

  function aplicarMapa(o) {
    o = o || {};
    var a = ui.atlas, sel = st.sel, p = pintura();
    if (st.modo !== 'camadas') aplicarCamadas(camadasAlvo(p));
    if (sel && sel.kind !== 'articulacoes') {
      if (a.has(sel.id)) {
        /* reveal troca de vista e liga a camada certa; com o resto apagado basta trocar de vista */
        if (st.modo === 'camadas' || !(p && p.fade)) a.reveal(sel.id);
        else if (!a.has(sel.id, a.getView())) a.setView(a.viewsOf(sel.id)[0]);
      }
      a.select(sel.id, { silent: true });
    } else a.select(null, { silent: true });
    a.paint(p ? p.map : null, { fade: !!(p && p.fade) });
    a.setLabels(rotulos(p));
    if (p && p.tipo === 'contexto' && o.enquadrar !== false) a.focus(p.todos, { padding: 56 });
    else if (o.origem && o.origem !== 'mapa' && sel && a.getZoom() > ZOOM_MIN && a.has(sel.id, a.getView())) a.focus([sel.id], { padding: 90 });
    renderLegenda(p);
    renderNota();
  }

  /* Fluxo da cadeia ativa: toca uma vez (ou fica parado, com movimento reduzido) e pode ser repetido pelo botão. */
  function tocarFluxo() {
    var c = D.get('cadeias', st.cadeia);
    if (!c || st.modo !== 'cadeias' || st.contexto) { pararFluxo(); return; }
    st.fluxo = true;
    ui.atlas.flow(c.estruturas, { loop: false, role: 'ativa' });
    syncBotaoFluxo();
  }
  function pararFluxo() {
    st.fluxo = false;
    if (ui.atlas) ui.atlas.flow(null);
    syncBotaoFluxo();
  }
  function syncBotaoFluxo() {
    var b = ui.btnFluxo;
    if (!b) return;
    b.setAttribute('aria-pressed', String(st.fluxo));
    CA.clear(b).appendChild(CA.icon(st.fluxo ? 'pause' : 'play', { size: 14 }));
    b.appendChild(h('span', null, st.fluxo ? 'Parar o fluxo' : 'Ver o fluxo'));
  }

  /* ================= ações ================= */
  function modoPara(kind) {
    if (kind === 'articulacoes') return 'esqueleto';
    if (kind === 'ossos') return st.modo === 'camadas' ? 'camadas' : 'esqueleto';
    if (kind === 'neurovascular') return 'camadas';
    return st.modo === 'esqueleto' ? 'musculos' : st.modo;
  }
  function definirModo(modo) {
    if (modo === st.modo) return false;
    st.modo = modo; st.contexto = false;
    pararFluxo();
    ui.segModo.setValue(modo);
    ui.raiz.setAttribute('data-modo', modo);
    if (modo === 'camadas') { ui.atlas.setLayers(st.camadas); st.camadas = ui.atlas.getLayers(); }
    return true;
  }

  function selecionar(kind, id, o) {
    o = o || {};
    var item = D.get(kind, id);
    if (!item) return;
    var mudouModo = definirModo(modoPara(kind)), abrir = kind === 'estruturas' && !st.regioes[item.regiao] && st.modo === 'musculos' && o.origem !== 'lista';
    if (!igual(st.sel, { kind: kind, id: id }) && kind !== 'estruturas') st.contexto = false;
    st.sel = { kind: kind, id: id };
    if (abrir) st.regioes[item.regiao] = true;
    aplicarMapa({ origem: o.origem || 'lista' });
    renderFicha();
    if (mudouModo || abrir) renderEsquerda(); else marcarListas();
    if (!listaFixa()) fecharLista(true);
    mostrarFicha(o.origem === 'mapa' || o.origem === 'ficha' ? null : 'espia');
    syncRota(); salvar();
    anunciar('Ficha aberta: ' + item.nome);
  }
  function limparSelecao() {
    if (!st.sel) return;
    st.sel = null; st.contexto = false;
    aplicarMapa();
    renderFicha(); marcarListas(); mostrarFicha(); syncRota();
    anunciar('Ficha fechada');
  }
  function trocarModo(modo) {
    if (modo === st.modo) return;
    var k = st.sel && st.sel.kind, cabe = !k ? true : modo === 'camadas' ? k !== 'articulacoes' : modo === 'esqueleto' ? (k === 'ossos' || k === 'articulacoes') : k === 'estruturas';
    if (!cabe) st.sel = null;
    definirModo(modo);
    var tocar = false;
    if (modo === 'cadeias' && !st.cadeia) {
      var e = st.sel ? estrutura(st.sel.id) : null;
      st.cadeia = e && e.cadeias.length ? e.cadeias[0] : st.ultimaCadeia;
      st.ultimaCadeia = st.cadeia;
      if (!st.sel) { ui.atlas.setView(D.get('cadeias', st.cadeia).vistaPrincipal); tocar = true; }
    }
    aplicarMapa();
    if (tocar) tocarFluxo();
    renderEsquerda(); renderFicha(); mostrarFicha(); syncRota(); salvar();
  }

  function ativarCadeia(id) {
    var c = D.get('cadeias', id);
    if (!c) return;
    definirModo('cadeias');
    if (st.cadeia2 === id) st.cadeia2 = null;
    st.cadeia = id; st.ultimaCadeia = id; st.sel = null; st.contexto = false;
    ui.atlas.setView(c.vistaPrincipal);
    aplicarMapa();
    tocarFluxo();
    renderEsquerda(); renderFicha();
    if (!listaFixa()) fecharLista(true);
    mostrarFicha('espia');
    syncRota(); salvar();
    anunciar('Cadeia ativa: ' + c.nome);
  }
  function desativarCadeia() {
    st.cadeia = st.cadeia2; st.cadeia2 = null; st.contexto = false;
    pararFluxo();
    aplicarMapa();
    renderEsquerda(); renderFicha(); mostrarFicha(); syncRota();
  }
  function alternarSecundaria(id) {
    if (!st.cadeia) { ativarCadeia(id); return; }
    if (id === st.cadeia) return;
    st.cadeia2 = st.cadeia2 === id ? null : id;
    aplicarMapa();
    renderEsquerda(); if (!st.sel) renderFicha();
    var c = D.get('cadeias', id);
    anunciar(st.cadeia2 ? 'Cadeia secundária: ' + c.nome : 'Cadeia secundária removida');
  }

  function alternarContexto() {
    if (!st.sel || st.sel.kind !== 'estruturas') return;
    st.contexto = !st.contexto;
    if (st.contexto) pararFluxo();
    aplicarMapa({ enquadrar: true });
    if (!st.contexto) ui.atlas.reset();
    syncBotaoContexto();
    anunciar(st.contexto ? 'Em contexto: selecionada, quem trabalha junto e quem faz o contrário' : 'Contexto desligado');
  }
  function syncBotaoContexto() {
    var b = ui.btnContexto;
    if (!b) return;
    b.setAttribute('aria-pressed', String(st.contexto));
    CA.clear(b).appendChild(h('span', null, st.contexto ? 'Sair do contexto' : 'Ver em contexto'));
    b.appendChild(CA.icon(st.contexto ? 'x' : 'arrow-up-right', { size: 18 }));
  }

  function redefinir() {
    st.sel = null; st.contexto = false; st.cadeia = null; st.cadeia2 = null; st.tendencias = false;
    pararFluxo();
    if (st.modo === 'camadas') { st.camadas = copia(CAMADAS_PADRAO); ui.atlas.setLayers(st.camadas); }
    ui.atlas.reset();
    aplicarMapa();
    renderEsquerda(); renderFicha(); mostrarFicha(); syncRota(); salvar();
    anunciar('Mapa redefinido');
  }

  function anunciar(msg) { if (ui.vivo) ui.vivo.textContent = msg; }

  /* ================= gavetas (celular) e painel da lista ================= */
  /* Arrastar uma gaveta pela alça ou pelo cabeçalho. Com o.min/o.max (a ficha) a gaveta muda de altura enquanto o
     dedo arrasta e, abaixo da altura mínima, desce a caminho de fechar; sem eles (a lista) ela só desce. */
  function arrastavel(painel, alca, o) {
    var d = null;
    alca.addEventListener('pointerdown', function (e) {
      if (!movel() || (e.pointerType === 'mouse' && e.button !== 0) || (e.target.closest && e.target.closest('button:not(.an-alca), a, input'))) return;
      d = { id: e.pointerId, y0: e.clientY, h0: painel.offsetHeight, dy: 0, moveu: false };
    });
    alca.addEventListener('pointermove', function (e) {
      if (!d || e.pointerId !== d.id) return;
      d.dy = e.clientY - d.y0;
      if (!d.moveu) {
        if (Math.abs(d.dy) < 6) return;
        d.moveu = true; painel.style.transition = 'none';
        try { alca.setPointerCapture(e.pointerId); } catch (err) { /* segue sem captura */ }
      }
      var desce = d.dy;
      if (o.min) {
        var alvo = d.h0 - d.dy, min = o.min();
        painel.style.height = Math.round(U.clamp(alvo, min, o.max())) + 'px';
        desce = min - alvo;
      }
      painel.style.transform = desce > 0 ? 'translateY(' + Math.round(desce) + 'px)' : '';
    });
    function fim(e) {
      if (!d || e.pointerId !== d.id) return;
      var x = d; d = null;
      painel.style.transition = ''; painel.style.transform = ''; painel.style.height = '';
      if (!x.moveu) return;
      ui.ignorarClique = Date.now();
      o.soltar(x.dy);
    }
    alca.addEventListener('pointerup', fim);
    alca.addEventListener('pointercancel', fim);
  }
  /* A ficha no celular tem dois encaixes: 'espia' (alça, tipo e nome) e 'aberta' (a mesma conta do CSS: min(74%, 640px)). */
  function alturaEspia() {
    var t = ui.fichaCorpo.querySelector('.an-ficha__titulo');
    if (!t) return 150;
    var fim = t.getBoundingClientRect().bottom + ui.fichaCorpo.scrollTop - ui.ficha.getBoundingClientRect().top;
    return Math.round(U.clamp(fim + 13, 120, 260));
  }
  function alturaAberta() { return Math.round(Math.min(window.innerHeight * 0.74, 640)); }
  function temFicha() { return !!(st.sel || (st.modo === 'cadeias' && st.cadeia)); }
  /* snap: 'espia' | 'aberta' | null (mantém o encaixe atual, ou espia se a gaveta estava fechada) */
  function mostrarFicha(snap) {
    var p = ui.ficha;
    if (!temFicha()) { p.dataset.open = 'false'; p.dataset.snap = 'espia'; }
    else {
      if (snap || p.dataset.open !== 'true') p.dataset.snap = snap || 'espia';
      p.dataset.open = String(!movel() || ui.left.dataset.open !== 'true');
      if (movel()) {
        if (p.dataset.snap === 'espia') ui.fichaCorpo.scrollTop = 0;
        p.style.setProperty('--an-espia', alturaEspia() + 'px');
      }
    }
    var aberta = p.dataset.snap === 'aberta';
    ui.alcaFicha.setAttribute('aria-expanded', String(aberta));
    ui.alcaFicha.setAttribute('aria-label', aberta ? 'Recolher a ficha' : 'Expandir a ficha');
    ajustarRecuo();
  }
  function abrirLista() {
    ui.left.dataset.open = 'true';
    ui.btnLista.setAttribute('aria-expanded', 'true');
    if (movel()) ui.ficha.dataset.open = 'false';
    ajustarRecuo();
    setTimeout(function () { try { ui.btnFecharLista.focus({ preventScroll: true }); } catch (e) { /* segue */ } }, 60);
  }
  function fecharLista(silencioso) {
    if (ui.left.dataset.open !== 'true') return;
    ui.left.dataset.open = 'false';
    ui.btnLista.setAttribute('aria-expanded', 'false');
    if (silencioso) { ajustarRecuo(); return; }
    mostrarFicha();
    try { ui.btnLista.focus({ preventScroll: true }); } catch (e) { /* segue */ }
  }
  /* No celular, a gaveta aberta cobre o pé da prancha: o mapa recua para a figura continuar à vista acima dela. */
  function ajustarRecuo() {
    clearTimeout(ui.recuoTimer);
    ui.recuoTimer = setTimeout(function () {
      var recuo = 0, g = null, alt = 0;
      if (movel()) {
        if (ui.left.dataset.open === 'true') { g = ui.left; alt = g.offsetHeight; }
        else if (ui.ficha.dataset.open === 'true') { g = ui.ficha; alt = g.dataset.snap === 'aberta' ? alturaAberta() : alturaEspia(); }
      }
      if (g) {
        var r = ui.area.getBoundingClientRect(), topoGaveta = g.offsetTop + g.offsetHeight - alt;
        recuo = U.clamp(Math.round(r.bottom - topoGaveta + 6), 0, Math.round(r.height * 0.5));
      }
      ui.stage.style.setProperty('--an-recuo', recuo + 'px');
    }, 40);
  }

  /* ================= zona esquerda ================= */
  function tituloSecao(txt, extra) { return h('h2', { class: 'section-label an-sec' }, txt, extra || null); }
  function linha(kind, item, o) {
    o = o || {};
    var semMapa = o.marcarSemDesenho && !temDesenho(item.id);
    return h('button', { type: 'button', class: 'list-row an-item', dataset: { kind: kind, id: item.id }, onClick: function () { selecionar(kind, item.id, { origem: 'lista' }); } },
      o.antes || null,
      h('span', { class: 'grow' },
        h('span', { class: 'list-row__title' }, o.titulo || item.nome),
        o.sub ? h('span', { class: 'list-row__sub' }, o.sub) : null),
      o.depois || null,
      semMapa ? CA.icon('eye-off', { size: 16, class: 'an-item__sem', label: 'Sem desenho no mapa' }) : null);
  }
  function marcarListas() {
    var sel = st.sel, alvo = null;
    ui.leftCorpo.querySelectorAll('.an-item').forEach(function (b) {
      var on = !!sel && b.dataset.kind === sel.kind && b.dataset.id === sel.id;
      if (on) { b.setAttribute('aria-current', 'true'); alvo = alvo || b; } else b.removeAttribute('aria-current');
    });
    if (alvo && listaFixa()) {                                // traz a linha para dentro da área visível da lista
      var c = ui.leftCorpo, r = alvo.getBoundingClientRect(), rc = c.getBoundingClientRect();
      if (r.top < rc.top + 8) c.scrollTop += r.top - rc.top - 48;
      else if (r.bottom > rc.bottom - 8) c.scrollTop += r.bottom - rc.bottom + 48;
    }
  }

  function renderEsquerda() {
    var corpo = CA.clear(ui.leftCorpo);
    if (st.busca) { renderBusca(corpo); marcarListas(); return; }
    ({ musculos: listaMusculos, cadeias: listaCadeias, esqueleto: listaEsqueleto, camadas: painelCamadas })[st.modo](corpo);
    marcarListas();
  }

  function renderBusca(corpo) {
    var achados = D.search(st.busca, 80).filter(function (r) { return r.kind !== 'movimentos'; });
    if (!achados.length) {
      corpo.appendChild(h('div', { class: 'empty an-vazio-lista' }, CA.icon('search', { size: 26 }),
        h('strong', { class: 'an-vazio__titulo' }, 'Nada encontrado'),
        h('p', null, 'Tente outro nome, como "glúteo", "fêmur" ou "LSP".')));
      return;
    }
    GRUPOS_BUSCA.forEach(function (g) {
      var itens = achados.filter(function (r) { return r.kind === g.kind; }).slice(0, 8);
      if (!itens.length) return;
      var sec = h('section', { class: 'an-grupo' }, tituloSecao(g.nome, h('span', { class: 'an-cont num' }, String(itens.length))));
      itens.forEach(function (r) {
        var item = D.get(r.kind, r.id);
        if (!item) return;
        if (r.kind === 'cadeias') sec.appendChild(h('button', { type: 'button', class: 'list-row', onClick: function () { ativarCadeia(r.id); } },
          CA.ui.sigla(r.id), h('span', { class: 'grow list-row__title' }, item.nome)));
        else sec.appendChild(linha(r.kind, item, { sub: r.kind === 'estruturas' ? item.grupo : r.kind === 'articulacoes' ? (item.papel === 'mobilidade' ? 'Pede mobilidade' : 'Pede estabilidade') : r.sub }));
      });
      corpo.appendChild(sec);
    });
  }

  function listaMusculos(corpo) {
    var algumDesenho = D.estruturas.some(function (e) { return temDesenho(e.id); });
    /* favoritos de todos os tipos */
    var favs = [];
    ['estruturas', 'ossos', 'articulacoes', 'neurovascular'].forEach(function (kind) {
      CA.fav.list(kind).forEach(function (id) { var it = D.get(kind, id); if (it) favs.push({ kind: kind, item: it }); });
    });
    var secFav = h('section', { class: 'an-grupo' }, tituloSecao('Favoritos', favs.length ? h('span', { class: 'an-cont num' }, String(favs.length)) : null));
    if (favs.length) favs.forEach(function (f) { secFav.appendChild(linha(f.kind, f.item, { sub: f.kind === 'estruturas' ? f.item.grupo : rotuloKind(f.kind, f.item), antes: CA.icon('bookmark-check', { size: 18, class: 'an-item__fav' }) })); });
    else secFav.appendChild(h('p', { class: 'an-dica' }, 'Toque no marcador de uma ficha para guardar aqui.'));
    corpo.appendChild(secFav);

    var sec = h('section', { class: 'an-grupo' }, tituloSecao('Por região'));
    (CA.registry.regioes || []).forEach(function (r) {
      var itens = D.estruturas.filter(function (e) { return e.regiao === r.id; }), aberta = !!st.regioes[r.id], idBox = 'an-reg-' + r.id;
      var box = h('div', { class: 'an-reg__itens', id: idBox, hidden: !aberta });
      if (aberta) itens.forEach(function (e) { box.appendChild(linha('estruturas', e, { sub: e.grupo, marcarSemDesenho: algumDesenho })); });
      var btn = h('button', { type: 'button', class: 'an-reg__btn', 'aria-expanded': String(aberta), 'aria-controls': idBox, onClick: function () {
        st.regioes[r.id] = !st.regioes[r.id]; salvar(); renderEsquerda();
        var novo = ui.leftCorpo.querySelector('[aria-controls="' + idBox + '"]'); if (novo) novo.focus();
      } },
        h('span', { class: 'grow' }, r.nome), h('span', { class: 'an-cont num' }, String(itens.length)), CA.icon(aberta ? 'chevron-up' : 'chevron-down', { size: 18 }));
      sec.appendChild(h('div', { class: 'an-reg', dataset: { aberta: String(aberta) } }, btn, box));
    });
    corpo.appendChild(sec);
  }

  function listaCadeias(corpo) {
    corpo.appendChild(h('section', { class: 'an-grupo' },
      tituloSecao('Cadeias miofasciais'),
      h('p', { class: 'an-dica' }, 'Escolha uma cadeia para pintar no mapa. O botão ao lado compara com uma segunda, em laranja.')));
    GRUPOS_CADEIA.forEach(function (g) {
      var sec = h('section', { class: 'an-grupo' }, h('h3', { class: 'an-subsec' }, g.nome));
      D.cadeias.filter(function (c) { return c.grupo === g.id; }).forEach(function (c) {
        var papel = c.id === st.cadeia ? 'ativa' : c.id === st.cadeia2 ? 'secundaria' : null;
        var principal = h('button', { type: 'button', class: 'list-row an-cadeia__btn', 'aria-pressed': String(papel === 'ativa'), onClick: function () { if (c.id === st.cadeia && !st.sel) desativarCadeia(); else ativarCadeia(c.id); } },
          CA.ui.sigla(c.id, papel), h('span', { class: 'grow list-row__title' }, c.nome));
        var comparar = h('button', { type: 'button', class: 'icon-btn icon-btn--sm an-cadeia__mais', 'aria-pressed': String(papel === 'secundaria'),
          'aria-label': (papel === 'secundaria' ? 'Tirar a comparação com ' : 'Comparar: pintar em laranja a ') + c.nome, title: papel === 'secundaria' ? 'Tirar a comparação' : 'Comparar como cadeia secundária',
          disabled: papel === 'ativa' || !st.cadeia, onClick: function () { alternarSecundaria(c.id); } }, CA.icon(papel === 'secundaria' ? 'minus' : 'plus', { size: 16 }));
        sec.appendChild(h('div', { class: 'an-cadeia', dataset: { papel: papel || '' } }, principal, comparar));
      });
      corpo.appendChild(sec);
    });
  }

  function chipPapel(papel) {
    return h('span', { class: 'chip ' + (papel === 'mobilidade' ? 'chip--accent' : 'chip--indigo') }, papel === 'mobilidade' ? 'Mobilidade' : 'Estabilidade');
  }
  function listaEsqueleto(corpo) {
    var sec = h('section', { class: 'an-grupo' },
      tituloSecao('Articulação por articulação'),
      h('p', { class: 'an-dica' }, 'Do pé ao pescoço, mobilidade e estabilidade se alternam. É um mapa para pensar, não uma lei.'));
    D.articulacoes.forEach(function (a) { sec.appendChild(linha('articulacoes', a, { depois: chipPapel(a.papel) })); });
    corpo.appendChild(sec);
    var algum = D.ossos.some(function (o) { return temDesenho(o.id); });
    var secO = h('section', { class: 'an-grupo' }, tituloSecao('Ossos', h('span', { class: 'an-cont num' }, String(D.ossos.length))));
    D.ossos.forEach(function (o) { secO.appendChild(linha('ossos', o, { marcarSemDesenho: algum })); });
    corpo.appendChild(secO);
  }

  function painelCamadas(corpo) {
    var sec = h('section', { class: 'an-grupo' }, tituloSecao('Camadas do mapa'));
    ui.chaves = {};
    CAMADAS.forEach(function (c) {
      var sw = CA.ui.switch({ label: c.nome, checked: !!st.camadas[c.k], onChange: function (on) { var p = {}; p[c.k] = on; ui.atlas.setLayers(p); } });
      var selo = h('span', { class: 'an-cam__selo', hidden: !fantasma[c.k] }, 'Em contorno');
      ui.chaves[c.k] = { input: sw.input, selo: selo };
      var row = h('div', { class: 'an-cam' }, h('span', { class: 'an-cam__cor an-sw-' + c.cor }), h('span', { class: 'an-cam__nome' }, c.nome, selo), sw);
      row.addEventListener('click', function (e) { if (!sw.contains(e.target)) sw.input.click(); });
      sec.appendChild(row);
    });
    corpo.appendChild(sec);

    var d = ui.atlas.getDepth();
    ui.descascar = h('input', { type: 'range', class: 'range', min: '0', max: '3', step: '1', value: String(d == null ? 1 : d), 'aria-label': 'Descascar: do mais superficial ao mais profundo' });
    ui.descascarTxt = h('span', { class: 'an-desc__valor' });
    ui.descascar.addEventListener('input', function () { ui.atlas.setDepth(Number(ui.descascar.value)); syncDescascar(); });
    corpo.appendChild(h('section', { class: 'an-grupo' },
      tituloSecao('Descascar'),
      h('div', { class: 'an-desc' },
        ui.descascarTxt, ui.descascar,
        h('div', { class: 'an-desc__pontas' }, h('span', null, 'Superficial'), h('span', null, 'Profundo')))));
    syncDescascar();
  }
  function syncDescascar() {
    if (!ui.descascar || !ui.descascar.isConnected) return;
    var d = ui.atlas.getDepth();
    if (d != null) ui.descascar.value = String(d);
    ui.descascar.style.setProperty('--fill', (Number(ui.descascar.value) / 3 * 100) + '%');
    ui.descascar.setAttribute('aria-valuetext', d == null ? 'Combinação própria' : NIVEIS[d]);
    CA.clear(ui.descascarTxt).appendChild(d == null ? h('span', null, 'Combinação própria')
      : h('span', null, h('b', { class: 'num' }, 'Nível ' + (d + 1) + ' de 4'), ' · ' + NIVEIS[d]));
  }
  function syncChaves(e) {
    if (!ui.chaves) return;
    CHAVES.forEach(function (k) {
      var c = ui.chaves[k];
      if (!c || !c.input.isConnected) return;
      c.input.checked = !!e.layers[k]; c.selo.hidden = !(e.ghost && e.ghost[k] && e.layers[k]);
    });
    syncDescascar();
  }

  /* ================= legenda e avisos da prancha ================= */
  function itemLegenda(cls, txt) { return h('span', { class: 'legend__item' }, h('span', { class: 'legend__swatch ' + cls }), txt); }
  function renderLegenda(p) {
    if (p === undefined) p = pintura();
    var box = CA.clear(ui.legenda), a = ui.atlas, v = a.getView(), outra = v === 'anterior' ? 'posterior' : 'anterior';
    ui.btnFluxo = null;
    function add(el) { box.appendChild(el); }
    if (p && p.tipo === 'contexto') {
      add(itemLegenda('sw-ativa', 'Selecionada')); add(itemLegenda('sw-secundaria', 'Trabalha junto')); add(itemLegenda('sw-fraco', 'Faz o contrário'));
      var la = (p.item.antagonistas || []).filter(function (id) { return temDesenho(id, v); }).length, lb = (p.item.antagonistas || []).filter(function (id) { return temDesenho(id, outra); }).length;
      if (!la && lb) add(h('button', { type: 'button', class: 'chip chip--outline an-leg__btn', onClick: function () { a.setView(outra); } }, CA.icon('rotate-ccw', { size: 14 }), 'Ver os contrários na vista ' + outra));
    } else if (p && p.tipo === 'articulacao') {
      add(itemLegenda('sw-preso', 'Costuma prender')); add(itemLegenda('sw-fraco', 'Costuma enfraquecer'));
    } else if (p && p.tipo === 'cadeias') {
      add(itemLegenda('sw-ativa', p.cadeia.sigla + (p.cadeia2 ? ' · ativa' : ' · cadeia ativa')));
      if (p.cadeia2) add(itemLegenda('sw-secundaria', p.cadeia2.sigla + ' · secundária'));
      add(itemLegenda('sw-outras', 'Outras'));
      ui.btnFluxo = h('button', { type: 'button', class: 'chip chip--outline an-leg__btn', title: 'Mostra o caminho da cadeia, trecho por trecho', onClick: function () { if (st.fluxo) pararFluxo(); else tocarFluxo(); } });
      syncBotaoFluxo();
      add(ui.btnFluxo);
    } else if (st.modo === 'cadeias') {
      add(h('span', { class: 'legend__item' }, 'Escolha uma cadeia na lista'));
    } else if (st.modo === 'musculos') {
      if (st.tendencias) { add(itemLegenda('sw-preso', 'Costuma prender')); add(itemLegenda('sw-fraco', 'Costuma enfraquecer')); add(itemLegenda('legend__swatch--dot an-sw-musculo', 'Os dois ou varia')); }
      else { add(itemLegenda('legend__swatch--dot an-sw-musculo', 'Músculo')); add(itemLegenda('legend__swatch--dot an-sw-conectivo', 'Tendão e fáscia')); }
      add(h('button', { type: 'button', class: 'chip chip--outline an-leg__btn', 'aria-pressed': String(st.tendencias), title: 'Pinta o que costuma prender e o que costuma enfraquecer',
        onClick: function () { st.tendencias = !st.tendencias; aplicarMapa(); salvar(); } }, CA.icon('blend', { size: 14 }), 'Colorir por tendência'));
    } else if (st.modo === 'esqueleto') {
      add(itemLegenda('legend__swatch--dot an-sw-osso', 'Osso')); add(itemLegenda('legend__swatch--dot an-sw-contorno', 'Músculos em contorno'));
    } else {
      var L = a.getLayers();
      if (L.musculos) add(itemLegenda('legend__swatch--dot an-sw-musculo', 'Músculo'));
      if (L.profundos) add(itemLegenda('legend__swatch--dot an-sw-profundo', 'Profundo'));
      if (L.conectivo) add(itemLegenda('legend__swatch--dot an-sw-conectivo', 'Tendão e fáscia'));
      if (L.esqueleto) add(itemLegenda('legend__swatch--dot an-sw-osso', 'Osso'));
      if (L.nervos) add(itemLegenda('an-sw-nervo', 'Nervo'));
      if (L.arterias) add(itemLegenda('an-sw-arteria', 'Artéria'));
      if (!box.firstChild) add(h('span', { class: 'legend__item' }, 'Só a pele: ligue uma camada'));
    }
    box.scrollLeft = 0;
    syncRolagemLegenda();
  }
  /* Legenda que não cabe na largura rola de lado: marca onde está a rolagem para o CSS esmaecer a ponta que continua. */
  function syncRolagemLegenda() {
    var l = ui.legenda, max = l.scrollWidth - l.clientWidth;
    l.dataset.rola = max <= 2 ? '' : l.scrollLeft < 4 ? 'ini' : l.scrollLeft > max - 4 ? 'fim' : 'meio';
  }
  /* Aviso discreto quando a vista ainda não tem os desenhos do modo (a geometria chega aos poucos). */
  function renderNota() {
    var v = ui.atlas.getView(), n = function (arr) { return arr.filter(function (x) { return temDesenho(x.id, v); }).length; };
    var msg = '';
    if (st.modo === 'esqueleto') { if (!n(D.ossos)) msg = 'O desenho dos ossos desta vista está em preparação. As fichas abrem pela lista.'; }
    else if (st.modo === 'camadas') { if (!n(D.estruturas) && !n(D.ossos) && !n(D.neurovascular)) msg = 'Os desenhos desta vista estão em preparação. As fichas abrem pela lista.'; }
    else if (!n(D.estruturas)) msg = 'O desenho dos músculos desta vista está em preparação. As fichas abrem pela lista.';
    ui.nota.hidden = !msg;
    CA.clear(ui.nota);
    if (msg) { ui.nota.appendChild(CA.icon('info', { size: 16 })); ui.nota.appendChild(h('span', null, msg)); }
  }

  /* ================= ficha ================= */
  function etiqueta(kind, id, tom) {
    var item = D.get(kind, id);
    if (!item) return null;
    return h('button', { type: 'button', class: 'chip an-tag', onClick: function () { selecionar(kind, id, { origem: 'ficha' }); } },
      tom ? h('span', { class: 'chip__dot an-dot--' + tom }) : null, h('span', null, nomeCurto(item.nome)));
  }
  function etiquetas(kind, ids, tom) {
    var els = (ids || []).map(function (id) { return etiqueta(kind, id, tom); }).filter(Boolean);
    return els.length ? h('div', { class: 'an-tags' }, els) : null;
  }
  function botaoSigla(cid) {
    var c = D.get('cadeias', cid);
    if (!c) return null;
    var papel = st.modo === 'cadeias' ? (cid === st.cadeia ? 'ativa' : cid === st.cadeia2 ? 'secundaria' : '') : '';
    return h('button', { type: 'button', class: 'an-sigla' + (papel ? ' an-sigla--' + papel : ''), title: 'Ver a cadeia ' + c.nome,
      'aria-label': 'Ver no mapa a cadeia ' + c.sigla + ', ' + c.nome, onClick: function () { ativarCadeia(cid); } }, c.sigla);
  }
  function aviso() {
    return h('p', { class: 'an-aviso' }, CA.icon('shield-check', { size: 16 }), h('span', null, 'Conteúdo educativo. Não substitui a avaliação de um profissional de saúde.'));
  }
  function semDesenho(id) {
    if (temDesenho(id)) return null;
    return h('div', { class: 'callout an-semmapa' }, CA.icon('eye-off', { size: 18 }),
      h('div', null, h('strong', null, 'Sem desenho no mapa. '), 'Este item tem ficha, mas não aparece no desenho.'));
  }
  function miniatura(id) {
    if (!temDesenho(id)) return null;
    var vista = temDesenho(id, st.vista) ? st.vista : undefined;
    try { return h('div', { class: 'an-thumb' }, CA.Atlas.thumb(id, { size: 88, view: vista })); } catch (e) { return null; }
  }
  /* nome em destaque; palavra muito comprida (esternocleidomastóideo) pede corpo menor para caber na ficha */
  function tituloFicha(nome) {
    var longa = String(nome).split(/[\s-]+/).some(function (p) { return p.length >= 18; });
    return h('h2', { class: 'an-ficha__nome' + (longa ? ' an-ficha__nome--longo' : '') }, nome);
  }
  function metaLinha(rotulo, conteudo) { return conteudo ? h('div', { class: 'an-meta__linha' }, h('span', { class: 'an-meta__rot' }, rotulo), h('div', { class: 'an-meta__val' }, conteudo)) : null; }

  function cabecalhoFicha(rotulo, o) {
    o = o || {};
    CA.clear(ui.fichaCab);
    ui.fichaCab.appendChild(o.antes || h('span', { class: 'section-label an-ficha__tipo' }, rotulo));
    if (o.antes) ui.fichaCab.appendChild(h('span', { class: 'an-ficha__tipo an-ficha__tipo--plain' }, rotulo));
    ui.fichaCab.appendChild(h('span', { class: 'grow' }));
    if (o.fav) ui.fichaCab.appendChild(CA.ui.favBtn(o.fav.kind, o.fav.id));
    ui.fichaCab.appendChild(h('button', { type: 'button', class: 'icon-btn icon-btn--plain', 'aria-label': o.fecharRotulo || 'Fechar a ficha', title: o.fecharRotulo || 'Fechar a ficha', onClick: o.fechar || limparSelecao }, CA.icon('x')));
  }

  function fichaEstrutura(e) {
    cabecalhoFicha(rotuloKind('estruturas', e), { fav: { kind: 'estruturas', id: e.id } });
    var corpo = ui.fichaCorpo, thumb = miniatura(e.id);
    var cadeias = (e.cadeias || []).map(botaoSigla).filter(Boolean);
    corpo.appendChild(h('header', { class: 'an-ficha__topo' },
      h('div', { class: 'an-ficha__titulo' },
        tituloFicha(e.nome),
        h('p', { class: 'latim an-ficha__latim' }, e.latim),
        h('p', { class: 'an-ficha__grupo' }, e.grupo)),
      h('div', { class: 'an-meta' + (thumb ? '' : ' an-meta--semthumb') }, thumb,
        h('div', { class: 'an-meta__dados' },
          metaLinha('Região', h('span', { class: 'chip' }, D.nomeRegiao(e.regiao))),
          metaLinha('Camada', h('span', { class: 'chip' }, e.camada === 'profunda' ? 'Profunda' : 'Superficial')),
          metaLinha(cadeias.length > 1 ? 'Cadeias' : 'Cadeia', cadeias.length ? h('div', { class: 'an-siglas' }, cadeias) : h('span', { class: 'an-meta__nada' }, 'Fora das 12 cadeias'))))));
    corpo.appendChild(destaque(e.funcaoSimples));
    var sd = semDesenho(e.id); if (sd) corpo.appendChild(sd);

    var dl = h('dl', { class: 'dl an-dl' });
    dl.appendChild(par('Onde fica', texto(e.onde)));
    dl.appendChild(par('Origem', lista(e.origem)));
    dl.appendChild(par('Inserção', lista(e.insercao)));
    dl.appendChild(par('O que faz', lista(e.acoes)));
    if (e.inervacao && e.inervacao.nervo) {
      var alvo = D.neurovascular.filter(function (n) { return n.tipo === 'nervo' && U.norm(e.inervacao.nervo).indexOf(U.norm(n.nome)) >= 0; })[0];
      dl.appendChild(par('Inervação', [
        h('p', null, e.inervacao.nervo, e.inervacao.raizes ? h('span', { class: 'an-raizes' }, ' · raízes ' + e.inervacao.raizes) : null),
        alvo ? h('div', { class: 'an-tags an-tags--apos' }, etiqueta('neurovascular', alvo.id)) : null]));
    }
    var arts = etiquetas('articulacoes', e.articulacoes);
    if (arts) dl.appendChild(par((e.articulacoes.length > 1 ? 'Articulações' : 'Articulação') + ' que cruza', arts));
    dl.appendChild(par('Por que importa', texto(e.relevancia)));
    var t = TENDENCIA[e.tendencia] || TENDENCIA.variavel;
    dl.appendChild(par('Costuma', [h('span', { class: 'chip an-tend ' + t.chip }, t.rotulo), texto(e.tendenciaTexto)]));
    dl.appendChild(par('Sinais', lista(e.sinais)));
    var casa = EM_CASA.filter(function (c) { return e.emCasa && e.emCasa[c.k]; });
    if (casa.length) dl.appendChild(par('Em casa', h('div', { class: 'an-casa' }, casa.map(function (c) {
      return h('div', { class: 'an-casa__item an-casa__item--' + c.tom }, h('span', { class: 'an-casa__rot' }, c.rotulo), texto(e.emCasa[c.k]));
    }))));
    var sin = etiquetas('estruturas', e.sinergistas, 'junto'), ant = etiquetas('estruturas', e.antagonistas, 'contra');
    if (sin) dl.appendChild(par('Trabalha junto', sin));
    if (ant) dl.appendChild(par('Faz o contrário', ant));
    if (e.curiosidade) dl.appendChild(par('Curiosidade', h('div', { class: 'callout callout--tip' }, CA.icon('lightbulb', { size: 18 }), h('p', null, e.curiosidade))));
    corpo.appendChild(dl);
    corpo.appendChild(aviso());

    var grupo = [e.id].concat(e.sinergistas || [], e.antagonistas || []);
    ui.btnContexto = h('button', { type: 'button', class: 'btn btn--outline btn--block an-btn-contexto', disabled: !grupo.some(function (id) { return temDesenho(id); }), onClick: alternarContexto });
    syncBotaoContexto();
    ui.fichaPe.appendChild(ui.btnContexto);
  }

  function topoSimples(item, sub, extras) {
    var thumb = miniatura(item.id);
    return h('header', { class: 'an-ficha__topo' },
      h('div', { class: 'an-ficha__titulo' },
        tituloFicha(item.nome),
        sub ? h('p', { class: 'latim an-ficha__latim' }, sub) : null),
      thumb || extras ? h('div', { class: 'an-meta' + (thumb ? '' : ' an-meta--semthumb') }, thumb, extras ? h('div', { class: 'an-meta__dados' }, extras) : null) : null);
  }
  function marcos(arr) {
    return h('ul', { class: 'bullets' }, arr.map(function (m) {
      var i = m.indexOf(': ');
      return i > 0 && i < 90 ? h('li', null, h('strong', null, m.slice(0, i)), m.slice(i)) : h('li', null, m);
    }));
  }
  function fichaOsso(o) {
    cabecalhoFicha('Osso', { fav: { kind: 'ossos', id: o.id } });
    var corpo = ui.fichaCorpo;
    corpo.appendChild(topoSimples(o, o.latim, metaLinha('Camada', h('span', { class: 'chip' }, 'Esqueleto'))));
    var sd = semDesenho(o.id); if (sd) corpo.appendChild(sd);
    var dl = h('dl', { class: 'dl an-dl' });
    dl.appendChild(par('O que é', texto(o.descricao)));
    dl.appendChild(par('Marcos do osso', marcos(o.marcos)));
    var presos = etiquetas('estruturas', o.estruturas);
    if (presos) dl.appendChild(par('O que se prende aqui', presos));
    corpo.appendChild(dl); corpo.appendChild(aviso());
  }
  function fichaArticulacao(a) {
    cabecalhoFicha('Articulação', { fav: { kind: 'articulacoes', id: a.id } });
    var corpo = ui.fichaCorpo;
    corpo.appendChild(topoSimples(a, null, metaLinha('Pede', chipPapel(a.papel))));
    corpo.appendChild(h('div', { class: 'callout an-semmapa' }, CA.icon('info', { size: 18 }),
      h('div', null, 'No mapa, em laranja o que costuma prender e em índigo o que costuma enfraquecer em volta desta articulação.')));
    var dl = h('dl', { class: 'dl an-dl' });
    dl.appendChild(par('Papel no corpo', texto(a.funcao)));
    dl.appendChild(par('Movimentos', lista(a.movimentos)));
    dl.appendChild(par('Quando falha', texto(a.quandoFalha)));
    var pr = etiquetas('estruturas', a.prende, 'prende'), en = etiquetas('estruturas', a.enfraquece, 'contra');
    if (pr) dl.appendChild(par('Costuma prender', pr));
    if (en) dl.appendChild(par('Costuma enfraquecer', en));
    if (a.teste) dl.appendChild(par('Teste em casa', h('div', { class: 'an-casa' },
      h('div', { class: 'an-casa__item' }, h('span', { class: 'an-casa__rot' }, a.teste.nome), texto(a.teste.como)),
      h('div', { class: 'an-casa__item' }, h('span', { class: 'an-casa__rot' }, 'Como ler'), texto(a.teste.referencia)))));
    dl.appendChild(par('Tipo de articulação', texto(a.tipoArticular)));
    corpo.appendChild(dl); corpo.appendChild(aviso());
  }
  function fichaNeuro(n) {
    var nervo = n.tipo === 'nervo';
    cabecalhoFicha(nervo ? 'Nervo' : 'Artéria', { fav: { kind: 'neurovascular', id: n.id } });
    var corpo = ui.fichaCorpo;
    corpo.appendChild(topoSimples(n, n.latim, metaLinha('Camada', h('span', { class: 'chip' }, nervo ? 'Nervos' : 'Artérias'))));
    var sd = semDesenho(n.id); if (sd) corpo.appendChild(sd);
    var dl = h('dl', { class: 'dl an-dl' });
    dl.appendChild(par('De onde vem', texto(n.origem)));
    dl.appendChild(par('Por onde passa', texto(n.trajeto)));
    dl.appendChild(par(nervo ? 'O que inerva' : 'O que irriga', texto(n.supre)));
    dl.appendChild(par('Por que importa', texto(n.relevancia)));
    var es = etiquetas('estruturas', n.estruturas);
    if (es) dl.appendChild(par(nervo ? 'Músculos que comanda' : 'Músculos que nutre', es));
    corpo.appendChild(dl); corpo.appendChild(aviso());
  }

  function cartaoCadeia(c) {
    var c2 = D.get('cadeias', st.cadeia2);
    cabecalhoFicha('Cadeia miofascial', { antes: CA.ui.sigla(c.id, 'ativa'), fechar: desativarCadeia, fecharRotulo: 'Fechar a cadeia' });
    var corpo = ui.fichaCorpo;
    corpo.appendChild(h('header', { class: 'an-ficha__topo' },
      h('div', { class: 'an-ficha__titulo' },
        tituloFicha(c.nome),
        h('p', { class: 'latim an-ficha__latim' }, c.nomeEn + ' (' + c.siglaEn + ')')),
      h('div', { class: 'an-tags' },
        h('span', { class: 'chip' }, (GRUPOS_CADEIA.filter(function (g) { return g.id === c.grupo; })[0] || {}).nome || ''),
        h('span', { class: 'chip' }, c.lado === 'cruzada' ? 'Cruza o corpo' : 'Dos dois lados'),
        h('span', { class: 'chip chip--outline' }, EVIDENCIA[c.evidencia.nivel] || ''))));
    corpo.appendChild(destaque(c.resumo));
    if (c2) corpo.appendChild(h('div', { class: 'an-compara' },
      CA.ui.sigla(c2.id, 'secundaria'),
      h('div', { class: 'grow' }, h('span', { class: 'an-compara__rot' }, 'Comparando com'), h('span', { class: 'an-compara__nome' }, c2.nome)),
      h('button', { type: 'button', class: 'icon-btn icon-btn--sm icon-btn--plain', 'aria-label': 'Tirar a comparação com ' + c2.nome, title: 'Tirar a comparação', onClick: function () { alternarSecundaria(c2.id); } }, CA.icon('x', { size: 18 }))));
    var dl = h('dl', { class: 'dl an-dl' });
    dl.appendChild(par('Na postura', texto(c.funcaoPostural)));
    dl.appendChild(par('No movimento', texto(c.funcaoMovimento)));
    var es = etiquetas('estruturas', c.estruturas, 'ativa');
    if (es) dl.appendChild(par('Estruturas da cadeia, do começo ao fim', es));
    corpo.appendChild(dl);
    corpo.appendChild(h('p', { class: 'an-dica an-dica--ficha' }, 'Toque num trecho pintado do mapa para abrir a ficha dele.'));
    corpo.appendChild(aviso());

    ui.fichaPe.appendChild(h('button', { type: 'button', class: 'btn btn--primary btn--block', onClick: function () { CA.go('cadeias', c.id); } }, h('span', null, 'Abrir cadeia'), CA.icon('arrow-right', { size: 18 })));
  }

  function fichaVazia() {
    CA.clear(ui.fichaCab).appendChild(h('span', { class: 'section-label an-ficha__tipo' }, 'Ficha'));
    var txt = st.modo === 'cadeias' ? ['Escolha uma cadeia na lista', 'O mapa pinta o caminho dela e a ficha resume o que ela faz.']
      : st.modo === 'esqueleto' ? ['Toque em um osso do mapa', 'Ou escolha uma articulação na lista para ver o que costuma prender e enfraquecer em volta dela.']
        : ['Toque em uma estrutura do mapa', 'A ficha mostra onde fica, o que faz, por que importa e como cuidar em casa.'];
    var sug = st.modo === 'cadeias' || st.modo === 'esqueleto' ? null : etiquetas('estruturas', SUGESTOES);
    ui.fichaCorpo.appendChild(h('div', { class: 'an-vazio' },
      h('span', { class: 'an-vazio__icone' }, CA.icon('mouse-pointer-click', { size: 30, stroke: 1.6 })),
      h('strong', { class: 'an-vazio__titulo' }, txt[0]),
      h('p', { class: 'an-vazio__txt' }, txt[1]),
      sug ? h('div', { class: 'an-vazio__sug' }, h('span', { class: 'an-meta__rot' }, 'Para começar'), sug) : null));
  }

  function renderFicha() {
    var sel = st.sel, item = sel ? D.get(sel.kind, sel.id) : null, c;
    CA.clear(ui.fichaCab); CA.clear(ui.fichaCorpo); CA.clear(ui.fichaPe);
    ui.btnContexto = null;
    if (item) ({ estruturas: fichaEstrutura, ossos: fichaOsso, articulacoes: fichaArticulacao, neurovascular: fichaNeuro })[sel.kind](item);
    else if (st.modo === 'cadeias' && (c = D.get('cadeias', st.cadeia))) cartaoCadeia(c);
    else fichaVazia();
    ui.ficha.setAttribute('data-vazia', String(!temFicha()));
    ui.fichaCorpo.scrollTop = 0;
  }

  /* ================= ajuda ================= */
  function ajuda() {
    function bloco(rot, conteudo) { return h('div', { class: 'bloco' }, h('h3', { class: 'section-label' }, rot), conteudo); }
    CA.ui.modal({
      title: 'Como usar o mapa',
      body: [
        bloco('Toque', lista(['Toque em um músculo, osso, nervo ou artéria para abrir a ficha.', 'Toque no fundo da prancha para fechar a ficha.'])),
        bloco('Zoom', lista(['Pinça com dois dedos, roda do mouse ou os botões de mais e menos.', 'Dois toques seguidos aproximam naquele ponto. Com zoom, arraste para mover.', 'Redefinir volta o mapa ao início.'])),
        bloco('Modos', h('dl', { class: 'dl dl--plain an-ajuda__dl' },
          par('Cadeias', 'Pinta uma cadeia miofascial inteira e mostra o caminho dela. Dá para comparar com uma segunda.'),
          par('Músculos', 'Pele, músculos e tendões. É o modo para explorar e ler as fichas.'),
          par('Esqueleto', 'Ossos à mostra, músculos em contorno, e as articulações na lista.'),
          par('Camadas', 'Liga e desliga cada camada, até nervos e artérias, ou descasca do mais superficial ao mais profundo.'))),
        bloco('Cores', h('div', { class: 'legend an-ajuda__cores' },
          itemLegenda('sw-ativa', 'Verde-azulado: cadeia ativa ou estrutura selecionada'),
          itemLegenda('sw-secundaria', 'Laranja: cadeia secundária, quem trabalha junto, o que costuma prender'),
          itemLegenda('sw-fraco', 'Índigo: quem faz o contrário, o que costuma enfraquecer'),
          itemLegenda('sw-outras', 'Cinza: fora do destaque'))),
        bloco('Teclado', lista(['Tab percorre as estruturas do mapa; Enter ou Espaço seleciona.', 'Mais e menos ampliam e reduzem; zero volta ao todo; Esc fecha a ficha.'])),
        h('div', { class: 'callout callout--warn' }, CA.icon('shield-check'), h('div', null, h('strong', null, 'Conteúdo educativo. '), 'O que "costuma prender" ou "costuma enfraquecer" são padrões frequentes, não regras. Não substitui a avaliação de um profissional de saúde.'))
      ]
    });
  }

  /* ================= montagem ================= */
  function montar(root) {
    /* --- zona esquerda --- */
    ui.busca = h('input', { type: 'search', class: 'input an-busca__campo', placeholder: 'Buscar no atlas', 'aria-label': 'Buscar músculo, osso, nervo, artéria ou cadeia', autocomplete: 'off', spellcheck: 'false', enterkeyhint: 'search' });
    ui.buscaLimpar = h('button', { type: 'button', class: 'icon-btn icon-btn--sm icon-btn--plain an-busca__limpar', 'aria-label': 'Limpar a busca', hidden: true }, CA.icon('x', { size: 18 }));
    function buscar() {
      st.busca = ui.busca.value.trim(); ui.buscaLimpar.hidden = !ui.busca.value;
      ui.raiz.setAttribute('data-busca', String(!!st.busca));
      renderEsquerda(); ui.leftCorpo.scrollTop = 0; ajustarRecuo();
    }
    ui.busca.addEventListener('input', U.debounce(buscar, 120));
    ui.busca.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && ui.busca.value) { e.preventDefault(); e.stopPropagation(); ui.busca.value = ''; buscar(); }
      else if (e.key === 'Enter' || e.key === 'ArrowDown') {
        if (ui.busca.value.trim() !== st.busca) buscar();
        var primeiro = ui.leftCorpo.querySelector('.list-row');
        if (primeiro && st.busca) { e.preventDefault(); if (e.key === 'Enter') primeiro.click(); else primeiro.focus(); }
      }
    });
    ui.buscaLimpar.addEventListener('click', function () { ui.busca.value = ''; buscar(); ui.busca.focus(); });
    ui.btnFecharLista = h('button', { type: 'button', class: 'icon-btn icon-btn--plain an-left__fechar', 'aria-label': 'Fechar a lista', onClick: function () { fecharLista(); } }, CA.icon('x'));
    ui.alcaLista = h('span', { class: 'an-alca an-alca--lista', 'aria-hidden': 'true' }, h('span', { class: 'sheet__grip' }));
    ui.leftCab = h('div', { class: 'an-left__cab' },
      h('div', { class: 'an-left__titulo' }, h('span', { class: 'section-label' }, 'Busca e lista'), ui.btnFecharLista),
      h('div', { class: 'input-wrap an-busca' }, CA.icon('search', { size: 18 }), ui.busca, ui.buscaLimpar));
    ui.leftCorpo = h('div', { class: 'an-left__corpo scroll-y' });
    ui.left = h('aside', { class: 'panel an-left', id: 'an-lista', 'aria-label': 'Busca e lista' }, ui.alcaLista, ui.leftCab, ui.leftCorpo);
    CA.ui.sheet(ui.left);
    /* setas percorrem as linhas da lista */
    ui.leftCorpo.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      var rows = Array.prototype.slice.call(ui.leftCorpo.querySelectorAll('.list-row, .an-reg__btn')).filter(function (b) { return b.offsetParent; }), i = rows.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      if (e.key === 'ArrowUp' && i === 0) ui.busca.focus(); else (rows[U.clamp(i + (e.key === 'ArrowDown' ? 1 : -1), 0, rows.length - 1)]).focus();
    });

    /* --- prancha --- */
    ui.btnLista = h('button', { type: 'button', class: 'btn an-top__btn an-btn-lista', 'aria-label': 'Busca, lista e camadas', title: 'Busca, lista e camadas', 'aria-expanded': 'false', 'aria-controls': 'an-lista',
      onClick: function () { if (ui.left.dataset.open === 'true') fecharLista(); else abrirLista(); } }, CA.icon('search', { size: 18 }), h('span', null, 'Lista'));
    ui.segVista = CA.ui.seg({ label: 'Vista do corpo', value: st.vista, upper: true, options: [{ value: 'anterior', label: 'Anterior' }, { value: 'posterior', label: 'Posterior' }], onChange: function (v) { ui.atlas.setView(v); } });
    ui.segVista.classList.add('an-vista');
    ui.btnMenos = h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Reduzir', title: 'Reduzir', onClick: function () { ui.atlas.zoomOut(); } }, CA.icon('minus', { size: 18 }));
    ui.btnMais = h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Ampliar', title: 'Ampliar', onClick: function () { ui.atlas.zoomIn(); } }, CA.icon('plus', { size: 18 }));
    var top = h('div', { class: 'an-top' },
      ui.btnLista, ui.segVista, h('span', { class: 'grow' }),
      h('button', { type: 'button', class: 'btn an-top__btn', 'aria-label': 'Redefinir o mapa', title: 'Redefinir: zoom e pintura voltam ao início', onClick: redefinir }, CA.icon('rotate-ccw', { size: 18 }), h('span', null, 'Redefinir')),
      h('button', { type: 'button', class: 'btn an-top__btn', 'aria-label': 'Ajuda', title: 'Como usar o mapa', onClick: ajuda }, CA.icon('circle-help', { size: 18 }), h('span', null, 'Ajuda')),
      h('div', { class: 'an-zoom', role: 'group', 'aria-label': 'Zoom do mapa' }, ui.btnMenos, ui.btnMais));
    ui.map = h('div', { class: 'an-map' });
    ui.nota = h('p', { class: 'an-nota', hidden: true });
    ui.segModo = CA.ui.seg({ label: 'Modo do mapa', value: st.modo, block: true, options: MODOS, onChange: trocarModo });
    ui.segModo.classList.add('an-modos');
    ui.legenda = h('div', { class: 'legend an-legenda', role: 'group', 'aria-label': 'Legenda' });
    ui.legenda.addEventListener('scroll', syncRolagemLegenda, { passive: true });
    ui.stage = h('section', { class: 'plate an-stage', 'aria-label': 'Prancha do mapa' },
      top, (ui.area = h('div', { class: 'an-mapa-area' }, ui.map, ui.nota, ui.legenda)), h('div', { class: 'an-bottom' }, ui.segModo));

    /* --- ficha --- */
    ui.alcaFicha = h('button', { type: 'button', class: 'an-alca', 'aria-label': 'Expandir a ficha', 'aria-expanded': 'false' }, h('span', { class: 'sheet__grip' }));
    ui.fichaCab = h('div', { class: 'an-ficha__cab' });
    ui.fichaCorpo = h('div', { class: 'an-ficha__corpo scroll-y', tabindex: '-1' });
    ui.fichaPe = h('div', { class: 'an-ficha__pe' });
    ui.ficha = h('aside', { class: 'panel an-ficha', 'aria-label': 'Ficha' }, ui.alcaFicha, ui.fichaCab, ui.fichaCorpo, ui.fichaPe);
    CA.ui.sheet(ui.ficha);
    ui.ficha.dataset.snap = 'espia';
    function alternarEncaixe() {
      if (Date.now() - (ui.ignorarClique || 0) < 350) return;
      mostrarFicha(ui.ficha.dataset.snap === 'aberta' ? 'espia' : 'aberta');
    }
    ui.alcaFicha.addEventListener('click', alternarEncaixe);
    ui.fichaCorpo.addEventListener('click', function (e) { if (movel() && ui.ficha.dataset.snap === 'espia' && !(e.target.closest && e.target.closest('button, a'))) alternarEncaixe(); });
    function soltarFicha(dy) {
      if (ui.ficha.dataset.snap !== 'aberta') { if (dy < -40) mostrarFicha('aberta'); else if (dy > 60) fecharPelaGaveta(); else mostrarFicha('espia'); }
      else if (dy > 280) fecharPelaGaveta(); else if (dy > 60) mostrarFicha('espia'); else mostrarFicha('aberta');
    }
    function fecharPelaGaveta() { if (st.sel) limparSelecao(); else if (st.modo === 'cadeias' && st.cadeia) desativarCadeia(); }
    var gestoFicha = { min: alturaEspia, max: alturaAberta, soltar: soltarFicha }, gestoLista = { soltar: function (dy) { if (dy > 70) fecharLista(); } };
    arrastavel(ui.ficha, ui.alcaFicha, gestoFicha);
    arrastavel(ui.ficha, ui.fichaCab, gestoFicha);
    arrastavel(ui.left, ui.alcaLista, gestoLista);
    arrastavel(ui.left, ui.leftCab.firstChild, gestoLista);

    ui.vivo = h('div', { class: 'sr-only', role: 'status', 'aria-live': 'polite' });
    root.appendChild(h('h1', { class: 'sr-only' }, 'Mapa anatômico'));
    ui.raiz = h('div', { class: 'an', dataset: { modo: st.modo } }, ui.left, ui.stage, ui.ficha);
    root.appendChild(ui.raiz);
    root.appendChild(ui.vivo);
  }

  function ligarAtlas() {
    var a = (ui.atlas = CA.Atlas.create(ui.map, { view: st.vista, controls: true }));
    a.on('select', function (e) {
      if (e.id == null) { limparSelecao(); return; }
      var kind = e.tipo === 'osso' ? 'ossos' : e.tipo === 'neurovascular' ? 'neurovascular' : 'estruturas';
      if (!D.get(kind, e.id)) { a.select(st.sel && st.sel.kind !== 'articulacoes' ? st.sel.id : null, { silent: true }); CA.ui.toast('Esta parte do desenho ainda não tem ficha.'); return; }
      if (igual(st.sel, { kind: kind, id: e.id })) { mostrarFicha(); return; }
      selecionar(kind, e.id, { origem: 'mapa' });
    });
    a.on('label', function (e) { if (e.item && e.item.id && estrutura(e.item.id)) selecionar('estruturas', e.item.id, { origem: 'mapa' }); });
    a.on('view', function (e) {
      st.vista = e.view; ui.segVista.setValue(e.view);
      var p = pintura();
      a.setLabels(rotulos(p)); renderLegenda(p); renderNota(); salvar();
    });
    a.on('layers', function (e) {
      fantasma = e.ghost || {};
      if (st.modo === 'camadas') { st.camadas = copia(e.layers); syncChaves(e); renderLegenda(); salvar(); }
    });
    a.on('zoom', function (e) { ui.btnMenos.disabled = e.k <= ZOOM_MIN; ui.btnMais.disabled = e.k >= ZOOM_MAX; });
    a.on('flowend', function () { st.fluxo = false; syncBotaoFluxo(); });
    ui.btnMenos.disabled = true;
  }

  CA.registerPage('anatomia', {
    titulo: 'Anatomia',
    init: function (root) {
      root.classList.add('an-page');
      if (!CA.Atlas) { root.appendChild(h('div', { class: 'empty' }, CA.icon('triangle-alert', { size: 28 }), h('p', null, 'O mapa não carregou. Recarregue a página para tentar de novo.'))); return; }
      carregar();
      montar(root);
      ligarAtlas();
      if (st.modo === 'camadas') { ui.atlas.setLayers(st.camadas); st.camadas = ui.atlas.getLayers(); }
      if (st.modo === 'cadeias') st.cadeia = st.ultimaCadeia;
      aplicarMapa(); renderEsquerda(); renderFicha(); mostrarFicha();

      CA.bus.on('fav', function () { if (st.modo === 'musculos' && !st.busca) renderEsquerda(); });
      document.addEventListener('keydown', function (e) {
        if (!visivel || e.key !== 'Escape' || e.defaultPrevented || document.querySelector('.modal-backdrop')) return;
        if (ui.left.dataset.open === 'true' && !listaFixa()) { e.preventDefault(); fecharLista(); }
        else if (movel() && ui.ficha.dataset.open === 'true' && ui.ficha.dataset.snap === 'aberta') { e.preventDefault(); mostrarFicha('espia'); }
      });
      /* toque fora do painel da lista (quando ele flutua sobre a prancha) fecha o painel */
      ui.stage.addEventListener('pointerdown', function (e) {
        if (ui.left.dataset.open === 'true' && !listaFixa() && !movel() && !(e.target.closest && e.target.closest('.an-btn-lista'))) fecharLista(true);
      });
      window.addEventListener('resize', U.debounce(function () {
        if (!visivel) return;
        if (listaFixa() && ui.left.dataset.open === 'true') fecharLista(true);
        mostrarFicha(); syncRolagemLegenda();
      }, 150));
    },
    enter: function (arg, params) {
      if (!ui.atlas) return;
      var estava = visivel, alvo = lerArg(arg);
      visivel = true;
      ui.atlas.resize();
      params = params || {};
      if (alvo && alvo.kind === 'cadeias') { if (st.modo !== 'cadeias' || st.cadeia !== alvo.id || st.sel) ativarCadeia(alvo.id); else syncRota(); }
      else if (alvo) { if (!igual(st.sel, alvo)) selecionar(alvo.kind, alvo.id, { origem: 'rota' }); else syncRota(); }
      else if (arg) { CA.ui.toast('Não encontrei esse item no atlas.'); syncRota(); }
      else if (estava && st.sel) limparSelecao();
      else {
        if (MODOS.some(function (m) { return m.value === params.modo; })) trocarModo(params.modo);
        if (st.modo === 'cadeias' && st.cadeia && !st.sel && !estava && !st.fluxo) tocarFluxo();
        syncRota();
      }
      if (params.vista === 'anterior' || params.vista === 'posterior') ui.atlas.setView(params.vista);
      mostrarFicha();
    },
    leave: function () {
      visivel = false;
      if (!ui.atlas) return;
      pararFluxo();
      if (ui.left.dataset.open === 'true') fecharLista(true);
    }
  });
})(window.CinesiAtlas);
