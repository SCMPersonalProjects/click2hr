// Progressive enhancement: all articles remain visible and linked without JavaScript.
(function () {
  'use strict';
  var filters = document.querySelector('.insight-filters');
  var grid = document.getElementById('insight-grid');
  var status = document.getElementById('insight-results');
  if (!filters || !grid || !status) return;
  var buttons = Array.from(filters.querySelectorAll('button[data-filter]'));
  var cards = Array.from(grid.querySelectorAll('.post-card'));
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var topic = button.dataset.filter;
      var count = 0;
      buttons.forEach(function (item) {
        item.setAttribute('aria-pressed', String(item === button));
      });
      cards.forEach(function (card) {
        card.hidden = topic !== 'all' && card.dataset.topic !== topic;
        if (!card.hidden) count++;
      });
      status.textContent = count + (count === 1 ? ' article shown' : ' articles shown');
    });
  });
  filters.hidden = false;
})();
