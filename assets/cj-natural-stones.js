// Natural stones on request (2026-11-30, owner). snippets/cj-natural-stones.liquid.
// A natural stone tile puts <product-info> in natural mode: data-cj-natural holds the stone's name, the class
// cj-natural-on hides the price and the buy row (assets/cj-stone-tiles.css) and the question form gets the stone.
// Dawn re-renders the variant picker on every variant change, so the state lives on <product-info> and is drawn
// again after each re-render. ?natural=<name> (from the cards on Рубини, Изумруди, Диаманти) opens in that mode.
(function () {
  if (window.cjNaturalStones) return;
  window.cjNaturalStones = true;

  var ASK = 'Моля, изпратете ми цена за това бижу ';

  function sync(root) {
    var value = root.dataset.cjNatural || '';
    root.classList.toggle('cj-natural-on', value !== '');

    root.querySelectorAll('button[data-cj-natural]').forEach(function (button) {
      var pressed = button.dataset.cjNatural === value ? 'true' : 'false';
      if (button.getAttribute('aria-pressed') !== pressed) button.setAttribute('aria-pressed', pressed);
    });

    // The closed box's picture follows the stone on request (2026-12-12); the piece's own picture comes back after.
    var pic = root.querySelector('.cj-stone-menu__pic img');
    if (pic) {
      if (pic.dataset.cjOwn === undefined) pic.dataset.cjOwn = pic.getAttribute('src');
      var pressedImg = value ? root.querySelector('button[data-cj-natural="' + CSS.escape(value) + '"] img') : null;
      var src = pressedImg ? pressedImg.getAttribute('src') : pic.dataset.cjOwn;
      if (pic.getAttribute('src') !== src) pic.setAttribute('src', src);
    }

    var legend = root.querySelector('.product-form__input--stone [data-selected-value]');
    if (legend) {
      if (legend.dataset.cjOwn === undefined) legend.dataset.cjOwn = legend.textContent;
      var shown = value || legend.dataset.cjOwn;
      if (legend.textContent !== shown) legend.textContent = shown;
    }

    var lower = value.toLowerCase();
    // „със“ before с / з (със синтетичен рубин), „с“ otherwise (2026-12-12).
    var prep = /^[сз]/.test(lower) ? 'със' : 'с';
    root.querySelectorAll('[data-cj-natural-name]').forEach(function (span) {
      if (span.textContent !== lower) span.textContent = lower;
    });
    root.querySelectorAll('[data-cj-natural-prep]').forEach(function (span) {
      var cap = prep.charAt(0).toUpperCase() + prep.slice(1);
      if (span.textContent !== cap) span.textContent = cap;
    });

    document.querySelectorAll('form.custom-request__form').forEach(function (form) {
      var field = form.querySelector('input[name="contact[Камък]"]');
      if (value) {
        if (!field) {
          field = document.createElement('input');
          field.type = 'hidden';
          field.name = 'contact[Камък]';
          form.prepend(field);
        }
        field.value = value;
      } else if (field) {
        field.remove();
      }
      var body = form.querySelector('textarea[name="contact[body]"]');
      if (!body) return;
      var auto = body.dataset.cjAuto;
      if (value) {
        if (!body.value || body.value === auto) {
          body.value = ASK + (/^[сз]/.test(lower) ? 'със ' : 'с ') + lower + '.';
          body.dataset.cjAuto = body.value;
        }
      } else if (auto && body.value === auto) {
        body.value = '';
        delete body.dataset.cjAuto;
      }
    });
  }

  function set(root, value) {
    root.dataset.cjNatural = value;
    sync(root);
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-cj-natural]');
    if (button) {
      var root = button.closest('product-info');
      if (!root) return;
      event.preventDefault();
      set(root, button.dataset.cjNatural);
      var menu = button.closest('details.cj-stone-menu');
      if (menu) menu.open = false;
      return;
    }
    // One of the piece's own stones (a real option value): back to the normal price and buy row.
    var own = event.target.closest('.product-form__input--stone input[type="radio"]');
    if (own) {
      var ownRoot = own.closest('product-info');
      if (ownRoot && ownRoot.dataset.cjNatural) set(ownRoot, '');
    }
    // Capture phase: the stone tiles' own scripts stop the click before it reaches the document.
  }, true);

  function start() {
    var observer = new MutationObserver(function () {
      document.querySelectorAll('product-info[data-cj-natural]').forEach(function (root) {
        if (root.dataset.cjNatural) sync(root);
      });
    });
    document.querySelectorAll('product-info').forEach(function (root) {
      observer.observe(root, { childList: true, subtree: true });
    });

    var wanted = new URLSearchParams(window.location.search).get('natural');
    if (!wanted) return;
    wanted = wanted.toLowerCase();
    var tile = Array.prototype.find.call(document.querySelectorAll('button[data-cj-natural]'), function (button) {
      return button.dataset.cjNatural && button.dataset.cjNatural.toLowerCase() === wanted;
    });
    if (tile) set(tile.closest('product-info'), tile.dataset.cjNatural);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();

