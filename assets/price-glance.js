/* 料金ページ：たたんだ節を、リンク先・印刷のときに開く */
(function () {
  function open(hash) {
    if (!hash || hash.length < 2) return;
    var el;
    try { el = document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) { return; }
    if (!el) return;
    var d = el.closest('details.pz-more');
    if (!d && el.tagName === 'SECTION') d = el.querySelector('details.pz-more');
    if (d && !d.open) { d.open = true; el.scrollIntoView(); }
  }
  open(location.hash);
  window.addEventListener('hashchange', function () { open(location.hash); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if (!a) return;
    var u = new URL(a.href, location.href);
    if (u.pathname === location.pathname) open(u.hash);
  });
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details.pz-more').forEach(function (d) { d.open = true; });
  });
})();
