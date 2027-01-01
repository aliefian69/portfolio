// Pengukuran pengunjung (Google Analytics 4). Kosong = tidak memuat dan tidak mengirim apa pun.
// Isi GA_ID dengan ID pengukuran dari Google Analytics (bentuk G-XXXXXXXXXX), lalu unggah berkas ini.
(function () {
  var GA_ID = 'G-ELPMV4NQ6T';

  if (!/^G-[A-Z0-9]{4,}$/.test(GA_ID)) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);

  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
  document.head.appendChild(tag);

  var CONTACT_LINK = /^(mailto:|https:\/\/wa\.me\/|https:\/\/(www\.)?(linkedin|tiktok|youtube)\.com)/i;
  var CONTACT_NAME = [['mailto:', 'email'], ['wa.me', 'whatsapp'], ['linkedin', 'linkedin'], ['tiktok', 'tiktok'], ['youtube', 'youtube']];

  /* ditangkap di fase awal supaya tetap tercatat walau klik lain menghentikan penjalaran */
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;

    var project = e.target.closest('[data-case]');
    if (project) {
      window.gtag('event', 'open_project', {
        project_id: project.getAttribute('data-case'),
        language: document.documentElement.lang,
        via: project.tagName === 'A' ? 'link' : 'button'
      });
    }

    var link = e.target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href');
    if (!CONTACT_LINK.test(href)) return;
    var method = CONTACT_NAME.filter(function (pair) { return href.toLowerCase().indexOf(pair[0]) > -1; })[0];
    window.gtag('event', 'contact_click', { method: method ? method[1] : 'other', language: document.documentElement.lang });
  }, true);
})();
