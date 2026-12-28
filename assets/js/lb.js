(function () {
  'use strict';
  var D = document, W = window, H = D.documentElement;
  var P = W.HTMLDialogElement && W.HTMLDialogElement.prototype;
  if (!P || typeof P.showModal !== 'function') return;

  var TX = {
    zh: { dlg: '大图', prev: '上一张', next: '下一张', close: '关闭', sep: '：', err: '图片没加载出来。', open: '直接打开图片',
          n: function (i, n) { return '第 ' + i + ' 张，共 ' + n + ' 张'; } },
    en: { dlg: 'Image viewer', prev: 'Previous image', next: 'Next image', close: 'Close', sep: ': ', err: 'The image didn’t load.', open: 'Open the image directly',
          n: function (i, n) { return 'Image ' + i + ' of ' + n; } },
    de: { dlg: 'Bildansicht', prev: 'Vorheriges Bild', next: 'Nächstes Bild', close: 'Schließen', sep: ': ', err: 'Das Bild wurde nicht geladen.', open: 'Bild direkt öffnen',
          n: function (i, n) { return 'Bild ' + i + ' von ' + n; } }
  };
  var T = TX[(H.lang || 'zh').slice(0, 2).toLowerCase()] || TX.zh;
  var CALM = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function svg(d) { return '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }

  var dlg, stage, img, num, cap, sr, err, errA, bx, bp, bn;
  var items = [], at = 0, tok = 0, swipe = null, mute = 0;
  var HI = W.history, inHist = false, leaving = false, sr0 = 'auto', srT = 0;

  function build() {
    dlg = D.createElement('dialog'); dlg.className = 'lb'; dlg.setAttribute('aria-label', T.dlg);
    dlg.innerHTML =
      '<div class="lb__top"><p class="lb__n" aria-hidden="true"></p>' +
        '<button type="button" class="lb__x" aria-label="' + T.close + '" title="' + T.close + '">' + svg('M5 5l10 10M15 5 5 15') + '</button></div>' +
      '<div class="lb__stage"><img class="lb__img" alt="" draggable="false">' +
        '<p class="lb__err" hidden>' + T.err + ' <a href="#" target="_blank" rel="noopener">' + T.open + '</a></p>' +
        '<button type="button" class="lb__nav lb__nav--prev" aria-label="' + T.prev + '" title="' + T.prev + '"><span>' + svg('M12.5 4.5 7 10l5.5 5.5') + '</span></button>' +
        '<button type="button" class="lb__nav lb__nav--next" aria-label="' + T.next + '" title="' + T.next + '"><span>' + svg('M7.5 4.5 13 10l-5.5 5.5') + '</span></button></div>' +
      '<p class="lb__cap" aria-hidden="true"></p><p class="lb__sr" aria-live="polite"></p>';
    D.body.appendChild(dlg);
    function q(s) { return dlg.querySelector(s); }
    stage = q('.lb__stage'); img = q('.lb__img'); num = q('.lb__n'); cap = q('.lb__cap'); sr = q('.lb__sr');
    err = q('.lb__err'); errA = err.querySelector('a'); bx = q('.lb__x'); bp = q('.lb__nav--prev'); bn = q('.lb__nav--next');

    bx.addEventListener('click', function () { dlg.close(); });
    bp.addEventListener('click', function () { if (Date.now() > mute) go(at - 1); });
    bn.addEventListener('click', function () { if (Date.now() > mute) go(at + 1); });
    stage.addEventListener('click', function (e) {
      if (e.target === stage && Date.now() > mute && !zoomed()) dlg.close();
    });
    dlg.addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var k = e.key;
      if (k === 'ArrowLeft' || k === 'ArrowRight') { e.preventDefault(); go(at + (k === 'ArrowLeft' ? -1 : 1)); }
      else if (k === 'Home' || k === 'End') { e.preventDefault(); go(k === 'Home' ? 0 : items.length - 1); }
    });
    dlg.addEventListener('close', closed);
    stage.addEventListener('pointerdown', function (e) {
      swipe = (e.pointerType === 'touch' && e.isPrimary && !zoomed()) ? { x: e.clientX, y: e.clientY, t: Date.now(), id: e.pointerId } : null;
    });
    stage.addEventListener('pointerup', function (e) {
      if (!swipe || e.pointerId !== swipe.id) return;
      var dx = e.clientX - swipe.x, dy = e.clientY - swipe.y, dt = Date.now() - swipe.t; swipe = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5 && dt < 900) { mute = Date.now() + 450; go(at + (dx < 0 ? 1 : -1)); }
    });
    stage.addEventListener('pointercancel', function () { swipe = null; });
    if (W.visualViewport) W.visualViewport.addEventListener('resize', function () { if (dlg.open) stage.classList.toggle('is-zoomed', zoomed()); });
  }
  function zoomed() { return !!(W.visualViewport && W.visualViewport.scale > 1.02); }

  function caption(a) {
    var c = a.getAttribute('data-lb-cap');
    if (c == null) { var f = a.closest('figure'), fc = f && f.querySelector('figcaption'); c = fc ? capText(fc) : ''; }
    if (!c) { var im = a.querySelector('img'); c = im ? im.alt : ''; }
    return c.replace(/\s+/g, ' ').trim();
  }
  function capText(fc) {
    var k = fc.cloneNode(true), bs = k.querySelectorAll('b, strong');
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i], t = b.textContent.replace(/\s+/g, ' ').trim(), r = '';
      for (var n = b.nextSibling; n; n = n.nextSibling) r += n.textContent;
      r = r.replace(/^\s+/, '');
      if (t && r && !/[：:。.！!？?，,、；;]$/.test(t) && !/^[：:。.！!？?，,、；;）)]/.test(r)) b.textContent = t + T.sep;
    }
    var s = k.textContent;
    return T.sep === '：' ? s.replace(/：\s+/g, '：') : s;
  }

  function go(i) {
    var n = items.length; if (!n) return;
    at = ((i % n) + n) % n;
    var it = items[at], my = ++tok;
    num.textContent = (at + 1) + ' / ' + n;
    cap.textContent = it.cap; cap.style.visibility = it.cap ? '' : 'hidden';
    sr.textContent = T.n(at + 1, n) + (it.cap ? T.sep + it.cap : '');
    err.hidden = true; errA.href = it.href;
    bp.hidden = bn.hidden = n < 2;
    var th = it.el.querySelector('img');
    if (th && th.complete && th.naturalWidth) { img.src = th.currentSrc || th.src; img.classList.remove('is-loading'); }
    else img.classList.add('is-loading');
    img.alt = it.cap;
    var big = new Image();
    big.onload = function () {
      if (my !== tok) return;
      img.src = it.href; img.classList.remove('is-loading');
      warm(at + 1); warm(at - 1);
    };
    big.onerror = function () {
      if (my !== tok) return;
      img.classList.remove('is-loading'); img.removeAttribute('src'); err.hidden = false;
    };
    big.src = it.href;
  }
  function warm(i) { var n = items.length; if (n > 1) { var p = new Image(); p.src = items[((i % n) + n) % n].href; } }

  function open(a) {
    if (!dlg) build();
    var g = a.closest('[data-lb-group]') || a.parentNode;
    var links = [].slice.call(g.querySelectorAll('a[data-lb]'));
    items = links.map(function (x) { return { el: x, href: x.href, cap: caption(x) }; });
    img.removeAttribute('src');
    stage.classList.remove('is-zoomed');
    H.classList.add('lb-on');
    dlg.showModal();
    enter();
    go(Math.max(0, links.indexOf(a)));
    try { bx.focus({ preventScroll: true }); } catch (x) { bx.focus(); }
  }

  function enter() {
    if (inHist || leaving) return;
    if (srT) { clearTimeout(srT); srT = 0; } else sr0 = HI.scrollRestoration || 'auto';
    HI.scrollRestoration = 'manual';
    HI.pushState({ lb: 1 }, '');
    HI.scrollRestoration = sr0;
    inHist = true;
  }
  function srBack() { srT = setTimeout(function () { srT = 0; HI.scrollRestoration = sr0; }, 120); }
  W.addEventListener('popstate', function (e) {
    if (inHist) {
      inHist = false; srBack();
      if (dlg && dlg.open) dlg.close();
    } else if (leaving) {
      leaving = false; srBack();
      if (dlg && dlg.open) enter();
    } else if (e.state && e.state.lb) { leaving = true; HI.back(); }
  });

  function closed() {
    if (inHist) { inHist = false; leaving = true; HI.back(); }
    H.classList.remove('lb-on'); tok++; swipe = null;
    var back = items[at] && items[at].el; if (!back) return;
    try { back.focus({ preventScroll: true }); } catch (x) { back.focus(); }
    var r = back.getBoundingClientRect();
    if (r.bottom < 0 || r.top > (W.innerHeight || H.clientHeight)) back.scrollIntoView({ block: 'center', behavior: CALM ? 'auto' : 'smooth' });
  }

  if (HI.state && HI.state.lb) { leaving = true; sr0 = HI.scrollRestoration || 'auto'; HI.back(); }

  D.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest && e.target.closest('a[data-lb]'); if (!a) return;
    e.preventDefault(); open(a);
  });
})();
