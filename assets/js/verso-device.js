(function () {
  'use strict';
  var D = document, W = window;
  var BASE = (function () { var s = D.currentScript && D.currentScript.src || ''; var i = s.indexOf('assets/js/'); return i >= 0 ? s.slice(0, i) : ''; })();
  var IMG = BASE + 'assets/img/work/verso/v3/';
  var RM = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  var F0 = { name: 'Sarah Mitchell', title: 'Account Director', company: 'Flowtica', slogan: 'Ideas into reality.', email: 'sarah@flowtica.ai', website: 'flowtica.ai' };
  var F = {}; Object.keys(F0).forEach(function (k) { F[k] = F0[k]; });
  var CF = F;
  function fv(k) { return k === 'initial' ? (CF.name.trim().charAt(0) || '').toUpperCase() : (CF[k] == null ? '' : CF[k]); }
  function withF(ff, fn) { var o = CF; CF = ff || F; try { return fn(); } finally { CF = o; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var QR = 'M0 0h7v1h-7zM9 0h1v1h-1zM11 0h3v1h-3zM18 0h3v1h-3zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h2v1h-2zM13 1h5v1h-5zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h1v1h-1zM11 2h1v1h-1zM14 2h1v1h-1zM19 2h2v1h-2zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h1v1h-1zM13 3h2v1h-2zM17 3h1v1h-1zM19 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h4v1h-4zM14 4h1v1h-1zM16 4h4v1h-4zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h4v1h-4zM13 5h3v1h-3zM18 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM8 7h2v1h-2zM11 7h2v1h-2zM19 7h2v1h-2zM0 8h1v1h-1zM2 8h5v1h-5zM11 8h7v1h-7zM19 8h1v1h-1zM22 8h5v1h-5zM0 9h2v1h-2zM3 9h3v1h-3zM7 9h2v1h-2zM16 9h1v1h-1zM19 9h6v1h-6zM28 9h1v1h-1zM0 10h1v1h-1zM2 10h2v1h-2zM6 10h2v1h-2zM9 10h3v1h-3zM14 10h3v1h-3zM20 10h2v1h-2zM23 10h2v1h-2zM0 11h1v1h-1zM2 11h2v1h-2zM5 11h1v1h-1zM8 11h1v1h-1zM12 11h1v1h-1zM14 11h1v1h-1zM16 11h1v1h-1zM18 11h3v1h-3zM25 11h1v1h-1zM27 11h1v1h-1zM0 12h2v1h-2zM6 12h1v1h-1zM8 12h2v1h-2zM13 12h2v1h-2zM17 12h1v1h-1zM25 12h2v1h-2zM0 13h3v1h-3zM5 13h1v1h-1zM8 13h2v1h-2zM11 13h1v1h-1zM14 13h1v1h-1zM16 13h9v1h-9zM28 13h1v1h-1zM3 14h4v1h-4zM8 14h1v1h-1zM10 14h4v1h-4zM15 14h2v1h-2zM18 14h1v1h-1zM20 14h1v1h-1zM22 14h5v1h-5zM0 15h2v1h-2zM3 15h2v1h-2zM8 15h1v1h-1zM12 15h1v1h-1zM16 15h1v1h-1zM18 15h1v1h-1zM21 15h2v1h-2zM24 15h1v1h-1zM27 15h1v1h-1zM0 16h2v1h-2zM3 16h2v1h-2zM6 16h2v1h-2zM9 16h2v1h-2zM12 16h6v1h-6zM19 16h1v1h-1zM21 16h1v1h-1zM23 16h1v1h-1zM25 16h2v1h-2zM0 17h1v1h-1zM5 17h1v1h-1zM8 17h5v1h-5zM14 17h1v1h-1zM16 17h1v1h-1zM19 17h6v1h-6zM26 17h1v1h-1zM28 17h1v1h-1zM0 18h1v1h-1zM3 18h1v1h-1zM5 18h3v1h-3zM9 18h1v1h-1zM11 18h3v1h-3zM15 18h2v1h-2zM20 18h1v1h-1zM22 18h3v1h-3zM26 18h1v1h-1zM0 19h1v1h-1zM3 19h3v1h-3zM8 19h3v1h-3zM12 19h1v1h-1zM14 19h1v1h-1zM16 19h1v1h-1zM19 19h1v1h-1zM23 19h2v1h-2zM27 19h1v1h-1zM0 20h3v1h-3zM5 20h2v1h-2zM13 20h2v1h-2zM17 20h1v1h-1zM20 20h5v1h-5zM26 20h3v1h-3zM8 21h1v1h-1zM10 21h1v1h-1zM13 21h1v1h-1zM18 21h3v1h-3zM24 21h5v1h-5zM0 22h7v1h-7zM12 22h9v1h-9zM22 22h1v1h-1zM24 22h3v1h-3zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h1v1h-1zM14 23h1v1h-1zM16 23h1v1h-1zM18 23h3v1h-3zM24 23h1v1h-1zM27 23h2v1h-2zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM8 24h1v1h-1zM10 24h1v1h-1zM17 24h2v1h-2zM20 24h5v1h-5zM26 24h3v1h-3zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM8 25h1v1h-1zM16 25h4v1h-4zM23 25h1v1h-1zM25 25h4v1h-4zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM8 26h1v1h-1zM10 26h3v1h-3zM15 26h3v1h-3zM19 26h1v1h-1zM21 26h7v1h-7zM0 27h1v1h-1zM6 27h1v1h-1zM13 27h1v1h-1zM15 27h1v1h-1zM18 27h1v1h-1zM20 27h1v1h-1zM23 27h3v1h-3zM27 27h1v1h-1zM0 28h7v1h-7zM8 28h1v1h-1zM11 28h1v1h-1zM13 28h2v1h-2zM17 28h1v1h-1zM19 28h1v1h-1zM21 28h1v1h-1zM25 28h2v1h-2z';
  function qr(size, color) { return '<svg viewBox="0 0 29 29" width="' + size + '" height="' + size + '" shape-rendering="crispEdges" aria-hidden="true"><path d="' + QR + '" fill="' + (color || 'var(--vink)') + '"/></svg>'; }

  var INK = 'var(--vink)';
  function T(k, x, y, font, color, extra) { return '<div class="vf" data-f="' + k + '" style="left:' + x + 'px;top:' + y + 'px;font:' + font + ';color:' + color + ';' + (extra || '') + '">' + esc(fv(k)) + '</div>'; }
  function X(txt, x, y, font, color, extra) { return '<div class="vf" style="left:' + x + 'px;top:' + y + 'px;font:' + font + ';color:' + color + ';' + (extra || '') + '">' + txt + '</div>'; }
  function FL(k, font, color, extra) { return '<div class="vfs" data-f="' + k + '" style="font:' + font + ';color:' + color + ';' + (extra || '') + '">' + esc(fv(k)) + '</div>'; }
  function R(x, y, w, h, bg) { return '<i class="vr" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;background:' + bg + '"></i>'; }
  function RING(x, y, d, c) { return '<i class="vr" style="left:' + x + 'px;top:' + y + 'px;width:' + d + 'px;height:' + d + 'px;border-radius:50%;box-shadow:inset 0 0 0 2px ' + c + '"></i>'; }
  function Q(x, y, box, mod, plate) { return '<div class="vq" style="left:' + x + 'px;top:' + y + 'px;width:' + box + 'px;height:' + box + 'px;' + (plate ? 'background:var(--vpaper);' : '') + 'padding:' + (box - mod) / 2 + 'px">' + qr(mod) + '</div>'; }
  function P(src, x, y, w, h, extra) { return '<img class="vp" src="' + IMG + src + '" alt="" draggable="false" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + (extra || '') + '">'; }
  function A(w, s, l) { return w + ' ' + s + 'px/' + l + 'px var(--vf-face)'; }
  function I(w, s, l) { return w + ' ' + s + 'px/' + l + 'px var(--vf-ui)'; }
  function M(s, l) { return '400 ' + s + 'px/' + l + 'px var(--vf-serif)'; }
  var NW = 'white-space:nowrap;', ME = 'persona-eink.webp';
  var FACES = [
    { id: 'portrait', n: 'Portrait', o: 'p', h: function () { return (CF.nophoto ? R(48, 48, 432, 432, '#C1B9B6') : P(ME, 48, 48, 432, 432, 'object-fit:cover'))
      + '<div class="vst" style="left:48px;top:496px;width:290px;gap:4px">' + FL('name', A(700, 58, 70), INK) + FL('title', A(700, 30, 30), INK, 'letter-spacing:-.6px') + '</div>' + Q(352, 519, 128, 105)
      + '<div class="vst" style="left:48px;top:686px;width:432px;gap:8px">' + FL('company', A(400, 26, 31), INK) + FL('slogan', A(400, 26, 31), INK) + '</div>'; } },
    { id: 'bc1', n: 'BC1', o: 'l', bg: 'var(--vpaper2)', h: function () { return P('bc1-spheres.webp', 554, 26, 238, 446)
      + X('TURNING CONVERSATIONS INTO DECISIONS', 40, 42, I(400, 14, 17), '#5a5a5a', 'letter-spacing:1.68px;' + NW)
      + T('company', 40, 116, I(600, 24, 29), '#1a1a1a', NW) + T('slogan', 40, 166, I(400, 18, 22), '#1a1a1a', NW) + T('name', 36, 254, M(52, 65), '#1a1a1a', 'max-width:500px;' + NW)
      + (fv('title') ? R(40, 370, 300, 34, '#121212') : '') + T('title', 50, 376, I(400, 18, 22), '#fff', 'letter-spacing:.72px;text-transform:uppercase;' + NW); } },
    { id: 'text', n: 'Text', o: 'p', h: function () { return '<div class="vst" style="left:58px;top:48px;width:422px">' + FL('company', A(700, 24, 28), INK) + '<i style="height:68px"></i>' + FL('name', A(700, 96, 111), INK) + '<i style="height:24px"></i>'
      + FL('title', A(700, 36, 42), INK) + '<i style="height:12px"></i>' + FL('company', A(400, 28, 33), INK) + '<i style="height:36px"></i>' + FL('slogan', A(400, 30, 35), INK) + '</div>'
      + R(58, 600, 422, 2, INK) + X('Scan to<br>connect', 58, 652, A(700, 26, 31), INK) + Q(352, 619, 128, 105); } },
    { id: 'logo-signature', n: 'Logo Signature', o: 'p', h: function () { return RING(50, 62, 57, '#9a9a9a') + RING(50, 62, 52, '#1a1a1a') + T('company', 124, 72, I(400, 26, 31), '#1a1a1a', NW) + R(44, 148, 440, 1, '#1a1a1a')
      + T('name', 42, 500, M(56, 70), '#1a1a1a', 'max-width:440px') + T('title', 46, 576, I(400, 20, 24), '#1a1a1a', 'letter-spacing:2.4px;' + NW)
      + T('email', 46, 704, I(400, 16, 19), '#1a1a1a', 'letter-spacing:.96px;' + NW) + T('website', 46, 730, I(400, 16, 19), '#1a1a1a', 'letter-spacing:.96px;' + NW) + Q(414, 674, 68, 68); } },
    { id: 'badge', n: 'Badge', o: 'p', bg: '#0d0d0c', h: function () { return T('company', 48, 48, A(700, 26, 32), '#fff', NW) + T('website', 260, 50, A(400, 20, 28), '#fff', 'width:220px;text-align:right;' + NW)
      + P('badge-wave.webp', 48, 96, 432, 120, 'mix-blend-mode:screen') + R(48, 232, 432, 1, '#fff')
      + '<div class="vst" style="left:48px;top:249px;width:464px;gap:8px">' + FL('name', A(700, 64, 74), '#fff') + FL('title', A(700, 34, 40), '#fff') + FL('company', A(400, 28, 34), '#fff') + FL('slogan', A(400, 28, 38), '#fff') + '</div>'
      + R(48, 591, 432, 1, '#fff') + X('LET’S<br>CONNECT.', 48, 625, A(700, 24, 30), '#fff') + X('SCAN TO CONNECT', 48, 701, A(400, 20, 26), '#fff', NW) + R(338, 602, 148, 148, 'var(--vpaper)') + Q(344, 608, 136, 112, true); } },
    { id: 'logo-company', n: 'Logo Company', o: 'l', h: function () { return RING(118, 136, 121, '#9a9a9a') + RING(117, 137, 110, '#1a1a1a') + T('company', 69, 290, I(500, 18, 22), '#1a1a1a', 'width:218px;text-align:center;letter-spacing:2.16px;' + NW)
      + T('name', 338, 168, M(48, 60), '#1a1a1a', 'max-width:420px;' + NW) + T('title', 340, 236, I(400, 20, 24), '#1a1a1a', 'letter-spacing:2px;' + NW)
      + R(0, 372, 792, 156, '#111') + T('email', 48, 420, I(400, 18, 22), '#fff', 'letter-spacing:1.08px;' + NW) + T('website', 48, 452, I(400, 18, 22), '#fff', 'letter-spacing:1.08px;' + NW) + Q(668, 402, 92, 84, true); } },
    { id: 'monogram', n: 'Monogram', o: 'p', h: function () { return T('initial', 48, 48, M(240, 240), '#b9b7b1') + '<div class="vst" style="left:48px;bottom:48px;width:292px;gap:12px">' + FL('name', M(44, 52), INK)
      + '<div style="display:flex;flex-direction:column;gap:8px">' + FL('title', I(400, 22, 28), '#5a5a58') + FL('company', I(500, 18, 24), '#5a5a58', 'letter-spacing:.72px') + '</div></div>' + Q(352, 616, 128, 128); } },
    { id: 'bc9', n: 'BC9', o: 'l', bg: '#1a1a1a', h: function () { return T('name', 40, 56, M(52, 65), '#fff', NW) + T('title', 40, 140, I(400, 20, 24), '#fff', NW) + T('company', 40, 176, I(400, 20, 24), '#fff', NW)
      + R(40, 238, 712, 1, '#fff') + X('TURNING<br>CONVERSATIONS<br>INTO DECISIONS', 40, 292, M(40, 46), '#fff', NW) + R(40, 478, 712, 1, '#fff'); } },
    { id: 'avatar', n: 'Avatar', o: 'p', h: function () { return T('company', 48, 48, A(700, 24, 28), INK, NW) + '<div class="vst" style="left:48px;top:104px;width:432px;gap:28px">'
      + '<div style="display:flex;align-items:center;gap:24px;min-height:191px"><img class="vpi" src="' + IMG + ME + '" alt="" draggable="false" style="width:120px;height:120px;border-radius:50%;object-fit:cover;flex:none">'
      + '<div style="display:flex;flex-direction:column;gap:8px;width:288px">' + FL('name', A(700, 60, 75), INK) + FL('company', A(400, 28, 33), INK) + '</div></div>' + FL('title', A(700, 40, 47), INK) + FL('slogan', A(400, 30, 35), INK) + '</div>'
      + R(48, 594, 432, 2, INK) + X('Scan to connect', 48, 670, A(700, 24, 28), INK, NW) + Q(352, 620, 128, 105); } },
    { id: 'bc2', n: 'BC2', o: 'l', bg: 'var(--vpaper2)', h: function () { return R(40, 40, 432, 1, '#777') + T('company', 40, 154, I(600, 26, 31), '#1a1a1a', NW) + T('slogan', 40, 206, I(400, 20, 24), '#1a1a1a', NW)
      + R(40, 277, 432, 1, '#777') + T('name', 36, 304, M(50, 63), '#1a1a1a', 'max-width:460px;' + NW) + T('title', 40, 376, I(400, 22, 27), '#1a1a1a', NW)
      + X('TURNING CONVERSATIONS INTO DECISIONS', 40, 434, I(400, 14, 17), '#6a6a6a', 'letter-spacing:1.68px;' + NW) + P('bc2-moon.webp', 512, 56, 240, 336); } },
    { id: 'logo-mark', n: 'Logo Mark', o: 'p', h: function () { return RING(69, 77, 92, '#9a9a9a') + RING(68, 78, 84, '#1a1a1a') + T('name', 58, 512, M(48, 60), '#1a1a1a', 'max-width:410px') + T('title', 62, 572, I(400, 20, 24), '#1a1a1a', 'letter-spacing:2.4px;' + NW)
      + R(62, 640, 360, 1, '#1a1a1a') + R(428, 639, 38, 3, '#1a1a1a') + T('email', 62, 694, I(400, 16, 19), '#1a1a1a', 'letter-spacing:.64px;' + NW) + T('website', 62, 720, I(400, 16, 19), '#1a1a1a', 'letter-spacing:.64px;' + NW) + Q(398, 672, 68, 68); } },
    { id: 'bc4', n: 'BC4', o: 'l', bg: 'var(--vpaper2)', h: function () { return R(40, 40, 712, 1, '#777') + T('name', 38, 80, M(52, 65), '#1a1a1a', NW) + T('title', 40, 160, I(400, 20, 24), '#1a1a1a', NW) + T('company', 40, 192, I(400, 20, 24), '#1a1a1a', NW)
      + R(40, 254, 712, 1, '#777') + X('SLOGAN', 40, 310, I(400, 12, 15), '#1a1a1a', 'letter-spacing:2.4px') + T('slogan', 40, 348, I(400, 22, 27), '#1a1a1a', NW)
      + X('TURNING<br>CONVERSATIONS<br>INTO DECISIONS', 440, 290, I(600, 30, 35), '#1a1a1a', NW) + R(40, 436, 600, 1, '#777') + X('IDEAS&nbsp;&nbsp;&nbsp;PEOPLE&nbsp;&nbsp;&nbsp;PROGRESS', 40, 480, I(400, 12, 15), '#1a1a1a', 'letter-spacing:2.4px;' + NW) + Q(688, 448, 56, 56); } },
    { id: 'grid', n: 'Grid', o: 'p', h: function () { return R(264, 48, 1, 696, INK) + R(48, 396, 432, 1, INK) + '<div class="vst" style="left:48px;top:48px;width:200px">' + FL('name', M(44, 52), INK) + '</div>'
      + '<div class="vst" style="left:288px;top:48px;width:192px;gap:8px">' + FL('company', I(500, 22, 28), INK, 'letter-spacing:.88px') + FL('title', I(400, 18, 24), '#5a5a58') + '</div>'
      + '<div class="vst" style="left:48px;top:420px;width:192px">' + FL('slogan', I(300, 22, 28), '#5a5a58') + '</div>' + Q(320, 584, 160, 160); } }
  ];
  var BY = {}; FACES.forEach(function (f) { BY[f.id] = f; });
  BY.photo = { id: 'photo', n: 'Photo card', o: 'p', h: function () { return '<img class="vp" src="' + BASE + 'assets/proto/verso/v0/img/Y4_卡面_照片卡.jpg" alt="" draggable="false" style="left:0;top:0;width:528px;height:792px">'; } };

  function el(tag, cls, html) { var e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function faceNode(id, flat, ff) {
    var f = BY[id] || FACES[0], c = el('div', 'vface vface--' + f.o + (flat ? ' is-flat' : ''), ff ? withF(ff, f.h) : f.h());
    c.style.background = f.bg || 'var(--vpaper)'; c.setAttribute('data-face', f.id); fitName(c); return c;
  }
  var NMW = { portrait: 290, text: 422, 'logo-signature': 440, badge: 464, monogram: 292, avatar: 288, 'logo-mark': 410, grid: 200 }, ctx = null;
  function fitName(c) {
    var n = c && c.querySelector('[data-f="name"]'), w = c && NMW[c.getAttribute('data-face')]; if (!n || !w) return;
    var f = n._f || (n._f = /font:(\d+) ([\d.]+)px\/([\d.]+)px var\((--vf-\w+)\)/.exec(n.getAttribute('style') || '')), k = 1, host = D.querySelector('.v2[data-app="verso"]'); if (!f || !host) return;
    if (n.textContent !== F0.name) {
      ctx = ctx || el('canvas').getContext('2d'); ctx.font = f[1] + ' ' + f[2] + 'px ' + getComputedStyle(host).getPropertyValue(f[4]);
      (n.textContent.match(/[^\s-]+-?/g) || []).forEach(function (s) { if (!/[\u2e80-\u9fff\uac00-\ud7af]/.test(s)) k = Math.min(k, (w - 2) / ctx.measureText(s).width); });
      k = Math.max(k, .4);
    }
    if (k !== (n._k || 1)) { n._k = k; n.style.font = f[1] + ' ' + (f[2] * k).toFixed(1) + 'px/' + (f[3] * k).toFixed(1) + 'px var(' + f[4] + ')'; }
  }
  function refresh(scope, skip) { [].forEach.call((scope || D).querySelectorAll('[data-f]'), function (n) { if (skip && skip.contains(n)) return; var v = fv(n.getAttribute('data-f')); if (n.textContent !== v) { n.textContent = v; if (n.getAttribute('data-f') === 'name') fitName(n.closest('.vface')); } }); }

  var ARC = '<path d="M8 9.2a4 4 0 0 1 0 5.6M11.5 6.5a8 8 0 0 1 0 11M15 3.8a12 12 0 0 1 0 16.4"/>';
  var SCR = {
    card: function (face) { return faceNode(face); },
    qr: function () { return el('div', 'vs vs--qr', '<p class="vs__n" data-f="name">' + esc(fv('name')) + '</p><div class="vs__q">' + qr(352) + '</div><p class="vs__c">Scan to save my card</p><p class="vs__h"><svg viewBox="0 0 24 24">' + ARC + '</svg>or tap your phone here · Opens Bio page</p>'); },
    nfc: function () { return el('div', 'vs vs--nfc', '<i style="--d:480px"></i><i style="--d:360px"></i><i style="--d:240px"></i><svg viewBox="0 0 24 24">' + ARC + '</svg><p class="vs__c">Opened on their phone</p><p class="vs__u">Bio page · yuqian-design.github.io/work/verso</p>'); },
    upd: function () { return el('div', 'vs vs--upd', '<p>Updating…</p><span><i></i><i></i><i></i></span>'); },
    pair: function () { return el('div', 'vs vs--pair', '<div class="vs__top"><b>Scan to connect</b><p>Use your phone camera, or add Verso in the Flowtica app.</p></div><div class="vs__box">' + qr(300) + '</div><p class="vs__f">Turns off in 3 min if not connected.</p>'); },
    home: function () { return el('div', 'vs vs--home', '<div class="vs__top"><p class="vs__r"><span>VERSO</span><span>WED · JULY 7</span></p><p class="vs__t">9:41</p><b>Quiet ink,<br>Active mind,<br>Stay in flow.</b></div><ul><li><b>1:1 with Priya</b>2 PM – 3 PM</li><li><b>Kickoff Meeting</b>3 PM – 3:30 PM</li></ul>'); }
  };

  function bands(a, b) { return 'M0 ' + a + 'h528v' + (b - a) + 'h-528z'; }
  function rects(rs) { return rs.map(function (r) { return 'M' + r[0] + ' ' + r[1] + 'h' + r[2] + 'v' + r[3] + 'h' + (-r[2]) + 'z'; }).join(''); }
  var CELLS = []; (function () { for (var r = 0; r < 9; r++) for (var c = 0; c < 6; c++) CELLS.push([c * 88, r * 88, 88, 88, ((c + r) % 2) * 3 + ((c + 2 * r) % 3)]); })();

  var TL = {
    print: { d: 1400, at: function (t) {
      if (t < 60) return {};
      if (t < 150) return { inv: 'all' };
      if (t < 400) return { gn: 1 };
      if (t < 1100) { var u = (t - 400) / 87.5, k = Math.floor(u), half = u - k < .55; return { nw: bands(0, (k + 1) * 99), inv: half ? bands(k * 99, (k + 1) * 99) : bands(Math.max(0, (k + 1) * 99 - 8), (k + 1) * 99), go: 1 }; }
      if (t < 1160) return { nw: 'all', go: 1 };
      if (t < 1280) return { nw: 'all', inv: 'all' };
      if (t < 1400) return { nw: 'all', white: 1 };
      return { nw: 'all' };
    } },
    full: { d: 500, at: function (t) { return t < 120 ? { inv: 'all' } : t < 240 ? { nw: 'all', white: 1 } : t < 500 ? { nw: 'all', go: 1 } : { nw: 'all' }; } },
    checker: { d: 380, at: function (t) {
      if (t < 260) { var w = Math.min(5, Math.floor(t / 43)); return { nw: rects(CELLS.filter(function (x) { return x[4] <= w; })), inv: rects(CELLS.filter(function (x) { return x[4] === w; })) }; }
      return t < 320 ? { nw: 'all', inv: rects([[0, 40, 528, 52], [0, 560, 528, 180]]) } : { nw: 'all' };
    } },
    ripple: { d: 700, at: function (t) {
      var k = Math.floor(t / 200);
      if (k < 3) return t % 200 < 80 ? { ring: [120, 180, 240][k] } : {};
      return t < 660 ? { nw: 'all', inv: rects([[24, 80, 480, 480], [0, 590, 528, 100]]) } : { nw: 'all' };
    } },
    cut: { d: 0, at: function () { return { nw: 'all' }; } }
  };

  var ALL = [];
  function Device(host, opt) {
    opt = opt || {};
    var me = this; this.host = host; this.face = opt.face || host.getAttribute('data-face') || 'portrait'; this.state = opt.state || host.getAttribute('data-vd') || 'card'; this.n = 0; this.flips = 0; this.ff = opt.fields || null;
    var hand = host.classList.contains('vd--hand');
    host.innerHTML = (hand ? '' : '<img class="vd__body" src="' + IMG + 'device.webp" alt="" draggable="false">') + '<div class="vd__scr"><div class="vd__ink"><div class="vl vl--cur"></div><div class="vl vl--nw"></div><div class="vl vl--gh"></div><i class="vl vl--ring"></i><i class="vl vl--fx"></i></div></div>'
      + (opt.key ? '<button type="button" class="vd__key" aria-label="短按侧键"></button>' : '');
    this.scr = host.querySelector('.vd__scr'); this.ink = host.querySelector('.vd__ink');
    this.cur = host.querySelector('.vl--cur'); this.nw = host.querySelector('.vl--nw'); this.gh = host.querySelector('.vl--gh'); this.fx = host.querySelector('.vl--fx'); this.ring = host.querySelector('.vl--ring'); this.key = host.querySelector('.vd__key');
    this.cur.appendChild(this.node(this.state)); this.paint({});
    this.fit(); if (W.ResizeObserver) new ResizeObserver(function () { me.fit(); }).observe(this.scr);
    host._vd = this; ALL.push(this);
  }
  Device.prototype = {
    fit: function () { var w = this.scr.clientWidth; if (w) this.ink.style.transform = 'scale(' + (w / 528) + ',' + (this.scr.clientHeight / 792) + ')'; },
    node: function (s) { var me = this; return withF(this.ff, function () { return SCR[s] ? SCR[s](me.face) : faceNode(me.face); }); },
    paint: function (o) {
      var nw = this.nw.style, fx = this.fx.style;
      nw.display = o.nw ? 'block' : 'none'; nw.clipPath = o.nw && o.nw !== 'all' ? "path('" + o.nw + "')" : 'none';
      if (o.gn) { if (this.ghk !== 'n') { this.ghk = 'n'; this.gh.replaceChildren(this.pend ? this.pend.cloneNode(true) : D.createTextNode('')); } }
      else if (o.go) { if (this.ghk !== 'o') { this.ghk = 'o'; this.gh.replaceChildren(this.cur.firstChild ? this.cur.firstChild.cloneNode(true) : D.createTextNode('')); } }
      this.gh.style.display = o.gn || o.go ? 'block' : 'none';
      fx.display = o.inv || o.white ? 'block' : 'none'; this.fx.classList.toggle('is-white', !!o.white);
      fx.clipPath = o.inv && !o.white && o.inv !== 'all' ? "path('" + o.inv + "')" : 'none';
      this.ring.style.display = o.ring ? 'block' : 'none'; if (o.ring) this.ring.style.setProperty('--r', o.ring + 'px');
    },
    commit: function () { if (this.pend) { this.cur.replaceChildren(this.pend); this.pend = null; } this.nw.replaceChildren(); this.ghk = ''; this.gh.replaceChildren(); this.paint({}); },
    shrink: function () {
      var n = this.pend && this.pend.querySelector('.vst [data-f="name"]'); if (!n || this.face !== 'portrait' || this.state !== 'card' || this.host.id !== 'vHero') return;
      if (n._f && n._k && n._k !== 1) n.style.font = n._f[1] + ' ' + n._f[2] + 'px/' + n._f[3] + 'px var(' + n._f[4] + ')';
      this.nw.style.display = 'block'; n.style.overflowWrap = 'normal';
      for (var z = 58; z > (n.scrollWidth > 290 ? 24 : 30) && (n.offsetHeight > z * 2.5 || n.scrollWidth > 290); z -= 2) n.style.font = A(700, z - 2, Math.round((z - 2) * 1.2));
      if (n.scrollWidth > 290) n.style.maxWidth = Math.ceil(n.scrollWidth * .55) + 'px';
      n.style.overflowWrap = '';
    },
    go: function (state, how, o) {
      o = o || {}; var me = this, id = ++this.n;
      this.commit(); if (o.face) this.face = o.face;
      this.state = state; this.pend = this.node(state); this.nw.replaceChildren(this.pend); this.host.setAttribute('data-vd', state); this.shrink();
      var tl = TL[RM.matches && how !== 'cut' ? 'full' : how] || TL.full, sp = o.speed || 1, t0 = 0;
      if (how !== 'cut') this.flips++;
      return new Promise(function (res) {
        function step(now) {
          if (id !== me.n) return res(false);
          if (!t0) t0 = now; var t = (now - t0) * sp; if (o.onT) o.onT(Math.min(t, tl.d), tl.d);
          if (t >= tl.d) { me.commit(); return res(true); }
          me.paint(tl.at(t)); W.requestAnimationFrame(step);
        }
        if (!tl.d) { me.commit(); res(true); } else W.requestAnimationFrame(step);
      });
    },
    set: function (state, face) { return this.go(state, 'cut', { face: face }); },
    hold: function (from, to, how) { this.n++; this.commit(); this.cur.replaceChildren(from); this.pend = to; this.nw.replaceChildren(to); this.hk = TL[how || 'print']; this.held = true; },
    seek: function (u) { if (this.held) this.paint(this.hk.at(u * this.hk.d + (u >= 1 ? 1 : 0))); }
  };

  W.VersoDevice = { make: function (h, o) { return h._vd || new Device(h, o); }, all: ALL, faces: FACES, face: faceNode, qr: qr, fields: F, defaults: F0, refresh: refresh, img: IMG, calm: function () { return !!RM.matches; } };
})();
