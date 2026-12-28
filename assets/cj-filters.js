/*
  Filters and sorting (snippets/cj-filters.liquid, 2026-12-28).
  - Computer: one filter card open at a time; it closes on a click elsewhere, Escape or „Покажи резултатите“, and
    opens to the left when it would leave the screen.
  - „Сортиране“: a small list that sets the hidden select Dawn's facets.js sends.
  - <cj-price-slider>: two handles that write into Shopify's own price fields.
  Filtering itself is assets/facets.js; the numbers are kept current by assets/collection-filters.js.
*/
(function () {
  if (window.cjFilters) return;
  window.cjFilters = true;

  const openGroups = () => document.querySelectorAll('[data-cj-fx-group][open]');

  function closeSort(focus) {
    const toggle = document.querySelector('[data-cj-sort-toggle]');
    if (!toggle || toggle.getAttribute('aria-expanded') !== 'true') return;
    toggle.setAttribute('aria-expanded', 'false');
    document.getElementById(toggle.getAttribute('aria-controls')).hidden = true;
    if (focus) toggle.focus();
  }

  // The order in the address is the truth: also after „back“.
  function markSort() {
    const select = document.getElementById('SortBy');
    if (!select) return;
    const wanted = new URLSearchParams(window.location.search).get('sort_by');
    if (wanted) select.value = wanted;
    document.querySelectorAll('[data-cj-sort-value]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.cjSortValue === select.value));
    });
  }

  document.addEventListener(
    'toggle',
    (event) => {
      const group = event.target;
      if (!group.matches || !group.matches('[data-cj-fx-group]') || !group.open) return;
      closeSort(false);
      openGroups().forEach((other) => {
        if (other !== group) other.open = false;
      });
      const card = group.querySelector('.cj-fx__card');
      card.classList.remove('is-left');
      if (card.getBoundingClientRect().right > document.documentElement.clientWidth - 16) card.classList.add('is-left');
    },
    true
  );

  document.addEventListener('click', (event) => {
    const close = event.target.closest('[data-cj-fx-close]');
    if (close) {
      const group = close.closest('details');
      group.open = false;
      group.querySelector('summary').focus();
      return;
    }
    // A redraw can take the clicked element out of the page: that is not a click elsewhere.
    if (event.target.isConnected) {
      openGroups().forEach((group) => {
        if (!group.contains(event.target)) group.open = false;
      });
    }
    const toggle = event.target.closest('[data-cj-sort-toggle]');
    if (toggle) {
      if (toggle.getAttribute('aria-expanded') === 'true') return closeSort(false);
      markSort();
      toggle.setAttribute('aria-expanded', 'true');
      document.getElementById(toggle.getAttribute('aria-controls')).hidden = false;
      return;
    }
    const option = event.target.closest('[data-cj-sort-value]');
    if (option) {
      const select = document.getElementById('SortBy');
      closeSort(true);
      if (select.value !== option.dataset.cjSortValue) {
        select.value = option.dataset.cjSortValue;
        select.dispatchEvent(new Event('input', { bubbles: true }));
      }
      return;
    }
    if (!event.target.closest('[data-cj-sort]')) closeSort(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    openGroups().forEach((group) => {
      group.open = false;
      group.querySelector('summary').focus();
    });
    closeSort(true);
  });

  if (customElements.get('cj-price-slider')) return;
  customElements.define(
    'cj-price-slider',
    class CjPriceSlider extends HTMLElement {
      connectedCallback() {
        this.max = Number(this.dataset.max) || 0;
        this.min = Math.min(Number(this.dataset.min) || 0, this.max);
        this.lo = this.querySelector('[data-cj-range="lo"]');
        this.hi = this.querySelector('[data-cj-range="hi"]');
        [this.minField, this.maxField] = this.querySelectorAll('price-range input');
        if (!this.lo || !this.hi || !this.maxField || !this.max) return;
        this.maxField.placeholder = this.max;
        this.lo.addEventListener('input', () => this.fromSlider(this.lo));
        this.hi.addEventListener('input', () => this.fromSlider(this.hi));
        [this.minField, this.maxField].forEach((field) => field.addEventListener('input', () => this.fromFields()));
        this.draw();
      }

      number(field, fallback) {
        const value = parseFloat(field.value.replace(/\s/g, '').replace(',', '.'));
        return Number.isFinite(value) ? value : fallback;
      }

      fromSlider(moved) {
        const lo = Number(this.lo.value);
        const hi = Number(this.hi.value);
        if (lo > hi) moved.value = moved === this.lo ? hi : lo;
        // An end at its limit means no limit, as when the field is left empty.
        this.minField.value = Number(this.lo.value) > this.min ? this.lo.value : '';
        this.maxField.value = Number(this.hi.value) < this.max ? this.hi.value : '';
        this.minField.dispatchEvent(new Event('change'));
        this.maxField.dispatchEvent(new Event('change'));
        this.draw();
      }

      fromFields() {
        this.lo.value = this.number(this.minField, this.min);
        this.hi.value = this.number(this.maxField, this.max);
        this.draw();
      }

      draw() {
        const lo = Number(this.lo.value);
        const hi = Number(this.hi.value);
        const span = this.max - this.min || 1;
        const fill = this.querySelector('[data-cj-fill]');
        this.querySelector('[data-cj-lo]').textContent = this.dataset.currency + lo;
        this.querySelector('[data-cj-hi]').textContent = this.dataset.currency + hi;
        fill.style.left = ((lo - this.min) / span) * 100 + '%';
        fill.style.right = 100 - ((hi - this.min) / span) * 100 + '%';
        this.lo.style.zIndex = lo >= this.max - 1 ? '3' : '2';
      }
    }
  );
})();
