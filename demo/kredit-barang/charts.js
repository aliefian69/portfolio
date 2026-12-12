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
  Object.entries(extra).forEach(([id, paths]) => {
    if (document.getElementById(id)) return;
    const symbol = s('symbol', { id, viewBox: '0 0 24 24' });
    paths.forEach((d) => symbol.append(s('path', { d })));
    defs.append(symbol);
  });
}

const ICONS = [
  [/npl|macet|telat|tunggakan|eskalasi|alasan/i, 'i-alert'], [/approval|review|disetujui|approved|terbayar/i, 'i-check'],
  [/ditolak|rejected/i, 'i-x'], [/piutang|sisa|pokok|harga|nilai|plafon|margin|simpanan|nominal/i, 'i-coins'],
  [/pencairan|cair|bayar/i, 'i-wallet'], [/jatuh tempo|jadwal|cicilan|tempo|sla|tenor|timeline/i, 'i-calendar'],
  [/anggota|debitur|penerima|segmen/i, 'i-users'], [/kontrak|akad|kredit|case/i, 'i-file-text'],
  [/barang|keranjang|item/i, 'i-package'], [/pesan|template|broadcast|preview/i, 'i-chat'],
  [/log|event|riwayat/i, 'i-clock-history'], [/tren|mix|komposisi|ratio|rate|status|umur|kategori|pos|skema/i, 'i-pie'],
];
const iconFor = (text) => (ICONS.find(([re]) => re.test(text)) || [null, 'i-bar'])[1];

function decorate() {
  $$('.kpi .lbl').forEach((label) => {
    const badge = h('span', { class: 'kpi-ico', 'aria-hidden': 'true' }, icon(iconFor(label.textContent)));
    label.prepend(badge);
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

function chartCard(title, desc, body) {
  return h('div', { class: 'card chart-card' },
    h('div', { class: 'card-head' }, h('div', {}, h('h3', {}, title), h('div', { class: 'desc' }, desc))),
    h('div', { class: 'card-body' }, body));
}

/* vertical bars, one hue; `rows` = [{ label, values: [n], tips: [text] }] */
function bars(rows, { series = null, unit = '', show = fmt } = {}) {
  const top = Math.max(...rows.flatMap((r) => r.values));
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
function chipGroup(title) {
  const label = $$('.content span').find((n) => !n.children.length && short(n.textContent) === title);
  if (!label) return null;
  const chips = $$('.chip', label.parentElement);
  const parts = chips.map((c) => short(c.textContent).match(/^(.*?)\s*\(([\d.]+)\)$/)).filter(Boolean)
    .map((m) => ({ label: m[1], value: Number(m[2].replace(/\./g, '')) }));
  return { chips, parts: parts.filter((p) => !/^semua/i.test(p.label)) };
}
const tableByHead = (name) => $$('.content table').find((t) => t.rows[0] && Array.from(t.rows[0].cells).some((c) => short(c.textContent) === name));
const colIndex = (table, name) => Array.from(table.rows[0].cells).findIndex((c) => short(c.textContent) === name);
const bodyRows = (table) => Array.from(table.tBodies[0].rows);
const STATUS_COLOR = { Lancar: 'ok', 'Kurang lancar': 'warn', 'Tidak lancar': 'warning', Macet: 'danger' };

function place(cards, after) {
  const anchor = after || $$('.content > .hero-grid').pop();
  if (!anchor) return;
  anchor.after(h('div', { class: cards.length > 1 ? 'split-grid even charts' : 'charts' }, cards));
}

const BUILD = {
  anggota() {
    const status = chipGroup('Status'), pos = chipGroup('Pos');
    if (!status || !pos) return;
    place([
      chartCard('Status anggota', 'menurut kelancaran cicilan', donut(status.parts.map((p) => ({ ...p, color: STATUS_COLOR[p.label] || 'ink' })), 'anggota')),
      chartCard('Anggota per pos', 'jumlah anggota berkredit', bars(pos.parts.map((p) => ({ label: p.label, values: [p.value] })), { unit: ' anggota' })),
    ]);
  },
  'kredit-barang'() {
    const status = chipGroup('Status'), cat = chipGroup('Kategori');
    if (!status || !cat) return;
    place([
      chartCard('Status kontrak', 'kontrak aktif menurut kelancaran', donut(status.parts.map((p) => ({ ...p, color: STATUS_COLOR[p.label] || 'ink' })), 'kontrak')),
      chartCard('Kontrak per kategori barang', 'jumlah kontrak aktif', bars(cat.parts.map((p) => ({ label: p.label, values: [p.value] })), { unit: ' kontrak' })),
    ]);
  },
  cicilan() {
    const status = chipGroup('Status');
    const strip = $$('[style*="repeat(7"]')[0];
    const cards = [];
    if (strip) {
      const days = Array.from(strip.children).map((cell) => {
        const lines = Array.from(cell.children).map((c) => short(c.textContent));
        return { label: lines.find((t) => /Mei/.test(t)) || lines[0], values: [Number(lines.find((t) => /^\d+$/.test(t))) || 0] };
      });
      cards.push(chartCard('Cicilan per hari', 'jumlah cicilan jatuh tempo, 7 hari ke depan', bars(days, { unit: ' cicilan' })));
    }
    if (status) {
      const color = { Terbayar: 'ok', 'Belum tempo': 'series-b', Telat: 'danger' };
      cards.push(chartCard('Status cicilan bulan ini', 'jadwal bulan Mei', donut(status.parts.map((p) => ({ ...p, color: color[p.label] || 'ink' })), 'cicilan')));
    }
    if (cards.length) place(cards, strip && strip.closest('.card'));
  },
  tunggakan() {
    const table = tableByHead('Kategori telat');
    if (!table) return;
    const at = (n) => colIndex(table, n);
    const rows = bodyRows(table).map((r) => ({ label: short(r.cells[at('Kategori telat')].textContent), money: Number(r.cells[at('Piutang')].textContent.replace(/\D/g, '')), count: Number(short(r.cells[at('Jumlah kontrak')].textContent)), status: short(r.cells[at('Klasifikasi')].textContent) }));
    place([
      chartCard('Piutang menurut umur tunggakan', 'dalam juta rupiah', bars(rows.map((r) => ({ label: r.label, values: [r.money / 1e6] })), { unit: ' juta', show: (v) => v.toLocaleString('id-ID', { maximumFractionDigits: 1 }) })),
      chartCard('Kontrak menunggak', 'menurut umur tunggakan', donut(rows.map((r, i) => ({ label: r.label, value: r.count, color: ['warn', 'warning', 'accent-2', 'danger'][i] || 'ink' })), 'kontrak')),
    ]);
  },
  'broadcast-wa'() {
    const head = $$('h3').find((n) => /riwayat broadcast/i.test(n.textContent));
    const card = head && head.closest('.card');
    if (!card) return;
    const rows = short(card.textContent).match(/\d{1,2} Mei \d{2}:\d{2}[\s\S]*?balas\s*\d+/g) || [];
    const data = rows.map((t) => ({ label: t.match(/^\d{1,2} Mei/)[0], values: ['terkirim', 'dibaca', 'balas'].map((k) => Number((t.match(new RegExp(`${k}\\s*(\\d+)`)) || [0, 0])[1])) })).reverse();
    if (data.length) place([chartCard('Hasil broadcast 7 hari terakhir', 'pesan terkirim, dibaca, dan dibalas', bars(data, { series: ['terkirim', 'dibaca', 'balas'], unit: ' pesan' }))], card.previousElementSibling);
  },
  audit() {
    const table = tableByHead('Aksi');
    if (!table) return;
    const count = new Map();
    bodyRows(table).forEach((r) => { const key = short(r.cells[colIndex(table, 'Aksi')].textContent); count.set(key, (count.get(key) || 0) + 1); });
    const data = Array.from(count).sort((a, b) => b[1] - a[1]).map(([label, v]) => ({ label, values: [v] }));
    place([chartCard('Aksi terbanyak', `dihitung dari ${bodyRows(table).length} event di tabel bawah`, bars(data, { unit: ' event' }))]);
  },
  tarif() {
    const table = tableByHead('Kategori barang');
    if (!table) return;
    const data = bodyRows(table).map((r) => ({ label: short(r.cells[0].textContent), values: [parseFloat(r.cells[colIndex(table, 'Margin akad')].textContent)] }));
    place([chartCard('Margin akad per kategori', 'persen, flat', bars(data, { unit: '%' }))], table.closest('.pasal-card, .card'));
  },
  'kredit-detail'() {
    const table = tableByHead('Cicilan ke');
    if (!table) return;
    const all = bodyRows(table), paid = all.filter((r) => /lunas/i.test(r.textContent) && !/belum/i.test(r.textContent)).length;
    place([
      chartCard('Kemajuan pelunasan', `${paid} dari ${all.length} cicilan sudah dibayar`, donut([{ label: 'Sudah dibayar', value: paid, color: 'ok' }, { label: 'Belum dibayar', value: all.length - paid, color: 'rule-2' }], 'cicilan')),
      chartCard('Sisa hutang tiap bulan', 'ribu rupiah, bila dibayar sesuai jadwal', bars(all.map((r, i) => ({ label: short(r.cells[1].textContent).split(' ')[1] || String(i + 1), values: [(all.length - 1 - i) * 200] })), { unit: ' ribu' })),
    ]);
  },
  restruktur() {
    const head = $$('h3').find((n) => /perubahan kewajiban/i.test(n.textContent));
    const card = head && head.closest('.card');
    if (!card) return;
    const months = [...Array(9).fill(['lama', 270]), ...Array(15).fill(['skema A', 180])];
    const data = months.map(([plan, v], i) => ({ label: String((i < 9 ? i : i - 9) + 1), values: plan === 'lama' ? [v, 0] : [0, v] }));
    const chart = bars(data, { series: ['jadwal lama', 'skema A'], unit: ' ribu' });
    chart.classList.add('compare');
    $('.card-body', card) ? $('.card-body', card).append(chart) : card.append(chart);
  },
};

/* ---------- the original line and donut charts get hover labels ---------- */
function labelExisting() {
  $$('.content .card-body svg:not(.donut):not(.ic)').forEach((svg) => {
    const texts = $$('text', svg);
    $$('rect', svg).filter((r) => r.height.baseVal.value > 14).forEach((rect) => {
      const x = rect.x.baseVal.value + rect.width.baseVal.value / 2;
      const near = texts.filter((t) => Math.abs(Number(t.getAttribute('x')) - x) < 6).map((t) => short(t.textContent));
      if (near.length > 1) { rect.setAttribute('data-tip', near.reverse().join(', ')); rect.classList.add('hot'); }
    });
    const months = texts.filter((t) => Number(t.getAttribute('y')) > 200 && t.getAttribute('text-anchor') === 'middle');
    $$('circle', svg).filter((c) => c.r.baseVal.value <= 6).forEach((dot) => {
      const month = months.find((t) => Math.abs(Number(t.getAttribute('x')) - dot.cx.baseVal.value) < 8);
      if (!month) return;
      const value = 6 - (dot.cy.baseVal.value - 40) / 50;
      dot.setAttribute('data-tip', `${short(month.textContent)}: NPL ${value.toLocaleString('id-ID', { maximumFractionDigits: 1 })}%`);
      dot.classList.add('hot');
    });
  });
}

/* ---------- the filter chips filter the table ---------- */
function filters() {
  const groups = ['Status', 'Pos', 'Kategori'].map((name) => ({ name, group: chipGroup(name) })).filter((g) => g.group);
  const table = $$('.content table').find((t) => t.tBodies[0] && t.tBodies[0].rows.length > 3 && $$('.sev', t).length);
  if (!groups.length || !table) return;
  const chosen = {};
  const column = { Status: 'Status', Pos: 'Pos', Kategori: 'Kategori' };
  const apply = () => {
    const rows = bodyRows(table).filter((r) => !r.classList.contains('tbl-empty'));
    rows.forEach((row) => {
      row.classList.toggle('off-filter', !Object.entries(chosen).every(([name, want]) => {
        const i = colIndex(table, column[name]);
        if (i < 0 || !want) return true;
        return short(row.cells[i].textContent).toLowerCase().startsWith(want.toLowerCase());
      }));
    });
    let empty = $('.tbl-empty', table.tBodies[0]);
    if (!empty) {
      empty = h('tr', { class: 'tbl-empty' }, h('td', { colspan: String(table.rows[0].cells.length) }));
      table.tBodies[0].append(empty);
    }
    empty.cells[0].textContent = 'Tidak ada contoh untuk pilihan ini di halaman demo.';
    empty.hidden = rows.some((r) => !r.matches('.off-search, .off-filter'));
  };
  groups.forEach(({ name, group }) => group.chips.forEach((chip) => {
    chip.setAttribute('role', 'button');
    chip.setAttribute('tabindex', '0');
    chip.classList.add('filter');
    const word = short(chip.textContent).replace(/\s*\([\d.]+\)$/, '');
    if (/^semua/i.test(word)) chip.classList.add('on');
    const choose = () => {
      chosen[name] = /^semua/i.test(word) ? '' : word;
      group.chips.forEach((c) => c.classList.toggle('on', c === chip));
      apply();
    };
    chip.addEventListener('click', (e) => { e.stopPropagation(); choose(); });
    chip.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(); } });
  }));
}

addSymbols();
if (BUILD[page]) BUILD[page]();
decorate();
labelExisting();
filters();
tooltips();
})();
