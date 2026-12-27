/** Emails about new offers. True switches them on; until then the test site shows the form, sends nothing and says so, and the live site hides it. Steps: README.md, "Favourites and offer emails". */
export const ALERTS_ON = false;
export const MAX_MODELS = 200;
export const MAX_PRICE = 1000000;

/** Whether dealers may ever offer this gun here. `e` is an entry of public/daten/suche.json. */
export const mayBeOffered = (e) => e.p !== 'Ausnahmebewilligung' && e.t !== 'machine gun';

/** Talks to api/alarm.js; an error carries the status as its message. */
export async function askAlerts(action, data = {}) {
  const reply = await fetch('/api/alarm/', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action, ...data }) });
  if (!reply.ok) throw new Error(String(reply.status));
  return reply.json();
}

/** Runs the forms "email me about new offers", wherever they are on a page. */
export function startAlerts() {
  const limit = (form) => { form.max.required = form.when.value === 'below'; };
  document.addEventListener('input', (e) => {
    const form = e.target.closest('[data-alert]');
    if (!form?.max) return;
    if (e.target === form.max && form.max.value) form.when.value = 'below';
    limit(form);
  });
  document.addEventListener('submit', async (e) => {
    const form = e.target;
    if (!form.matches('[data-alert]')) return;
    e.preventDefault();
    const status = form.querySelector('[role=status]');
    const button = form.querySelector('button');
    const say = (word) => { status.textContent = form.dataset[word]; };
    if (!ALERTS_ON) { say('off'); return; }
    button.disabled = true;
    say('sending');
    try {
      const { confirmed } = await askAlerts('add', {
        email: form.email.value, fax: form.fax.value, lang: form.dataset.lang, models: form.dataset.alert.split(' '), max: form.when?.value === 'below' ? Number(form.max.value) : null,
      });
      say(confirmed ? 'done' : 'confirm');
      document.dispatchEvent(new Event('alerts'));
    } catch (error) { say(error.message === '429' ? 'often' : 'fail'); }
    button.disabled = false;
  });
}
