(function () {
  function fit(root) {
    var F = [].slice.call(root.querySelectorAll('[style*="transform: scale("]')).filter(function (e) { return parseFloat(e.style.width) > 2000 && parseFloat(e.style.height) > 0 && e.parentElement; });
    if (!F.length) return;
    function one(e) {
      var p = e.parentElement, cw = p.clientWidth; if (!cw || e.__cw === cw) return; e.__cw = cw;
      var k = cw / parseFloat(e.style.width); e.style.transform = 'scale(' + k + ')'; p.style.height = (parseFloat(e.style.height) * k) + 'px';
    }
    function all() { F.forEach(one); }
    all();
    if (window.ResizeObserver) { var ro = new ResizeObserver(all); F.forEach(function (e) { ro.observe(e.parentElement); }); }
    else window.addEventListener('resize', all);
  }
  document.querySelectorAll('.legacy-page').forEach(function (host) {
    var t = host.querySelector(':scope > template[shadowrootmode]');
    if (t && !host.shadowRoot) { var sr = host.attachShadow({ mode: 'open' }); sr.appendChild(t.content.cloneNode(true)); t.remove(); }
    var root = host.shadowRoot; if (!root) return;
    root.querySelectorAll('video').forEach(function (v) { v.muted = true; v.playsInline = true; var p = v.play && v.play(); if (p && p.catch) p.catch(function () {}); });
    fit(root);
  });
})();
