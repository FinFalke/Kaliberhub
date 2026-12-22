/** Runs the dealer page: buttons that jump to a section, and the contact form. `address` is null in the preview, where nothing is sent. */
export function startContact(address) {
  document.addEventListener('click', (e) => {
    const button = e.target.closest('[data-goto]');
    if (!button) return;
    if (button.dataset.plan) document.querySelector('[data-contact] [name=plan]').value = button.dataset.plan;
    document.getElementById(button.dataset.goto).scrollIntoView({ behavior: 'smooth' });
    if (button.dataset.goto === 'anfrage') document.querySelector('[data-contact] [name=company]').focus({ preventScroll: true });
  });
  document.addEventListener('submit', async (e) => {
    const form = e.target;
    if (!form.matches('[data-contact]')) return;
    e.preventDefault();
    const status = form.querySelector('[role=status]');
    const button = form.querySelector('button');
    if (!address) { status.textContent = form.dataset.preview; return; }
    button.disabled = true;
    status.textContent = form.dataset.sending;
    let ok = false;
    try {
      const answer = await fetch(address, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      ok = answer.ok;
    } catch { /* offline: shown as a failure below */ }
    status.textContent = ok ? form.dataset.done : form.dataset.fail;
    if (ok) form.reset();
    button.disabled = false;
  });
}
