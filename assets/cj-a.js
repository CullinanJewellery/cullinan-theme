// Home page A (sections/cj-a-stage.liquid): the chosen stone and gold change the ring, the price, the link and, for a
// stone, the colour of the whole page.
if (!customElements.get('cj-a-stage')) {
  customElements.define(
    'cj-a-stage',
    class extends HTMLElement {
      connectedCallback() {
        this.ring = this.querySelector('[data-cja-ring]');
        this.addEventListener('change', (event) => this.show(event.target.name === 'cja-gold' ? 'gold' : 'stone'));
        // A page opened again with Back keeps the browser's own choice of the radios.
        const start = () => this.show('');
        if (document.readyState === 'complete') start();
        else {
          start();
          window.addEventListener('load', start, { once: true });
        }
      }

      show(from) {
        const stone = this.querySelector('input[name="cja-stone"]:checked');
        const gold = this.querySelector('input[name="cja-gold"]:checked');
        if (!stone || !gold) return;
        const key = `${stone.value}-${gold.value}`;
        const data = this.querySelector(`[data-cja-variant="${key}"]`);
        if (!data) return;
        const root = document.documentElement.style;
        root.setProperty('--cja-ground', stone.dataset.ground);
        root.setProperty('--cja-ink', stone.dataset.ink);
        this.querySelector('[data-cja-now]').textContent = `${stone.dataset.name}, ${gold.dataset.name}`;
        this.querySelector('[data-cja-price]').textContent = data.dataset.price;
        const was = this.querySelector('[data-cja-was]');
        was.textContent = data.dataset.was;
        was.hidden = !data.dataset.was;
        this.querySelector('[data-cja-link]').href = data.dataset.url;
        this.swap(key, data, from, `${stone.dataset.name}, ${gold.dataset.name}`);
      }

      swap(key, data, from, words) {
        if ((this.current || 'cherven-zhalto') === key) return;
        this.current = key;
        const old = this.ring.querySelector('img:last-of-type');
        const img = new Image();
        img.sizes = old.sizes;
        img.srcset = data.dataset.srcset;
        img.src = data.dataset.src;
        img.width = img.height = 1300;
        img.alt = `${old.alt.split(',')[0]}, ${words}`;
        const put = () => {
          if (this.current !== key) return;
          img.className = from ? `is-coming is-coming--${from}` : '';
          this.ring.append(img);
          const clean = () => this.ring.querySelectorAll('img').forEach((other) => other !== img && this.current === key && other.remove());
          if (from && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
            img.addEventListener('animationend', clean, { once: true });
            setTimeout(clean, 1200);
          } else clean();
        };
        // Shown only when the picture is ready, so a slow phone never sees an empty stage.
        img.decode().then(put, put);
      }
    }
  );
}
