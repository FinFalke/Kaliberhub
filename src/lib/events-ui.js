import { today } from './subscription.js';

/** Takes away the events that have ended since the page was built, and months that are empty then. */
export function startEvents() {
  document.querySelectorAll('[data-end]').forEach((e) => { e.hidden = e.dataset.end < today(); });
  document.querySelectorAll('[data-month]').forEach((m) => { m.hidden = !m.querySelector('[data-end]:not([hidden])'); });
}
