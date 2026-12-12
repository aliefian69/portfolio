// Latar Art Deco: kipas kecil dan garis sinar di pojok tiap bagian.
// Digambar mesin gaya art-deco Lemo-Opuscar (lemo-deco.js); berkas ini hanya mengatur letaknya.
// Aturan pemilik: jangan berlebihan. Bergerak sekali saat bagian terlihat, lalu diam.
(() => {
  const deco = window.LEMO && window.LEMO.deco;
  if (!deco) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SECTIONS = [
    { sel: '.hero-stage', key: 'hero', dark: true },
    { sel: '#services', key: 'services', dark: true },
    { sel: '#featured', key: 'featured', dark: false },
    { sel: '#creative', key: 'creative', dark: true },
    { sel: '#how', key: 'how', dark: false },
    { sel: '#contact', key: 'contact', dark: true },
  ];
  const MAX_H = 900;        // kanvas tidak lebih tinggi dari ini, supaya bagian panjang tetap ringan
  const DURATION = 2.6;     // detik

  function draw(layer, t) {
    const { canvas, w, h, dpr, key, dark, tall } = layer;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const open = deco.eo(deco.seg(t, 0.2, 2.2));
    const dim = dark ? 1 : 0.7;
    const radius = Math.min(58, w * 0.11);
    // pojok kanan atas dan kiri bawah; bagian pembuka hanya kiri bawah. Bagian yang
    // terlalu tinggi tidak diberi hiasan bawah karena akan jatuh di tengah isi.
    const corners = [];
    if (key !== 'hero') corners.push([w, 0, Math.PI / 2, Math.PI]);
    if (!tall) corners.push([0, h, -Math.PI / 2, 0]);
    const reach = key === 'hero' ? 40 : 120;   // di pembuka sinarnya pendek supaya tidak kena tulisan
    for (const [x, y, a0, a1] of corners) {
      deco.sunburst(ctx, x, y, {
        rays: 9, r0: radius + 10, r1: radius + 10 + reach * open, a0, a1, mode: 'lines', w: 1.6, alpha: 0.22 * dim, sheen: 0.45,
      });
      ctx.globalAlpha = 0.34 * dim * open;
      deco.fan(ctx, x, y, radius, { a0, a1, open, ribs: 7, fill: '#6f5220' });
      ctx.globalAlpha = 1;
    }
  }

  function fit(layer) {
    const w = layer.host.clientWidth;
    const full = layer.host.clientHeight;
    const h = Math.min(full, MAX_H);
    const tall = full > MAX_H;
    if (w === layer.w && h === layer.h && tall === layer.tall) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    Object.assign(layer, { w, h, tall, dpr });
    layer.canvas.width = Math.round(w * dpr);
    layer.canvas.height = Math.round(h * dpr);
    layer.canvas.style.height = `${h}px`;
    if (layer.done) draw(layer, DURATION);
  }

  function play(layer) {
    if (reduced) {
      layer.done = true;
      draw(layer, DURATION);
      return;
    }
    const started = performance.now();
    const step = (now) => {
      const t = (now - started) / 1000;
      draw(layer, t);
      if (t < DURATION) requestAnimationFrame(step);
      else layer.done = true;
    };
    requestAnimationFrame(step);
  }

  const layers = new Map();
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      seen.unobserve(entry.target);
      play(layers.get(entry.target));
    }
  });
  const resized = new ResizeObserver((entries) => {
    for (const entry of entries) fit(layers.get(entry.target.querySelector(':scope > .deco-bg')));
  });

  for (const def of SECTIONS) {
    const host = document.querySelector(def.sel);
    if (!host) continue;
    const canvas = document.createElement('canvas');
    canvas.className = 'deco-bg';
    canvas.setAttribute('aria-hidden', 'true');
    host.insertBefore(canvas, def.key === 'hero' ? host.querySelector('.hero-grid') : host.firstChild);
    const layer = { ...def, host, canvas, done: false };
    layers.set(canvas, layer);
    fit(layer);
    seen.observe(canvas);
    resized.observe(host);
  }
})();
