/** Runs the filter of the dealer and range lists, and loads a video only after a click. */
export function startPlaces() {
  document.addEventListener('input', (e) => {
    const form = e.target.closest('[data-places]');
    if (!form) return;
    const q = form.elements.q.value.trim().toLowerCase();
    const canton = form.elements.canton.value;
    let shown = 0;
    for (const group of document.querySelectorAll('[data-canton]')) {
      let any = 0;
      for (const item of group.querySelectorAll('[data-text]')) {
        item.hidden = (canton && group.dataset.canton !== canton) || !item.dataset.text.includes(q);
        if (!item.hidden) any += 1;
      }
      group.hidden = !any;
      shown += any;
    }
    document.querySelector('[data-none]').hidden = shown > 0;
  });
  document.addEventListener('submit', (e) => { if (e.target.matches('[data-places]')) e.preventDefault(); });
  document.addEventListener('click', (e) => {
    const button = e.target.closest('[data-video]');
    if (!button) return;
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(button.dataset.video)}?autoplay=1`;
    frame.title = button.textContent;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    button.replaceWith(frame);
  });
}
