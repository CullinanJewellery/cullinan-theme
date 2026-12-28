// Home page of the test theme. Three small things: the header is clear over the first photo and white after it; the row
// of pieces slides with its arrows; the chosen stone and gold change the ring, its price and its link (nothing else).
(() => {
  const hero = document.querySelector('[data-cja-hero]');
  const header = document.querySelector('.section-header');
  if (hero && header) {
    const root = document.documentElement;
    const measure = () => root.style.setProperty('--cja-header', `${header.offsetHeight}px`);
    const see = () => root.classList.toggle('cja-clear', hero.getBoundingClientRect().bottom > header.offsetHeight * 2 && window.scrollY < 80);
    measure();
    see();
    new ResizeObserver(measure).observe(header);
    window.addEventListener('scroll', see, { passive: true });
  }
})();

if (!customElements.get('cj-a-slide')) {
  customElements.define(
    'cj-a-slide',
    class extends HTMLElement {
      connectedCallback() {
        this.row = this.querySelector('[data-cja-row]');
        this.arrows = this.querySelectorAll('[data-cja-go]');
        this.arrows.forEach((arrow) =>
          arrow.addEventListener('click', () => {
            const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
            this.row.scrollBy({ left: Number(arrow.dataset.cjaGo) * this.row.clientWidth, behavior: calm ? 'auto' : 'smooth' });
          })
        );
        this.row.addEventListener('scroll', () => this.mark(), { passive: true });
        new ResizeObserver(() => this.mark()).observe(this.row);
      }

      mark() {
        const { scrollLeft, clientWidth, scrollWidth } = this.row;
        this.arrows.forEach((arrow) => {
          arrow.disabled = Number(arrow.dataset.cjaGo) < 0 ? scrollLeft < 4 : scrollLeft + clientWidth > scrollWidth - 4;
        });
      }
    }
  );
}

if (!customElements.get('cj-a-stage')) {
  customElements.define(
    'cj-a-stage',
    class extends HTMLElement {
      connectedCallback() {
        this.ring = this.querySelector('[data-cja-ring]');
        this.addEventListener('change', () => this.show());
        this.show();
        // A page opened again with Back keeps the browser's own choice of the radios.
        if (document.readyState !== 'complete') window.addEventListener('load', () => this.show(), { once: true });
      }

      show() {
        const stone = this.querySelector('input[name="cja-stone"]:checked');
        const gold = this.querySelector('input[name="cja-gold"]:checked');
        if (!stone || !gold) return;
        const key = `${stone.value}-${gold.value}`;
        const data = this.querySelector(`[data-cja-variant="${key}"]`);
        if (!data) return;
        const words = `${gold.dataset.name}, ${stone.dataset.name}`;
        this.querySelector('[data-cja-now]').textContent = words;
        this.querySelector('[data-cja-price]').textContent = data.dataset.price;
        const was = this.querySelector('[data-cja-was]');
        was.textContent = data.dataset.was;
        was.hidden = !data.dataset.was;
        this.querySelector('[data-cja-link]').href = data.dataset.url;
        this.swap(key, data, words);
      }

      swap(key, data, words) {
        if ((this.current || 'cherven-zhalto') === key) return;
        this.current = key;
        const old = this.ring.querySelector('img');
        const img = new Image();
        img.sizes = old.sizes;
        img.srcset = data.dataset.srcset;
        img.src = data.dataset.src;
        img.width = img.height = 1300;
        img.alt = `${old.alt.split(',')[0]}, ${words}`;
        // Shown only when the picture is ready, so a slow phone never sees an empty place.
        const put = () => this.current === key && this.ring.replaceChildren(img);
        img.decode().then(put, put);
      }
    }
  );
}
