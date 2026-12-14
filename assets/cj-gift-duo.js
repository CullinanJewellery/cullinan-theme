// The gift panels on scroll (2026-12-14, owner: "when i scroll down or up the picture to zoom like they do now
// and the square and line to do the same"): a panel plays its hover look (.is-live: the photo
// zooms, the frame line opens, the line under „Разгледайте“ widens) while it is in the middle part of the screen, and
// goes back when it leaves it. Phones only; on a computer the panel moves only under the cursor (owner, same day).
(function () {
  if (window.cjGiftDuo) return;
  window.cjGiftDuo = true;
  if (!('IntersectionObserver' in window)) return;

  var watch = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle('is-live', entry.isIntersecting);
      });
    },
    // The panel's middle has to be inside the middle 56% of the screen.
    { rootMargin: '-22% 0px -22% 0px', threshold: 0.5 }
  );

  function start() {
    if (!window.matchMedia('(hover: none), (max-width: 749px)').matches) return;
    document.querySelectorAll('a.gift-duo__panel').forEach(function (panel) {
      watch.observe(panel);
    });
  }

  start();
  document.addEventListener('shopify:section:load', start);
})();
