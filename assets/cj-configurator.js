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
          if (event.target.closest('[data-cj-add]')) this.add();
        });

        const startChip = this.querySelector('.cj-config__chip[aria-pressed="true"]');
        if (startChip) this.filter(startChip);
        const firstHandle = this.querySelector('[data-cj-first]')?.dataset.cjFirst;
        this.querySelectorAll('.cj-config__card-button').forEach((c) =>
          c.setAttribute('aria-pressed', String(c.dataset.handle === firstHandle))
        );
        this.setup(true);
        const wanted = new URLSearchParams(location.search).get('piece');
        const card = wanted && this.querySelector(`.cj-config__card-button[data-handle="${CSS.escape(wanted)}"]`);
        if (card && card.getAttribute('aria-pressed') !== 'true') {
          const chip = this.querySelector(`.cj-config__chip[data-type="${CSS.escape(card.parentElement.dataset.type)}"]`);
          if (chip) this.filter(chip);
          this.choosePiece(card, true);
        }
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
        const done = (html) => {
          this.body.innerHTML = html;
          this.body.removeAttribute('aria-busy');
          this.setup(true);
          if (!quiet && window.innerWidth < 990) this.photos.scrollIntoView({ behavior: this.reduce ? 'auto' : 'smooth', block: 'start' });
        };
        if (this.cache[handle]) return done(this.cache[handle]);
        fetch(`${card.dataset.url}?section_id=cj-config-panel`)
          .then((response) => response.text())
          .then((text) => {
            const doc = new DOMParser().parseFromString(text, 'text/html');
            const piece = doc.querySelector('.cj-config__piece');
            if (!piece) throw new Error('no piece');
            this.cache[handle] = piece.outerHTML;
            done(this.cache[handle]);
          })
          .catch(() => {
            // The piece's own page always works.
            location.href = card.dataset.url;
          });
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
          const other = this.variants.find(
            (v) => v.img && v.img !== base.img && v.options[i] !== base.options[i] && v.options.every((value, k) => k === i || hidden[k] || value === base.options[k])
          );
          if (!other) return null;
          return Promise.all([this.pixels(base.img), this.pixels(other.img)])
            .then(([a, b]) => ({ group, changed: this.changed(a, b) }))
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
          this.anchors = found
            .filter((f) => f && f.changed)
            .map(({ group, changed }) => {
              const point = this.pick(changed, chosen);
              if (point) chosen.push(point);
              return { group, point };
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
      pick(on, taken) {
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
            const score = dense * 2 - Math.hypot(x - cx, y - cy) * 0.6 + x * 0.12 - (near < 9 ? 200 : 0) - (level < 7 ? 60 : 0);
            if (score > bestScore) {
              bestScore = score;
              best = { x: px, y: py };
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
        if (!this.anchors || !this.anchors.length || window.innerWidth < 990) return;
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

      selected() {
        return this.groups().map((group) => {
          const input = group.querySelector('input:checked');
          return input ? input.value : null;
        });
      }

      onChange(event) {
        const input = event.target;
        const group = input.closest('[data-cj-option]');
        if (group) {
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
          if (chosen) chosen.textContent = variant.options[i];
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
          .filter((g) => !g.hidden && g.querySelectorAll('input').length > 1)
          .sort((a, b) => rank(a) - rank(b))
          .map((g) => g.querySelector('input:checked').value);
        const size = this.piece.querySelector('[data-cj-size] input:checked');
        if (size) words.push(`размер ${size.value}`);
        words.forEach((w, i) => { if (/^\d+$/.test(w)) words[i] = `размер ${w}`; });
        if (withChain) words.push('с верижка');
        this.piece.querySelector('[data-cj-now]').textContent = words.join(', ');

        const extra = withChain ? Number(chain.dataset.cjChainPrice) : 0;
        this.piece.querySelector('[data-cj-price]').textContent = this.money(variant.price + extra);
        const compare = this.piece.querySelector('[data-cj-compare]');
        compare.textContent = variant.compare > variant.price ? this.money(variant.compare + extra) : '';
        this.piece.querySelector('[data-cj-link]').href = variant.url;

        const add = this.piece.querySelector('[data-cj-add]');
        add.disabled = !variant.available;
        add.textContent = variant.available ? 'Добавете в количката' : 'Изчерпано';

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

      add() {
        const sizes = this.piece.querySelector('[data-cj-size]');
        const size = sizes && sizes.querySelector('input:checked');
        if (sizes && !size) {
          this.error('Моля, изберете размер.');
          sizes.scrollIntoView({ behavior: this.reduce ? 'auto' : 'smooth', block: 'center' });
          return;
        }
        const items = [{ id: this.variant.id, quantity: 1 }];
        if (size) items[0].properties = { Размер: size.value };
        const chain = this.piece.querySelector('[data-cj-chain]');
        if (chain && !chain.hidden && chain.querySelector('input').checked) items.push({ id: Number(chain.dataset.cjChain), quantity: 1 });

        const button = this.piece.querySelector('[data-cj-add]');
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
            if (!drawer) {
              location.href = window.routes ? window.routes.cart_url : '/cart';
              return;
            }
            drawer.classList.remove('is-empty');
            drawer.renderContents(response);
          })
          .catch((e) => this.error(e.message || 'Нещо се обърка. Моля, опитайте отново.'))
          .finally(() => {
            button.removeAttribute('aria-busy');
            button.disabled = !this.variant.available;
          });
      }
    }
  );
}
