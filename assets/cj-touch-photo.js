/*
  Worn photo under the finger (2026-12-19, owner). On a touch screen the second photo of a card shows as soon as a
  finger is on the photo, as a mouse does on a computer, and stays until another place is touched, so it can be seen
  once the hand has moved away. A quick tap still opens the piece (owner, 2026-10-22); holding the finger to look
  does not. Works in every product row (card-product.liquid preview mode), Наскоро разгледани, „Може да ви хареса“
  and the set tiles. Collection grids keep their swipe and circles (card-photos.js).
  Styles: crown.css „Worn photo under the finger“. Document-level listeners, so rows drawn later work too.
*/
(function () {
  if (window.cjTouchPhoto) return;
  window.cjTouchPhoto = true;

  var PHOTO =
    '.card[data-photo-preview] .card__photo-link, .recently-viewed__link[data-photo-preview] .recently-viewed__media, .cj-set-card__tile';
  var HOLD = 500;
  var shown = null;
  var touched = null;
  var startedAt = 0;
  var held = false;
  var checkedAt = 0;

  function photoOf(el) {
    return el && el.closest ? el.closest(PHOTO) : null;
  }

  function show(photo) {
    if (photo === shown) return;
    if (shown) shown.classList.remove('is-touched');
    shown = photo;
    if (shown) shown.classList.add('is-touched');
  }

  document.addEventListener(
    'touchstart',
    function (event) {
      touched = photoOf(event.target);
      startedAt = Date.now();
      held = false;
      show(touched);
    },
    { passive: true }
  );

  // The finger slides from one photo onto another.
  document.addEventListener(
    'touchmove',
    function (event) {
      if (!touched || event.touches.length !== 1 || Date.now() - checkedAt < 80) return;
      checkedAt = Date.now();
      var finger = event.touches[0];
      var photo = photoOf(document.elementFromPoint(finger.clientX, finger.clientY));
      if (photo) show(photo);
    },
    { passive: true }
  );

  document.addEventListener(
    'touchend',
    function () {
      held = Boolean(touched) && Date.now() - startedAt >= HOLD;
    },
    { passive: true }
  );

  // Holding the finger is looking, not opening: no click, no browser menu, no dragging of the link.
  document.addEventListener(
    'click',
    function (event) {
      if (!held) return;
      held = false;
      if (photoOf(event.target)) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    true
  );

  ['contextmenu', 'dragstart'].forEach(function (type) {
    document.addEventListener(type, function (event) {
      var photo = photoOf(event.target);
      if (photo && photo === shown && photo.classList.contains('is-touched')) event.preventDefault();
    });
  });

  window.addEventListener('mousemove', function (event) {
    // A laptop with a touch screen: a real mouse takes over again.
    if (shown && Date.now() - startedAt > 1500 && (event.movementX || event.movementY)) show(null);
  });

  window.addEventListener('pagehide', function () {
    show(null);
  });
})();
