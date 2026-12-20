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
            img.sizes = '(min-width: 990px) 55vw, 100vw';
            this.photos.appendChild(img);
          }
        }
        this.update(false);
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
      }

      photo(variant, animate) {
        if (!variant.img || !this.photos) return;
        const current = this.photos.querySelector('.cj-config__photo.is-on');
        if (current && current.dataset.src === variant.img) return;
        const next = document.createElement('img');
        next.className = 'cj-config__photo';
        next.src = variant.img;
        next.srcset = variant.srcset;
        next.sizes = '(min-width: 990px) 55vw, 100vw';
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
