// Experiments theme first (fluid-sizes).
// Configurator page (sections/cj-configurator.liquid, 2026-12-21): choose a piece, then its material, stone, size
// and chain; the photo, the words and the price follow the exact variant; the button puts it in the cart.
if (!customElements.get('cj-configurator')) {
  customElements.define(
    'cj-configurator',
    class extends HTMLElement {
      connectedCallback() {
        this.body = this.querySelector('[data-cj-panel-body]');
        this.photos = this.querySelector('[data-cj-photos]');
        if (!this.body) return;
        this.cache = {};
        this.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

        this.querySelectorAll('.cj-config__chip').forEach((chip) => chip.addEventListener('click', () => this.filter(chip)));
        this.querySelectorAll('.cj-config__card-button').forEach((card) =>
          card.addEventListener('click', () => this.choosePiece(card))
        );
        this.body.addEventListener('change', (event) => this.onChange(event));
        this.body.addEventListener('click', (event) => {
          if (event.target.closest('[data-cj-add]')) {
            const size = this.sizePending();
            if (size) this.askSize(size);
            else this.openSheet();
          }
          // A tap on the size that is already the variant's own fires no change event, but it is a choice too.
          const sizeTap = event.target.closest('[data-cj-option][data-cj-noline] input');
          if (sizeTap) {
            sizeTap.closest('[data-cj-option]').dataset.cjTouched = '1';
            this.update(false);
          }
          const more = event.target.closest('[data-cj-all-sizes]');
          if (more) {
            const group = more.closest('.cj-config__group--many');
            group.classList.add('is-open');
            const next = group.querySelectorAll('input')[9];
            if (next) next.focus({ preventScroll: true });
            if (this.anchors) requestAnimationFrame(() => this.drawLines(false));
          }
        });

        const startChip = this.querySelector('.cj-config__chip[aria-pressed="true"]');
        if (startChip) this.filter(startChip);
        const firstHandle = this.querySelector('[data-cj-first]')?.dataset.cjFirst;
        this.querySelectorAll('.cj-config__card-button').forEach((c) =>
          c.setAttribute('aria-pressed', String(c.dataset.handle === firstHandle))
        );
        // „Таблица с размери“: the size guide dialog; a click on its backdrop closes it.
        this.addEventListener('click', (event) => {
          const opener = event.target.closest('[data-size-guide-open]');
          const guide = this.querySelector('#SizeGuide-cj');
          if (opener && guide && typeof guide.showModal === 'function') {
            event.preventDefault();
            guide.showModal();
          } else if (guide && event.target === guide) guide.close();
        });
        this.sheet = this.querySelector('[data-cj-sheet]');
        if (this.sheet) {
          this.sheet.addEventListener('click', (event) => {
            if (event.target.closest('[data-cj-close]')) this.closeSheet();
            const change = event.target.closest('[data-cj-change]');
            if (change) {
              this.closeSheet();
              const rank = (g) => (g.classList.contains('cj-config__group--metal') ? 1 : g.classList.contains('cj-config__group--stone') ? 2 : 3);
              const auto = this.groups()
                .filter((g) => !g.hidden && g.querySelectorAll('input').length > 1 && !g.dataset.cjTouched)
                .sort((a, b) => rank(a) - rank(b))[0];
              const group = this.shown(auto) || this.piece.querySelector('.cj-config__choices');
              // Below the sticky header bar, so the row's heading shows.
              this.scrollToStep(group);
            }
            const pick = event.target.closest('[data-cj-set-pick]');
            if (pick) {
              pick.setAttribute('aria-pressed', String(pick.getAttribute('aria-pressed') !== 'true'));
              pick.textContent = pick.getAttribute('aria-pressed') === 'true' ? window.cjSay('Добавено ✓') : window.cjSay('Добавете');
              this.sheetTotal();
            }
            if (event.target.closest('[data-cj-sheet-add]')) this.add();
          });
          this.sheet.addEventListener('change', (event) => {
            const size = event.target.closest('[data-cj-sheet-size] input');
            if (size) {
              const real = Array.from(this.piece.querySelectorAll('[data-cj-size] input')).find((x) => x.value === size.value);
              if (real) {
                real.checked = true;
                real.dispatchEvent(new Event('change', { bubbles: true }));
              }
            }
            const chain = event.target.closest('[data-cj-sheet-chain]');
            if (chain) {
              const real = this.piece.querySelector('[data-cj-chain] input');
              real.checked = chain.checked;
              this.update(false);
            }
            if (event.target.matches('[data-cj-set-size]')) {
              event.target.removeAttribute('aria-invalid');
              // Choosing a size for a piece means wanting it.
              const pick = this.sheet.querySelector(`[data-cj-set-pick="${event.target.dataset.cjSetSize}"]`);
              if (event.target.value && pick.getAttribute('aria-pressed') !== 'true') pick.click();
            }
            this.sheetError('');
            this.sheetTotal();
          });
          // Escape closes the box wherever the focus is (it could slip out of the box, and then Escape did nothing).
          document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && !this.sheet.hidden) this.closeSheet();
          });
          this.sheet.addEventListener('keydown', (event) => {
            if (event.key !== 'Tab') return;
            const all = Array.from(this.sheet.querySelectorAll('button, input, select, a[href]')).filter((x) => x.offsetParent);
            if (!all.length) return;
            if (event.shiftKey && document.activeElement === all[0]) {
              event.preventDefault();
              all[all.length - 1].focus();
            } else if (!event.shiftKey && document.activeElement === all[all.length - 1]) {
              event.preventDefault();
              all[0].focus();
            }
          });
        }
        this.setup(true);
        const wanted = new URLSearchParams(location.search).get('piece');
        const card = wanted && this.querySelector(`.cj-config__card-button[data-handle="${CSS.escape(wanted)}"]`);
        if (card && card.getAttribute('aria-pressed') !== 'true') {
          const chip = this.querySelector(`.cj-config__chip[data-type="${CSS.escape(card.parentElement.dataset.type)}"]`);
          if (chip) this.filter(chip);
          this.choosePiece(card, true);
        }
        // The chosen piece in view in its row.
        const pressed = this.querySelector('.cj-config__card-button[aria-pressed="true"]');
        if (pressed) {
          const row = pressed.closest('.cj-config__cards');
          row.scrollLeft = pressed.parentElement.offsetLeft - row.offsetLeft - 16;
        }
        this.openAtPiece();
      }

      // The page opens at „02“, the piece and its choices (2026-12-31, owner: "when it opens to scroll to point two").
      // Not when the page is reloaded or reached with Back (the browser puts the customer where they were), and not
      // once the customer has already moved the page. „01“ is a little higher.
      openAtPiece() {
        const entry = performance.getEntriesByType('navigation')[0];
        if ((entry && entry.type !== 'navigate') || location.hash || window.scrollY > 4) return;
        if (window.Shopify && window.Shopify.designMode) return;
        let moved = false;
        const touch = () => {
          moved = true;
        };
        const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
        events.forEach((type) => window.addEventListener(type, touch, { passive: true }));
        const go = () =>
          setTimeout(() => {
            events.forEach((type) => window.removeEventListener(type, touch));
            if (!moved) this.toPiece();
          }, 350);
        // The heading's place is final when the fonts are in.
        const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
        Promise.race([fonts, new Promise((resolve) => setTimeout(resolve, 1200))]).then(go);
      }

      // Kinds of piece: only that kind's cards stay.
      filter(chip) {
        this.querySelectorAll('.cj-config__chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
        const type = chip.dataset.type;
        this.querySelectorAll('.cj-config__card').forEach((card) => {
          card.hidden = Boolean(type) && card.dataset.type !== type;
        });
      }

      choosePiece(card, quiet) {
        this.querySelectorAll('.cj-config__card-button').forEach((c) => c.setAttribute('aria-pressed', String(c === card)));
        const handle = card.dataset.handle;
        const url = new URL(location.href);
        url.searchParams.set('piece', handle);
        history.replaceState(null, '', url);

        this.body.setAttribute('aria-busy', 'true');
        // Straight to „02“ (the piece's line, photo and choices), just under the header bar, while it loads; on
        // computers too since 2026-12-22 (owner: "when you pick the jewelry i want it to go to the second point").
        if (!quiet) this.toPiece();
        const done = (html) => {
          this.body.innerHTML = html;
          this.body.removeAttribute('aria-busy');
          this.setup(true);
        };
        // Only the last piece tapped is shown; a slow answer for an earlier one is dropped (the ticket moves on before
        // the cache too, so a slow piece cannot replace a quick one tapped after it).
        const ticket = (this.ticket = (this.ticket || 0) + 1);
        if (this.cache[handle]) return done(this.cache[handle]);
        const load = (tries) =>
          fetch(`${card.dataset.url}?section_id=cj-config-panel`)
            .then((response) => {
              if (!response.ok) throw new Error(response.status);
              return response.text();
            })
            .then((text) => {
              const doc = new DOMParser().parseFromString(text, 'text/html');
              const piece = doc.querySelector('.cj-config__piece');
              if (!piece) throw new Error('no piece');
              this.cache[handle] = piece.outerHTML;
              if (ticket === this.ticket) done(this.cache[handle]);
            })
            .catch(() => {
              if (ticket !== this.ticket) return;
              // Two more tries, then the piece's own page, which always works.
              if (tries > 0) setTimeout(() => load(tries - 1), 900);
              else location.href = card.dataset.url;
            });
        load(2);
      }

      // Only when the photo is not already in full view (under the header bar, above the price bar).
      toPhoto() {
        const header = document.querySelector('.section-header');
        const top = header && header.getBoundingClientRect().bottom > 0 ? header.getBoundingClientRect().bottom : 0;
        // The price bar no longer floats on phones (2026-12-22), so the window's bottom everywhere.
        const bottom = window.innerHeight;
        const box = this.photos.getBoundingClientRect();
        if (box.top >= top - 4 && box.bottom <= bottom + 4) return;
        this.toPiece();
      }

      // Phones: a row that slides fades out at the side where more choices wait.
      edges() {
        this.piece.querySelectorAll('.cj-config__options').forEach((row) => {
          const mark = () => {
            const more = row.scrollWidth - row.clientWidth > 2;
            row.classList.toggle('is-more-right', more && row.scrollLeft + row.clientWidth < row.scrollWidth - 4);
            row.classList.toggle('is-more-left', more && row.scrollLeft > 4);
          };
          if (!row.dataset.cjEdges) {
            row.dataset.cjEdges = '1';
            row.addEventListener('scroll', mark, { passive: true });
          }
          mark();
        });
      }

      toPiece() {
        this.scrollToStep(this.querySelector('.cj-config__step--two'));
      }

      scrollToStep(step) {
        if (!step) return;
        const header = document.querySelector('.section-header');
        const sticky = header && getComputedStyle(header).position === 'sticky';
        const offset = sticky ? header.getBoundingClientRect().height : 0;
        const top = step.getBoundingClientRect().top + window.scrollY - offset - 8;
        window.scrollTo({ top, behavior: this.reduce ? 'auto' : 'smooth' });
      }

      // A new piece in the panel: read its variants and show its first photo.
      setup(fresh) {
        this.piece = this.body.querySelector('.cj-config__piece');
        if (!this.piece) return;
        try {
          this.variants = JSON.parse(this.piece.querySelector('[data-cj-variants]').textContent);
        } catch (e) {
          this.variants = [];
        }
        try {
          this.set = JSON.parse(this.piece.querySelector('[data-cj-set]').textContent);
        } catch (e) {
          this.set = [];
        }
        const stepPiece = this.querySelector('[data-cj-step-piece]');
        if (stepPiece) stepPiece.textContent = this.piece.querySelector('.cj-config__title').textContent.trim();
        if (fresh) {
          this.photos.innerHTML = '';
          const first = this.piece.querySelector('.cj-config__photo-src img');
          if (first) {
            const img = first.cloneNode();
            img.className = 'cj-config__photo is-on';
            img.sizes = '(min-width: 990px) 45vw, 100vw';
            this.photos.appendChild(img);
          }
        }
        this.update(false);
        if (fresh) this.findParts();
        this.edges();
        if (!this.edgesWatch) {
          this.edgesWatch = true;
          window.addEventListener('resize', () => this.piece && this.edges(), { passive: true });
        }
      }

      // Lines from the part each choice changes to its heading (computers). The variant photos of a piece are made
      // from one photo, so the pixels that differ between two variants that differ only in one option are that part.
      findParts() {
        this.anchors = [];
        this.drawLines();
        const token = (this.partsToken = {});
        const base = this.variant;
        if (!base || !base.img) return;
        const hidden = this.groups().map((g) => g.hidden);
        const jobs = this.groups().map((group, i) => {
          if (group.hidden || group.hasAttribute('data-cj-noline') || group.querySelectorAll('input').length < 2) return null;
          // Up to four other photos; the one that differs most shows the part best (silver against white barely differs).
          const seen = new Set([base.img]);
          const others = this.variants
            .filter((v) => v.img && v.options[i] !== base.options[i] && v.options.every((value, k) => k === i || hidden[k] || value === base.options[k]))
            .filter((v) => !seen.has(v.img) && seen.add(v.img))
            .slice(0, 4);
          if (!others.length) return null;
          return Promise.all([this.pixels(base.img), ...others.map((v) => this.pixels(v.img).catch(() => null))])
            .then(([a, ...rest]) => {
              const all = rest.filter(Boolean).map((b) => this.changed(a, b)).filter(Boolean);
              const sum = (on) => on.reduce((t, x) => t + x, 0);
              const best = all.sort((x, y) => sum(y) - sum(x))[0] || null;
              return { group, changed: best };
            })
            .catch(() => null);
        });
        // The page takes the photo's own paper colour, so no square shows round any photo.
        this.pixels(base.img)
          .then((data) => {
            if (token !== this.partsToken) return;
            const at = (x, y) => (y * 96 + x) * 4;
            const corners = [at(1, 1), at(94, 1), at(1, 94), at(94, 94)];
            const rgb = [0, 1, 2].map((c) => Math.round(corners.reduce((t, i) => t + data[i + c], 0) / 4));
            if (rgb.every((v) => v > 225)) this.style.setProperty('--cj-paper', `rgb(${rgb.join(' ')})`);
          })
          .catch(() => {});
        Promise.all(jobs).then((found) => {
          if (token !== this.partsToken) return;
          const chosen = [];
          // The smallest part (a stone) is placed first, as it has the fewest places; the bigger parts fit round it.
          // On computers the choices are then listed in the order of their parts, top to bottom (drawLines).
          const rank = (g) => (g.classList.contains('cj-config__group--metal') ? 1 : g.classList.contains('cj-config__group--stone') ? 2 : 3);
          const area = (on) => on.reduce((t, x) => t + x, 0);
          const placed = [];
          this.anchors = found
            .filter((f) => f && f.changed)
            .sort((a, b) => area(a.changed) - area(b.changed))
            .map(({ group, changed }) => {
              const point = this.pick(changed, chosen, rank(group), placed);
              if (point) chosen.push(point);
              placed.push(changed);
              return { group: this.shown(group), point };
            })
            .filter((f) => f.point);
          this.drawLines(true);
        });
      }

      pixels(src) {
        const size = 96;
        const url = src.replace(/([?&])width=\d+/, `$1width=${size * 2}`);
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => {
            try {
              const canvas = document.createElement('canvas');
              canvas.width = size;
              canvas.height = size;
              const ctx = canvas.getContext('2d', { willReadFrequently: true });
              ctx.drawImage(img, 0, 0, size, size);
              resolve(ctx.getImageData(0, 0, size, size).data);
            } catch (e) {
              reject(e);
            }
          };
          img.onerror = reject;
          img.src = url;
        });
      }

      // The pixels that differ between two photos of the piece (96 × 96).
      changed(a, b) {
        const size = 96;
        const on = new Uint8Array(size * size);
        let count = 0;
        for (let i = 0; i < a.length; i += 4) {
          const d = Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]);
          if (d > 70) {
            on[i / 4] = 1;
            count += 1;
          }
        }
        return count < 4 ? null : on;
      }

      // One point on the part, in % of the photo: inside the part (most changed neighbours), near its middle, a little
      // towards the choices on the right, and never on top of a point already taken by another line.
      pick(on, taken, rank = 0, placed = []) {
        const size = 96;
        let cx = 0;
        let cy = 0;
        let n = 0;
        for (let i = 0; i < on.length; i++) {
          if (!on[i]) continue;
          cx += i % size;
          cy += Math.floor(i / size);
          n += 1;
        }
        cx /= n;
        cy /= n;
        let best = null;
        let bestScore = -Infinity;
        for (let y = 2; y < size - 2; y++) {
          for (let x = 2; x < size - 2; x++) {
            if (!on[y * size + x]) continue;
            let dense = 0;
            for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) dense += on[(y + dy) * size + x + dx];
            const px = ((x + 0.5) / size) * 100;
            const py = ((y + 0.5) / size) * 100;
            const near = taken.reduce((m, t) => Math.min(m, Math.hypot(t.x - px, t.y - py)), Infinity);
            // Lines run level to the right, so their heights stay apart too.
            const level = taken.reduce((m, t) => Math.min(m, Math.abs(t.y - py)), Infinity);
            // Never crowding another dot, and never with its line running right across another part's dot.
            const across = taken.some((t) => t.x > px - 2 && Math.abs(t.y - py) < 9);
            // Its line, level to the right, would run over a smaller part that has a line of its own (a stone).
            let over = 0;
            for (const mask of placed) for (let xx = x + 3; xx < size - 1; xx++) over += mask[y * size + xx];
            const score =
              dense * 2 -
              Math.hypot(x - cx, y - cy) * 0.6 +
              x * 0.12 -
              (near < 13 ? 200 : 0) -
              (level < 7 ? 60 : 0) -
              (across ? 200 : 0) -
              (over > 2 ? 120 : 0);
            if (score > bestScore) {
              bestScore = score;
              best = { x: px, y: py, rank };
            }
          }
        }
        return best;
      }

      drawLines(animate) {
        const svg = this.querySelector('[data-cj-lines]');
        const main = this.querySelector('[data-cj-main]');
        if (!svg || !main) return;
        if (!this.watching && 'ResizeObserver' in window) {
          this.watching = new ResizeObserver(() => this.drawLines(false));
          this.watching.observe(main);
        }
        svg.innerHTML = '';
        // Computers: the choices with a line in the photo's top-to-bottom order of their parts, so no line crosses
        // another (a ring's stone on top puts „Камък“ first). Phones keep the usual order.
        const wide = window.innerWidth >= 990;
        this.groups().forEach((g) => g.style.removeProperty('order'));
        this.piece.querySelectorAll('[data-cj-part-of]').forEach((g) => g.style.removeProperty('order'));
        if (wide && this.anchors && this.anchors.length > 1) {
          const slots = this.anchors.map((a) => Number(getComputedStyle(a.group).order) || 0).sort((x, y) => x - y);
          [...this.anchors].sort((a, b) => a.point.y - b.point.y).forEach((a, n) => a.group.style.setProperty('order', slots[n]));
        }
        if (!this.anchors || !this.anchors.length || !wide) return;
        const box = main.getBoundingClientRect();
        const photo = this.photos.getBoundingClientRect();
        svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
        svg.setAttribute('width', box.width);
        svg.setAttribute('height', box.height);
        const ns = 'http://www.w3.org/2000/svg';
        // Where each line starts and ends; the bends are placed so that no two lines cross.
        const lines = this.anchors
          .filter(({ group }) => !group.hidden && group.querySelector('.cj-config__label'))
          .map(({ group, point }) => {
            const l = group.querySelector('.cj-config__label').getBoundingClientRect();
            return {
              ax: photo.left - box.left + (photo.width * point.x) / 100,
              ay: photo.top - box.top + (photo.height * point.y) / 100,
              ex: l.left - box.left - 12,
              ey: l.top - box.top + l.height / 2,
            };
          });
        const edge = photo.right - box.left + 16;
        const segments = (line, bend) => [
          [line.ax, line.ay, bend, line.ay],
          [bend, line.ay, line.ex - 16, line.ey],
          [line.ex - 16, line.ey, line.ex, line.ey],
        ];
        const cross = (p, q) => {
          const side = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
          const [a, b, c, d] = [[p[0], p[1]], [p[2], p[3]], [q[0], q[1]], [q[2], q[3]]];
          return side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0;
        };
        const orders = (list) => (list.length <= 1 ? [list] : list.flatMap((x, i) => orders(list.filter((_, k) => k !== i)).map((rest) => [x, ...rest])));
        let best = null;
        orders(lines.map((_, i) => i)).forEach((order) => {
          const bends = order.map((k) => Math.max(edge + k * 14, 0));
          let count = 0;
          lines.forEach((li, i) =>
            lines.forEach((lj, j) => {
              if (j <= i) return;
              segments(li, bends[i]).forEach((si) => segments(lj, bends[j]).forEach((sj) => (count += cross(si, sj) ? 1 : 0)));
            })
          );
          if (!best || count < best.count) best = { count, bends };
        });
        lines.forEach((line, n) => {
          const bend = Math.max(line.ax + 24, best.bends[n]);
          const path = document.createElementNS(ns, 'path');
          path.setAttribute('d', `M${line.ax} ${line.ay} H${bend} L${line.ex - 16} ${line.ey} H${line.ex}`);
          path.setAttribute('class', 'cj-config__line');
          const dot = document.createElementNS(ns, 'circle');
          dot.setAttribute('cx', line.ax);
          dot.setAttribute('cy', line.ay);
          dot.setAttribute('r', 4.5);
          dot.setAttribute('class', 'cj-config__dot');
          svg.append(path, dot);
          if (animate && !this.reduce) {
            const length = path.getTotalLength();
            path.style.strokeDasharray = length;
            path.animate([{ strokeDashoffset: length }, { strokeDashoffset: 0 }], {
              duration: 900,
              delay: 120 * n,
              easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
              fill: 'backwards',
            });
            dot.animate([{ opacity: 0, transform: 'scale(0.2)' }, { opacity: 1, transform: 'scale(1)' }], {
              duration: 400,
              delay: 120 * n,
              fill: 'backwards',
            });
          }
        });
      }

      groups() {
        return Array.from(this.piece.querySelectorAll('[data-cj-option]'));
      }

      // The element a group is seen as: a split option is seen as its two rows.
      shown(group) {
        if (!group || !group.classList.contains('cj-config__group--split')) return group;
        return this.piece.querySelector(`[data-cj-part-of="${group.dataset.cjOption}"]`) || group;
      }

      // The size nobody has chosen yet (2026-12-25, as the product page's cj-buy-helpers): Shopify always has some
      // variant, so the first size looked chosen. It shows as not chosen until tapped, and the button asks for it.
      sizePending() {
        return this.groups().find(
          (g) => g.hasAttribute('data-cj-noline') && !g.hidden && g.querySelectorAll('input').length > 1 && !g.dataset.cjTouched
        );
      }

      askSize(group) {
        let note = group.querySelector('.cj-config__need');
        if (!note) {
          note = document.createElement('p');
          note.className = 'cj-config__need';
          note.setAttribute('role', 'alert');
          group.querySelector('.cj-config__options').before(note);
        }
        note.textContent = window.cjSay('Моля, изберете размер.');
        const box = group.getBoundingClientRect();
        const header = document.querySelector('.section-header');
        const top = header ? Math.max(header.getBoundingClientRect().bottom, 0) : 0;
        // Only as far as needed, so on computers the photo and the button stay in view.
        if (box.top < top) this.scrollToStep(group);
        else if (box.bottom > window.innerHeight)
          window.scrollBy({ top: box.bottom - window.innerHeight + 24, behavior: this.reduce ? 'auto' : 'smooth' });
        // The row, not a size: a focus ring round the first size made that size look chosen.
        group.tabIndex = -1;
        group.focus({ preventScroll: true });
      }

      selected() {
        return this.groups().map((group) => {
          const input = group.querySelector('input:checked');
          return input ? input.value : null;
        });
      }

      onChange(event) {
        const input = event.target;
        // A row of a split option („Очи“ / „Камък“): the pair of the two rows chooses the real option value.
        const wrap = input.closest('[data-cj-part-of]');
        if (wrap) {
          const source = this.groups()[Number(wrap.dataset.cjPartOf)];
          const parts = Array.from(wrap.querySelectorAll('[data-cj-part]')).map((f) => {
            const on = f.querySelector('input:checked');
            return on ? on.value : '';
          });
          const values = Array.from(source.querySelectorAll('input'));
          const real =
            values.find((x) => x.value === parts.join(', ')) ||
            values.find((x) => x.value.split(', ').includes(input.value));
          if (real) {
            real.checked = true;
            this.onChange({ target: real });
          }
          return;
        }
        const group = input.closest('[data-cj-option]');
        if (group) {
          group.dataset.cjTouched = '1';
          // A combination that does not exist: keep the value just chosen and take the nearest variant that has it.
          const index = Number(group.dataset.cjOption);
          const wanted = this.selected();
          if (!this.find(wanted)) {
            const hidden = this.groups().map((g) => g.hidden);
            const near = this.variants
              .filter((v) => v.options[index] === input.value)
              .sort((a, b) => this.score(b, wanted, hidden) - this.score(a, wanted, hidden))[0];
            if (near) this.check(near.options);
          }
          this.update(true);
          // A choice that changes the photo brings the photo into view (phones and computers), so the change is seen.
          if (!group.hasAttribute('data-cj-noline')) this.toPhoto();
          return;
        }
        if (input.closest('[data-cj-size]')) {
          this.piece.querySelector('[data-cj-size] [data-cj-chosen]').textContent = input.value;
          this.error('');
        }
        this.update(false);
      }

      score(variant, wanted, hidden) {
        return variant.options.reduce((sum, value, i) => sum + (value === wanted[i] ? (hidden[i] ? 1 : 10) : 0), 0) + (variant.available ? 0.5 : 0);
      }

      check(options) {
        this.groups().forEach((group, i) => {
          const input = Array.from(group.querySelectorAll('input')).find((x) => x.value === options[i]);
          if (input) input.checked = true;
        });
      }

      // The variant for the visible choices; a hidden option (Color, which repeats the material) follows them.
      find(wanted) {
        const hidden = this.groups().map((g) => g.hidden);
        const fits = this.variants.filter((v) => v.options.every((value, i) => hidden[i] || value === wanted[i]));
        return fits.find((v) => v.available) || fits[0];
      }

      update(animate) {
        const variant = this.find(this.selected());
        if (!variant) return;
        this.variant = variant;
        this.check(variant.options);

        this.groups().forEach((group, i) => {
          const chosen = group.querySelector('[data-cj-chosen]');
          if (chosen) chosen.textContent = window.cjSay(variant.options[i]);
        });
        const pending = this.sizePending();
        this.piece.querySelectorAll('[data-cj-option][data-cj-noline]').forEach((group) => {
          group.classList.toggle('is-pending', group === pending);
          const note = group.querySelector('.cj-config__need');
          if (group === pending) {
            const chosen = group.querySelector('[data-cj-chosen]');
            if (chosen) chosen.textContent = window.cjSay('изберете');
          } else if (note) note.remove();
        });
        // The split rows follow the real option; a size further than the first nine opens the whole list.
        this.piece.querySelectorAll('[data-cj-part-of]').forEach((wrap) => {
          const parts = String(variant.options[Number(wrap.dataset.cjPartOf)] || '').split(', ');
          wrap.querySelectorAll('[data-cj-part]').forEach((f, n) => {
            const on = Array.from(f.querySelectorAll('input')).find((x) => x.value === parts[n]);
            if (on) on.checked = true;
            const chosen = f.querySelector('[data-cj-chosen]');
            if (chosen && parts[n]) chosen.textContent = window.cjSay(parts[n].split(' ').slice(1).join(' '));
          });
        });
        this.piece.querySelectorAll('.cj-config__group--many').forEach((g) => {
          const all = Array.from(g.querySelectorAll('input'));
          if (all.findIndex((x) => x.checked) > 8) g.classList.add('is-open');
        });

        // The gold chain waits while a silver material is chosen.
        const chain = this.piece.querySelector('[data-cj-chain]');
        const silver = variant.options.some((value) => /сребро/i.test(value));
        if (chain) {
          chain.hidden = silver;
          if (silver) chain.querySelector('input').checked = false;
        }
        const withChain = chain && !chain.hidden && chain.querySelector('input').checked;

        const rank = (g) => (g.classList.contains('cj-config__group--metal') ? 1 : g.classList.contains('cj-config__group--stone') ? 2 : 3);
        const words = this.groups()
          .filter((g) => !g.hidden && g !== pending && g.querySelectorAll('input').length > 1)
          .sort((a, b) => rank(a) - rank(b))
          .map((g) => window.cjSay(g.querySelector('input:checked').value));
        const size = this.piece.querySelector('[data-cj-size] input:checked');
        if (size) words.push(`${window.cjSay('размер')} ${size.value}`);
        words.forEach((w, i) => { if (/^\d+$/.test(w)) words[i] = `${window.cjSay('размер')} ${w}`; });
        if (withChain) words.push(window.cjSay('със синджир'));
        this.piece.querySelector('[data-cj-now]').textContent = words.join(', ');

        const extra = withChain ? Number(chain.dataset.cjChainPrice) : 0;
        this.piece.querySelector('[data-cj-price]').textContent = this.money(variant.price + extra);
        // Free delivery from €500 (cents), as the product page's bar.
        const free = this.piece.querySelector('[data-cj-free]');
        if (free) free.hidden = variant.price + extra < 50000;
        const compare = this.piece.querySelector('[data-cj-compare]');
        compare.textContent = variant.compare > variant.price ? this.money(variant.compare + extra) : '';
        this.piece.querySelector('[data-cj-link]').href = variant.url;

        const add = this.piece.querySelector('[data-cj-add]');
        add.disabled = !variant.available;
        add.textContent = variant.available ? window.cjSay('Добавете в количката') : window.cjSay('Изчерпано');
        const delivery = this.piece.querySelector('[data-cj-delivery]');
        if (delivery) delivery.hidden = !variant.available;

        this.photo(variant, animate);
        if (this.anchors) requestAnimationFrame(() => this.drawLines(false));
      }

      photo(variant, animate) {
        if (!variant.img || !this.photos) return;
        const current = this.photos.querySelector('.cj-config__photo.is-on');
        if (current && current.dataset.src === variant.img) return;
        const next = document.createElement('img');
        next.className = 'cj-config__photo';
        next.src = variant.img;
        next.srcset = variant.srcset;
        next.sizes = '(min-width: 990px) 45vw, 100vw';
        next.width = 1300;
        next.height = 1300;
        next.alt = `${this.piece.querySelector('.cj-config__title').textContent.trim()}, ${variant.options.join(', ')}`;
        next.dataset.src = variant.img;
        const show = () => {
          this.photos.querySelectorAll('.cj-config__photo').forEach((p) => p !== next && p.classList.contains('is-coming') && p.remove());
          this.photos.appendChild(next);
          const settle = () => {
            this.photos.querySelectorAll('.cj-config__photo').forEach((p) => p !== next && p.remove());
            // Opened: no animation may start again (the plain fade-in restarted from nothing and made it blink).
            if (next.classList.contains('is-coming')) next.style.animation = 'none';
            next.classList.remove('is-coming');
            next.classList.add('is-on');
          };
          if (!animate || this.reduce || !current) return settle();
          next.classList.add('is-coming');
          next.addEventListener('animationend', settle, { once: true });
        };
        // Opened only when the photo is ready, so a slow phone never sees an empty circle.
        next.decode().then(show, show);
      }

      money(cents) {
        // The shop's own format, read from a printed sample of 1234.56 („€1.234,56“); whole euros drop the cents,
        // as money_without_trailing_zeros does.
        const sample = this.dataset.money || '€1.234,56';
        const match = sample.match(/1(\D?)234(\D)56/);
        const thousands = match ? match[1] : '';
        const decimal = match ? match[2] : ',';
        const whole = Math.floor(cents / 100)
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, thousands);
        const rest = cents % 100;
        const number = rest ? `${whole}${decimal}${String(rest).padStart(2, '0')}` : whole;
        return sample.replace(/1\D?234\D56/, number);
      }

      error(text) {
        const box = this.piece.querySelector('[data-cj-error]');
        box.textContent = text;
        box.hidden = !text;
      }

      // The finishing box: the piece, its choices, size, chain, the rest of its set and the total.
      openSheet() {
        if (!this.sheet || !this.variant) return;
        const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
        const title = this.piece.querySelector('.cj-config__title').textContent.trim();
        const type = this.piece.querySelector('.cj-config__type').textContent.trim();
        const rank = (g) => (g.classList.contains('cj-config__group--metal') ? 1 : g.classList.contains('cj-config__group--stone') ? 2 : 3);
        const rows = this.groups()
          .filter((g) => !g.hidden && g.querySelectorAll('input').length > 1)
          .sort((a, b) => rank(a) - rank(b))
          .map((g) => {
            const auto = !g.dataset.cjTouched;
            return `<div${auto ? ' class="is-auto"' : ''}><dt>${esc(g.querySelector('.cj-config__label').textContent)}</dt><dd>${esc(
              window.cjSay(g.querySelector('input:checked').value)
            )}</dd></div>`;
          })
          .join('');
        // A gentle reminder (2026-12-22, owner: "people might choose just the metal … make them choose a stone … not
        // annoying"): choices the customer never touched are marked with a ruby dot and named in one line; nothing is
        // blocked, „Промени избора“ goes straight to the first of them.
        const autoGroups = this.groups().filter((g) => !g.hidden && g.querySelectorAll('input').length > 1 && !g.dataset.cjTouched);
        const reminder = autoGroups.length
          ? `<p class="cj-sheet__check"><span class="cj-sheet__dot" aria-hidden="true"></span>${
              autoGroups.length === 1 ? window.cjSay('Отбелязаният избор е') : window.cjSay('Отбелязаните избори са')
            }${window.cjSay(' по подразбиране. Ако искате друг, натиснете „Промени избора“.')}</p>`
          : '';
        let html = `
          <div class="cj-sheet__piece">
            <img src="${esc(this.variant.img.replace(/([?&])width=\d+/, '$1width=300'))}" alt="" width="96" height="96">
            <div>
              <p class="cj-sheet__type">${esc(type)}</p>
              <p class="cj-sheet__name">${esc(title)}</p>
              <dl class="cj-sheet__choices">${rows}</dl>
              ${reminder}
              <button type="button" class="cj-sheet__change link" data-cj-change>${window.cjSay('Промени избора')}</button>
            </div>
          </div>`;

        const sizes = this.piece.querySelector('[data-cj-size]');
        if (sizes) {
          const now = sizes.querySelector('input:checked');
          const pills = Array.from(sizes.querySelectorAll('input'))
            .map(
              (x) => `<label class="cj-config__option cj-config__option--pill"><input type="radio" name="cj-sheet-size" value="${esc(x.value)}"${
                now && now.value === x.value ? ' checked' : ''
              }><span class="cj-config__pill">${esc(x.value)}</span></label>`
            )
            .join('');
          html += `<fieldset class="cj-sheet__block" data-cj-sheet-size><legend class="cj-sheet__label">${window.cjSay('Размер')}</legend><div class="cj-sheet__row">${pills}</div></fieldset>`;
        }

        const chain = this.piece.querySelector('[data-cj-chain]');
        if (chain && !chain.hidden) {
          const photo = chain.querySelector('img');
          html += `<div class="cj-sheet__block"><p class="cj-sheet__label">${window.cjSay('Синджир')}</p><label class="cj-config__chain-row">
            <input type="checkbox" data-cj-sheet-chain${chain.querySelector('input').checked ? ' checked' : ''}>
            ${photo ? `<img class="cj-config__chain-photo" src="${esc(photo.src)}" alt="" width="80" height="80">` : ''}
            <span class="cj-config__chain-words"><span>${window.cjSay('Добавете синджир')}</span><span class="cj-config__chain-price">${esc(
              this.money(Number(chain.dataset.cjChainPrice))
            )}</span></span></label></div>`;
        }

        this.setItems = this.matchSet();
        if (this.setItems.length) {
          const cards = this.setItems
            .map((item, n) => {
              const sizeSelect = item.sizes.length
                ? `<select class="cj-sheet__select" data-cj-set-size="${n}" aria-label="${window.cjSay('Размер за')} ${esc(item.title)}"><option value="">${window.cjSay('Размер')}</option>${item.sizes
                    .map((v) => `<option value="${esc(v)}">${esc(v)}</option>`)
                    .join('')}</select>`
                : '';
              return `<li class="cj-sheet__set-card">
                <img src="${esc(item.variant.img)}" alt="" width="120" height="120" loading="lazy">
                <p class="cj-sheet__set-name">${esc(item.title)}</p>
                <p class="cj-sheet__set-price">${esc(this.money(item.variant.price))}</p>
                ${sizeSelect}
                <button type="button" class="cj-sheet__set-add" data-cj-set-pick="${n}" aria-pressed="false">${window.cjSay('Добавете')}</button>
              </li>`;
            })
            .join('');
          html += `<div class="cj-sheet__block cj-sheet__set"><p class="cj-sheet__label">${window.cjSay('Допълнете комплекта')}</p>
            <p class="cj-sheet__hint">${window.cjSay('В същото злато')}${this.stoneValue() ? window.cjSay(' и камък') : ''}${window.cjSay(' като вашето бижу.')}</p>
            <ul class="cj-sheet__set-list" role="list">${cards}</ul></div>`;
        }

        // Engraving (2026-12-22): its row lives in a hidden holder and is moved into the box, so the text survives.
        const engrave = this.querySelector('[data-cj-engrave]');
        const holder = this.querySelector('[data-cj-engrave-holder]');
        if (engrave && holder) {
          holder.appendChild(engrave);
          html += `<div class="cj-sheet__block" data-cj-engrave-slot><p class="cj-sheet__label">${window.cjSay('Гравиране')}</p></div>`;
        }
        if (this.variant.available) {
          html += `<p class="cj-sheet__delivery"><strong>${window.cjSay('Доставка:')}</strong> ${window.cjSay('3–5 работни дни')}</p>`;
        }
        this.sheet.querySelector('[data-cj-sheet-body]').innerHTML = html;
        const slot = this.sheet.querySelector('[data-cj-engrave-slot]');
        if (slot && engrave) slot.appendChild(engrave);
        if (!this.engraveWatch) {
          this.engraveWatch = true;
          this.sheet.addEventListener('cj-engrave-change', () => this.sheetTotal());
        }
        this.sheetError('');
        this.sheetTotal();
        this.lastFocus = document.activeElement;
        this.sheet.hidden = false;
        document.documentElement.classList.add('cj-sheet-open');
        requestAnimationFrame(() => {
          this.sheet.classList.add('is-open');
          this.sheet.querySelector('.cj-sheet__box').focus();
        });
      }

      closeSheet() {
        if (!this.sheet || this.sheet.hidden) return;
        this.sheet.classList.remove('is-open');
        document.documentElement.classList.remove('cj-sheet-open');
        const done = () => {
          this.sheet.hidden = true;
        };
        if (this.reduce) done();
        else setTimeout(done, 350);
        if (this.lastFocus && this.lastFocus.focus) this.lastFocus.focus({ preventScroll: true });
      }

      metalValue() {
        const g = this.groups().find((x) => x.classList.contains('cj-config__group--metal') && !x.hidden);
        return g ? g.querySelector('input:checked').value : '';
      }

      stoneValue() {
        const g = this.groups().find((x) => x.classList.contains('cj-config__group--stone'));
        return g ? g.querySelector('input:checked').value : '';
      }

      // Each other piece of the set in the metal (and stone) chosen here; left out when it has no such metal.
      matchSet() {
        const metal = this.metalValue().toLowerCase();
        const stone = this.stoneValue().toLowerCase();
        const colour = (v) => (v.match(/жълто и бяло|розово и бяло|жълто|бяло|розово|сребро с родий|сребро с патина|сребро/) || [''])[0];
        return (this.set || [])
          .map((piece) => {
            const names = piece.names.map((n) => n.toLowerCase());
            const mi = names.findIndex((n) => /материал|метал|material/.test(n));
            const si = names.findIndex((n) => /камък/.test(n));
            const zi = names.findIndex((n) => /size|размер/.test(n));
            const fits = piece.variants.filter((v) => {
              if (!v.available) return false;
              if (mi >= 0 && metal) {
                const value = v.options[mi].toLowerCase();
                if (value !== metal && colour(value) !== colour(metal)) return false;
              }
              if (si >= 0 && stone && piece.variants.some((x) => x.options[si].toLowerCase() === stone)) {
                if (v.options[si].toLowerCase() !== stone) return false;
              }
              return true;
            });
            if (!fits.length) return null;
            const sizes = zi >= 0 ? [...new Set(fits.map((v) => v.options[zi]))] : Array.isArray(piece.sizes) ? piece.sizes : [];
            return { title: piece.title, url: piece.url, variant: fits[0], fits, zi, asProperty: zi < 0 && sizes.length > 0, sizes };
          })
          .filter(Boolean);
      }

      sheetTotal() {
        if (!this.sheet || !this.variant) return;
        let total = this.variant.price;
        const chain = this.piece.querySelector('[data-cj-chain]');
        if (chain && !chain.hidden && chain.querySelector('input').checked) total += Number(chain.dataset.cjChainPrice);
        this.sheet.querySelectorAll('[data-cj-set-pick][aria-pressed="true"]').forEach((b) => {
          total += this.setItems[Number(b.dataset.cjSetPick)].variant.price;
        });
        if (window.cjEngraving) total += window.cjEngraving.price(this.sheet);
        this.sheet.querySelector('[data-cj-sheet-total]').textContent = this.money(total);
        const free = this.sheet.querySelector('[data-cj-sheet-free]');
        if (free) free.hidden = total < 50000;
      }

      sheetError(text) {
        if (!this.sheet) return;
        const box = this.sheet.querySelector('[data-cj-sheet-error]');
        box.textContent = text;
        box.hidden = !text;
      }

      add() {
        const sizes = this.piece.querySelector('[data-cj-size]');
        const size = sizes && sizes.querySelector('input:checked');
        if (sizes && !size) {
          this.sheetError(window.cjSay('Моля, изберете размер.'));
          return;
        }
        const engrave = window.cjEngraving ? window.cjEngraving.read(this.sheet) : null;
        if (engrave && engrave.error) return;
        const items = [{ id: this.variant.id, quantity: 1 }];
        if (size) items[0].properties = { Размер: size.value };
        if (engrave) {
          items[0].properties = Object.assign(items[0].properties || {}, { Гравиране: engrave.text });
          const title = this.piece.querySelector('.cj-config__title');
          items.push({ id: engrave.id, quantity: 1, properties: { Бижу: title ? title.textContent.trim() : '', Текст: engrave.text } });
        }
        const chain = this.piece.querySelector('[data-cj-chain]');
        if (chain && !chain.hidden && chain.querySelector('input').checked) items.push({ id: Number(chain.dataset.cjChain), quantity: 1 });

        let missing = '';
        this.sheet.querySelectorAll('[data-cj-set-pick][aria-pressed="true"]').forEach((b) => {
          const n = Number(b.dataset.cjSetPick);
          const item = this.setItems[n];
          const select = this.sheet.querySelector(`[data-cj-set-size="${n}"]`);
          if (item.sizes.length) {
            if (!select || !select.value) {
              if (!missing && select) {
                select.setAttribute('aria-invalid', 'true');
                // Centre, not nearest: the error line then appears above the button and would cover a box at the edge. 
                select.scrollIntoView({ behavior: this.reduce ? 'auto' : 'smooth', block: 'center', inline: 'nearest' });
                select.focus({ preventScroll: true });
              }
              missing = missing || `${window.cjSay('Моля, изберете размер за')} „${item.title}“.`;
              return;
            }
            if (item.asProperty) items.push({ id: item.variant.id, quantity: 1, properties: { Размер: select.value } });
            else {
              const v = item.fits.find((x) => x.options[item.zi] === select.value) || item.variant;
              items.push({ id: v.id, quantity: 1 });
            }
          } else items.push({ id: item.variant.id, quantity: 1 });
        });
        if (missing) {
          this.sheetError(missing);
          return;
        }

        const button = this.sheet.querySelector('[data-cj-sheet-add]');
        button.setAttribute('aria-busy', 'true');
        button.disabled = true;
        const drawer = document.querySelector('cart-drawer');
        const body = { items };
        if (drawer) {
          body.sections = drawer.getSectionsToRender().map((s) => s.id);
          body.sections_url = location.pathname;
        }
        fetch(`${window.routes ? window.routes.cart_add_url : '/cart/add'}.js`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(body),
        })
          .then((response) => response.json())
          .then((response) => {
            if (response.status) throw new Error(response.description || response.message);
            this.lastFocus = null;
            this.closeSheet();
            if (!drawer) {
              location.href = window.routes ? window.routes.cart_url : '/cart';
              return;
            }
            drawer.classList.remove('is-empty');
            setTimeout(() => drawer.renderContents(response), this.reduce ? 0 : 300);
          })
          .catch((e) => this.sheetError(e.message || window.cjSay('Нещо се обърка. Моля, опитайте отново.')))
          .finally(() => {
            button.removeAttribute('aria-busy');
            button.disabled = false;
          });
      }
    }
  );
}
