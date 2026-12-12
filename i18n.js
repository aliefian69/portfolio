// i18n.js — engine bilingual. Pasang SETELAH content.js.
// Markup: data-i18n="ns.key" (teks), data-i18n-html (boleh innerHTML),
//         data-i18n-attr="placeholder:ns.key" (atribut), data-lang-btn="id|en" (tombol).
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
      if (el.hasAttribute('data-i18n-html')) el.innerHTML = entry[lang];
      else el.textContent = entry[lang];
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var p = pair.split(':');
        if (p.length < 2) return;
        var entry = get(p[1].trim());
        if (entry && entry[lang] != null) el.setAttribute(p[0].trim(), entry[lang]);
      });
    });
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-btn') === lang));
    });
    try { localStorage.setItem('portoLang', lang); } catch (e) {}
  }
  window.setLang = apply;
  document.addEventListener('DOMContentLoaded', function () {
    var saved = 'en';
    try { saved = localStorage.getItem('portoLang') || 'en'; } catch (e) {}
    apply(saved);
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-lang-btn')); });
    });
  });
})();
