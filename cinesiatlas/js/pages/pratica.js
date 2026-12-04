/* CinesiAtlas · página Prática (provisória; será substituída) */
(function (CA) {
  'use strict';
  CA.registerPage('pratica', {
    titulo: 'Prática',
    init: function (root) {
      root.classList.add('page--scroll');
      root.appendChild(CA.h('div', { style: { padding: '32px' } },
        CA.h('p', { class: 'eyebrow' }, 'Em construção'),
        CA.h('h1', { class: 'page-title' }, 'Prática')));
    },
    enter: function () {},
    leave: function () {}
  });
})(window.CinesiAtlas);
