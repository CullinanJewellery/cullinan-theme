// Natural stones on request (2026-11-30, owner). snippets/cj-natural-stones.liquid.
// A natural stone tile puts <product-info> in natural mode: data-cj-natural holds the stone's name, the class
// cj-natural-on hides the price and the buy row (assets/cj-stone-tiles.css) and the question form gets the stone.
// Dawn re-renders the variant picker on every variant change, so the state lives on <product-info> and is drawn
// again after each re-render. ?natural=<name> (from the cards on Рубини, Изумруди, Диаманти) opens in that mode.
(function () {
  if (window.cjNaturalStones) return;
  window.cjNaturalStones = true;

  var ASK = 'Моля, изпратете ми цена за това бижу ';

  // A pair of stones the silver has no variant for (2026-12-13, Лъвско сърце; snippets/cj-stone-pair.liquid): Shopify
  // has no room for it, so instead of „Неналично“ the page asks for an inquiry and shows that pair's white gold photo.
  function missingPair(root) {
    var box = root.querySelector('[data-cj-pair]');
    var chosen = root.querySelector('variant-selects [data-selected-variant]');
    if (!box || !chosen || !/^(null)?$/.test(chosen.textContent.trim())) return null;
    var pair = box.querySelector('[data-cj-pair-inputs] input:checked');
    var metal = root.querySelector('.cj-metal__inputs input:checked');
    if (!pair || !metal) return null;
    var photos = {};
    try { photos = JSON.parse(box.querySelector('[data-cj-pair-photos]').textContent); } catch (e) { photos = {}; }
    return { pair: pair.value, metal: metal.value, photo: photos[pair.value] || '' };
  }

  function drawMissing(root) {
    var lost = missingPair(root);
    var first = root.querySelector('media-gallery li.product__media-item img');
    root.querySelectorAll('media-gallery img[data-cj-src]').forEach(function (img) {
      if (lost && lost.photo && img === first) return;
      img.src = img.dataset.cjSrc;
      img.srcset = img.dataset.cjSrcset;
      delete img.dataset.cjSrc;
      delete img.dataset.cjSrcset;
    });
    if (!lost || !lost.photo || !first) return;
    if (first.dataset.cjSrc === undefined) {
      first.dataset.cjSrc = first.getAttribute('src') || '';
      first.dataset.cjSrcset = first.getAttribute('srcset') || '';
    }
    if (first.getAttribute('src') !== lost.photo) {
      first.srcset = '';
      first.src = lost.photo;
    }
  }

  function sync(root) {
    var value = root.dataset.cjNatural || '';

    root.querySelectorAll('button[data-cj-natural]').forEach(function (button) {
      var pressed = button.dataset.cjNatural === value ? 'true' : 'false';
      if (button.getAttribute('aria-pressed') !== pressed) button.setAttribute('aria-pressed', pressed);
    });

    // The closed box's picture follows the stone on request (2026-12-12); the piece's own picture comes back after.
    var pic = root.querySelector('.cj-stones__pic img');
    if (pic) {
      if (pic.dataset.cjOwn === undefined) pic.dataset.cjOwn = pic.getAttribute('src');
      var pressedImg = value ? root.querySelector('button[data-cj-natural="' + CSS.escape(value) + '"] img') : null;
      var src = pressedImg ? pressedImg.getAttribute('src') : pic.dataset.cjOwn;
      if (pic.getAttribute('src') !== src) pic.setAttribute('src', src);
    }

    var legend = root.querySelector('.product-form__input--stone [data-selected-value]');
    // Inside the stone panel drawPending writes this line; both writing it changed it back and forth without end and
    // froze the page when 18K or a metal on request was chosen before a stone (2026-12-13).
    if (legend && !legend.closest('[data-cj-stones]')) {
      if (legend.dataset.cjOwn === undefined) legend.dataset.cjOwn = legend.textContent;
      var shown = value ? window.cjSay(value) : legend.dataset.cjOwn;
      if (legend.textContent !== shown) legend.textContent = shown;
    }

    var lower = value.toLowerCase();
    // 18K gold on request (2026-12-12): „в 18K жълто злато“ from the chosen colour.
    var gold = root.dataset.cjGold18 === 'true';
    var metalName = '';
    var metalBox = root.querySelector('.cj-metal');
    if (metalBox) {
      var colourOn = metalBox.querySelector('.cj-metal__colour[aria-pressed="true"]');
      var colour = colourOn ? colourOn.dataset.cjColour.toLowerCase() : 'жълто';
      if (gold) metalName = '18K ' + colour + ' злато';
      // A metal of the piece whose price is on request (2026-12-13, owner: Куршум in silver).
      var asked = gold ? null : metalBox.querySelector('.cj-metal__item[data-cj-ask][aria-pressed="true"]');
      if (asked) metalName = asked.dataset.cjMetal;
      metalBox.querySelectorAll('.cj-metal__item').forEach(function (item) {
        if (gold) item.setAttribute('aria-pressed', String(item.hasAttribute('data-cj-gold18')));
      });
      var metalValue = metalBox.querySelector('.cj-stones__value');
      if (metalValue) {
        if (metalValue.dataset.cjOwn === undefined) metalValue.dataset.cjOwn = metalValue.textContent.trim();
        var metalShown = gold ? window.cjSay(metalName) : metalValue.dataset.cjOwn;
        if (metalValue.textContent !== metalShown) metalValue.textContent = metalShown;
      }
    }
    var lost = missingPair(root);
    if (lost) metalName = gold ? metalName : lost.metal;
    root.classList.toggle('cj-natural-on', value !== '' || metalName !== '');
    root.classList.toggle('cj-natural-stone', value !== '');

    // „със“ before с / з (със синтетичен рубин), „с“ otherwise (2026-12-12).
    var stonePhrase = value ? (/^[сз]/.test(lower) ? 'със ' : 'с ') + lower : '';
    if (lost) stonePhrase = 'с ' + lost.pair.charAt(0).toLowerCase() + lost.pair.slice(1);
    var metalPhrase = metalName ? 'в ' + metalName : '';
    var phrase = [metalPhrase, stonePhrase].filter(Boolean).join(' ');
    var text = '';
    if (phrase) {
      text = phrase.charAt(0).toUpperCase() + phrase.slice(1) + ' бижуто се изработва по поръчка' +
        (gold ? ' срещу капаро' : '') + '. ' +
        (value ? 'Цената зависи от камъка, затова я даваме при запитване.' : 'Цената даваме при запитване.');
      if (window.cjEn) {
        text = 'This piece is made to order ' + [metalName && 'in ' + window.cjSay(metalName), value && 'with ' + window.cjSay(lower)].filter(Boolean).join(' ') +
          (gold ? ', with a deposit' : '') + '. ' +
          (value ? 'The price depends on the stone, so we give it on request.' : 'We give the price on request.');
      }
    }
    root.querySelectorAll('[data-cj-ask-text]').forEach(function (p) {
      if (p.textContent !== text) p.textContent = text;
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
      var metalField = form.querySelector('input[name="contact[Метал]"]');
      if (metalName) {
        if (!metalField) {
          metalField = document.createElement('input');
          metalField.type = 'hidden';
          metalField.name = 'contact[Метал]';
          form.prepend(metalField);
        }
        metalField.value = metalName;
      } else if (metalField) {
        metalField.remove();
      }
      var body = form.querySelector('textarea[name="contact[body]"]');
      if (!body) return;
      var auto = body.dataset.cjAuto;
      if (phrase) {
        if (!body.value || body.value === auto) {
          body.value = window.cjSay(ASK) + (window.cjEn ? [metalName && 'in ' + window.cjSay(metalName), value && 'with ' + window.cjSay(lower)].filter(Boolean).join(' ') : phrase) + '.';
          body.dataset.cjAuto = body.value;
        }
      } else if (auto && body.value === auto) {
        body.value = '';
        delete body.dataset.cjAuto;
      }
    });
  }

  // The same colour shows the same photo (2026-12-12, owner: "red zircon, рубин and red stone laboratory … to change
  // to the same photo"): a stone on request first selects the piece's own zircon of that colour (its variant photo).
  var COLOURS = [
    [/жълт/, 'жълт'], [/розов/, 'розов'], [/черен/, 'черен'], [/рубин|червен/, 'червен'], [/изумруд|зелен/, 'зелен'],
    [/сапфир|син(?!тет)/, 'син'], [/диамант|бял/, 'бял']
  ];

  function matchOwn(root, value) {
    var lower = value.toLowerCase().replace('синтетичен', '');
    var colour = null;
    for (var i = 0; i < COLOURS.length; i++) {
      if (COLOURS[i][0].test(lower)) { colour = COLOURS[i][1]; break; }
    }
    if (!colour) return;
    var radio = Array.prototype.find.call(
      root.querySelectorAll('.product-form__input--stone input[type="radio"]'),
      function (input) { return input.value.toLowerCase().indexOf(colour) !== -1; }
    );
    if (radio && !radio.checked) radio.click();
  }

  function set(root, value) {
    if (value) matchOwn(root, value);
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


  // The panel like Glamira's (2026-12-12): open or closed, the origin tab and the closed groups are kept on
  // <product-info> (data-cj-stones-open, data-cj-origin, data-cj-closed) and drawn again after Dawn's re-render.
  // The stone is not chosen in advance (2026-12-12, owner: "make it like he didn't choose anything so he needs to
  // click on it … the same for the sizes for the rings", snippets/cj-buy-helpers.liquid): on a piece with more than
  // one zircon, until a stone is tapped the row reads „Изберете камък“, no tile is framed, the panel is open, and
  // „Добави в количката“ opens the panel with „Моля, изберете камък.“ instead of adding.
  function stoneChoices(root) {
    return root.querySelectorAll('.product-form__input--stone .cj-stones__panel input[type="radio"]');
  }

  // Two stones in one option (2026-12-13, Лъвско сърце; snippets/cj-stone-pair.liquid): „Очи“ and „Камък в устата“.
  // The picks live on <product-info> (data-cj-eyes, data-cj-mouth); a first pick already changes the photo, with the
  // other stone as it is, and the choice counts as made when both are picked.
  function pairBox(root) {
    return root.querySelector('[data-cj-pair]');
  }

  function drawPair(root) {
    var box = pairBox(root);
    if (!box) return;
    // Nothing picked yet: the tiles show the pair the page starts with (2026-12-22, only the size is required now).
    var checked = box.querySelector('[data-cj-pair-inputs] input:checked');
    var now = checked ? checked.value.match(/^Очи (.+), камък (.+)$/) : null;
    box.querySelectorAll('[data-cj-part]').forEach(function (tile) {
      var picked = tile.dataset.cjPart === 'eyes' ? root.dataset.cjEyes || (now && now[1]) : root.dataset.cjMouth || (now && now[2]);
      var on = String(tile.dataset.cjKey === picked);
      if (tile.getAttribute('aria-pressed') !== on) tile.setAttribute('aria-pressed', on);
    });
  }

  function pickPair(root, tile) {
    root.dataset[tile.dataset.cjPart === 'eyes' ? 'cjEyes' : 'cjMouth'] = tile.dataset.cjKey;
    root.dataset.cjStonesOpen = 'true'; // stays open after a pick (2026-12-14, owner)
    var radios = pairBox(root).querySelectorAll('[data-cj-pair-inputs] input[type="radio"]');
    var checked = Array.prototype.find.call(radios, function (i) { return i.checked; });
    var now = checked ? checked.value.match(/^Очи (.+), камък (.+)$/) : null;
    var wanted = 'Очи ' + (root.dataset.cjEyes || (now && now[1])) + ', камък ' + (root.dataset.cjMouth || (now && now[2]));
    drawStones(root);
    var radio = Array.prototype.find.call(radios, function (i) { return i.value === wanted; });
    if (radio && !radio.checked) radio.click();
  }

  document.addEventListener('click', function (event) {
    var tile = event.target.closest('button[data-cj-part]');
    var root = tile && tile.closest('product-info');
    if (!root) return;
    event.preventDefault();
    pickPair(root, tile);
  });

  // 2026-12-22 (owner: "it gets you back when you didn't pick anything, make it only for the size"): the stone is
  // no longer required; the page starts with its stone chosen and „Добави в количката“ adds. A stone left as it was
  // is named, with a ruby dot, in the „Вашият избор“ box before adding (snippets/cj-buy-helpers.liquid). Way back:
  // the two lines of git history before this comment.
  function stonePending() {
    return false;
  }

  function drawPending(root) {
    var box = root.querySelector('.product-form__input--stone [data-cj-stones]');
    if (!box) return;
    var pending = stonePending(root);
    box.classList.toggle('cj-stones--pending', pending);
    var value = box.querySelector('.cj-stones__value');
    if (value) {
      if (value.dataset.cjChosen === undefined) value.dataset.cjChosen = value.textContent.trim();
      var shown = pending ? (pairBox(root) ? window.cjSay('Изберете камъни') : window.cjSay('Изберете камък')) : (root.dataset.cjNatural ? window.cjSay(root.dataset.cjNatural) : value.dataset.cjChosen);
      if (value.textContent !== shown) value.textContent = shown;
    }
    if (!pending) {
      var note = box.querySelector('.cj-stones__note');
      if (note) note.remove();
    }
  }

  function askForStone(root) {
    var box = root.querySelector('.product-form__input--stone [data-cj-stones]');
    if (!box) return;
    root.dataset.cjStonesOpen = 'true';
    drawStones(root);
    var note = box.querySelector('.cj-stones__note');
    if (!note) {
      note = document.createElement('p');
      note.className = 'cj-stones__note';
      note.setAttribute('role', 'alert');
      note.textContent = pairBox(root) ? window.cjSay('Моля, изберете камък за очите и за устата.') : window.cjSay('Моля, изберете камък.');
      box.querySelector('.cj-stones__row').after(note);
    }
    var top = box.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  // On window, so it runs before the size check (on document): the stone row sits above the sizes (2026-12-12).
  window.addEventListener('submit', function (event) {
    var root = event.target.closest('product-info');
    if (!root || !stonePending(root)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    askForStone(root);
  }, true);

  document.addEventListener('click', function (event) {
    var pick = event.target.closest('.product-form__input--stone .cj-stones__panel label, .product-form__input--stone .cj-stones__panel input, button[data-cj-natural]');
    if (!pick) return;
    var root = pick.closest('product-info');
    if (!root) return;
    root.dataset.cjStonePicked = 'true';
    // The panel stays open after a pick (2026-12-14, owner: "i want it not to close"); only its own row closes it.
    root.dataset.cjStonesOpen = 'true';
    drawPending(root);
  }, true);

  function drawStones(root) {
    var box = root.querySelector('[data-cj-stones]');
    if (!box) return;
    drawPair(root);
    drawPending(root);
    // The panel still starts open on a piece with a choice of stones, as before.
    var open = root.dataset.cjStonesOpen === 'true' || (root.dataset.cjStonesOpen === undefined && Boolean(pairBox(root) || stoneChoices(root).length > 1));
    var origin = root.dataset.cjOrigin || 'all';
    var closed = (root.dataset.cjClosed || '').split(' ');

    var row = box.querySelector('.cj-stones__row');
    var panel = box.querySelector('.cj-stones__panel');
    if (row && row.getAttribute('aria-expanded') !== String(open)) row.setAttribute('aria-expanded', String(open));
    if (panel && panel.hidden === open) panel.hidden = !open;

    if (box.dataset.cjOrigin !== origin) box.dataset.cjOrigin = origin;
    box.querySelectorAll('.cj-stones__tab').forEach(function (tab) {
      var on = String(tab.dataset.cjOrigin === origin);
      if (tab.getAttribute('aria-pressed') !== on) tab.setAttribute('aria-pressed', on);
    });

    box.querySelectorAll('.cj-stone-group').forEach(function (group) {
      var count = 0;
      if (group.dataset.origin) {
        count = origin === 'natural' ? 0 : group.querySelectorAll('.cj-stone-tile').length;
      } else {
        group.querySelectorAll('.cj-stone-tile').forEach(function (tile) {
          if (origin === 'all' || tile.dataset.origin === origin) count += 1;
        });
      }
      var hide = count === 0;
      if (group.hidden !== hide) group.hidden = hide;
      var counter = group.querySelector('[data-cj-count]');
      if (counter && counter.textContent !== String(count)) counter.textContent = String(count);
      var head = group.querySelector('.cj-stone-group__head');
      var expanded = String(closed.indexOf(group.dataset.cjGroup) === -1);
      if (head && head.getAttribute('aria-expanded') !== expanded) head.setAttribute('aria-expanded', expanded);
    });
  }

  document.addEventListener('click', function (event) {
    var root = event.target.closest('product-info');
    if (!root) return;
    var row = event.target.closest('.cj-stones__row');
    var tab = event.target.closest('.cj-stones__tab');
    var head = event.target.closest('.cj-stone-group__head');
    var colour = event.target.closest('.cj-metal__colour');
    var metal = event.target.closest('.cj-metal__item');
    if (row) {
      var key = row.closest('.cj-stones').dataset.cjPanel === 'metal' ? 'cjMetalOpen' : 'cjStonesOpen';
      root.dataset[key] = row.getAttribute('aria-expanded') === 'true' ? 'false' : 'true';
    } else if (metal && metal.hasAttribute('data-cj-gold18')) {
      event.preventDefault();
      root.dataset.cjGold18 = 'true';
      sync(root);
      return;
    } else if (colour || metal) {
      event.preventDefault();
      // Silver is never 18K gold, so the silver circle ends the 18K request (2026-12-14).
      if (metal || colour.dataset.cjColour === SILVER) root.dataset.cjGold18 = '';
      pickMetal(root, colour ? colour.dataset.cjColour : null, metal ? metal.dataset.cjMetal : null);
      sync(root);
      return;
    } else if (tab) {
      root.dataset.cjOrigin = tab.dataset.cjOrigin;
    } else if (head) {
      var name = head.closest('.cj-stone-group').dataset.cjGroup;
      var list = (root.dataset.cjClosed || '').split(' ').filter(Boolean);
      var at = list.indexOf(name);
      if (at === -1) list.push(name); else list.splice(at, 1);
      root.dataset.cjClosed = list.join(' ');
    } else {
      return;
    }
    event.preventDefault();
    drawStones(root);
    drawMetal(root);
  });

  var SILVER = 'Сребро';

  // Only the metals made in the chosen colour are listed (2026-12-14, owner: "you can pick the color for the gold when
  // you pick the metal silver which is not right"): the silvers under „Сребро“, 14K and 18K under a gold colour.
  function fitMetals(box) {
    var on = box.querySelector('.cj-metal__colour[aria-pressed="true"]');
    if (!on) return;
    var colour = on.dataset.cjColour;
    var map = metalMap(box);
    box.querySelectorAll('.cj-metal__item').forEach(function (item) {
      var fits = item.hasAttribute('data-cj-gold18') ? colour !== SILVER : map.some(function (e) {
        return e.colour === colour && e.metal === item.dataset.cjMetal;
      });
      if (item.hidden === fits) item.hidden = !fits;
    });
  }

  // The metal like Glamira's „Сплав/Цвят“ (2026-12-12): colour circles, then the metal list. Each option value is a
  // colour and a metal together (data-cj-map: „value::colour::metal||…“, snippets/product-variant-picker.liquid); a
  // pick presses the option's own hidden radio, so Dawn changes the variant, photos and price as before.
  function metalMap(box) {
    return (box.dataset.cjMap || '').split('||').filter(Boolean).map(function (entry) {
      var parts = entry.split('::');
      return { value: parts[0], colour: parts[1], metal: parts[2] };
    });
  }

  function pickMetal(root, colour, metal) {
    var box = root.querySelector('.cj-metal');
    if (!box) return;
    var map = metalMap(box);
    var checked = box.querySelector('.cj-metal__inputs input:checked');
    var current = map.find(function (e) { return checked && e.value === checked.value; }) || map[0];
    var target;
    if (colour) {
      target = map.find(function (e) { return e.colour === colour && e.metal === current.metal; }) ||
        map.find(function (e) { return e.colour === colour && /злато/.test(e.metal); }) ||
        map.find(function (e) { return e.colour === colour; });
    } else {
      target = map.find(function (e) { return e.metal === metal && e.colour === current.colour; }) ||
        map.find(function (e) { return e.metal === metal; });
    }
    if (!target) return;
    box.querySelectorAll('.cj-metal__colour').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.cjColour === target.colour));
    });
    box.querySelectorAll('.cj-metal__item').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.cjMetal === target.metal));
    });
    fitMetals(box);
    var input = Array.prototype.find.call(box.querySelectorAll('.cj-metal__inputs input[type="radio"]'), function (i) {
      return i.value === target.value;
    });
    if (input && !input.checked) input.click();
  }

  function drawMetal(root) {
    var box = root.querySelector('.cj-metal');
    if (!box) return;
    var open = root.dataset.cjMetalOpen !== 'false';
    var row = box.querySelector('.cj-stones__row');
    var panel = box.querySelector('.cj-stones__panel');
    if (row && row.getAttribute('aria-expanded') !== String(open)) row.setAttribute('aria-expanded', String(open));
    if (panel && panel.hidden === open) panel.hidden = !open;
    fitMetals(box);
  }

  function start() {
    var observer = new MutationObserver(function () {
      document.querySelectorAll('product-info').forEach(function (root) {
        if (root.dataset.cjNatural || root.dataset.cjGold18 || root.querySelector('[data-cj-ask], [data-cj-pair]')) sync(root);
        drawMissing(root);
        drawStones(root);
        drawMetal(root);
      });
    });
    document.querySelectorAll('product-info').forEach(function (root) {
      observer.observe(root, { childList: true, subtree: true });
      if (root.querySelector('[data-cj-ask]')) sync(root);
    });

    var wanted = new URLSearchParams(window.location.search).get('natural');
    if (!wanted) return;
    wanted = wanted.toLowerCase();
    var tile = Array.prototype.find.call(document.querySelectorAll('button[data-cj-natural]'), function (button) {
      return button.dataset.cjNatural && button.dataset.cjNatural.toLowerCase() === wanted;
    });
    if (tile) {
      var tileRoot = tile.closest('product-info');
      tileRoot.dataset.cjStonesOpen = 'true';
      set(tileRoot, tile.dataset.cjNatural);
      drawStones(tileRoot);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();

