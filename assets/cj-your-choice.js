// „Your choice“ band (sections/cj-your-choice.liquid, 2026-12-13): the chosen gold and stone pick one of the piece's
// own photos, its price and its link. The new photo opens in a circle from the part that changed.
if (!customElements.get('cj-your-choice')) {
  customElements.define(
    'cj-your-choice',
    class extends HTMLElement {
      connectedCallback() {
        this.photos = Array.from(this.querySelectorAll('.your-choice__photo'));
        if (!this.photos.length) return;
        // A combination with no photo yet is not offered.
        this.querySelectorAll('input[type="radio"]').forEach((input) => {
          const key = input.name.indexOf('cj-gold') === 0 ? 'gold' : 'stone';
          if (!this.photos.some((photo) => photo.dataset[key] === input.value)) input.closest('label').hidden = true;
        });
        this.addEventListener('change', (event) => {
          this.stop();
          this.show(event.target.name.indexOf('cj-gold') === 0 ? 'gold' : 'stone');
        });
        this.addEventListener('pointerdown', () => this.stop());
        this.addEventListener('keydown', () => this.stop());
        this.show('stone');
        this.playOnce();
      }

      disconnectedCallback() {
        this.stop();
        if (this.watch) this.watch.disconnect();
      }

      input(key) {
        return this.querySelector(`input[name^="cj-${key}"]:checked`);
      }

      show(from) {
        const gold = this.input('gold');
        const stone = this.input('stone');
        const next = this.photos.find((p) => p.dataset.gold === gold.value && p.dataset.stone === stone.value);
        if (!next) return;

        this.querySelector('[data-cj-now]').textContent = `${gold.dataset.name}, ${stone.dataset.name}`;
        this.querySelector('[data-cj-price]').textContent = next.dataset.price;
        this.querySelector('[data-cj-link]').href = next.dataset.url;
        this.photos.forEach((p) => (p === next ? p.removeAttribute('aria-hidden') : p.setAttribute('aria-hidden', 'true')));

        // A quick second tap: the photo still opening becomes the one underneath.
        const coming = this.photos.find((p) => p.classList.contains('is-coming'));
        if (coming) this.settle(coming);
        if (next.classList.contains('is-on')) return;

        next.style.setProperty('--from-x', `var(--${from}-x)`);
        next.style.setProperty('--from-y', `var(--${from}-y)`);
        const open = () => {
          if (this.input('gold').value !== next.dataset.gold || this.input('stone').value !== next.dataset.stone) return;
          next.classList.add('is-coming');
          next.addEventListener('animationend', () => next.classList.contains('is-coming') && this.settle(next), { once: true });
        };
        // Opened only when the photo is ready, so a slow phone never sees an empty circle.
        next.loading = 'eager';
        next.decode().then(open, open);
      }

      settle(photo) {
        this.photos.forEach((p) => p.classList.remove('is-on', 'is-coming'));
        photo.classList.add('is-on');
      }

      // Once, when the band is in view: two combinations, then back to the first. Any tap or key stops it.
      playOnce() {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
        const steps = [
          ['stone', '1'],
          ['gold', '2'],
          ['stone', '2'],
          ['gold', '0'],
          ['stone', '0'],
        ];
        this.watch = new IntersectionObserver(
          (entries) => {
            if (!entries.some((entry) => entry.isIntersecting)) return;
            this.watch.disconnect();
            let i = 0;
            const step = () => {
              const [key, value] = steps[i];
              const input = this.querySelector(`input[name^="cj-${key}"][value="${value}"]`);
              if (input && !input.closest('label').hidden) {
                input.checked = true;
                this.show(key);
              }
              i += 1;
              this.timer = i < steps.length ? setTimeout(step, 950) : null;
            };
            this.timer = setTimeout(step, 700);
          },
          { threshold: 0.6 }
        );
        this.watch.observe(this.querySelector('.your-choice__stage'));
      }

      stop() {
        clearTimeout(this.timer);
        if (this.watch) this.watch.disconnect();
      }
    }
  );
}
