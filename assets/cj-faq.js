/* „Въпроси и отговори“ (snippets/cj-faq.liquid): contents open on computers and closed on phones, the group in view
   marked, and a search that keeps only the questions holding every typed word. 2026-12-25. */
(function () {
  var page = document.querySelector('.cj-faq');
  if (!page) return;
  var details = page.querySelector('.cj-policy__toc-details');
  var links = page.querySelectorAll('.cj-policy__toc-list a');
  var sections = page.querySelectorAll('.cj-policy__section');
  var items = page.querySelectorAll('.cj-faq__item');
  var mq = window.matchMedia('(min-width: 990px)');
  var sync = function () { details.open = mq.matches; };
  sync();
  if (mq.addEventListener) mq.addEventListener('change', sync);
  links.forEach(function (a) {
    a.addEventListener('click', function () { if (!mq.matches) details.open = false; });
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  }

  var box = page.querySelector('.cj-faq__search');
  var input = box.querySelector('input');
  var none = page.querySelector('.cj-faq__none');
  box.hidden = false;
  input.addEventListener('input', function () {
    // The last letters of longer words are dropped, so „размера“ also finds „размер“.
    var words = input.value.toLowerCase().split(/\s+/).filter(function (w) { return w.length > 1; }).map(function (w) {
      return w.length > 5 ? w.slice(0, w.length - 2) : w;
    });
    var found = 0;
    items.forEach(function (item) {
      var text = item.textContent.toLowerCase();
      var hit = words.every(function (w) { return text.indexOf(w) !== -1; });
      item.hidden = !hit;
      if (!words.length) item.open = false;
      if (hit) found += 1;
    });
    sections.forEach(function (s) { s.hidden = !s.querySelector('.cj-faq__item:not([hidden])'); });
    none.hidden = found > 0;
  });
})();
