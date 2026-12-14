// „Нашите камъни“ on the About page (sections/cj-about-stones.liquid, 2026-12-14): the points on the photograph, the
// circles under the text and the label show one stone. It walks over the stones once when the photograph is in view; a
// pointer, a finger or the keyboard chooses and stops the walk. Nothing moves with reduced motion.
if (!customElements.get('cj-about-stones')) {
  customElements.define(
    'cj-about-stones',
    class extends HTMLElement {
      connectedCallback() {
        this.labels = Array.from(this.querySelectorAll('[data-stone-label]'));
        this.buttons = Array.from(this.querySelectorAll('[data-stone]'));
        this.buttons.forEach((button) => {
          const pick = () => {
            this.stop();
            this.show(Number(button.dataset.stone));
          };
          button.addEventListener('click', pick);
          button.addEventListener('focus', () => {
            if (button.matches(':focus-visible')) pick();
          });
          button.addEventListener('pointerenter', (event) => {
            if (event.pointerType === 'mouse') pick();
          });
        });
        this.walkOnce();
      }

      disconnectedCallback() {
        this.stop();
      }

      show(index) {
        this.labels.forEach((label) => {
          label.hidden = Number(label.dataset.stoneLabel) !== index;
        });
        this.buttons.forEach((button) => {
          const on = Number(button.dataset.stone) === index;
          button.classList.toggle('is-on', on);
          if (button.hasAttribute('aria-pressed')) button.setAttribute('aria-pressed', String(on));
        });
      }

      walkOnce() {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
        const labels = this.querySelector('.cj-stones-story__labels');
        this.watch = new IntersectionObserver(
          (entries) => {
            if (!entries.some((entry) => entry.isIntersecting)) return;
            this.watch.disconnect();
            // A walk of its own accord is not read out; a choice is.
            labels.setAttribute('aria-live', 'off');
            let next = 1;
            const step = () => {
              this.show(next % this.labels.length);
              next += 1;
              if (next <= this.labels.length) this.timer = setTimeout(step, 1600);
              else labels.setAttribute('aria-live', 'polite');
            };
            this.timer = setTimeout(step, 1600);
          },
          { threshold: 0.5 }
        );
        this.watch.observe(this.querySelector('.cj-stones-story__media'));
      }

      stop() {
        clearTimeout(this.timer);
        if (this.watch) this.watch.disconnect();
        this.querySelector('.cj-stones-story__labels').setAttribute('aria-live', 'polite');
      }
    }
  );
}
