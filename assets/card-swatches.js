if (!customElements.get('card-swatches')) {
  customElements.define(
    'card-swatches',
    class CardSwatches extends HTMLElement {
      connectedCallback() {
        this.buttons = Array.from(this.querySelectorAll('.card__swatch button'));
        if (!this.buttons.length) return;

        this.image = this.querySelector('.card__media img');
        this.price = this.querySelector('.price');
        this.card = this.querySelector('.card');
        this.media = this.querySelector('.card__media');

        // Hovering a swatch picks it, same as clicking, and the picture stays on
        // that colour afterwards -- the owner asked to be able to move the cursor
        // away and still see the colour they landed on.
        this.buttons.forEach((button) => {
          button.addEventListener('click', this.onSwatchPick.bind(this, button));
          button.addEventListener('mouseenter', this.onSwatchPick.bind(this, button));
          button.addEventListener('focus', this.onSwatchPick.bind(this, button));
        });

        this.watchPointerOverMedia();

        // The card opens the product in the metal picked here (2026-12-05, owner): every link to the product gets
        // ?variant= of the pressed circle, so the product page starts on that metal, its photos and its worn photo.
        const pressed = this.buttons.find((button) => button.getAttribute('aria-pressed') === 'true');
        if (pressed) this.applyLink(pressed);
      }

      applyLink(button) {
        const id = button.dataset.variantId;
        if (!id) return;
        this.querySelectorAll('a[href*="/products/"]').forEach((link) => {
          try {
            const url = new URL(link.getAttribute('href'), window.location.origin);
            url.searchParams.set('variant', id);
            link.setAttribute('href', url.pathname + url.search + url.hash);
          } catch (error) {
            // leave a link we cannot read as it is
          }
        });
      }

      // Dawn's card carries a stretched link overlay (.card__heading a::after,
      // covering the whole card so anywhere on it is clickable), which sits over
      // the picture and swallows its hover -- `.card__media:hover` never matches.
      // So the pointer is measured against the picture's own box instead, and the
      // card is marked for the CSS that swaps to the second photo.
      watchPointerOverMedia() {
        if (!this.card || !this.media) return;

        this.card.addEventListener('mousemove', (event) => {
          const box = this.media.getBoundingClientRect();
          const over =
            event.clientX >= box.left &&
            event.clientX <= box.right &&
            event.clientY >= box.top &&
            event.clientY <= box.bottom;
          this.card.classList.toggle('card--over-media', over);
        });

        this.card.addEventListener('mouseleave', () => {
          this.card.classList.remove('card--over-media');
        });
      }

      onSwatchPick(button, event) {
        if (event) event.preventDefault();
        if (button.getAttribute('aria-pressed') === 'true') return;

        this.buttons.forEach((other) => {
          other.setAttribute('aria-pressed', other === button ? 'true' : 'false');
        });

        this.applyImage(button);
        this.applyPrice(button);
        this.applyLink(button);

        // The silver price shows only while the white gold circle is picked (2026-11-26, owner).
        const silver = this.querySelector('.card__silver-price');
        if (silver) silver.hidden = !button.hasAttribute('data-white-gold');
      }

      applyImage(button) {
        if (!this.image || !button.dataset.imageSrc) return;
        this.image.src = button.dataset.imageSrc;
        this.image.srcset = button.dataset.imageSrcset;
        if (button.dataset.imageAlt) this.image.alt = button.dataset.imageAlt;

        // The second photo (hover / swipe) follows the metal too: each metal's hand photo
        // (2026-10-20, owner: a rose card showed the yellow hand on hover).
        const second = this.querySelector('.card__photo-2, .card__photo-preview');
        if (second && button.dataset.secondSrc) {
          second.src = button.dataset.secondSrc;
          second.srcset = button.dataset.secondSrcset;
        }
      }

      applyPrice(button) {
        if (!this.price || !button.dataset.price) return;

        const onSale = Boolean(button.dataset.compareAtPrice);
        this.price.classList.toggle('price--on-sale', onSale);
        this.price.classList.toggle('price--sold-out', button.dataset.available === 'false');

        const regular = this.price.querySelector('.price__regular .price-item--regular');
        if (regular) regular.textContent = button.dataset.price;

        const saleCompare = this.price.querySelector('.price__sale s.price-item--regular');
        if (saleCompare) saleCompare.textContent = button.dataset.compareAtPrice || '';

        const saleCurrent = this.price.querySelector('.price__sale .price-item--sale');
        if (saleCurrent) saleCurrent.textContent = button.dataset.price;

        const saved = this.price.querySelector('.price__sale .price-item--saved');
        if (saved) saved.textContent = onSale ? `(-${button.dataset.savedPercent}%)` : '';
      }
    }
  );
}
