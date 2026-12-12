/* Motion and demo behaviour for the savings-and-loans pages (scenes in koin.js). */
(function () {
'use strict';
const { Iso, C30 } = window.ISO;
const { growth, composition, visit, PURPOSE } = window.KOIN;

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
function fit(iso, [x0, x1, y0, y1, z0, z1], pad = 2) {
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

function scene(box, draw, style, loop = true) {
  const canvas = el('canvas', { 'aria-hidden': 'true', class: 'scene', style });
  scenes.set(canvas, { born: null, painted: false, loop, draw: (iso, age) => { fit(iso, box); draw(iso, age); } });
  watcher.observe(canvas);
  return canvas;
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
    const moving = !still && (s.loop || age < 2.4);
    if (moving || !s.painted) paint(canvas, (iso) => s.draw(iso, age));
    s.painted = true;
    busy = busy || moving;
  });
  ticking = busy;
  if (busy) requestAnimationFrame(tick);
}

/* ---------- where the scenes go ---------- */
function banner(canvas, buttons, note) {
  const card = el('div', { class: 'card quick' });
  const actions = el('div', { class: 'quick-actions' });
  buttons.forEach(([label, href, primary]) => actions.append(el('a', { class: `btn${primary ? ' btn-primary' : ''}`, href }, label)));
  card.append(canvas);
  if (note) card.append(note);
  card.append(actions);
  const figures = $$('.content > .hero-grid').pop();
  if (figures) figures.after(card);
}

const GROWTH = [[-5, 6.4, -2.6, 1.6, 0, 4], growth];

function placeScenes() {
  if (page === 'dashboard') {
    const waiting = (($('.nav-item[href="approval.html"] .badge') || {}).textContent || '').trim();
    banner(scene(GROWTH[0], GROWTH[1], 'width:300px;height:130px'), [
      ['Catat setoran', 'simpanan.html', true], ['Ajukan pinjaman', 'pinjaman-ajukan.html'],
      [`Review approval (${waiting})`, 'approval.html'],
    ]);
  }
  if (page === 'simpanan') {
    const rows = $$('.donut ~ *, .card-body li, .card-body > div > div');
    const amount = (name) => {
      const row = rows.find((r) => r.textContent.trim().startsWith(name));
      const m = row && row.textContent.match(/(\d+)\s*%/);
      return m ? Number(m[1]) : 0;
    };
    const shares = ['Pokok', 'Wajib', 'Sukarela'].map(amount);
    const real = shares.every(Boolean) ? shares : [6, 28, 66];
    const keys = el('div', { class: 'quick-keys' });
    ['Pokok', 'Wajib', 'Sukarela'].forEach((name, i) => {
      const item = el('span', {}, `${name} ${real[i]}%`);
      item.prepend(el('i', { class: `coin-key k${i}` }));
      keys.append(item);
    });
    banner(scene([-2.9, 2.9, -0.7, 0.7, 0, 3.2], (iso, t) => composition(iso, t, real), 'width:210px;height:130px', false), [], keys);
  }
  if (page === 'collector') {
    banner(scene([-6, 7, -2.4, 2, 0, 3.6], visit, 'width:320px;height:130px'), [['Broadcast WA', 'broadcast-wa.html', true], ['Lihat cicilan', 'cicilan.html']]);
  }
  const hero = $('.login-brand-side .brand-body');
  if (hero) hero.append(scene(GROWTH[0], GROWTH[1], 'width:100%;max-width:460px;height:230px;margin-top:20px;display:block'));
  if (page === 'pinjaman-ajukan') {
    $$('.radio-card').forEach((card) => {
      const name = (($('.rc-name', card) || {}).textContent || '').trim().toLowerCase();
      if (!PURPOSE[name]) return;
      card.append(scene([-1.4, 1.4, -1.1, 1.1, 0, 2.6], PURPOSE[name], 'width:66px;height:62px', true));
      card.classList.add('with-scene');
    });
  }
  const app = page === 'portal-anggota' && $('.member-app .top-row');
  if (app) app.after(scene(GROWTH[0], GROWTH[1], 'width:100%;height:104px;display:block;margin:6px 0'));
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
  $$('.content > *, .login-form > *').forEach((node, i) => {
    node.classList.add('enter');
    node.style.setProperty('--d', `${Math.min(i, 8) * 55}ms`);
    node.addEventListener('animationend', (e) => { if (e.target === node) node.classList.remove('enter'); });
  });
  $$('.kpi .val').forEach((node, i) => countUp(node, i * 60));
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
      if (rect.height.baseVal.value <= 14) return;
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
  toastTimer = setTimeout(() => box.remove(), undo ? 7000 : 3200);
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

function decide(button, word, refused) {
  const card = button.closest('.card');
  if (!card || card.classList.contains('stamped')) return;
  const unstamp = stampOn(card, word, refused);
  const buttons = $$('button', card).filter((b) => !b.disabled);
  buttons.forEach((b) => { b.disabled = true; });
  bump('approval.html', -1);
  const who = (button.closest('.card').textContent.match(/KOP-\d{4}-\d{4}/) || ['Pengajuan'])[0];
  toast(`${who}: ${word.toLowerCase()}`, () => { unstamp(); buttons.forEach((b) => { b.disabled = false; }); bump('approval.html', 1); });
}

function record(button, word, message) {
  const card = $$('.content > *').find((node) => !node.matches('.page-head'));
  if (!card || card.classList.contains('stamped')) return;
  const unstamp = stampOn(card, word);
  button.disabled = true;
  toast(message, () => { unstamp(); button.disabled = false; });
}

function actions() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href="#"]');
    const button = e.target.closest('button, .chip');
    if (!link && !button) return;
    if (link) e.preventDefault();
    if (link && link.matches('[data-tab]')) return;
    if (button && (button.getAttribute('onclick') || button.closest('.seg, .toast, form, .view-toggle, .stepper'))) return;
    if (button && button.matches('[data-tab], .ukb-tab, .tab, .seg-chip')) return;
    const label = (button || link).textContent.trim();
    if (button && page === 'approval' && /^setujui/i.test(label)) return decide(button, 'Disetujui');
    if (button && page === 'approval' && /^tolak/i.test(label)) return decide(button, 'Ditolak', true);
    if (button && page === 'pinjaman-detail' && /^catat/i.test(label)) return record(button, 'Dibayar', 'Pembayaran dicatat (simulasi)');
    if (button && page === 'simpanan' && /^catat setoran/i.test(label)) return record(button, 'Tercatat', 'Setoran dicatat (simulasi)');
    toast('Di demo ini tombol ini belum diaktifkan');
  });
  document.addEventListener('click', (e) => {
    const seg = e.target.closest('.seg button');
    if (!seg) return;
    $$('button', seg.closest('.seg')).forEach((b) => b.classList.toggle('active', b === seg));
  });
  /* the wizard page reports with alert(); show the same words in the page instead */
  window.alert = (message) => {
    toast(String(message));
    const step = /berhasil/i.test(message) && $('.step-content.active');
    if (step && !step.classList.contains('stamped')) { stampOn(step, 'Diajukan'); bump('approval.html', 1); }
  };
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
placeScenes();
enter();
actions();
search();
window.addEventListener('resize', () => { scenes.forEach((s) => { s.painted = false; }); wake(); });
})();
