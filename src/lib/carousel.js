/** The arrow buttons of every row marked `data-carousel`. Without them the row can still be swiped or scrolled. */
export function startCarousels() {
  const update = (row) => {
    const [back, next] = row.closest('section').querySelectorAll('[data-move]');
    back.disabled = row.scrollLeft < 5;
    next.disabled = row.scrollLeft + row.clientWidth > row.scrollWidth - 5;
  };
  document.addEventListener('click', (e) => {
    const button = e.target.closest('[data-move]');
    if (!button) return;
    const row = button.closest('section').querySelector('[data-carousel]');
    row.scrollBy({ left: button.dataset.move * row.clientWidth });
  });
  document.addEventListener('scroll', (e) => { if (e.target.matches?.('[data-carousel]')) update(e.target); }, true);
}

/** Opens the full list of makers for links to #hersteller. */
export function openBrands() {
  const list = location.hash === '#hersteller' && document.getElementById('hersteller');
  if (!list) return;
  list.open = true;
  list.scrollIntoView();
}
