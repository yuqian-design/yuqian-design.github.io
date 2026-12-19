window.CUE_PAGE = [
  ['.gstage', function (n) { var p = n.closest('.gpin'), b = p && p.querySelector('.gpin__dock'); return b && b.getAttribute('aria-disabled') !== 'true' ? '点一下，在这里打开原型' : ''; }],
  ['.gth--o', function (n) { return [n.querySelector('.gth__t').textContent.trim(), '点一下，看这种情况']; }],
  ['.gth', function (n) { return n.getAttribute('aria-current') ? '' : [n.querySelector('.gth__t').textContent.trim(), '点一下，换成这一张']; }],
  ['.gkw[data-gk]', function (n) { return '去看图 ' + n.getAttribute('data-gk'); }]
];
(function () {
  'use strict';
  var sec = document.getElementById('h-m');
  if (!sec) return;
  var frame = sec.querySelector('.sync__dev iframe'), win = sec.querySelector('.sync__win'),
      cap = sec.querySelector('.sync__cap'), live = sec.querySelector('.sync__sr');
  if (!frame || !win || !cap) return;
  var imgs = [].slice.call(win.querySelectorAll('.sync__img'));
  var MAP = {};
  [].slice.call(sec.querySelectorAll('.sync__map li')).forEach(function (li) {
    MAP[li.getAttribute('data-a')] = { img: li.getAttribute('data-img'), cap: li.textContent.trim() };
  });
  var MAIN = ['m20', 'm21', 'm23', 'm25', 'm26', 'm27'];
  var POS = { m23i: 3 };
  var PREV = { m21: 'm20', m23: 'm21', m23i: 'm23', m25: 'm23', m26: 'm23', m27: 'm26' };
  var NEXT = { m20: 'm21', m21: 'm23', m23: 'm25', m23i: 'm25', m25: 'm26', m26: 'm27' };
  var END = MAIN[MAIN.length - 1];
  var RM = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var cur = 'm20', on = 0, tok = 0, first = true;
  var ctl = sec.querySelector('.sync__ctl'),
      prevB = ctl && ctl.querySelector('[data-d="-1"]'), nextB = ctl && ctl.querySelector('[data-d="1"]'),
      num = ctl && ctl.querySelector('.sync__n b');
  var at = 'm20', seen = 'm20', ready = false;

  function nm(a) { return MAP[a] ? MAP[a].cap : a; }

  function show(a) {
    var m = MAP[a];
    if (!m || a === cur) return;
    cur = a;
    var me = ++tok, next = imgs[1 - on], src1 = m.img + '__1200.webp', src2 = m.img + '__2400.webp';
    function swap() {
      if (me !== tok) return;
      next.alt = 'Mac 上同一步：' + m.cap.replace('：', '，');
      next.removeAttribute('aria-hidden');
      imgs[on].alt = ''; imgs[on].setAttribute('aria-hidden', 'true');
      next.classList.add('is-on'); imgs[on].classList.remove('is-on');
      on = 1 - on;
      cap.textContent = m.cap;
      if (live && !first) live.textContent = 'Mac 上同一步：' + m.cap;
      first = false;
    }
    next.sizes = imgs[on].sizes || '(max-width:767px) 100vw, 560px';
    next.srcset = src1 + ' 1200w, ' + src2 + ' 2400w';
    next.src = src1;
    if (next.decode) next.decode().then(swap, swap);
    else if (next.complete) swap();
    else next.onload = next.onerror = swap;
  }

  function setB(b, glyph, label, off) {
    if (!b) return;
    b.querySelector('span').textContent = glyph;
    b.setAttribute('aria-label', label);
    b.title = label;
    b.setAttribute('aria-disabled', off ? 'true' : 'false');
  }
  function paint() {
    if (!ctl) return;
    var p = MAIN.indexOf(at) + 1 || POS[at] || 0;
    if (num) num.textContent = p ? String(p) : '–';
    var pv = PREV[at];
    setB(prevB, '‹', pv ? '上一屏：' + nm(pv) : '上一屏：已经是第一屏', !ready || !pv);
    if (at === END) setB(nextB, '↺', '从头再来：' + nm(MAIN[0]), !ready);
    else { var nx = NEXT[at]; setB(nextB, '›', nx ? '下一屏：' + nm(nx) : '下一屏', !ready || !nx); }
  }
  function post(msg) { try { frame.contentWindow.postMessage(msg, '*'); } catch (x) {} }
  function step(d) {
    if (!ready) return;
    if (d > 0 && at === END) { post({ type: 'proto-restart' }); at = MAIN[0]; paint(); return; }
    var to = d < 0 ? PREV[at] : NEXT[at];
    if (!to) return;
    post({ type: 'proto-go', to: to });
    at = to; paint();
  }
  if (ctl) ctl.addEventListener('click', function (e) {
    var b = e.target.closest('.sync__b');
    if (!b || b.getAttribute('aria-disabled') === 'true') return;
    step(+b.getAttribute('data-d'));
  });

  window.addEventListener('message', function (e) {
    if (!frame.contentWindow || e.source !== frame.contentWindow) return;
    var d = e.data;
    if (!d || d.app !== 'helpyou-m') return;
    if (d.type === 'proto-error') { at = seen; paint(); return; }
    if (d.type !== 'proto-step') return;
    ready = true;
    if (d.alias && (MAP[d.alias] || MAIN.indexOf(d.alias) >= 0)) at = seen = d.mainEnd ? END : d.alias;
    paint();
    if (first && d.alias === cur) { first = false; return; }
    show(d.alias);
  });

  if (RM.matches) sec.classList.add('is-calm');
  paint();
  if (/[?&](debug|review)=1/.test(location.search)) window.__sync = { show: show, cur: function () { return cur; }, at: function () { return at; }, ready: function () { return ready; }, step: step, map: MAP };
})();
