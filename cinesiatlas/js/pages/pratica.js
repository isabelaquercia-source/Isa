/* CinesiAtlas · página Prática.
   Treinos curtos (10 perguntas) em cinco modos, mais um misturado:
     localizar     o nome aparece e a pessoa toca a estrutura no mapa
     nomear        uma estrutura acende no mapa e a pessoa escolhe o nome
     funcao        ligar o músculo à função
     cadeias       reconhecer a cadeia pelo trajeto pintado ou por uma estrutura que faz parte dela
     compensacoes  para cada compensação, o que costuma prender ou enfraquecer
   As perguntas são geradas do conteúdo (CA.data) e do que tem desenho no mapa (CA.Atlas.viewsOf).
   O melhor resultado de cada modo fica em CA.store ('pratica'). */
(function (CA) {
  'use strict';
  var h = CA.h, U = CA.util;
  var N = 10;
  var LETRAS = ['A', 'B', 'C', 'D'];

  var MODOS = [
    { id: 'localizar', titulo: 'Onde fica?', desc: 'O nome aparece e você aponta a estrutura no mapa.', icone: 'map-pin', mapa: true },
    { id: 'nomear', titulo: 'Que estrutura é esta?', desc: 'Uma estrutura acende no mapa e você escolhe o nome.', icone: 'scan', mapa: true },
    { id: 'funcao', titulo: 'O que faz?', desc: 'Ligue cada músculo à função dele no dia a dia.', icone: 'zap' },
    { id: 'cadeias', titulo: 'De que cadeia?', desc: 'Reconheça cada cadeia pelo trajeto e pelas estruturas.', icone: 'waypoints' },
    { id: 'compensacoes', titulo: 'O que está por trás?', desc: 'Para cada compensação, o que costuma prender ou enfraquecer.', icone: 'git-compare-arrows' },
    { id: 'misto', titulo: 'Treino misturado', desc: 'Dez perguntas sorteadas entre todos os modos.', icone: 'shuffle' }
  ];
  function modo(id) { return MODOS.filter(function (m) { return m.id === id; })[0]; }

  /* ---------------- estado ---------------- */
  var el = {}, atlas = null, fase = 'menu';
  var sessao = null;            // { modo, perguntas, i, respostas: [{ certo, escolha }] }
  var respondida = false;

  /* ---------------- ajudas ---------------- */
  function sorteio(arr, n) { var a = U.shuffle(arr); return n == null ? a : a.slice(0, n); }
  function um(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function vistas(id) { return CA.Atlas && CA.Atlas.viewsOf ? CA.Atlas.viewsOf(id) : []; }
  function temDesenho(id) { return vistas(id).length > 0; }
  function estr(id) { return CA.data.get('estruturas', id); }
  function nomeDe(id) { var e = estr(id) || CA.data.get('ossos', id); return e ? e.nome : id; }
  function minusc(s) { return s ? s.charAt(0).toLowerCase() + s.slice(1) : s; }
  function semPonto(s) { return String(s || '').replace(/\.\s*$/, ''); }
  /* explicação curta: as duas primeiras frases (o texto inteiro está na ficha, a um toque) */
  function resumir(texto, n) {
    var frases = String(texto || '').match(/[^.!?]+[.!?]+(\s+|$)/g);
    if (!frases || frases.length <= n) return texto;
    return frases.slice(0, n).join('').trim();
  }
  /* opções: a certa + distratores, embaralhadas */
  function opcoes(certa, distratores) {
    var vistos = {}, lista = [certa].concat(distratores).filter(function (o) { if (!o || vistos[o.texto]) return false; vistos[o.texto] = 1; return true; }).slice(0, 4);
    return lista.length < 3 ? null : U.shuffle(lista);
  }

  /* ---------------- geradores de pergunta ---------------- */
  var GER = {};

  GER.localizar = function () {
    var pool = CA.data.estruturas.filter(function (e) { return e.camada === 'superficial' && temDesenho(e.id); });
    return sorteio(pool).map(function (e) {
      var v = um(vistas(e.id));
      return {
        modo: 'localizar', tipo: 'toque', alvo: e.id,
        rotulo: 'Onde fica?', titulo: e.nome, apoio: 'Toque nesta estrutura no mapa. Vale qualquer um dos lados.',
        mapa: { view: v, depth: 1 },
        explica: e.onde, link: { pagina: 'anatomia', arg: e.id, rotulo: 'Abrir a ficha' }
      };
    });
  };

  GER.nomear = function () {
    var es = CA.data.estruturas.filter(function (e) { return temDesenho(e.id); });
    var os = CA.data.ossos.filter(function (o) { return temDesenho(o.id); });
    var itens = es.map(function (e) { return { e: e, osso: false }; }).concat(os.map(function (o) { return { e: o, osso: true }; }));
    return sorteio(itens).map(function (it) {
      var e = it.e, outros;
      if (it.osso) outros = sorteio(CA.data.ossos.filter(function (o) { return o.id !== e.id; }), 3);
      else {
        var mesma = CA.data.estruturas.filter(function (x) { return x.id !== e.id && x.regiao === e.regiao; });
        var resto = CA.data.estruturas.filter(function (x) { return x.id !== e.id && x.regiao !== e.regiao; });
        outros = sorteio(mesma, 3).concat(sorteio(resto, 3)).slice(0, 3);
      }
      var ops = opcoes({ id: e.id, texto: e.nome }, outros.map(function (x) { return { id: x.id, texto: x.nome }; }));
      if (!ops) return null;
      var paint = {}; paint[e.id] = 'ativa';
      return {
        modo: 'nomear', tipo: 'escolha', certa: e.id, opcoes: ops,
        rotulo: 'Que estrutura é esta?', titulo: 'A estrutura destacada no mapa', apoio: it.osso ? 'É um osso.' : (e.camada === 'profunda' ? 'Fica na camada profunda.' : null),
        mapa: { reveal: e.id, paint: paint, focus: [e.id] },
        explica: it.osso ? e.descricao : e.onde, link: { pagina: 'anatomia', arg: e.id, rotulo: 'Abrir a ficha' }
      };
    }).filter(Boolean);
  };

  GER.funcao = function () {
    var pool = CA.data.estruturas.filter(function (e) { return e.tipo === 'musculo' && e.funcaoSimples; });
    return sorteio(pool).map(function (e) {
      var fora = {}; (e.sinergistas || []).forEach(function (id) { fora[id] = 1; });
      var grupos = {}; grupos[e.grupo] = 1;
      var outros = [];
      sorteio(pool).forEach(function (x) {
        if (outros.length >= 3 || x.id === e.id || fora[x.id] || grupos[x.grupo]) return;
        grupos[x.grupo] = 1; outros.push(x);
      });
      var ops = opcoes({ id: e.id, texto: e.funcaoSimples }, outros.map(function (x) { return { id: x.id, texto: x.funcaoSimples }; }));
      if (!ops) return null;
      var paint = {}; paint[e.id] = 'ativa';
      return {
        modo: 'funcao', tipo: 'escolha', certa: e.id, opcoes: ops, longa: true,
        rotulo: 'O que faz?', titulo: e.nome, apoio: 'Escolha a função deste músculo.', rev: 'O que faz: ' + e.nome, secundario: true,
        mapa: temDesenho(e.id) ? { reveal: e.id, paint: paint, focus: [e.id] } : { view: 'anterior', depth: 1 },
        explica: e.relevancia, link: { pagina: 'anatomia', arg: e.id, rotulo: 'Abrir a ficha' }
      };
    }).filter(Boolean);
  };

  GER.cadeias = function () {
    var todas = CA.data.cadeias, out = [];
    sorteio(todas).forEach(function (c) {
      var paint = {}; c.estruturas.forEach(function (id) { paint[id] = 'ativa'; });
      var v = c.vistaPrincipal === 'posterior' ? 'posterior' : 'anterior';
      var naVista = c.estruturas.filter(function (id) { return CA.Atlas && CA.Atlas.has && CA.Atlas.has(id, v); });
      var rotuloCadeia = function (x) { return x.sigla + ' · ' + x.nome; };
      /* a) pelo trajeto pintado (só com desenho suficiente) */
      if (naVista.length >= 3) {
        var ops = opcoes({ id: c.id, texto: rotuloCadeia(c) }, sorteio(todas.filter(function (x) { return x.id !== c.id; }), 3).map(function (x) { return { id: x.id, texto: rotuloCadeia(x) }; }));
        if (ops) out.push({
          modo: 'cadeias', tipo: 'escolha', certa: c.id, opcoes: ops,
          rotulo: 'De que cadeia?', titulo: 'O trajeto pintado no mapa', apoio: 'Observe por onde a linha passa.',
          mapa: { view: v, depth: 2, paint: paint }, depois: { flow: naVista },
          explica: c.resumo, link: { pagina: 'cadeias', arg: c.id, rotulo: 'Abrir a cadeia' }
        });
      }
      /* b) por uma estrutura que faz parte dela */
      var dentro = {}; c.estruturas.forEach(function (id) { dentro[id] = 1; });
      var membros = c.estruturas.map(estr).filter(Boolean);
      var foraDela = CA.data.estruturas.filter(function (e) { return !dentro[e.id]; });
      if (membros.length && foraDela.length >= 3) {
        var certa = um(membros);
        var ops2 = opcoes({ id: certa.id, texto: certa.nome }, sorteio(foraDela, 3).map(function (e) { return { id: e.id, texto: e.nome }; }));
        if (ops2) out.push({
          modo: 'cadeias', tipo: 'escolha', certa: certa.id, opcoes: ops2,
          rotulo: c.sigla + ' · ' + c.nome, titulo: 'Qual destas estruturas faz parte desta cadeia?', apoio: null, rev: 'Faz parte da ' + c.sigla, secundario: true,
          mapa: { view: v, depth: 1 }, depois: { view: v, depth: 2, paint: paint, flow: naVista },
          explica: c.resumo, link: { pagina: 'cadeias', arg: c.id, rotulo: 'Abrir a cadeia' }
        });
      }
    });
    return sorteio(out);
  };

  GER.compensacoes = function () {
    var out = [];
    CA.data.movimentos.forEach(function (m) {
      (m.compensacoes || []).forEach(function (c) {
        var paint = {};
        (c.sobrecarga || []).forEach(function (id) { paint[id] = 'sobrecarga'; });
        (c.presos || []).forEach(function (id) { if (!paint[id]) paint[id] = 'preso'; });
        (c.fracos || []).forEach(function (id) { if (!paint[id]) paint[id] = 'fraco'; });
        [['fracos', 'fraco', 'presos'], ['presos', 'preso', 'fracos']].forEach(function (par) {
          var lista = (c[par[0]] || []).map(estr).filter(Boolean);
          if (!lista.length) return;
          var certa = um(lista), ja = {}; (c[par[0]] || []).forEach(function (id) { ja[id] = 1; });
          var rivais = (c[par[2]] || []).filter(function (id) { return !ja[id]; }).map(estr).filter(Boolean);
          var resto = CA.data.estruturas.filter(function (e) { return e.tipo === 'musculo' && !ja[e.id] && !paint[e.id]; });
          var ops = opcoes({ id: certa.id, texto: certa.nome }, sorteio(rivais, 2).concat(sorteio(resto, 3)).map(function (e) { return { id: e.id, texto: e.nome }; }));
          if (!ops) return;
          out.push({
            modo: 'compensacoes', tipo: 'escolha', certa: certa.id, opcoes: ops,
            rotulo: m.nomeCurto || m.nome, titulo: c.nome, secundario: true,
            rev: c.nome + (par[1] === 'fraco' ? ': costuma estar fraco' : ': costuma estar preso'),
            apoio: par[1] === 'fraco' ? 'O que costuma estar fraco por trás desta compensação?' : 'O que costuma estar preso por trás desta compensação?',
            mapa: { view: 'anterior', depth: 1 }, depois: { paint: paint, vistaDe: certa.id },
            explica: c.porQue, link: { pagina: 'comparacao', arg: m.id, rotulo: 'Ver na comparação' }
          });
        });
      });
    });
    return sorteio(out);
  };

  function gerar(modoId) {
    if (modoId !== 'misto') return GER[modoId]().slice(0, N);
    var partes = ['localizar', 'nomear', 'funcao', 'cadeias', 'compensacoes'].map(function (id) { return GER[id](); });
    var out = [], i = 0;
    while (out.length < N && partes.some(function (p) { return p.length; })) { var p = partes[i % partes.length]; if (p.length) out.push(p.shift()); i++; }
    return sorteio(out);
  }
  function disponivel(modoId) {
    if (modoId === 'localizar') return CA.data.estruturas.filter(function (e) { return e.camada === 'superficial' && temDesenho(e.id); }).length >= 6;
    if (modoId === 'nomear') return CA.data.estruturas.filter(function (e) { return temDesenho(e.id); }).length >= 6;
    return true;
  }

  /* ---------------- resultados guardados ---------------- */
  function guardados() { var v = CA.store.get('pratica', {}); return v && typeof v === 'object' ? v : {}; }
  function registrar(modoId, acertos, total) {
    var g = guardados(), r = g[modoId] || { treinos: 0, melhor: 0, total: total };
    r.treinos += 1; if (acertos / total >= (r.melhor || 0) / (r.total || total)) { r.melhor = acertos; r.total = total; }
    g[modoId] = r; CA.store.set('pratica', g);
  }

  /* ---------------- mapa ---------------- */
  function aplicarMapa(m) {
    if (!atlas || !m) return;
    atlas.flow(null); atlas.setLabels(null); atlas.select(null, { silent: true }); atlas.paint(null); atlas.reset();
    atlas.setDepth(m.depth == null ? 1 : m.depth);            // camadas sempre a partir de um estado conhecido
    if (m.reveal) atlas.reveal(m.reveal); else if (m.view) atlas.setView(m.view);
    if (m.paint) atlas.paint(m.paint, { fade: true });
    if (m.focus) atlas.focus(m.focus, { padding: 150 });
  }
  function mostrarResposta(q, escolhaErrada) {
    if (!atlas) return;
    var d = q.depois || {};
    if (q.tipo === 'toque') {
      var paint = {}; paint[q.alvo] = 'ativa';
      if (escolhaErrada) paint[escolhaErrada] = 'sobrecarga';
      atlas.select(null, { silent: true }); atlas.paint(paint, { fade: true });
      atlas.setLabels([{ id: q.alvo, text: nomeDe(q.alvo), role: 'ativa' }]);
      atlas.focus([q.alvo], { padding: 170 });
      return;
    }
    if (d.vistaDe && temDesenho(d.vistaDe)) atlas.reveal(d.vistaDe);
    if (d.view) atlas.setView(d.view);
    if (d.depth != null) atlas.setDepth(d.depth);
    if (d.paint) atlas.paint(d.paint, { fade: true });
    if (d.flow && d.flow.length && !U.reducedMotion()) atlas.flow(d.flow, { loop: false, role: 'ativa' });
    if (q.modo === 'nomear' || q.modo === 'funcao') { if (temDesenho(q.certa)) atlas.setLabels([{ id: q.certa, text: nomeDe(q.certa), role: 'ativa' }]); }
  }

  /* ---------------- telas ---------------- */
  function mostrar(qual) {
    fase = qual;
    el.menu.hidden = qual !== 'menu'; el.sessao.hidden = qual !== 'sessao'; el.fim.hidden = qual !== 'fim';
    el.raiz.dataset.fase = qual;
    if (qual === 'sessao' && atlas) atlas.resize();
  }

  function pintarMenu() {
    var g = guardados();
    CA.clear(el.cartoes);
    MODOS.forEach(function (m) {
      var ok = disponivel(m.id), r = g[m.id];
      var b = h('button', { type: 'button', class: 'card card--hover pr-modo' + (m.id === 'misto' ? ' pr-modo--misto' : ''), disabled: !ok, dataset: { modo: m.id }, onClick: function () { iniciar(m.id); } },
        h('span', { class: 'pr-modo__icone' }, CA.icon(m.icone, { size: 26 })),
        h('span', { class: 'pr-modo__titulo' }, m.titulo),
        h('span', { class: 'pr-modo__desc' }, m.desc),
        h('span', { class: 'pr-modo__pe' },
          !ok ? h('span', { class: 'chip chip--outline' }, 'Desenhos em preparação')
            : r ? h('span', { class: 'pr-modo__melhor' }, h('b', { class: 'num' }, r.melhor + '/' + r.total), h('span', null, 'Melhor resultado'))
              : h('span', { class: 'pr-modo__melhor' }, h('span', null, 'Ainda não treinado')),
          CA.icon('arrow-right', { size: 20 })));
      el.cartoes.appendChild(b);
    });
  }

  function iniciar(modoId) {
    var perguntas = gerar(modoId);
    if (!perguntas.length) { CA.ui.toast('Ainda não há perguntas para este modo.'); return; }
    sessao = { modo: modoId, perguntas: perguntas, i: 0, respostas: [] };
    mostrar('sessao'); pergunta();
  }

  function pergunta() {
    var q = sessao.perguntas[sessao.i], total = sessao.perguntas.length;
    respondida = false;
    el.passo.textContent = (sessao.i + 1) + ' / ' + total;
    el.barra.style.setProperty('--p', Math.round((sessao.i / total) * 100) + '%');
    el.barra.setAttribute('aria-valuenow', String(sessao.i)); el.barra.setAttribute('aria-valuemax', String(total));
    el.modoNome.textContent = modo(sessao.modo).titulo;
    el.palco.classList.toggle('pr-palco--menor', !!q.secundario);
    CA.clear(el.quadro);

    el.quadro.appendChild(h('div', { class: 'pr-q' },
      h('span', { class: 'section-label' }, q.rotulo),
      h('h2', { class: 'pr-q__titulo' }, q.titulo),
      q.apoio ? h('p', { class: 'pr-q__apoio' }, q.apoio) : null));

    if (q.tipo === 'escolha') {
      el.opcoes = h('div', { class: 'pr-opcoes' + (q.longa ? ' pr-opcoes--longa' : ''), role: 'group', 'aria-label': 'Opções de resposta' },
        q.opcoes.map(function (o, i) {
          return h('button', { type: 'button', class: 'pr-opt', dataset: { id: o.id }, onClick: function () { responder(o.id); } },
            h('span', { class: 'pr-opt__letra', 'aria-hidden': 'true' }, LETRAS[i]), h('span', { class: 'pr-opt__texto' }, o.texto));
        }));
      el.quadro.appendChild(el.opcoes);
    } else {
      el.opcoes = null;
      el.quadro.appendChild(h('div', { class: 'pr-toque' },
        h('span', { class: 'pr-toque__icone' }, CA.icon('pointer', { size: 24 })),
        h('p', null, 'Amplie com dois dedos ou com os botões do mapa se precisar.'),
        h('button', { type: 'button', class: 'btn btn--ghost btn--sm', onClick: function () { responder(null); } }, 'Não sei, mostrar')));
    }
    el.retorno = h('div', { class: 'pr-retorno', 'aria-live': 'polite' });
    el.quadro.appendChild(el.retorno);
    el.quadro.scrollTop = 0; el.sessao.scrollTop = 0;
    if (atlas) atlas.resize();
    aplicarMapa(q.mapa);
  }

  function responder(escolha) {
    if (respondida || !sessao) return;
    var q = sessao.perguntas[sessao.i];
    var certo = q.tipo === 'toque' ? escolha === q.alvo : escolha === q.certa;
    respondida = true;
    sessao.respostas.push({ certo: certo, escolha: escolha });

    if (el.opcoes) Array.prototype.forEach.call(el.opcoes.querySelectorAll('.pr-opt'), function (b) {
      b.disabled = true;
      if (b.dataset.id === q.certa) b.classList.add('pr-opt--certa');
      else if (b.dataset.id === escolha) b.classList.add('pr-opt--errada');
    });
    var toque = el.quadro.querySelector('.pr-toque'); if (toque) toque.hidden = true;
    mostrarResposta(q, !certo && q.tipo === 'toque' ? escolha : null);

    var ultimo = sessao.i === sessao.perguntas.length - 1;
    var titulo = certo ? 'Certo!' : (escolha == null ? 'Aqui está' : 'Não foi desta vez');
    var detalhe = null;
    if (!certo && q.tipo === 'toque' && escolha) detalhe = h('p', { class: 'pr-retorno__nota' }, 'Você tocou em ', h('strong', null, minusc(nomeDe(escolha))), '. A resposta está destacada no mapa.');
    else if (!certo && q.tipo === 'escolha') {
      var c = q.opcoes.filter(function (o) { return o.id === q.certa; })[0];
      if (c && !q.longa) detalhe = h('p', { class: 'pr-retorno__nota' }, 'A resposta certa é ', h('strong', null, semPonto(c.texto)), '.');
    }
    var prox = h('button', { type: 'button', class: 'btn btn--primary btn--block pr-proxima', onClick: avancar }, h('span', null, ultimo ? 'Ver resultado' : 'Próxima'), CA.icon('arrow-right', { size: 18 }));
    CA.clear(el.retorno).appendChild(h('div', { class: 'pr-fb pr-fb--' + (certo ? 'ok' : escolha == null ? 'info' : 'nao') },
      h('div', { class: 'pr-fb__cab' }, CA.icon(certo ? 'circle-check' : escolha == null ? 'eye' : 'circle-x', { size: 24 }), h('strong', null, titulo)),
      detalhe,
      q.explica ? h('p', { class: 'pr-fb__texto' }, resumir(q.explica, 2)) : null,
      h('div', { class: 'pr-fb__acoes' },
        q.link ? h('button', { type: 'button', class: 'btn btn--ghost btn--sm', onClick: function () { CA.go(q.link.pagina, q.link.arg); } }, h('span', null, q.link.rotulo), CA.icon('arrow-up-right', { size: 16 })) : null)));
    el.retorno.appendChild(prox);
    if (el.retorno.scrollIntoView) el.retorno.scrollIntoView({ block: 'nearest', behavior: U.reducedMotion() ? 'auto' : 'smooth' });
    try { prox.focus({ preventScroll: true }); } catch (e) { /* segue */ }
  }

  function avancar() {
    if (!sessao) return;
    if (sessao.i < sessao.perguntas.length - 1) { sessao.i += 1; pergunta(); return; }
    finalizar();
  }

  function finalizar() {
    var total = sessao.perguntas.length, acertos = sessao.respostas.filter(function (r) { return r.certo; }).length;
    registrar(sessao.modo, acertos, total);
    if (atlas) { atlas.flow(null); atlas.setLabels(null); }
    var frac = acertos / total;
    var msg = frac === 1 ? 'Tudo certo. Este conteúdo já é seu.' : frac >= 0.8 ? 'Muito bom. Falta pouco para fechar tudo.' : frac >= 0.5 ? 'Bom caminho. Reveja as que escaparam e tente de novo.' : 'É assim que se aprende: reveja as fichas abaixo e repita o treino.';
    var modoAtual = sessao.modo;
    CA.clear(el.fim).appendChild(h('div', { class: 'pr-fim__in' },
      h('div', { class: 'card pr-placar' },
        h('span', { class: 'section-label' }, modo(modoAtual).titulo),
        h('p', { class: 'pr-placar__num num' }, h('b', null, String(acertos)), h('span', null, ' / ' + total)),
        h('p', { class: 'pr-placar__msg' }, msg),
        h('div', { class: 'pr-placar__acoes' },
          h('button', { type: 'button', class: 'btn btn--primary', onClick: function () { iniciar(modoAtual); } }, CA.icon('rotate-ccw', { size: 18 }), h('span', null, 'Treinar de novo')),
          h('button', { type: 'button', class: 'btn', onClick: sair }, h('span', null, 'Escolher outro modo')))),
      h('div', { class: 'card pr-revisao' },
        h('h2', { class: 'section-label' }, 'Revisão'),
        h('ol', { class: 'pr-revisao__lista' }, sessao.perguntas.map(function (q, i) {
          var r = sessao.respostas[i] || { certo: false };
          var resp = q.tipo === 'toque' ? nomeDe(q.alvo) : semPonto((q.opcoes.filter(function (o) { return o.id === q.certa; })[0] || {}).texto);
          return h('li', { class: 'pr-rev pr-rev--' + (r.certo ? 'ok' : 'nao') },
            CA.icon(r.certo ? 'circle-check' : 'circle-x', { size: 22 }),
            h('div', { class: 'pr-rev__texto' },
              h('span', { class: 'pr-rev__q' }, q.rev || q.rotulo),
              h('span', { class: 'pr-rev__r' }, resp)),
            q.link ? h('button', { type: 'button', class: 'icon-btn icon-btn--sm icon-btn--plain', 'aria-label': q.link.rotulo, title: q.link.rotulo, onClick: function () { CA.go(q.link.pagina, q.link.arg); } }, CA.icon('arrow-up-right', { size: 18 })) : null);
        })))));
    sessao = null;
    mostrar('fim');
  }

  function sair() {
    sessao = null;
    if (atlas) { atlas.flow(null); atlas.setLabels(null); atlas.paint(null); }
    pintarMenu(); mostrar('menu');
  }

  function tecla(e) {
    if (fase !== 'sessao' || !sessao || e.altKey || e.ctrlKey || e.metaKey) return;
    if (document.querySelector('.modal-backdrop')) return;
    var q = sessao.perguntas[sessao.i];
    if (!respondida && q.tipo === 'escolha') {
      var k = e.key.toUpperCase(), i = LETRAS.indexOf(k);
      if (i < 0 && /^[1-4]$/.test(e.key)) i = Number(e.key) - 1;
      if (i >= 0 && q.opcoes[i]) { e.preventDefault(); responder(q.opcoes[i].id); }
    }
  }

  CA.registerPage('pratica', {
    titulo: 'Prática',
    init: function (root) {
      el.raiz = h('div', { class: 'pr', dataset: { fase: 'menu' } });

      /* menu */
      el.cartoes = h('div', { class: 'pr-modos' });
      el.menu = h('div', { class: 'pr-menu' },
        h('header', { class: 'pr-cab' },
          h('p', { class: 'eyebrow' }, 'Treino rápido'),
          h('h1', { class: 'page-title' }, 'Prática'),
          h('p', { class: 'page-sub' }, 'Dez perguntas por treino. Escolha um modo, responda no seu ritmo e reveja as fichas das que escaparam.')),
        el.cartoes);

      /* sessão */
      el.passo = h('span', { class: 'pr-topo__passo num' }, '1 / ' + N);
      el.modoNome = h('span', { class: 'section-label' }, '');
      el.barra = h('div', { class: 'pr-barra', role: 'progressbar', 'aria-label': 'Progresso do treino', 'aria-valuemin': '0', 'aria-valuemax': String(N), 'aria-valuenow': '0' }, h('span', null));
      el.atlasHost = h('div', { class: 'pr-atlas' });
      el.quadro = h('div', { class: 'panel__body pr-quadro scroll-y' });
      el.sessao = h('div', { class: 'pr-sessao', hidden: true },
        h('div', { class: 'pr-topo' },
          h('div', { class: 'pr-topo__info' }, el.modoNome, el.passo),
          el.barra,
          h('button', { type: 'button', class: 'btn btn--ghost btn--sm', onClick: sair }, CA.icon('x', { size: 16 }), h('span', null, 'Encerrar'))),
        (el.palco = h('div', { class: 'plate pr-palco' }, el.atlasHost)),
        h('section', { class: 'panel pr-painel', 'aria-label': 'Pergunta' }, el.quadro));

      /* fim */
      el.fim = h('div', { class: 'pr-fim', hidden: true });

      el.raiz.appendChild(el.menu); el.raiz.appendChild(el.sessao); el.raiz.appendChild(el.fim);
      root.appendChild(el.raiz);

      if (CA.Atlas && CA.Atlas.create) {
        atlas = CA.Atlas.create(el.atlasHost, { view: 'anterior', interactive: true, zoomable: true, labels: true });
        atlas.on('select', function (ev) {
          if (fase !== 'sessao' || !sessao) return;
          var q = sessao.perguntas[sessao.i];
          if (q.tipo === 'toque' && !respondida) { if (ev && ev.id) responder(ev.id); }
          else atlas.select(null, { silent: true });
        });
      }
      document.addEventListener('keydown', tecla);
      pintarMenu();
    },
    enter: function () {
      if (fase === 'menu') pintarMenu();
      if (atlas) atlas.resize();
    },
    leave: function () { if (atlas) atlas.flow(null); }
  });
})(window.CinesiAtlas);
