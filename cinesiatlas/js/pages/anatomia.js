/* CinesiAtlas · página Anatomia (provisória; será substituída) */
(function (CA) {
  'use strict';
  CA.registerPage('anatomia', {
    titulo: 'Anatomia',
    init: function (root) {
      root.classList.add('page--scroll');
      root.appendChild(CA.h('div', { style: { padding: '32px' } },
        CA.h('p', { class: 'eyebrow' }, 'Em construção'),
        CA.h('h1', { class: 'page-title' }, 'Anatomia')));
    },
    enter: function () {},
    leave: function () {}
  });
})(window.CinesiAtlas);
