/* Insights hub: topic chip counts, title/summary search, empty state. */
(function () {
  var grid = document.getElementById('insights-grid');
  var search = document.getElementById('insights-search');
  var empty = document.getElementById('insights-empty');
  var filters = document.getElementById('insights-filters');
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.insights-card'));

  function topicOf(card) {
    return card.getAttribute('data-topic') || '';
  }

  function updateCounts() {
    var totals = { all: cards.length };
    cards.forEach(function (card) {
      var topic = topicOf(card);
      if (topic) totals[topic] = (totals[topic] || 0) + 1;
    });
    Array.prototype.forEach.call(document.querySelectorAll('.insights-chip-count[data-topic-count]'), function (el) {
      var key = el.getAttribute('data-topic-count');
      if (key && Object.prototype.hasOwnProperty.call(totals, key)) {
        el.textContent = String(totals[key]);
      } else {
        el.textContent = '0';
      }
    });
  }

  function query() {
    return (search && search.value ? search.value : '').trim().toLowerCase();
  }

  function cardText(card) {
    var title = card.querySelector('.insights-card-title');
    var summary = card.querySelector('.insights-card-summary');
    return ((title ? title.textContent : '') + ' ' + (summary ? summary.textContent : '')).toLowerCase();
  }

  function applySearch() {
    var q = query();
    cards.forEach(function (card) {
      var match = !q || cardText(card).indexOf(q) !== -1;
      card.classList.toggle('insights-is-hidden', !match);
    });
    updateEmpty();
  }

  function updateEmpty() {
    if (!empty) return;
    var any = cards.some(function (card) {
      return window.getComputedStyle(card).display !== 'none';
    });
    if (any) empty.setAttribute('hidden', '');
    else empty.removeAttribute('hidden');
  }

  updateCounts();
  applySearch();
  if (search) {
    search.addEventListener('input', applySearch);
  }
  if (filters) {
    filters.addEventListener('change', updateEmpty);
  }
})();
