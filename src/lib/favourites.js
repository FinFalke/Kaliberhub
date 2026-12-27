/** The guns a visitor marked with the heart. They are stored in the browser only, newest first. */
const KEY = 'merkliste';
let memory = [];
export function favourites() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(list) ? list.filter((id) => typeof id === 'string') : [];
  } catch { return memory; }
}
export function toggleFavourite(id) {
  const old = favourites();
  memory = old.includes(id) ? old.filter((x) => x !== id) : [id, ...old];
  try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch { /* storage is blocked: the list lasts as long as the page */ }
  document.dispatchEvent(new Event('favourites'));
}

/** Runs the hearts and the number in the header, also for cards that are drawn later. */
export function startFavourites() {
  const paint = () => {
    const list = new Set(favourites());
    for (const heart of document.querySelectorAll('[data-fav]')) {
      const on = String(list.has(heart.dataset.fav));
      if (heart.getAttribute('aria-pressed') !== on) heart.setAttribute('aria-pressed', on);
    }
    for (const count of document.querySelectorAll('[data-favcount]')) {
      const text = list.size ? String(list.size) : '';
      if (count.textContent !== text) count.textContent = text;
    }
  };
  document.addEventListener('click', (e) => {
    const heart = e.target.closest('[data-fav]');
    if (heart) toggleFavourite(heart.dataset.fav);
  });
  document.addEventListener('favourites', paint);
  // Changed in another tab, or the page comes back with the browser's back button.
  addEventListener('storage', () => document.dispatchEvent(new Event('favourites')));
  addEventListener('pageshow', (e) => e.persisted && document.dispatchEvent(new Event('favourites')));
  new MutationObserver(paint).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-fav'] });
  paint();
}
