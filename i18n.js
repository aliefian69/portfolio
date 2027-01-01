// i18n.js — engine bilingual. Pasang SETELAH content.js.
// Markup: data-i18n="ns.key" (teks), data-i18n-html (boleh innerHTML),
//         data-i18n-attr="placeholder:ns.key" (atribut).
// Teks awal ditulis server-side (_alat/bangun_seo.mjs); skrip ini hanya menyamakan ulang dengan bahasa halaman.
(function () {
  function get(key) {
    return key.split('.').reduce(function (o, k) { return o && o[k]; }, window.COPY);
  }
  function apply(lang) {
    if (lang !== 'id' && lang !== 'en') lang = 'en';
    window.LANG = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var entry = get(el.getAttribute('data-i18n'));
      if (!entry || entry[lang] == null) return;
      /* sudah sama dengan teks dari server: jangan disentuh (tanpa kedip, tanpa ganti simpul) */
      if (el.hasAttribute('data-i18n-html')) { if (el.innerHTML !== entry[lang]) el.innerHTML = entry[lang]; }
      else if (el.textContent !== entry[lang]) el.textContent = entry[lang];
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var p = pair.split(':');
        if (p.length < 2) return;
        var entry = get(p[1].trim());
        if (entry && entry[lang] != null) el.setAttribute(p[0].trim(), entry[lang]);
      });
    });
  }
  window.setLang = apply;
  /* bahasa ditentukan alamat halaman (/ = EN, /id/ = ID); tombol EN/ID adalah tautan ke alamat itu */
  document.addEventListener('DOMContentLoaded', function () {
    apply(document.documentElement.lang);
  });
})();
