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

  var hold = null, box = frame.parentNode;
  function shown() { try { var c = frame.contentDocument.documentElement.classList; return c.contains('fl-embed') && !c.contains('fl-first') && !!frame.contentDocument.querySelector('.fl-stage img'); } catch (x) { return false; } }
  function fitHold() {
    if (!hold) return;
    var x = box.getBoundingClientRect().left, w = frame.clientWidth, h = frame.clientHeight;
    hold.style.left = (Math.round(x) - x + Math.round(w / 2)) + 'px';
    hold.style.transform = 'translate(-50%,-50%) scale(' + Math.min((w - 16) / 426, (h - 16) / 898, 1.4) + ')';
  }
  function dropHold() { if (!hold) return; var h = hold; hold = null; window.removeEventListener('resize', fitHold); setTimeout(function () { h.remove(); }, 300); }
  (function () {
    if (shown()) return;
    function el(css, tag) { var n = document.createElement(tag || 'i'); n.style.cssText = 'position:absolute;display:block;' + css; return n; }
    var B = 'background:#E3E3E3 linear-gradient(90deg,rgba(0,0,0,.18),rgba(255,255,255,.35) 60%,rgba(0,0,0,.10));box-shadow:0 0 0 .5px #B9B9B9;width:4px;';
    var L = B + 'left:-3px;border-radius:2px 0 0 2px;';
    var h = el('left:50%;top:50%;width:426px;height:898px;border-radius:66px;pointer-events:none;visibility:hidden;' +
      'background:#E3E3E3 linear-gradient(135deg,rgba(255,255,255,.7) 0%,rgba(255,255,255,0) 18%,rgba(255,255,255,0) 72%,rgba(255,255,255,.35) 100%);' +
      'box-shadow:inset 0 0 0 1px #C0C0C0,0 0 0 1px #B9B9B9', 'div');
    h.setAttribute('aria-hidden', 'true');
    h.appendChild(el('inset:5px;border-radius:61px;background:#0B0B0C linear-gradient(135deg,rgba(255,255,255,.10) 0%,rgba(255,255,255,0) 30%)'));
    [L + 'top:150px;height:32px', L + 'top:212px;height:62px', L + 'top:288px;height:62px', B + 'right:-3px;border-radius:0 2px 2px 0;top:240px;height:100px',
      B + 'right:-2px;width:3px;border-radius:0 3px 3px 0;top:566px;height:58px;background-image:linear-gradient(90deg,rgba(0,0,0,.28),rgba(0,0,0,.10))'].forEach(function (c) { h.appendChild(el(c)); });
    var im = el('left:12px;top:12px;width:402px;height:874px;max-width:none;border-radius:54px', 'img');
    im.alt = ''; im.decoding = 'async'; im.loading = 'lazy';
    im.onload = function () { h.style.visibility = ''; };
    im.src = new URL('img/m20.webp', frame.src).href;
    h.appendChild(im);
    h.appendChild(el('left:50%;top:23px;width:126px;height:37px;margin-left:-63px;border-radius:19px;background:#000'));
    hold = h; box.insertBefore(h, frame);
    fitHold(); window.addEventListener('resize', fitHold);
  })();

  window.addEventListener('message', function (e) {
    if (!frame.contentWindow || e.source !== frame.contentWindow) return;
    var d = e.data;
    if (!d || d.app !== 'helpyou-m') return;
    if (d.type === 'proto-shown') { dropHold(); return; }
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
