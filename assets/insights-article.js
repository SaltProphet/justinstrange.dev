/* Insights article: reading-progress bar, active contents link, contents open on desktop and closed on mobile. */
(function () {
  var bar = document.getElementById('insights-progress-bar');
  var body = document.getElementById('insights-article-body');
  var details = document.getElementById('insights-toc-details');
  var links = Array.prototype.slice.call(document.querySelectorAll('#insights-toc-list a'));
  var wide = window.matchMedia('(min-width: 981px)');
  var toc = document.getElementById('insights-toc');
  var layout = document.getElementById('insights-article-layout');
  var bodyHeadings = Array.prototype.filter.call(
    document.querySelectorAll('#insights-article-body h2, #insights-article-body h3'),
    function (el) { return !el.closest('.insights-keypoints'); }
  );
  if (layout && bodyHeadings.length < 2) {
    layout.classList.add('insights-article-layout-no-toc');
    if (toc) toc.hidden = true;
  }

  function syncToc() { if (details && !(layout && layout.classList.contains('insights-article-layout-no-toc'))) details.open = wide.matches; }
  syncToc();
  if (wide.addEventListener) wide.addEventListener('change', syncToc);

  function progress() {
    if (!bar || !body) return;
    var rect = body.getBoundingClientRect();
    var total = rect.height - window.innerHeight;
    var done = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
    bar.style.setProperty('--progress', String(done));
  }
  window.addEventListener('scroll', progress, { passive: true });
  window.addEventListener('resize', progress);
  progress();

  if ('IntersectionObserver' in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          links.forEach(function (a) { a.removeAttribute('aria-current'); });
          map[e.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '0px 0px -70% 0px' });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) obs.observe(el);
    });
  }
})();
