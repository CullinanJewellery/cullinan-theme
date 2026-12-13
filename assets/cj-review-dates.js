/*
  How long ago a review was written, 2026-12-13 (owner, after hestiahome.bg's „преди 2 дни“):
  „Днес“, „Вчера“, „Преди 4 дни“, „Преди 2 седмици“, „Преди 3 месеца“, „Преди 1 година“.

  - `window.cjReviewAgo(date)` gives the words; the homepage cards (review-cards.js) use it.
  - On a product page Judge.me prints the date as mm/dd/yyyy; every such date in its widget
    is replaced here, also after sorting or „още отзиви“. The exact date stays in the title.
  If this fails, the date simply stays as Judge.me prints it.
*/
(() => {
  const many = (n, one, more) => `Преди ${n} ${n === 1 ? one : more}`;

  window.cjReviewAgo = (date) => {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) return '';
    const now = new Date();
    // whole calendar days, so a review from last night is „Вчера“
    const day = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    const days = Math.max(0, Math.round((day(now) - day(date)) / 864e5));
    if (days === 0) return 'Днес';
    if (days === 1) return 'Вчера';
    if (days < 7) return many(days, 'ден', 'дни');
    if (days < 30) return many(Math.floor(days / 7), 'седмица', 'седмици');
    if (days < 365) return many(Math.min(11, Math.floor(days / 30)), 'месец', 'месеца');
    return many(Math.floor(days / 365), 'година', 'години');
  };

  window.cjReviewDay = (date) =>
    [date.getDate(), date.getMonth() + 1].map((n) => String(n).padStart(2, '0')).join('.') +
    `.${date.getFullYear()} г.`;

  const printed = /^\s*(\d{2})\/(\d{2})\/(\d{4})\s*$/;

  const rewrite = (root) => {
    root.querySelectorAll('.jm-review-item .jm-text').forEach((el) => {
      const found = !el.children.length && el.textContent.match(printed);
      if (!found) return;
      const date = new Date(Number(found[3]), Number(found[1]) - 1, Number(found[2]));
      const ago = window.cjReviewAgo(date);
      if (!ago) return;
      el.textContent = ago;
      el.title = window.cjReviewDay(date);
    });
  };

  // Product pages only: the homepage has its own cards
  const main = document.getElementById('MainContent');
  if (!main || !document.querySelector('product-info')) return;
  rewrite(main);
  new MutationObserver(() => rewrite(main)).observe(main, { childList: true, characterData: true, subtree: true });
})();
