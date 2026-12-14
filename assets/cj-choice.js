// The band „Изберете злато и камък“ in a collection (snippets/cj-collection-extras.liquid, part 'choice'; 2026-12-14,
// owner: the circles „to move like in this section Вие избирате златото и камъка“). One gold and one stone carry the
// ring. When the band comes into view the ring walks over the golds and the stones once, then rests on the first ones
// (or on the open collection's own colour); a pointer, a finger or the keyboard moves it and stops the walk.
if (!customElements.get('cj-choice')) {
  customElements.define(
    'cj-choice',
    class extends HTMLElement {
      connectedCallback() {
        this.sets = Array.from(this.querySelectorAll('.cj-choice__set')).map((set) =>
          Array.from(set.querySelectorAll('.cj-choice__item'))
        );
        this.home = this.sets.map((items) => Math.max(0, items.findIndex((item) => item.hasAttribute('aria-current'))));
        this.sets.forEach((items, s) => {
          this.ring(s, this.home[s]);
          items.forEach((item, i) => {
            const pick = () => {
              this.stop();
              this.ring(s, i);
            };
            item.addEventListener('pointerenter', pick);
            item.addEventListener('focus', pick);
          });
        });
        this.walkOnce();
      }

      disconnectedCallback() {
        this.stop();
      }

      ring(s, i) {
        this.sets[s].forEach((item, n) => item.classList.toggle('is-on', n === i));
      }

      walkOnce() {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
        const steps = [];
        this.sets.forEach((items, s) => {
          for (let n = 1; n <= items.length; n += 1) steps.push([s, (this.home[s] + n) % items.length]);
        });
        this.watch = new IntersectionObserver(
          (entries) => {
            if (!entries.some((entry) => entry.isIntersecting)) return;
            this.watch.disconnect();
            const step = () => {
              const next = steps.shift();
              if (!next) return;
              this.ring(next[0], next[1]);
              this.timer = setTimeout(step, 650);
            };
            this.timer = setTimeout(step, 600);
          },
          { threshold: 0.6 }
        );
        this.watch.observe(this);
      }

      stop() {
        clearTimeout(this.timer);
        if (this.watch) this.watch.disconnect();
      }
    }
  );
}
