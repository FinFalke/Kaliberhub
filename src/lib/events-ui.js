import { today } from './subscription.js';

/** Takes away the events that have ended since the page was built, shows only those of the chosen topic, and hides months that are empty then. */
export function startEvents() {
  const form = document.querySelector('[data-topics-filter]');
  const show = () => {
    const topic = new FormData(form).get('thema');
    document.querySelectorAll('[data-end]').forEach((e) => { e.hidden = e.dataset.end < today() || Boolean(topic && !e.dataset.topics.split(' ').includes(topic)); });
    document.querySelectorAll('[data-month]').forEach((m) => { m.hidden = !m.querySelector('[data-end]:not([hidden])'); });
  };
  form.hidden = false;
  form.addEventListener('change', show);
  show();
}
