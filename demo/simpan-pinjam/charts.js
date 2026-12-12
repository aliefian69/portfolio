/* Charts, icons and table filters. Every figure is read from what the page already shows; nothing new is invented. */
(function () {
'use strict';
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const page = document.body.dataset.page;
const NS = 'http://www.w3.org/2000/svg';

function h(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  children.flat().forEach((c) => node.append(c));
  return node;
}
function s(tag, attrs = {}) {
  const node = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}
const icon = (id, cls = 'ic') => {
  const svg = s('svg', { class: cls, 'aria-hidden': 'true' });
  svg.append(s('use', { href: `#${id}` }));
  return svg;
};

/* ---------- icons the original set did not have ---------- */
function addSymbols() {
  const defs = $('symbol') && $('symbol').parentNode;
  if (!defs) return;
  const extra = {
    'i-arrow-left': ['M19 12H5', 'M12 19l-7-7 7-7'],
    'i-cash': ['M2 6h20v12H2z', 'M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z', 'M5.5 12h.01', 'M18.5 12h.01'],
    'i-file': ['M14 3H6v18h12V7z', 'M14 3v4h4'],
    'i-info': ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M12 11v5', 'M12 8h.01'],
    'i-refresh': ['M20 11A8 8 0 0 0 6 6L3 9', 'M3 4v5h5', 'M4 13a8 8 0 0 0 14 5l3-3', 'M21 20v-5h-5'],
  };
  $$('use').map((u) => (u.getAttribute('href') || '').slice(1)).forEach((id) => {
    if (id && !document.getElementById(id) && !extra[id]) extra[id] = extra['i-info'];
  });
  Object.entries(extra).forEach(([id, paths]) => {
    if (document.getElementById(id)) return;
    const symbol = s('symbol', { id, viewBox: '0 0 24 24' });
    paths.forEach((d) => symbol.append(s('path', { d })));
    defs.append(symbol);
  });
}

const ICONS = [
  [/npl|macet|telat|tunggakan|overdue|anomaly|kritis|severity|lewat/i, 'i-alert'], [/approval|review|disetujui|approved|compliance|berhasil|terbayar|on-time|rate/i, 'i-check'],
  [/ditolak|rejected/i, 'i-x'], [/simpanan|piutang|sisa|pokok|harga|nilai|plafon|nominal|sukarela|target/i, 'i-coins'],
  [/pencairan|cair|bayar|setoran|tarik|tertagih/i, 'i-wallet'], [/jatuh tempo|jadwal|cicilan|tempo|sla|tenor|timeline|hari/i, 'i-calendar'],
  [/anggota|actor|kolektor|penerima|segmen|aktif/i, 'i-users'], [/kontrak|akad|pinjaman|case|kredit|detail/i, 'i-file-text'],
  [/pesan|broadcast|preview|template|read/i, 'i-chat'], [/log|event|riwayat|kunjungan|aktivitas/i, 'i-clock-history'],
  [/tren|komposisi|status|umur|kategori|pos|skema|growth|pertumbuhan/i, 'i-pie'],
];
const iconFor = (text) => (ICONS.find(([re]) => re.test(text)) || [null, 'i-bar'])[1];

function decorate() {
  $$('.kpi .lbl').forEach((label) => {
    label.prepend(h('span', { class: 'kpi-ico', 'aria-hidden': 'true' }, icon(iconFor(label.textContent))));
  });
  $$('.card-head h3').forEach((title) => {
    if (title.querySelector('svg')) return;
    title.prepend(icon(iconFor(title.textContent), 'ic head-ico'));
  });
  const nav = $('.nav-item[href="cicilan.html"] use');
  if (nav) nav.setAttribute('href', '#i-calendar');
}

/* ---------- tooltip ---------- */
const tip = h('div', { class: 'tip', role: 'tooltip', hidden: '' });
function tooltips() {
  document.body.append(tip);
  document.addEventListener('pointermove', (e) => {
    const node = e.target.closest ? e.target.closest('[data-tip]') : null;
    tip.hidden = !node;
    if (!node) return;
    tip.textContent = node.getAttribute('data-tip');
    const x = Math.min(e.clientX + 14, window.innerWidth - tip.offsetWidth - 8);
    tip.style.transform = `translate(${x}px, ${e.clientY - 38}px)`;
  });
}

/* ---------- chart pieces ---------- */
const fmt = (n) => n.toLocaleString('id-ID');
const short = (text) => text.replace(/\s+/g, ' ').trim();
const number = (text) => Number((String(text).match(/\d{1,3}(?:\.\d{3})+|\d+(?:,\d+)?/) || ['0'])[0].replace(/\./g, '').replace(',', '.'));

function chartCard(title, desc, body) {
  return h('div', { class: 'card chart-card' },
    h('div', { class: 'card-head' }, h('div', {}, h('h3', {}, title), h('div', { class: 'desc' }, desc))),
    h('div', { class: 'card-body' }, body));
}

/* vertical bars, one hue; `rows` = [{ label, values: [n] }] */
function bars(rows, { series = null, unit = '', show = fmt } = {}) {
  const top = Math.max(...rows.flatMap((r) => r.values), 1);
  let n = 0;
  const plot = h('div', { class: 'bars' }, rows.map((row) => h('div', { class: 'bar-col' },
    h('div', { class: 'bar-set' }, row.values.map((v, i) => {
      const bar = h('div', { class: `bar s${i}`, style: `height:${Math.max((v / top) * 100, 2)}%;--d:${Math.min(n++ * 45, 600)}ms`, 'data-tip': `${row.label}${series ? `, ${series[i]}` : ''}: ${show(v)}${unit}`, tabindex: '0' });
      bar.append(h('span', { class: 'bar-val' }, show(v)));
      return bar;
    })),
    h('div', { class: 'bar-lbl' }, row.label))));
  const wrap = h('div', {}, plot);
  if (series) wrap.append(h('div', { class: 'keys' }, series.map((name, i) => h('span', {}, h('i', { class: `key s${i}` }), name))));
  return wrap;
}

/* donut; `parts` = [{ label, value, color }] */
function donut(parts, caption) {
  const total = parts.reduce((a, p) => a + p.value, 0);
  const R = 52, C = 2 * Math.PI * R;
  const svg = s('svg', { viewBox: '0 0 140 140', class: 'donut', role: 'img', 'aria-label': `${caption}: ${parts.map((p) => `${p.label} ${p.value}`).join(', ')}` });
  const value = s('text', { x: 70, y: 70, 'text-anchor': 'middle', class: 'donut-value' });
  const name = s('text', { x: 70, y: 88, 'text-anchor': 'middle', class: 'donut-name' });
  const reset = () => { value.textContent = fmt(total); name.textContent = caption; };
  let start = 0;
  parts.forEach((p, i) => {
    const len = (p.value / total) * C;
    const arc = s('circle', { cx: 70, cy: 70, r: R, class: 'arc', transform: `rotate(${-90 + (start / total) * 360} 70 70)`, 'data-tip': `${p.label}: ${fmt(p.value)} (${Math.round((p.value / total) * 100)}%)` });
    arc.style.stroke = `var(--color-${p.color})`;
    arc.style.setProperty('--len', `${Math.max(len - 2, 1)}`);
    arc.style.setProperty('--rest', `${C}`);
    arc.style.setProperty('--d', `${i * 120}ms`);
    arc.addEventListener('pointerenter', () => { value.textContent = fmt(p.value); name.textContent = p.label; });
    arc.addEventListener('pointerleave', reset);
    svg.append(arc);
    start += p.value;
  });
  reset();
  svg.append(value, name);
  const legend = h('ul', { class: 'legend' }, parts.map((p) => h('li', {},
    h('i', { class: 'key', style: `background:var(--color-${p.color})` }), h('span', {}, p.label), h('b', {}, fmt(p.value)), h('em', {}, `${Math.round((p.value / total) * 100)}%`))));
  return h('div', { class: 'donut-wrap' }, svg, legend);
}

/* ---------- reading figures from the page ---------- */
/* a row of chips that starts with a small label, e.g. "Status  Semua 1.247  Lancar 1.124" */
function chipGroup(title) {
  const label = $$('.content span, .content div').find((n) => !n.children.length && short(n.textContent).replace(/:$/, '') === title);
  if (!label) return null;
  const chips = $$('.chip, .pill', label.parentElement);
  if (!chips.length) return null;
  const parts = chips.map((c) => short(c.textContent).match(/^(.*?)\s*\(?(\d{1,3}(?:\.\d{3})*)\)?$/)).filter(Boolean)
    .map((m) => ({ label: m[1], value: number(m[2]) })).filter((p) => !/^semua/i.test(p.label) && p.label);
  return { chips, parts };
}
const tableByHead = (name) => $$('.content table').find((t) => t.rows[0] && Array.from(t.rows[0].cells).some((c) => short(c.textContent) === name));
const colIndex = (table, name) => Array.from(table.rows[0].cells).findIndex((c) => short(c.textContent) === name);
const bodyRows = (table) => Array.from(table.tBodies[0].rows).filter((r) => !r.classList.contains('tbl-empty') && !$('td[colspan]', r));
const cellText = (table, row, name) => {
  const cell = row.cells[colIndex(table, name)];
  if (!cell) return '';
  const main = cell.querySelector('.pname, strong');
  return short((main || cell).textContent);
};
const tally = (list) => Array.from(list.reduce((map, key) => map.set(key, (map.get(key) || 0) + 1), new Map())).sort((a, b) => b[1] - a[1]);
const STATUS_COLOR = { Lancar: 'ok', 'Kurang lancar': 'warn', 'Tidak lancar': 'warning', Macet: 'danger' };
const WHEEL = ['accent-2', 'warn', 'series-b', 'ok', 'board', 'warning', 'muted-2'];
const nice = (text) => text.toLowerCase().replace(/^\W*/, '').replace(/^./, (c) => c.toUpperCase());

function place(cards, after) {
  const anchor = after || $$('.content > .quick').pop() || $$('.content > .hero-grid').pop();
  if (!anchor || !cards.length) return;
  anchor.after(h('div', { class: cards.length > 1 ? 'split-grid even charts' : 'charts' }, cards));
}

const BUILD = {
  anggota() {
    const table = tableByHead('Total Simpanan') || tableByHead('Total simpanan');
    if (!table) return;
    const head = Array.from(table.rows[0].cells).map((c) => short(c.textContent));
    const money = head.find((t) => /simpanan/i.test(t)), status = head.find((t) => /^status$/i.test(t));
    const rows = bodyRows(table);
    const states = tally(rows.map((r) => nice(cellText(table, r, status))));
    const best = rows.map((r) => ({ label: cellText(table, r, head.find((t) => /^nama$/i.test(t))).split(' ')[0], values: [number(cellText(table, r, money)) / 1e6] }))
      .sort((a, b) => b.values[0] - a.values[0]).slice(0, 8);
    place([
      chartCard('Status anggota', 'dari baris yang tampil', donut(states.map(([label, value]) => ({ label, value, color: STATUS_COLOR[label] || 'ink' })), 'anggota')),
      chartCard('Simpanan terbesar', 'juta rupiah', bars(best, { unit: ' juta', show: (v) => v.toLocaleString('id-ID', { maximumFractionDigits: 1 }) })),
    ]);
  },
  pinjaman() {
    const status = chipGroup('Status'), pos = chipGroup('Pos pelayanan');
    if (!status || !pos) return;
    place([
      chartCard('Status kontrak', 'kontrak aktif menurut kelancaran', donut(status.parts.map((p) => ({ ...p, color: STATUS_COLOR[p.label] || 'ink' })), 'kontrak')),
      chartCard('Kontrak per pos', 'jumlah kontrak aktif', bars(pos.parts.map((p) => ({ label: p.label, values: [p.value] })), { unit: ' kontrak' })),
    ]);
  },
  approval() {
    const head = $$('strong').find((n) => /breakdown by pos/i.test(n.textContent));
    const card = head && head.closest('.card');
    if (!card) return;
    const data = $$('span', card).filter((n) => n.children.length === 2).map((n) => ({ label: short(n.children[1].textContent), values: [number(n.children[0].textContent)] }));
    if (data.length) place([chartCard('Antrean per pos', 'pengajuan menunggu', bars(data, { unit: ' pengajuan' }))], card);
  },
  cicilan() {
    const table = tableByHead('Jatuh Tempo') || tableByHead('Jatuh tempo');
    if (!table) return;
    const late = Array.from(table.rows[0].cells).map((c) => short(c.textContent)).find((t) => /telat/i.test(t));
    const rows = bodyRows(table);
    place([
      chartCard('Lama telat', 'hari, per anggota', bars(rows.map((r) => ({ label: cellText(table, r, 'Anggota').split(' ')[0], values: [number(cellText(table, r, late))] })), { unit: ' hari' })),
      chartCard('Status tunggakan', 'jumlah kontrak', donut(tally(rows.map((r) => nice(cellText(table, r, 'Status')))).map(([label, value]) => ({ label, value, color: STATUS_COLOR[label] || 'ink' })), 'kontrak')),
    ]);
  },
  collector() {
    const table = tableByHead('Tertagih');
    if (!table) return;
    const data = bodyRows(table).map((r) => ({ label: cellText(table, r, 'Kolektor').split(' ')[0], values: [number(cellText(table, r, 'Tertagih'))] }));
    place([chartCard('Tertagih hari ini', 'juta rupiah per kolektor', bars(data, { unit: ' juta', show: (v) => v.toLocaleString('id-ID', { maximumFractionDigits: 1 }) }))]);
  },
  audit() {
    const table = tableByHead('Event');
    if (!table) return;
    const data = tally(bodyRows(table).map((r) => nice(cellText(table, r, 'Event')))).slice(0, 9);
    place([chartCard('Event terbanyak', 'dari tabel di bawah', bars(data.map(([label, v]) => ({ label, values: [v] })), { unit: ' event' }))]);
  },
  notifikasi() {
    const parts = $$('.seg button').map((b) => short(b.textContent).match(/^(Approval|System|Mention saya|Critical|Belum dibaca)\s*(\d+)$/)).filter((m) => m && !/belum/i.test(m[1]))
      .map((m, i) => ({ label: m[1], value: Number(m[2]), color: WHEEL[i % WHEEL.length] }));
    if (parts.length) place([chartCard('Jenis notifikasi', 'minggu ini', donut(parts, 'notifikasi'))]);
  },
  tarif() {
    const table = tableByHead('Jenis Pinjaman') || tableByHead('Jenis pinjaman');
    if (!table) return;
    const rate = Array.from(table.rows[0].cells).map((c) => short(c.textContent)).find((t) => /tarif/i.test(t));
    const data = bodyRows(table).map((r) => ({ label: short(r.cells[0].textContent).replace(/\s*\(.*\)/, ''), values: [number(cellText(table, r, rate))] }));
    place([chartCard('Tarif jasa per jenis', 'persen per bulan, flat', bars(data, { unit: '%' }))], table.closest('.pasal-card, .card'));
  },
};

/* ---------- the original charts get hover labels ---------- */
function labelExisting() {
  $$('.content .card-body svg:not(.donut):not(.ic)').forEach((svg) => {
    const texts = $$('text', svg);
    $$('rect', svg).filter((r) => r.height.baseVal.value > 6).forEach((rect) => {
      const x = rect.x.baseVal.value + rect.width.baseVal.value / 2;
      const near = texts.filter((t) => Math.abs(Number(t.getAttribute('x')) - x) < 6).map((t) => short(t.textContent));
      if (near.length > 1) { rect.setAttribute('data-tip', near.reverse().join(', ')); rect.classList.add('hot'); }
    });
  });
}

/* ---------- status chips filter the table ---------- */
function filters() {
  const groups = [['Status', 'Status'], ['Pos pelayanan', 'Pos'], ['Pos', 'Pos']]
    .map(([name, column]) => ({ name, column, group: chipGroup(name) })).filter((g) => g.group);
  const table = $$('.content table').find((t) => t.tBodies[0] && t.tBodies[0].rows.length > 3 && groups.some((g) => colIndex(t, g.column) >= 0));
  if (!groups.length || !table) return;
  const chosen = {};
  const apply = () => {
    const rows = bodyRows(table);
    rows.forEach((row) => {
      row.classList.toggle('off-filter', !Object.entries(chosen).every(([column, want]) => !want || colIndex(table, column) < 0 || nice(cellText(table, row, column)).toLowerCase() === want.toLowerCase()));
    });
    let empty = $('.tbl-empty', table.tBodies[0]);
    if (!empty) {
      empty = h('tr', { class: 'tbl-empty' }, h('td', { colspan: String(table.rows[0].cells.length) }));
      table.tBodies[0].append(empty);
    }
    empty.cells[0].textContent = 'Tidak ada contoh untuk pilihan ini di halaman demo.';
    empty.hidden = rows.some((r) => !r.matches('.off-search, .off-filter'));
  };
  groups.forEach(({ column, group }) => group.chips.forEach((chip) => {
    chip.setAttribute('role', 'button');
    chip.setAttribute('tabindex', '0');
    chip.classList.add('filter');
    chip.removeAttribute('style');
    const word = short(chip.textContent).replace(/\s*\(?[\d.]+\)?$/, '');
    if (/^semua/i.test(word)) chip.classList.add('on');
    const choose = () => {
      chosen[column] = /^semua/i.test(word) ? '' : word;
      group.chips.forEach((c) => c.classList.toggle('on', c === chip));
      apply();
    };
    chip.addEventListener('click', (e) => { e.stopPropagation(); choose(); });
    chip.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(); } });
  }));
}

addSymbols();
/* anim.js adds the banners after this file runs, so charts are placed once the page is complete */
document.addEventListener('DOMContentLoaded', () => { if (BUILD[page]) BUILD[page](); decorate(); labelExisting(); filters(); });
tooltips();
})();
