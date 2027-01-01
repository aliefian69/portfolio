// Interaksi halaman: kartu karya + laci detail, alur animasi, galeri berjalan, jalur, kontak.
// Isi awal halaman ditulis server-side oleh _alat/bangun_seo.mjs (supaya terbaca tanpa JavaScript).
// Wadah yang sudah berisi tidak digambar ulang; kode gambar di bawah hanya cadangan untuk wadah kosong.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  /* data-root = jalur ke akar situs ("" di beranda, "../" di /id/, "../../" di halaman proyek) */
  var ROOT = document.documentElement.getAttribute('data-root') || '';
  var u = function (p) { return ROOT + p; };
  window.LANG = window.LANG || (document.documentElement.lang === 'id' ? 'id' : 'en');
  var fill = function (id, html) { if (!$(id).children.length) $(id).innerHTML = html(); };
  var all = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };
  var isVideo = function (src) { return /\.(mp4|mov|webm)$/i.test(src); };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = function () { return window.LANG || 'en'; };
  var tr = function (entry) { return entry ? entry[lang()] : ''; };
  var i18n = function (key, tag, cls) {
    return '<' + tag + (cls ? ' class="' + cls + '"' : '') + ' data-i18n="' + key + '">' +
      esc(tr(key.split('.').reduce(function (o, k) { return o && o[k]; }, window.COPY))) + '</' + tag + '>';
  };
  var byId = {};
  window.CASES.forEach(function (c) { byId[c.id] = c; });
  var meta = window.CASE_META;
  var times = function (n, fn) { return Array.from({ length: n }, function (_, i) { return fn(i); }).join(''); };

  /* kartu karya */
  fill('cards', function () { return meta.map(function (m) {
    var k = 'c.' + m.id + '.';
    return '<button type="button" class="card reveal" data-case="' + m.id + '" data-area="' + m.area + '">' +
      '<span class="thumb"><img src="' + esc(u(byId[m.id].shot)) + '" alt="" loading="lazy"></span>' +
      i18n('work.' + m.kind, 'span', 'kind ' + m.kind) +
      i18n(k + 'title', 'span', 'title') +
      '<span class="metric">' + i18n(k + 'big', 'b') + i18n(k + 'bigLabel', 'span') + '</span></button>';
  }).join(''); });

  fill('filters', function () { return ['all', 'sales', 'ops', 'finance', 'content'].map(function (f) {
    return '<button type="button" data-filter="' + f + '" aria-pressed="' + (f === 'all') + '" data-i18n="work.' + f + '"></button>';
  }).join(''); });
  /* tiga unggulan sudah tampil besar di atas, jadi tidak diulang di "Semua" */
  var FEATURED = ['trading-bot', 'farm-hp', 'cold-outreach-engine'];
  function applyFilter(f) {
    all('[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.filter === f)); });
    var shown = all('.card').filter(function (c) {
      c.hidden = f === 'all' ? FEATURED.indexOf(c.dataset.case) > -1 : c.dataset.area !== f;
      return !c.hidden;
    });
    /* kartu lebar (dua per baris) dipakai secukupnya supaya baris terakhir tidak bolong */
    var wide = shown.length % 3 === 1 ? 4 : shown.length % 3 === 2 ? 2 : 0;
    all('.card').forEach(function (c) { c.classList.remove('wide'); });
    shown.slice(0, wide).forEach(function (c) { c.classList.add('wide'); });
  }
  applyFilter('all');
  $('filters').addEventListener('click', function (e) {
    var b = e.target.closest('[data-filter]');
    if (!b) return;
    applyFilter(b.dataset.filter);
    all('.card').forEach(function (c) { c.classList.add('in'); });
  });

  /* tiga proyek unggulan */
  fill('feats', function () { return FEATURED.map(function (id) {
    var m = meta.filter(function (x) { return x.id === id; })[0], k = 'c.' + id + '.';
    return '<article class="feat reveal">' +
      '<button type="button" class="feat-shot" data-case="' + id + '" aria-label="' + esc(tr(window.COPY.c[id].title)) + '">' +
      '<img src="' + esc(u(byId[id].shot)) + '" alt="" loading="lazy"></button>' +
      '<div class="feat-text">' + i18n('work.' + m.kind, 'span', 'kind ' + m.kind) + i18n(k + 'title', 'h3') + i18n(k + 'problem', 'p') +
      '<ul class="built">' + times(Math.min(3, m.built), function (i) { return i18n(k + 'b' + i, 'li'); }) + '</ul>' +
      '<ul class="feat-nums">' + times(m.results, function (i) { return '<li>' + i18n(k + 'v' + i, 'b') + i18n(k + 'l' + i, 'span') + '</li>'; }) + '</ul>' +
      i18n(k + 'note', 'p', 'note') +
      '<button type="button" class="btn" data-case="' + id + '">' + i18n('feat.open', 'span') + '</button></div></article>';
  }).join(''); });

  /* laci detail */
  var drawer = $('drawer'), current = 0, timers = [];
  function shot(s) {
    var img = isVideo(s.src) ? s.poster : s.src;
    return '<button type="button" class="shot' + (s.type === 'phone' ? ' tall' : '') + '" data-src="' + esc(u(s.src)) + '"' +
      (s.poster ? ' data-poster="' + esc(u(s.poster)) + '"' : '') + ' data-cap="' + esc(s.caption) + '">' +
      '<span class="frame"><img src="' + esc(u(img)) + '" alt="' + esc(s.caption) + '" loading="lazy">' +
      (isVideo(s.src) ? '<i class="play">▶ ' + esc(s.duration) + '</i>' : '') + '</span>' +
      '<span class="cap">' + esc(s.caption) + '</span></button>';
  }
  function runFlow() {
    timers.forEach(clearTimeout);
    var nodes = all('.flow li', drawer);
    nodes.forEach(function (n) { n.classList.toggle('on', calm); });
    if (calm) return;
    timers = nodes.map(function (n, i) { return setTimeout(function () { n.classList.add('on'); }, 250 + i * 550); });
  }
  function openCase(index) {
    current = (index + meta.length) % meta.length;
    var m = meta[current], c = byId[m.id], k = 'c.' + m.id + '.';
    var shots = [].concat(c.beforeAfter ? [c.beforeAfter.before, c.beforeAfter.after] : [], c.diagram ? [c.diagram] : [], c.shots || []);
    $('drawerBody').innerHTML =
      '<div class="d-top">' + i18n('work.' + m.kind, 'span', 'kind ' + m.kind) +
      '<button type="button" class="btn ghost small" data-step="-1">' + i18n('work.prev', 'span') + '</button>' +
      '<button type="button" class="btn ghost small" data-step="1">' + i18n('work.next', 'span') + '</button>' +
      '<button type="button" class="btn small" data-shut>' + i18n('work.close', 'span') + '</button></div>' +
      '<h3 id="drawerTitle" data-i18n="' + k + 'title">' + esc(tr(window.COPY.c[m.id].title)) + '</h3>' +
      (c.demo ? '<a class="btn live" href="' + esc(u(c.demo)) + '" target="_blank" rel="noopener">' + i18n('work.live', 'span') + '</a>' : '') +
      '<ul class="nums">' + times(m.results, function (i) { return '<li>' + i18n(k + 'v' + i, 'b') + i18n(k + 'l' + i, 'span') + '</li>'; }) + '</ul>' +
      i18n(k + 'note', 'p', 'note') +
      '<div class="run">' + i18n('work.run', 'h4') + '<button type="button" class="btn ghost small" data-replay>' + i18n('work.replay', 'span') + '</button></div>' +
      '<ol class="flow">' + times(m.flow, function (i) { return '<li data-i18n="' + k + 'f' + i + '">' + esc(tr(window.COPY.c[m.id]['f' + i])) + '</li>'; }) + '</ol>' +
      i18n('work.problem', 'h4') + i18n(k + 'problem', 'p') +
      i18n('work.built', 'h4') + '<ul class="built">' + times(m.built, function (i) { return i18n(k + 'b' + i, 'li'); }) + '</ul>' +
      i18n('work.screens', 'h4') + '<div class="shots">' + shots.map(shot).join('') + '</div>' +
      i18n('work.tools', 'h4') + '<ul class="chips">' + c.tech.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    if (!drawer.open) drawer.showModal();
    drawer.scrollTop = 0;
    runFlow();
  }
  var indexOf = function (id) { return meta.findIndex(function (m) { return m.id === id; }); };
  drawer.addEventListener('close', function () { timers.forEach(clearTimeout); });
  drawer.addEventListener('click', function (e) {
    if (e.target === drawer || e.target.closest('[data-shut]')) return drawer.close();
    var step = e.target.closest('[data-step]');
    if (step) return openCase(current + Number(step.dataset.step));
    if (e.target.closest('[data-replay]')) runFlow();
  });

  /* penampil gambar/video: bisa digeser (sentuh/tetikus), tombol kiri-kanan, atau panah keyboard */
  var viewer = $('viewer'), viewerBody = $('viewerBody'), gallery = [], at = 0;
  var SWIPE_MIN = 45;
  function show(index, dir) {
    at = (index + gallery.length) % gallery.length;
    var el = gallery[at], src = el.dataset.src;
    viewerBody.innerHTML = isVideo(src)
      ? '<video src="' + esc(src) + '" poster="' + esc(el.dataset.poster) + '" controls autoplay playsinline></video>'
      : '<img src="' + esc(src) + '" alt="' + esc(el.dataset.cap) + '" draggable="false">';
    $('viewerCap').textContent = el.dataset.cap || '';
    $('viewerCount').textContent = (at + 1) + ' / ' + gallery.length;
    viewer.classList.toggle('single', gallery.length < 2);
    if (dir && !calm && viewerBody.firstChild.animate) {
      viewerBody.firstChild.animate(
        [{ opacity: 0, transform: 'translateX(' + dir * 48 + 'px)' }, { opacity: 1, transform: 'none' }],
        { duration: 220, easing: 'ease-out' });
    }
  }
  function move(dir) { if (gallery.length > 1) show(at + dir, dir); }
  document.addEventListener('click', function (e) {
    var card = e.target.closest('[data-case]');
    if (card) {
      /* tautan sungguhan ke halaman proyek: klik biasa membuka laci, Ctrl/Shift/klik tengah membuka halaman */
      if (card.tagName === 'A') {
        if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
      }
      return openCase(indexOf(card.dataset.case));
    }
    var el = e.target.closest('[data-src]');
    if (!el) return;
    var group = el.closest('.shots, #reels, #visuals');
    gallery = group ? all('[data-src]:not([aria-hidden])', group) : [el];
    var first = gallery.findIndex(function (x) { return x.dataset.src === el.dataset.src; });
    show(Math.max(0, first), 0);
    viewer.showModal();
  });
  var startX = null;
  viewerBody.addEventListener('pointerdown', function (e) {
    startX = e.target.tagName === 'VIDEO' ? null : e.clientX;
    if (startX !== null) viewerBody.setPointerCapture(e.pointerId);
  });
  viewerBody.addEventListener('pointermove', function (e) {
    if (startX === null || !viewerBody.firstChild) return;
    viewerBody.firstChild.style.transform = 'translateX(' + (e.clientX - startX) + 'px)';
  });
  function release(e) {
    if (startX === null) return;
    var dx = e.type === 'pointerup' ? e.clientX - startX : 0;
    startX = null;
    if (viewerBody.firstChild) viewerBody.firstChild.style.transform = '';
    if (Math.abs(dx) >= SWIPE_MIN) move(dx < 0 ? 1 : -1);
  }
  viewerBody.addEventListener('pointerup', release);
  viewerBody.addEventListener('pointercancel', release);
  viewer.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') move(-1);
    if (e.key === 'ArrowRight') move(1);
  });
  viewer.addEventListener('click', function (e) {
    var nav = e.target.closest('[data-move]');
    if (nav) return move(Number(nav.dataset.move));
    if (e.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', function () { viewerBody.innerHTML = ''; });

  /* galeri berjalan: isi digandakan supaya putarannya mulus */
  function tile(item, kind, copy) {
    return '<button type="button" class="tile" data-src="' + esc(u(item.src)) + '" data-cap="' + esc(item.caption) + '"' +
      (item.poster ? ' data-poster="' + esc(u(item.poster)) + '"' : '') + (copy ? ' tabindex="-1" aria-hidden="true"' : '') + '>' +
      '<img src="' + esc(u(kind === 'reel' ? item.poster : item.src)) + '" alt="' + esc(item.caption) + '" loading="lazy">' +
      '<span>' + esc(item.caption) + '</span></button>';
  }
  [['reels', 'reel', window.CREATIVE.reels], ['visuals', 'visual', window.CREATIVE.visuals]].forEach(function (g) {
    fill(g[0], function () {
      return [false, true].map(function (copy) {
        return g[2].map(function (item) { return tile(item, g[1], copy); }).join('');
      }).join('');
    });
  });
  all('#reels .tile').forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      var v = document.createElement('video');
      v.src = el.dataset.src; v.muted = true; v.loop = true; v.playsInline = true;
      el.appendChild(v);
      v.play().catch(function () { v.remove(); });
    });
    el.addEventListener('mouseleave', function () { all('video', el).forEach(function (v) { v.remove(); }); });
  });

  /* kontak */
  var href = { email: 'mailto:', whatsapp: 'https://wa.me/', linkedin: '', tiktok: '', youtube: '' };
  fill('links', function () { return Object.keys(href).filter(function (k) { return window.CONTACT[k]; }).map(function (key) {
    var v = window.CONTACT[key];
    var label = i18n('contact.' + key, 'span');
    return '<li>' + (v
      ? '<a class="btn" href="' + esc(href[key] + v) + '" target="_blank" rel="noopener">' + label + '</a>'
      : '<span class="btn off">' + label + i18n('contact.missing', 'small') + '</span>') + '</li>';
  }).join(''); });

  /* empat layanan, jumlah sistemnya dihitung dari kartu */
  fill('svc', function () { return ['ops', 'sales', 'finance', 'content'].map(function (area) {
    var n = meta.filter(function (m) { return m.area === area; }).length, k = 'svc.' + area + '.';
    return '<li class="reveal">' + i18n('work.' + area, 'h3') + i18n(k + 'p', 'p') +
      '<ul>' + times(3, function (i) { return i18n(k + 'i' + i, 'li'); }) + '</ul>' +
      '<button type="button" data-area-pick="' + area + '">' + i18n('svc.see', 'span') + '<b>' + n + '</b></button></li>';
  }).join(''); });
  $('svc').addEventListener('click', function (e) {
    var b = e.target.closest('[data-area-pick]');
    if (b) window.pickArea(b.dataset.areaPick);
  });

  /* alat, dikelompokkan, dengan proyek yang membuktikannya */
  fill('skillList', function () { return window.SKILLS.map(function (g) {
    return '<div class="reveal">' + i18n('skills.' + g.key, 'dt') + '<dd><ul class="chips">' +
      g.tools.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><p class="used">' +
      i18n('skills.used', 'span') + g.cases.map(function (id) {
        return '<button type="button" data-case="' + id + '">' + i18n('c.' + id + '.title', 'span') + '</button>';
      }).join('') + '</p></dd></div>';
  }).join(''); });

  /* muncul saat digulir, garis progres, sorot kursor */
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      seen.unobserve(en.target);
      en.target.classList.add('in');
    });
  }, { threshold: .15 });
  all('.reveal, .rule').forEach(function (el) { seen.observe(el); });

  var bar = document.querySelector('.progress');
  function onScroll() {
    var max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* kartu miring mengikuti kursor */
  if (!calm) all('.card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = 'rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg) translateY(-8px)';
    });
    card.addEventListener('pointerleave', function () { card.style.transform = ''; });
  });

  /* menu menandai bagian yang sedang dibaca */
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var link = document.querySelector('.bar nav a[href="#' + en.target.id + '"]');
      if (link) link.setAttribute('aria-current', String(en.isIntersecting));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  all('#services, #featured, #work, #creative, #how, #about').forEach(function (el) { spy.observe(el); });

  /* tombol di bagian Layanan: saring karya lalu gulir ke sana */
  window.pickArea = function (area) {
    var b = document.querySelector('[data-filter="' + area + '"]');
    if (b) b.click();
    $('work').scrollIntoView();
  };
})();
