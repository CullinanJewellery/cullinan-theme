/*
  The homepage reviews (sections/review-cards.liquid), 2026-12-13: three in a row.

  Judge.me's free carousel shows one review at a time. It puts every review in the page,
  though, so once it has drawn them this reads each one (stars, words, name, piece) and
  prints it as our own card, then hides Judge.me's carousel (`data-ready`). Nothing is
  fetched, changed or left out: same reviews, same order. When nothing can be read the
  carousel simply stays.

  The row has the same arrows as the other rows on the site, one card at a time, shown
  only when the cards do not all fit; „Вижте всички отзиви“ opens the row into a grid.

  Beside the stars: how long ago it was written (cj-review-dates.js), from the same list
  Judge.me has just loaded. Beside the name: „Проверено“, only when Judge.me itself marks
  the review as written by a buyer (`verified_buyer`); never add it any other way.
*/
(() => {
  const text = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');

  const make = (tag, className, content) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (content) el.textContent = content;
    return el;
  };

  class ReviewCards extends HTMLElement {
    connectedCallback() {
      this.track = this.querySelector('.review-cards__track');
      this.buttons = this.querySelector('.review-cards__buttons');
      this.app = this.querySelector('.review-cards__app');
      if (!this.track || !this.app || this.hasAttribute('data-ready')) return;

      if (this.draw()) return;
      // Judge.me fills its block after the page has loaded
      let timer;
      this.observer = new MutationObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          if (this.draw()) this.observer.disconnect();
        }, 150);
      });
      this.observer.observe(this.app, { childList: true, subtree: true });
    }

    disconnectedCallback() {
      if (this.observer) this.observer.disconnect();
    }

    draw() {
      const cards = [...this.app.querySelectorAll('.jdgm-testimonials-carousel .jdgm-card')]
        .map((source) => this.card(source))
        .filter(Boolean);
      if (!cards.length) return false;

      this.track.replaceChildren(...cards);
      this.track.hidden = false;
      const summary = this.querySelector('.review-cards__summary');
      if (summary) summary.hidden = false;
      this.setAttribute('data-ready', '');
      this.arrows();
      this.all();
      this.dates();
      return true;
    }

    /* Judge.me's cards leave the date out, its list has it: read the list once more (the
       same address, usually from the browser's cache). Without it the cards have no date. */
    async dates() {
      if (!window.cjReviewAgo) return;
      try {
        const list = performance
          .getEntriesByType('resource')
          .map((entry) => entry.name)
          .filter((name) => name.includes('/reviews/reviews_for_carousel'));
        for (const address of new Set(list)) {
          const { reviews = [] } = await fetch(address).then((response) => response.json());
          reviews.forEach((review) => {
            const top = this.track.querySelector(`[data-review="${CSS.escape(review.uuid)}"] .review-cards__top`);
            const date = new Date(review.created_at);
            const ago = window.cjReviewAgo(date);
            if (!top || !ago || top.querySelector('time')) return;
            const time = make('time', 'review-cards__date', ago);
            time.dateTime = review.created_at;
            time.title = window.cjReviewDay(date);
            top.append(time);
          });
        }
      } catch (error) {
        // the cards stay as they are
      }
    }

    card(source) {
      const body = source.querySelector('.jdgm-text');
      const words = text(body);
      if (!words) return null;

      const item = make('li', 'review-cards__item');
      const card = make('article', 'review-cards__card');
      if (source.dataset.reviewId) card.dataset.review = source.dataset.reviewId;
      const inner = make('div', 'review-cards__body');

      const top = make('div', 'review-cards__top');
      const on = source.querySelectorAll('.jdgm-star.jdgm--on').length;
      const template = this.querySelector('[data-review-stars]');
      if (on && template) {
        const stars = template.content.firstElementChild.cloneNode(true);
        stars.setAttribute('aria-label', `${on} от 5`);
        stars.querySelectorAll('.review-stars__star').forEach((star, i) => {
          star.classList.toggle('review-stars__star--on', i < on);
        });
        top.append(stars);
      }
      inner.append(top);

      const quote = make('blockquote', 'review-cards__quote');
      quote.append(make('p', '', words));
      inner.append(quote);

      const foot = make('footer', 'review-cards__foot');
      const author = make('div', 'review-cards__author');
      const name = text(source.querySelector('.jdgm-reviewer-name'));
      if (name) {
        const who = make('div', 'review-cards__who');
        who.append(make('span', 'review-cards__name', name));
        if (source.querySelector('.jdgm-reviewer-verified-text, .jdgm-reviewer-verified-icon')) {
          who.append(make('span', 'review-cards__verified', 'Проверено'));
        }
        author.append(who);
      }

      // the piece, linked; a review of the shop itself carries the shop's name instead
      const product = source.querySelector('.jdgm-product-name');
      const link = product && (product.closest('a') || product.querySelector('a'));
      if (link && link.pathname.includes('/products/')) {
        const piece = make('a', 'review-cards__detail review-cards__piece', text(product));
        piece.href = link.pathname;
        author.append(piece);
      } else if (product) {
        author.append(make('span', 'review-cards__detail', 'Отзив за магазина'));
      }

      foot.append(author);
      inner.append(foot);
      card.append(inner);
      item.append(card);
      return item;
    }

    arrows() {
      const { track, buttons } = this;
      if (!buttons) return;
      const prev = buttons.querySelector('.slider-button--prev');
      const next = buttons.querySelector('.slider-button--next');
      if (!prev || !next) return;
      const more = this.querySelector('.review-cards__more');

      this.update = () => {
        const open = this.hasAttribute('data-open');
        const overflows = !open && track.scrollWidth > track.clientWidth + 1;
        buttons.hidden = !overflows;
        if (more) more.hidden = !overflows && !open;
        prev.disabled = track.scrollLeft <= 1;
        next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
      };

      const step = () => {
        const items = track.querySelectorAll('.review-cards__item');
        return items.length < 2 ? track.clientWidth : items[1].offsetLeft - items[0].offsetLeft;
      };

      const go = (direction) => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        track.scrollBy({ left: direction * step(), behavior: reduce ? 'auto' : 'smooth' });
      };

      prev.addEventListener('click', () => go(-1));
      next.addEventListener('click', () => go(1));
      track.addEventListener('scroll', this.update, { passive: true });
      if ('ResizeObserver' in window) new ResizeObserver(this.update).observe(track);
      this.update();
    }

    all() {
      const button = this.querySelector('.review-cards__all');
      if (!button) return;
      button.addEventListener('click', () => {
        const open = this.toggleAttribute('data-open');
        button.setAttribute('aria-expanded', String(open));
        button.textContent = open ? button.dataset.close : button.dataset.open;
        this.track.scrollLeft = 0;
        if (this.update) this.update();
        // closing a long list would leave the shopper far below it
        if (!open) this.scrollIntoView({ block: 'start' });
      });
    }
  }

  if (!customElements.get('review-cards')) customElements.define('review-cards', ReviewCards);
})();
