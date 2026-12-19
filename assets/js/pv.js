(function () {
  'use strict';
  var W = window, D = document, A = [].slice.call(D.querySelectorAll('a[data-pv-img]')); if (!A.length) return;
  var box = null, lab = null, cur = null, t = 0, ims = {};
  function src(a) { return a.getAttribute('data-pv-img-vs') || a.getAttribute('data-pv-img'); }
  function build() {
    if (box) return; box = D.createElement('div'); box.className = 'pvbox'; box.setAttribute('aria-hidden', 'true');
    A.forEach(function (a) { var u = src(a); if (ims[u]) return; var i = D.createElement('img'); i.alt = ''; i.decoding = 'async'; i.src = u; ims[u] = i; box.appendChild(i); });
    lab = D.createElement('span'); lab.className = 'pvbox__l'; box.appendChild(lab);
    D.body.appendChild(box);
  }
  function show(a) {
    build(); clearTimeout(t); cur = a; var u = src(a), im = ims[u];
    Object.keys(ims).forEach(function (k) { ims[k].classList.toggle('is-on', k === u); });
    box.style.aspectRatio = im && im.naturalWidth ? im.naturalWidth + ' / ' + im.naturalHeight : '';
    var L = a.hasAttribute('data-pv-img-vs') ? '' : a.getAttribute('data-pv-label') || ''; lab.textContent = L; lab.hidden = !L;
    var rs = a.getClientRects(), r = rs[rs.length - 1], w = box.offsetWidth, h = box.offsetHeight, vw = D.documentElement.clientWidth;
    var x = r.right + 24, y = r.bottom + 12 - h;
    if (x + w > vw - 16) x = Math.max(16, Math.min(r.left, vw - 16 - w)), y = r.top - 12 - h;
    if (y < 72) y = r.bottom + 12;
    box.style.left = Math.round(x) + 'px'; box.style.top = Math.round(y) + 'px'; box.classList.add('is-on');
  }
  function hide() { clearTimeout(t); cur = null; if (box) box.classList.remove('is-on'); }
  A.forEach(function (a) {
    a.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse') return; clearTimeout(t); t = setTimeout(function () { show(a); }, cur ? 0 : 90); });
    a.addEventListener('pointerleave', function () { clearTimeout(t); t = setTimeout(hide, 90); });
    a.addEventListener('focus', function () { try { if (a.matches(':focus-visible')) show(a); } catch (x) {} });
    a.addEventListener('blur', hide);
  });
  W.addEventListener('scroll', function () { if (cur) hide(); }, { passive: true });
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cur) hide(); });
  if (W.matchMedia && W.matchMedia('(hover: hover)').matches && 'IntersectionObserver' in W) { var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { build(); io.disconnect(); } }, { rootMargin: '300px' }); io.observe(A[0]); }
})();
