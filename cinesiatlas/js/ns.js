/* CinesiAtlas · namespace e armazenamento de dados.
   Carregado antes de todos os outros scripts. Scripts clássicos (sem módulos, sem build):
   cada arquivo é uma IIFE que registra coisas em window.CinesiAtlas (apelido interno: CA). */
(function () {
  'use strict';
  var CA = (window.CinesiAtlas = window.CinesiAtlas || {});
  CA.version = '1.0.0';

  /* Coleções de conteúdo. Os arquivos em js/data/ chamam CA.data.add('<colecao>', [itens]). */
  var kinds = ['estruturas', 'cadeias', 'movimentos', 'ossos', 'articulacoes', 'neurovascular'];
  CA.data = CA.data || {};
  kinds.forEach(function (k) { CA.data[k] = CA.data[k] || []; });
  CA.data._kinds = kinds;
  CA.data._index = {};

  CA.data.add = function (kind, items) {
    if (kinds.indexOf(kind) < 0) throw new Error('CA.data.add: coleção desconhecida "' + kind + '"');
    if (!Array.isArray(items)) throw new Error('CA.data.add: itens deve ser um array');
    Array.prototype.push.apply(CA.data[kind], items);
  };

  /* Busca por id em uma coleção (após CA.data.finalize()). */
  CA.data.get = function (kind, id) {
    var idx = CA.data._index[kind];
    return (idx && idx[id]) || null;
  };

  /* Chamado uma vez depois que todos os arquivos de dados carregaram.
     - indexa por id;
     - ordena estruturas na ordem do registro;
     - deriva cadeia.estruturas a partir do trajeto;
     - deriva estrutura.cadeias (cadeias a que pertence) a partir das cadeias. */
  CA.data.finalize = function () {
    var reg = CA.registry || {};
    kinds.forEach(function (k) {
      var idx = (CA.data._index[k] = {});
      CA.data[k].forEach(function (it) { idx[it.id] = it; });
    });
    var order = {};
    (reg.estruturas || []).forEach(function (r, i) { order[r.id] = i; });
    CA.data.estruturas.sort(function (a, b) { return (order[a.id] || 0) - (order[b.id] || 0); });
    (reg.estruturas || []).forEach(function (r) {
      var e = CA.data._index.estruturas[r.id];
      if (!e) return;
      e.tipo = r.tipo; e.regiao = r.regiao; e.camada = r.camada; e.vistas = r.vistas.slice();
      e.cadeias = [];
    });
    var corder = {};
    (reg.cadeias || []).forEach(function (r, i) { corder[r.id] = i; });
    CA.data.cadeias.sort(function (a, b) { return (corder[a.id] || 0) - (corder[b.id] || 0); });
    CA.data.cadeias.forEach(function (c) {
      var seen = {}, list = [];
      (c.trajeto || []).forEach(function (seg) {
        (seg.estruturas || []).forEach(function (id) {
          if (!seen[id]) { seen[id] = 1; list.push(id); }
        });
      });
      c.estruturas = list;
      list.forEach(function (id) {
        var e = CA.data._index.estruturas[id];
        if (e && e.cadeias.indexOf(c.id) < 0) e.cadeias.push(c.id);
      });
    });
    var morder = {};
    (reg.movimentos || []).forEach(function (r, i) { morder[r.id] = i; });
    CA.data.movimentos.sort(function (a, b) { return (morder[a.id] || 0) - (morder[b.id] || 0); });
    CA.data.ready = true;
  };
})();
