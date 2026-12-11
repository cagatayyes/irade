// Shows one language: the one in ?lang=, else Turkish for a Turkish browser, else English.
(function () {
  var asked = new URLSearchParams(location.search).get('lang');
  var browser = (navigator.language || '').toLowerCase();
  var lang = asked === 'tr' || asked === 'en' ? asked : browser.indexOf('tr') === 0 ? 'tr' : 'en';
  var root = document.documentElement;
  root.setAttribute('data-lang', lang);
  root.lang = lang;

  // A language picked by hand follows the reader to the other pages.
  if (asked !== lang) return;
  document.addEventListener('DOMContentLoaded', function () {
    var links = document.querySelectorAll('a[data-page]');
    for (var i = 0; i < links.length; i++) {
      links[i].href = links[i].getAttribute('href') + '?lang=' + lang;
    }
  });
})();
