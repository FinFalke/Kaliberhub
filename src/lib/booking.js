import { PAYMENT_ON, cost } from './plans.js';

/** Runs the booking page: shows the price for the choice and sends the customer to the payment page. */
export function startBooking() {
  // Someone who comes from a price table sees only the packages of that table, with the largest one (the last) selected.
  const own = document.querySelectorAll(`[data-for="${CSS.escape(location.hash.slice(1))}"]`);
  if (own.length) {
    for (const label of document.querySelectorAll('[data-for]')) label.hidden = ![...own].includes(label);
    own[own.length - 1].querySelector('input').checked = true;
  }
  document.addEventListener('change', (e) => {
    const form = e.target.closest('[data-booking]');
    if (!form) return;
    const texts = JSON.parse(form.dataset.booking);
    const plan = form.elements.plan.value;
    const interval = form.elements.interval.value;
    const canClub = cost(plan, interval, true) !== undefined;
    form.querySelector('[data-club]').hidden = !canClub;
    if (!canClub) form.elements.club.checked = false;
    form.querySelector('[data-total]').textContent = texts[interval].replace('{n}', cost(plan, interval, form.elements.club.checked).toLocaleString('de-CH'));
  });
  if (own.length) own[own.length - 1].querySelector('input').dispatchEvent(new Event('change', { bubbles: true }));
  document.addEventListener('submit', async (e) => {
    const form = e.target;
    if (!form.matches('[data-booking]')) return;
    e.preventDefault();
    const texts = JSON.parse(form.dataset.booking);
    const status = form.querySelector('[role=status]');
    if (!PAYMENT_ON) { status.textContent = texts.off; return; }
    const button = form.querySelector('button');
    button.disabled = true;
    status.textContent = texts.sending;
    try {
      const answer = await fetch('/api/abo/', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const { url } = await answer.json();
      if (!answer.ok || !url) throw new Error('no payment page');
      location.href = url;
    } catch {
      status.textContent = texts.fail;
      button.disabled = false;
    }
  });
}
