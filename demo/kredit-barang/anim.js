/* Motion and demo behaviour for the goods-credit pages. Item drawings use the Lemo-Opuscar isometric engine (engine.js, goods.js). */
(function () {
'use strict';
const { Iso, C30, back, eio, seg } = window.ISO;
const { good, truck, house, tree, C } = window.GOODS;

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const page = document.body.dataset.page;

function el(tag, attrs = {}, text) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  if (text) node.textContent = text;
  return node;
}

/* ---------- drawing ---------- */
function paint(canvas, draw) {
  const W = canvas.clientWidth, H = canvas.clientHeight;
  if (!W || !H) return;
  const d = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(W * d) || canvas.height !== Math.round(H * d)) {
    canvas.width = Math.round(W * d);
    canvas.height = Math.round(H * d);
  }
  const g = canvas.getContext('2d');
  g.setTransform(d, 0, 0, d, 0, 0);
  g.clearRect(0, 0, W, H);
  const iso = new Iso(g, W, H);
  draw(iso);
  iso.flush();
}

/* set the camera so the world box [x0,x1,y0,y1,z0,z1] fills the canvas */
function fit(iso, [x0, x1, y0, y1, z0, z1], pad) {
  const sx = [], sy = [];
  for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) {
    sx.push((x - y) * C30);
    sy.push((x + y) * 0.5 - z);
  }
  const k = Math.min((iso.W - 2 * pad) / (Math.max(...sx) - Math.min(...sx)), (iso.H - 2 * pad) / (Math.max(...sy) - Math.min(...sy)));
  const a = (Math.max(...sx) + Math.min(...sx)) / 2 / C30;
  const b = (Math.max(...sy) + Math.min(...sy)) / 2;
  iso.cam = { x: (2 * b + a) / 2, y: (2 * b - a) / 2, z: 0, k };
}

const BOXES = {
  washer: [-1, 1, -1, 1, 0, 2.7], tv: [-1.6, 1.6, -0.4, 0.4, 0, 2.4], fridge: [-0.8, 0.8, -0.8, 0.9, 0, 3.4],
  ac: [-1.7, 1.7, -0.6, 0.6, 0, 2.4], motor: [-1.9, 1.9, -0.6, 0.6, 0, 2.3], bike: [-1.8, 1.8, -0.3, 0.3, 0, 2.3],
  phone: [-0.8, 0.8, -0.3, 0.3, 0, 2.6], sofa: [-1.6, 1.6, -0.85, 0.9, 0, 1.9], parcel: [-0.85, 0.85, -0.85, 0.85, 0, 1.5],
};

const PATTERNS = [
  ['fridge', /kulkas|freezer|lemari es/i], ['washer', /mesin cuci/i], ['tv', /\bTV\b|televisi/i], ['ac', /\bAC\b/i], ['motor', /motor/i],
  ['bike', /sepeda/i], ['phone', /\bHP\b|galaxy|ponsel|smartphone|redmi|oppo|vivo|laptop/i],
  ['sofa', /sofa|kasur|springbed|lemari|meja|kursi|furnitur|furniture/i],
];
const kind = (text) => (PATTERNS.find(([, re]) => re.test(text)) || ['parcel'])[0];

/* one loop for every canvas; only canvases on screen are redrawn */
const scenes = new Map();
const onScreen = new Set();
const watcher = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) { onScreen.delete(e.target); return; }
  onScreen.add(e.target);
  const s = scenes.get(e.target);
  if (s && s.born === null) s.born = performance.now();
  wake();
}));

function addScene(canvas, draw, loop) {
  scenes.set(canvas, { draw, loop, born: null, hover: false });
  watcher.observe(canvas);
}

let ticking = false;
function wake() {
  if (!ticking) { ticking = true; requestAnimationFrame(tick); }
}
function tick(now) {
  let busy = false;
  onScreen.forEach((canvas) => {
    const s = scenes.get(canvas);
    const age = still ? 9 : Math.max(0, (now - s.born) / 1000);
    const moving = !still && (s.loop || s.hover || age < 1.6);
    if (moving || !s.painted || s.hover !== s.was) paint(canvas, (iso) => s.draw(iso, age, s.hover));
    s.painted = true;
    s.was = s.hover;
    busy = busy || moving;
  });
  ticking = busy;
  if (busy) requestAnimationFrame(tick);
}

function itemCanvas(text, size) {
  const canvas = el('canvas', { class: `good${size ? ' ' + size : ''}`, 'aria-hidden': 'true' });
  canvas.dataset.good = kind(text);
  return canvas;
}

function drawItem(canvas, delay) {
  const type = canvas.dataset.good;
  addScene(canvas, (iso, age, hover) => {
    const [x0, x1, y0, y1, z0, z1] = BOXES[type];
    fit(iso, [x0, x1, y0, y1, z0, z1 + 0.5], 1);
    const drop = 2.4 * (1 - back(seg(age, delay, delay + 0.6), 1.4));
    const hop = hover ? Math.abs(Math.sin(age * 6)) * 0.35 : 0;
    good(iso, type, 0, 0, Math.max(drop, 0) + hop, { t: age });
  }, canvas.classList.contains('big') || canvas.classList.contains('mid'));
  const host = canvas.closest('tr, .kredit-row, .card, .kontrak-header');
  if (!host) return;
  const hover = (on) => () => { const s = scenes.get(canvas); s.hover = on; wake(); };
  host.addEventListener('pointerenter', hover(true));
  host.addEventListener('pointerleave', hover(false));
}

function placeItems() {
  $$('.kredit-row .item').forEach((node) => node.prepend(itemCanvas(node.textContent), ' '));
  $$('.card-body .lbl').filter((l) => /^\s*barang/i.test(l.textContent)).forEach((label) => {
    const list = label.nextElementSibling;
    if (!list) return;
    const row = el('div', { class: 'item-cell' });
    list.before(row);
    row.append(itemCanvas(list.textContent, 'mid'), list);
  });
  const header = $('.kontrak-header');
  if (header && page === 'kredit-detail') {
    const about = $('.content').textContent.match(/barang[^.]{0,120}/i);
    header.insertBefore(itemCanvas(about ? about[0] : header.textContent, 'big'), header.querySelector('.id-block'));
  }
  $$('canvas.good').forEach((c, i) => drawItem(c, Math.min(i, 14) * 0.05));
}

/* a delivery: the truck drives in, the item moves to the door */
function delivery(canvas, cargo) {
  addScene(canvas, (iso, age) => {
    fit(iso, [-3.2, 7, -1.2, 2.8, 0, 3.8], 2);
    const u = still ? 3.4 : age % 7;
    const x = -9 + 10.2 * eio(seg(u, 0, 2.2)) + 11 * eio(seg(u, 5.4, 7));
    const out = eio(seg(u, 2.4, 3.6));
    tree(iso, -2.6, -1.4, age, 0.8);
    house(iso, 5.6, -2.4, C.red, { lit: out >= 1 ? '#E9BE5C' : '#948E83' });
    truck(iso, x, 1.6, 0, age, out > 0 ? null : cargo);
    if (out > 0 && u < 6.2) good(iso, cargo, 0.5 + 4.9 * out, 1.6 - 0.6 * out, 0.86 * (1 - out) + Math.sin(out * Math.PI) * 2, { s: 0.65, t: age, bias: 3 });
  }, true);
}

function placeScenes() {
  const quick = page === 'dashboard' && $$('.content > .card').find((c) => /quick action/i.test(c.textContent));
  if (quick) {
    const box = quick.firstElementChild && quick.firstElementChild.firstElementChild;
    if (box) {
      const canvas = el('canvas', { 'aria-hidden': 'true', style: 'width:220px;height:104px;flex-shrink:0' });
      box.replaceWith(canvas);
      delivery(canvas, 'tv');
    }
  }
  const hero = $('.auth-hero');
  if (hero) {
    const canvas = el('canvas', { 'aria-hidden': 'true', style: 'width:100%;max-width:440px;height:230px;margin-top:16px;display:block' });
    hero.append(canvas);
    delivery(canvas, 'washer');
  }
}

/* ---------- numbers, bars, charts, entry ---------- */
function countUp(node, delay) {
  const textNode = Array.from(node.childNodes).find((n) => n.nodeType === 3 && /\d/.test(n.textContent));
  if (!textNode) return;
  const whole = textNode.textContent;
  const match = whole.match(/(\d{1,3}(?:\.\d{3})+|\d+)(,\d+)?/);
  if (!match) return;
  const decimals = match[2] ? match[2].length - 1 : 0;
  const target = Number((match[1].replace(/\./g, '') + (match[2] || '')).replace(',', '.'));
  const grouped = match[1].includes('.');
  const show = (v) => v.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: grouped });
  const start = performance.now() + delay;
  const step = (now) => {
    const p = Math.min(Math.max((now - start) / 900, 0), 1);
    textNode.textContent = p === 1 ? whole : whole.replace(match[0], show(target * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(step);
  };
  textNode.textContent = whole.replace(match[0], show(0));
  requestAnimationFrame(step);
}

function enter() {
  if (still) return;
  $$('.content > *, .auth-form-wrap > *').forEach((node, i) => {
    node.classList.add('enter');
    node.style.setProperty('--d', `${Math.min(i, 8) * 55}ms`);
    node.addEventListener('animationend', (e) => { if (e.target === node) node.classList.remove('enter'); });
  });
  $$('.kpi .val, .bayar-summary .total').forEach((node, i) => countUp(node, i * 60));
  $$('tbody').forEach((body) => Array.from(body.rows).slice(0, 14).forEach((row, i) => {
    row.classList.add('fade');
    row.style.setProperty('--d', `${120 + i * 35}ms`);
  }));
  $$('[style*="width"]').filter((n) => /(^|;)\s*width:\s*[\d.]+%/.test(n.getAttribute('style')) && n.offsetHeight > 0 && n.offsetHeight <= 16)
    .forEach((bar) => bar.classList.add('grow-x'));
  $$('.content svg').filter((svg) => !svg.classList.contains('ic') && !svg.classList.contains('donut')).forEach((svg) => {
    $$('path, polyline', svg).filter((p) => (p.getAttribute('fill') === 'none' || p.closest('[fill="none"]')) && !p.getAttribute('stroke-dasharray')).forEach((line) => {
      line.style.setProperty('--len', Math.ceil(line.getTotalLength()) + 1);
      line.classList.add('draw');
    });
    $$('rect', svg).forEach((rect, i) => {
      const tall = rect.height.baseVal.value > 14;
      if (!tall) return;
      rect.classList.add('grow-y');
      rect.style.setProperty('--d', `${i * 45}ms`);
    });
    $$('circle', svg).forEach((dot, i) => { dot.classList.add('fade'); dot.style.setProperty('--d', `${400 + i * 60}ms`); });
  });
}

/* ---------- demo actions ---------- */
let toastTimer;
function toast(message, undo) {
  $$('.toast').forEach((t) => t.remove());
  clearTimeout(toastTimer);
  const box = el('div', { class: 'toast', role: 'status' });
  box.append(el('span', {}, message));
  if (undo) {
    const button = el('button', { type: 'button' }, 'Batalkan');
    button.addEventListener('click', () => { undo(); box.remove(); });
    box.append(button);
  }
  document.body.append(box);
  toastTimer = setTimeout(() => box.remove(), undo ? 7000 : 3000);
}

function stampOn(card, word, refused) {
  const mark = el('div', { class: `stamp${refused ? ' no' : ''}` }, word);
  card.classList.add('stamped');
  card.append(mark);
  return () => { mark.remove(); card.classList.remove('stamped'); };
}

function bump(href, by) {
  const badge = $(`.nav-item[href="${href}"] .badge`);
  if (badge) badge.textContent = String(Number(badge.textContent) + by);
}

function lock(buttons) {
  const list = buttons.filter((b) => !b.disabled);
  list.forEach((b) => { b.disabled = true; });
  return () => list.forEach((b) => { b.disabled = false; });
}

function decide(button, word, refused) {
  const card = button.closest('.card');
  if (!card || card.classList.contains('stamped')) return;
  const unstamp = stampOn(card, word, refused);
  const unlock = lock($$('button', card));
  bump('kredit-approval.html', -1);
  const name = (($('h3', card) || {}).textContent || 'Pengajuan').split(',')[0].trim();
  toast(`${name}: ${word.toLowerCase()}`, () => { unstamp(); unlock(); bump('kredit-approval.html', 1); });
}

function pay(button) {
  const receipt = $('.receipt');
  if (!receipt || receipt.classList.contains('stamped')) return;
  const unstamp = stampOn(receipt, 'Diterima');
  const unlock = lock([button]);
  const bar = $('.kredit-row.selected .progress > div') || $('.kredit-row .progress > div');
  const before = bar && bar.style.width;
  if (bar) {
    bar.style.width = `${Math.min(parseFloat(before) + 100 / 6, 100)}%`;
    bar.classList.remove('grow-x');
    void bar.offsetWidth;
    bar.classList.add('grow-x');
  }
  receipt.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
  toast('Cicilan diterima, kuitansi dibuat', () => { unstamp(); unlock(); if (bar) bar.style.width = before; });
}

function broadcast(button) {
  if (button.disabled) return;
  const total = Number((button.textContent.match(/\d+/) || [22])[0]);
  const box = el('div', { class: 'sending' });
  const fill = el('div', { class: 'fill' });
  const note = el('p', { role: 'status' });
  const track = el('div', { class: 'track' });
  track.append(fill);
  box.append(track, note);
  button.after(box);
  const unlock = lock([button]);
  const start = performance.now();
  let stopped = false;
  const step = (now) => {
    if (stopped) return;
    const p = still ? 1 : Math.min((now - start) / 2600, 1);
    fill.style.transform = `scaleX(${p})`;
    note.textContent = `${Math.round(p * total)} dari ${total} pesan (simulasi, tidak ada yang dikirim)`;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  toast('Broadcast simulasi berjalan', () => { stopped = true; box.remove(); unlock(); });
}

function submitDraft(button) {
  const card = button.closest('.step-content');
  if (!card || card.classList.contains('stamped')) return;
  const unstamp = stampOn(card, 'Diajukan');
  const unlock = lock([button]);
  bump('kredit-approval.html', 1);
  toast('Pengajuan masuk antrean approval', () => { unstamp(); unlock(); bump('kredit-approval.html', -1); });
}

function pick(selector, active, scope) {
  document.addEventListener('click', (e) => {
    const node = e.target.closest(selector);
    if (!node) return;
    $$(selector, node.closest(scope) || document).forEach((n) => n.classList.remove(active));
    node.classList.add(active);
  });
}

function actions() {
  pick('.seg button', 'active', '.seg');
  pick('.pay-opt', 'active', '.pay-method');
  pick('.tpl-card', 'active', '.tpl-grid');
  pick('.kredit-row', 'selected', '.card, .content');
  document.addEventListener('click', (e) => {
    const chip = e.target.closest('.seg-chip');
    if (chip) {
      chip.classList.toggle('active');
      const total = $$('.seg-chip.active .ct').reduce((sum, c) => sum + Number(c.textContent), 0);
      toast(`${total} penerima terpilih`);
      return;
    }
    const link = e.target.closest('a[href="#"]');
    const button = e.target.closest('button, .chip');
    if (!link && !button) return;
    if (link) e.preventDefault();
    if (button && (button.getAttribute('onclick') || button.closest('.seg, .toast, form'))) return;
    if (button && button.matches('[data-tab], .ukb-tab')) return;
    const label = (button || link).textContent.trim();
    if (button && page === 'kredit-approval' && /^setujui/i.test(label)) return decide(button, 'Disetujui');
    if (button && page === 'kredit-approval' && /^tolak/i.test(label)) return decide(button, 'Ditolak', true);
    if (button && page === 'kredit-bayar' && /^konfirmasi/i.test(label)) return pay(button);
    if (button && button.classList.contains('send-cta')) return broadcast(button);
    if (button && page === 'kredit-ajukan' && /^ajukan/i.test(label)) return submitDraft(button);
    toast('Di demo ini tombol ini belum diaktifkan');
  });
  if (page === 'login') {
    $$('form').forEach((form) => form.addEventListener('submit', (e) => { e.preventDefault(); location.href = 'dashboard.html'; }));
  }
}

function search() {
  const input = $('.topbar .search');
  const tables = $$('.content table');
  if (!input) return;
  input.setAttribute('aria-label', 'Cari di tabel halaman ini');
  input.placeholder = 'Cari';
  input.addEventListener('input', () => {
    const needle = input.value.trim().toLowerCase();
    tables.forEach((table) => {
      const body = table.tBodies[0];
      if (!body) return;
      const rows = Array.from(body.rows).filter((r) => !r.classList.contains('tbl-empty'));
      rows.forEach((r) => { r.classList.toggle('off-search', needle !== '' && !r.textContent.toLowerCase().includes(needle)); });
      let empty = body.querySelector('.tbl-empty');
      if (!empty) {
        empty = el('tr', { class: 'tbl-empty' });
        empty.append(el('td', { colspan: table.rows[0].cells.length }));
        body.append(empty);
      }
      empty.cells[0].textContent = 'Tidak ada yang cocok dengan pencarian ini.';
      empty.hidden = rows.some((r) => !r.matches('.off-search, .off-filter'));
    });
  });
}

function note() {
  const bar = $('.topbar-right');
  if (bar) bar.prepend(el('span', { class: 'demo-note' }, 'Demo, data karangan'));
}

note();
placeItems();
placeScenes();
enter();
actions();
search();
window.addEventListener('resize', () => { scenes.forEach((s) => { s.painted = false; }); wake(); });
})();
