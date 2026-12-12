/* Isometric models of the goods, the truck, houses and trees. Each sits on z = 0, centred on its origin. */
(function () {
'use strict';
const { tri, TAU, PAL, person } = window.ISO;

const C = {
  cream: tri('#F2E6D0'), stone: tri('#B8B2A6'), ink: tri('#3A302C'), red: tri('#B3352B'),
  blue: tri('#3C7FB1'), green: tri('#5E8C4A'), mustard: tri('#D9A53A'), soil: tri('#8A5B3A'),
  ground: tri('#E6D5B5'), white: tri('#FBF4E6'),
};

const FRONT = { out: [0, 1, 0] };
// flat shapes on the front (+y) face
function disc(iso, cx, y, cz, r, color) {
  const pts = [];
  for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; pts.push([cx + Math.cos(a) * r, y, cz + Math.sin(a) * r]); }
  iso.face3(pts, C.cream, { color, ...FRONT });
}
function quad(iso, x0, x1, z0, z1, y, color) {
  iso.face3([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], C.cream, { color, ...FRONT });
}
const line = (iso, pts, color, w) => iso.line3(pts, color, w, { now: true, world: true });

const MODELS = {
  washer(iso, t) {
    iso.boxNow(-1, -1, 0, 2, 2, 2.3, C.white);
    iso.boxNow(-1, -1, 2.3, 2, .5, .4, C.stone);
    disc(iso, 0, 1.01, 1.1, .76, '#3A302C');
    disc(iso, 0, 1.02, 1.1, .6, '#5A9BCB');
    disc(iso, Math.cos(t * 4) * .28, 1.03, 1.1 + Math.sin(t * 4) * .28, .17, '#FBF4E6');
    disc(iso, Math.cos(t * 4 + 2.6) * .25, 1.03, 1.1 + Math.sin(t * 4 + 2.6) * .25, .12, '#E9BE5C');
    disc(iso, -.62, 1.01, 2.05, .13, '#B3352B');
    quad(iso, .1, .75, 1.95, 2.12, 1.01, '#3A302C');
  },
  tv(iso, t) {
    iso.boxNow(-.6, -.3, 0, 1.2, .6, .14, C.ink);
    iso.boxNow(-.14, -.12, .14, .28, .24, .3, C.ink);
    iso.boxNow(-1.6, -.18, .44, 3.2, .36, 1.95, C.ink);
    quad(iso, -1.46, 1.46, .58, 2.25, .19, '#5A9BCB');
    disc(iso, .8, .2, 1.85, .22, '#E9BE5C');
    iso.face3([[-1.46, .21, .58], [-.5, .21, 1.6], [.45, .21, .58]], C.green, { color: '#5E8C4A', ...FRONT });
    iso.face3([[-.1, .22, .58], [.7, .22, 1.25], [1.46, .22, .58]], C.green, { color: '#476F37', ...FRONT });
    const x = -1.4 + ((t * .9) % 2.4);
    iso.face3([[x, .23, .58], [x + .18, .23, .58], [x + .6, .23, 2.25], [x + .42, .23, 2.25]], C.white, { color: 'rgba(251,244,230,.35)', ...FRONT });
  },
  fridge(iso) {
    iso.boxNow(-.8, -.8, 0, 1.6, 1.6, 3.4, C.blue);
    line(iso, [[-.8, .81, 2.2], [.8, .81, 2.2], [.8, -.8, 2.2]], '#2D6390', .08);
    iso.boxNow(.35, .8, 2.45, .14, .12, .6, C.white);
    iso.boxNow(.35, .8, 1.15, .14, .12, .8, C.white);
    disc(iso, -.35, .82, 2.8, .12, '#E9BE5C');
  },
  ac(iso, t) {
    iso.boxNow(-1.3, -.6, 0, 2.6, 1.2, 1.15, C.soil);
    iso.boxNow(-1.6, -.55, 1.15, 3.2, 1.1, 1.05, C.white);
    quad(iso, -1.4, 1.4, 1.28, 1.5, .56, '#3A302C');
    disc(iso, 1.25, .56, 1.9, .09, '#5E8C4A');
    for (let i = -1; i <= 1; i++) {
      const pts = [];
      for (let j = 0; j <= 8; j++) pts.push([i * .9 + Math.sin(t * 5 + j + i) * .08, .65 + j * .12, 1.3 - j * j * .012]);
      iso.line3(pts, '#3C7FB1', 2.5, { now: true, dash: [6, 8], off: -t * 30 });
    }
  },
  motor(iso) {
    for (const x of [-1.25, 1.25]) {
      iso.cylNow(x, -.22, .62, .62, .44, C.ink, { axis: 'y' });
      disc(iso, x, .23, .62, .26, '#CFCABF');
      disc(iso, x, .24, .62, .09, '#3A302C');
    }
    iso.boxNow(-1.3, -.3, .8, 2.1, .6, .55, C.red);
    iso.boxNow(-1.15, -.28, 1.35, 1.2, .56, .26, C.ink);
    iso.boxNow(.75, -.34, .85, .42, .68, 1.1, C.red);
    iso.boxNow(.88, -.14, 1.95, .16, .28, .28, C.mustard);
    iso.boxNow(.72, -.66, 2.0, .16, 1.32, .14, C.ink);
  },
  bike(iso, t) {
    for (const x of [-1.05, 1.05]) {
      const ring = [];
      for (let i = 0; i <= 28; i++) { const a = i / 28 * TAU; ring.push([x + Math.cos(a) * .75, 0, .8 + Math.sin(a) * .75]); }
      line(iso, ring, '#3A302C', .13);
      for (let s = 0; s < 3; s++) { const a = s / 3 * Math.PI + t * 1.5; line(iso, [[x - Math.cos(a) * .7, 0, .8 - Math.sin(a) * .7], [x + Math.cos(a) * .7, 0, .8 + Math.sin(a) * .7]], '#948E83', .035); }
    }
    line(iso, [[-1.05, 0, .8], [-.45, 0, 1.75], [.65, 0, 1.75], [0, 0, .8], [-1.05, 0, .8]], '#B3352B', .14);
    line(iso, [[0, 0, .8], [-.55, 0, 1.95]], '#B3352B', .14);
    line(iso, [[1.05, 0, .8], [.6, 0, 2.05], [.95, 0, 2.15]], '#B3352B', .14);
    iso.boxNow(-.85, -.18, 1.93, .6, .36, .14, C.ink);
  },
  phone(iso, t) {
    iso.boxNow(-.7, -.17, 0, 1.4, .34, 2.6, C.ink);
    quad(iso, -.58, .58, .14, 2.46, .18, '#5A9BCB');
    for (let i = 0; i < 9; i++) {
      const x = -.45 + (i % 3) * .34, z = 1.9 - Math.floor(i / 3) * .42;
      const lit = (Math.floor(t * 3) + i) % 9 === 0;
      quad(iso, x, x + .22, z, z + .26, .19, lit ? '#E9BE5C' : '#FBF4E6');
    }
  },
  sofa(iso) {
    iso.boxNow(-1.6, -.85, 0, 3.2, .5, 1.85, C.mustard);
    iso.boxNow(-1.6, -.35, 0, .45, 1.2, 1.25, C.mustard);
    iso.boxNow(-1.15, -.35, 0, 2.3, 1.15, .7, C.mustard);
    iso.boxNow(-1.12, -.33, .7, 1.1, 1.1, .2, C.cream);
    iso.boxNow(.02, -.33, .7, 1.1, 1.1, .2, C.cream);
    iso.boxNow(1.15, -.35, 0, .45, 1.2, 1.25, C.mustard);
  },
  parcel(iso) {
    iso.boxNow(-.8, -.8, 0, 1.6, 1.6, 1.4, C.soil);
    iso.face3([[-.17, -.8, 1.41], [.17, -.8, 1.41], [.17, .8, 1.41], [-.17, .8, 1.41]], C.mustard, { color: '#E9BE5C', out: [0, 0, 1] });
    quad(iso, -.17, .17, .7, 1.4, .81, '#D9A53A');
  },
};

// one queued object per item, so its parts never get sorted apart
function good(iso, type, x, y, z, o = {}) {
  iso.push(x, y, z, o.rot || 0, o.s || 1);
  const c = iso.w(0, 0, 1);
  iso.add(c[0] + c[1] + c[2] + (o.bias || 0), () => (MODELS[type] || MODELS.parcel)(iso, o.t || 0), o.layer ?? 1);
  iso.pop();
}

function truck(iso, x, y, rot, t, cargo) {
  iso.push(x, y, 0, rot, 1);
  const wheel = (wx, wy) => iso.cyl(wx, wy, .48, .48, .34, C.ink, { axis: 'y', n: 14 });
  wheel(-1.1, -1.02); wheel(1.15, -1.02);
  iso.box(-1.9, -.85, .48, 2.5, 1.7, .38, C.stone);
  iso.box(.65, -.85, .48, 1.2, 1.7, 1.65, C.red, {
    decal: (i) => { i.face3([[1.86, -.65, 1.45], [1.86, .65, 1.45], [1.86, .65, 1.95], [1.86, -.65, 1.95]], C.white, { color: '#5A9BCB', out: [1, 0, 0] }); },
  });
  wheel(-1.1, .72); wheel(1.15, .72);
  if (cargo) good(iso, cargo, -.7, 0, .86, { s: .65, t, bias: .8 });
  iso.pop();
}

function house(iso, x, y, roof, o = {}) {
  iso.box(x - 1.5, y, 0, 3, 2.8, 2.2, C.white, {
    decal: (i) => {
      quad(i, x - .95, x - .25, 0, 1.4, y + 2.81, '#8A5B3A');
      quad(i, x + .25, x + 1.1, .8, 1.55, y + 2.81, o.lit || '#5A9BCB');
    },
  });
  iso.roof(x - 1.5, y, 2.2, 3, 2.8, 1.5, roof, { over: .2 });
}

function tree(iso, x, y, t, s = 1) {
  iso.push(x, y, 0, 0, s);
  iso.box(-.16, -.16, 0, .32, .32, .8, C.soil);
  iso.cone(0, 0, .7, .95 + Math.sin(t * 1.6 + x) * .03, 2.1, C.green, { n: 8, bias: .3 });
  iso.pop();
}

function human(iso, x, y, z, body, o = {}) {
  iso.bill(x, y, z, (g) => person(g, { h: 2.3, body, hair: '#3A302C', arm: o.arm, bob: o.bob }), { bias: o.bias ?? .5 });
}

const coin = (iso, x, y, z, o = {}) => iso.cyl(x, y, z, o.r || .42, .2, C.mustard, { n: 16, bias: o.bias ?? .4 });

window.GOODS = { C, good, truck, house, tree, human, coin, quad, disc };
window.GOODS.PAL = PAL;
})();
