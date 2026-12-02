/* Insights articles: Copy link button. X and LinkedIn are plain links. */
(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-share-copy]'));
  if (!buttons.length) return;

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.className = 'insights-share-offscreen';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  buttons.forEach(function (btn) {
    var row = btn.closest('.insights-share');
    var status = row ? row.querySelector('.insights-share-status') : null;
    var timer = null;
    btn.addEventListener('click', function () {
      var url = btn.getAttribute('data-share-copy') || window.location.href;
      copy(url).then(function (ok) {
        if (!status) return;
        status.textContent = ok ? 'Link copied' : 'Copy failed';
        clearTimeout(timer);
        timer = setTimeout(function () { status.textContent = ''; }, 2500);
      });
    });
  });
})();
