// Shows one language at a time. Without this script the page shows English and Russian one after the other.
// The language follows the browser unless the address says otherwise (?lang=en or ?lang=ru).
// A choice made with the buttons lives only in the address: nothing is stored in the browser.
(function () {
  var root = document.documentElement;
  var known = ['en', 'ru'];
  var auto = (navigator.language || '').toLowerCase().indexOf('ru') === 0 ? 'ru' : 'en';
  var asked = new URLSearchParams(location.search).get('lang');
  var lang = known.indexOf(asked) >= 0 ? asked : auto;

  // The address carries the language only when it differs from what the browser would get anyway.
  function query(next) {
    return next === auto ? '' : '?lang=' + next;
  }

  function show(next, remember) {
    lang = next;
    root.lang = next;
    root.setAttribute('data-lang', next);
    var title = root.getAttribute('data-title-' + next);
    if (title) document.title = title;
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-set-lang') === next));
    }
    // Links between the pages keep the chosen language.
    var links = document.querySelectorAll('a[data-keep-lang]');
    for (var j = 0; j < links.length; j++) {
      links[j].href = links[j].getAttribute('href').split('?')[0] + query(next);
    }
    if (remember) history.replaceState(null, '', location.pathname + query(next) + location.hash);
  }

  root.classList.add('js');
  show(lang, false);
  document.addEventListener('click', function (event) {
    var button = event.target.closest ? event.target.closest('[data-set-lang]') : null;
    if (button) show(button.getAttribute('data-set-lang'), true);
  });
})();
