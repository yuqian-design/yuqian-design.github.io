(function () {
  'use strict';
  var W = window, D = document, H = D.documentElement;
  var calm = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)');

  var back = D.querySelector('[data-back]');
  if (back) back.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var same = false;
    try { same = !!D.referrer && new URL(D.referrer).origin === location.origin; } catch (x) {}
    if (same && history.length > 1) { e.preventDefault(); history.back(); }
  });

  var top = D.querySelector('[data-totop]');
  if (top) {
    var raf = 0;
    var DODGE = ['.ret:not([hidden])', '.cuenext.is-on', '.footer__name .row', '.varr[data-d="1"]', '.vflip__ctl output'];
    function away() {
      return H.classList.contains('v2-full') || !!D.fullscreenElement || !!D.webkitFullscreenElement ||
        !!D.querySelector('.pframe.is-fixed, .pfull:not([hidden])');
    }
    function update() {
      raf = 0;
      var y = W.scrollY || W.pageYOffset, vh = W.innerHeight, sh = H.scrollHeight;
      var atEnd = y + vh >= sh - 2;
      top.classList.toggle('is-on', y > vh || (atEnd && y > 120));
      top.classList.toggle('is-away', away());
      top.style.bottom = '';
      var base = top.getBoundingClientRect(), lift = 0;
      DODGE.forEach(function (sel) {
        [].forEach.call(D.querySelectorAll(sel), function (el) {
          var r = el.getBoundingClientRect();
          if (!r.width || !r.height) return;
          if (r.left < base.right && r.right > base.left && r.top < base.bottom && r.bottom > base.top - 12)
            lift = Math.max(lift, vh - r.top + 12);
        });
      });
      if (lift) top.style.bottom = Math.round(lift) + 'px';
    }
    function req() { if (!raf) raf = W.requestAnimationFrame(update); }
    W.addEventListener('scroll', req, { passive: true });
    W.addEventListener('resize', req);
    W.addEventListener('load', req);
    D.addEventListener('fullscreenchange', req);
    D.addEventListener('webkitfullscreenchange', req);
    if ('MutationObserver' in W) {
      new MutationObserver(req).observe(H, { attributes: true, attributeFilter: ['class'] });
      var watched = [];
      function watch() {
        D.querySelectorAll('.ret, .cuenext, .pfull, .pframe').forEach(function (el) {
          if (watched.indexOf(el) > -1) return; watched.push(el);
          new MutationObserver(req).observe(el, { attributes: true, attributeFilter: ['hidden', 'class', 'style'] });
        });
      }
      watch();
      new MutationObserver(function () { watch(); req(); }).observe(D.body, { childList: true });
      W.addEventListener('load', watch);
    }
    top.addEventListener('click', function () {
      var reduce = calm && calm.matches;
      try { W.scrollTo({ top: 0, left: 0, behavior: reduce ? 'instant' : 'smooth' }); } catch (x) { W.scrollTo(0, 0); }
      var first = D.querySelector('#nav a');
      if (first && top.matches && top.matches(':focus-visible')) first.focus({ preventScroll: true });
    });
    update();
  }

  [].forEach.call(D.querySelectorAll('.case-layout > nav.toc'), function (toc) {
    if (toc.closest('.v2')) return;
    [].forEach.call(toc.querySelectorAll('a'), function (a) {
      if (a.querySelector('.toc-fold__t')) return;
      var s = D.createElement('span'); s.className = 'toc-fold__t';
      while (a.firstChild) s.appendChild(a.firstChild);
      a.appendChild(s);
    });
    toc.classList.add('toc-fold');
    var t = 0;
    W.addEventListener('scroll', function () {
      if (!toc.classList.contains('is-open')) toc.classList.add('is-open');
      clearTimeout(t);
      t = setTimeout(function () { toc.classList.remove('is-open'); }, 1200);
    }, { passive: true });
  });
})();
