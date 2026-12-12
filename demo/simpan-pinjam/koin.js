/* Isometric scenes for savings and loans, drawn with the Lemo-Opuscar engine. */
(function () {
'use strict';
const { back, eio, seg } = window.ISO;
const { C, good, house, tree, coin } = window.GOODS;

const GAP = 0.24;

/* a stack of `n` coins; `shown` may be fractional, the top coin is still falling */
function stack(iso, x, y, n, shown, color) {
  for (let i = 0; i < n; i++) {
    const p = Math.min(Math.max(shown - i, 0), 1);
    if (!p) return;
    iso.cyl(x, y, i * GAP + (1 - p) * 3, 0.56, 0.2, color, { n: 16, bias: 0.4 + i * 0.01 });
  }
}

/* savings growing beside the cooperative office */
function growth(iso, t) {
  tree(iso, -4.2, -1.6, t, 0.9);
  house(iso, 4.4, -2.6, C.blue, { lit: '#E9BE5C' });
  const heights = [3, 5, 8, 11];
  heights.forEach((n, i) => {
    const x = -3.1 + i * 1.45;
    stack(iso, x, 0.9, n, back(seg(t, 0.2 + i * 0.25, 1.4 + i * 0.25), 1.1) * n, C.mustard);
  });
  if (t > 2.6) {
    const u = (t % 2.2) / 2.2;
    coin(iso, -3.1 + 3 * 1.45, 0.9, 11 * GAP + 3 * (1 - eio(seg(u, 0, 0.6))), { bias: 2 });
  }
}

/* three kinds of savings, stack height follows the share of the total */
function composition(iso, t, shares) {
  const colors = [C.ink, C.mustard, C.green];
  const top = Math.max(...shares, 1);
  shares.forEach((share, i) => {
    const n = Math.max(1, Math.round((share / top) * 12));
    stack(iso, -2 + i * 2, 0, n, back(seg(t, 0.2 + i * 0.3, 1.6 + i * 0.3), 1.05) * n, colors[i]);
  });
}

/* a field collector rides out to a member and back */
function visit(iso, t) {
  const u = t % 7;
  const x = -5.5 + 8 * eio(seg(u, 0, 2.6)) - 8 * eio(seg(u, 4.6, 6.8));
  tree(iso, -4, -2, t, 0.9);
  house(iso, 4.8, -2.4, C.green, { lit: u > 2.6 && u < 4.6 ? '#E9BE5C' : '#948E83' });
  good(iso, 'motor', x, 1.2, 0, { t, bias: 2 });
  if (u > 2.8 && u < 4.6) coin(iso, x + 0.4, 1.2, 2.6 + Math.abs(Math.sin((u - 2.8) * 5)) * 0.6, { bias: 4 });
}

/* loan purpose icons */
const PURPOSE = {
  konsumtif(iso, t) { good(iso, 'phone', 0, 0, 0, { t }); },
  'modal kerja'(iso) {
    iso.boxNow(-1.2, -0.7, 0, 2.4, 1.4, 1.0, C.soil);
    iso.boxNow(-1.2, -0.7, 1.0, 0.14, 0.14, 1.1, C.ink);
    iso.boxNow(1.06, -0.7, 1.0, 0.14, 0.14, 1.1, C.ink);
    for (let i = 0; i < 5; i++) iso.boxNow(-1.35 + i * 0.54, -0.85, 2.1, 0.54, 1.7, 0.3, i % 2 ? C.white : C.blue);
    iso.boxNow(-0.7, 0.1, 1.0, 0.5, 0.45, 0.45, C.mustard);
    iso.boxNow(0.15, 0.1, 1.0, 0.5, 0.45, 0.6, C.green);
  },
  pendidikan(iso, t) {
    iso.boxNow(-1.2, -0.9, 0, 2.4, 1.8, 0.45, C.blue);
    iso.boxNow(-1.05, -0.8, 0.45, 2.1, 1.6, 0.4, C.red);
    iso.boxNow(-0.9, -0.7, 0.85, 1.8, 1.4, 0.35, C.green);
    const lift = Math.sin(t * 2) * 0.08;
    iso.boxNow(-0.45, -0.45, 1.3 + lift, 0.9, 0.9, 0.35, C.ink);
    iso.boxNow(-0.9, -0.9, 1.65 + lift, 1.8, 1.8, 0.14, C.ink);
  },
  renovasi(iso, t) {
    iso.boxNow(-1.1, -0.9, 0, 2.2, 1.8, 1.4, C.white);
    iso.boxNow(-1.3, -1.0, 1.4, 2.6, 2.0, 0.35, C.blue);
    iso.boxNow(-0.9, -0.7, 1.75, 1.8, 1.4, 0.35, C.blue);
    iso.boxNow(0.3, 0.9, 0, 0.55, 0.06, 1.0, C.soil);
    iso.boxNow(-0.8, 0.9, 0.55, 0.6, 0.06, 0.55, C.blue);
    iso.boxNow(1.15, 0.55, 2.3 + Math.abs(Math.sin(t * 3)) * 0.3, 0.6, 0.22, 0.24, C.stone);
  },
};

window.KOIN = { stack, growth, composition, visit, PURPOSE };
})();
