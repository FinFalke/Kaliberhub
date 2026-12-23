/** Runs the dealer page: the tabs, buttons that jump to a section, and the contact forms. `address` is null in the preview, where nothing is sent. */
export function startContact(address) {
  const show = (group) => {
    for (const tab of document.querySelectorAll('[data-group]')) {
      tab.setAttribute('aria-selected', tab.dataset.group === group);
      document.getElementById(tab.dataset.group).hidden = tab.dataset.group !== group;
    }
  };
  // The address keeps the chosen tab, so it survives going back and can be shared.
  const chosen = location.hash.slice(1);
  if (address && document.querySelector(`[data-group="${CSS.escape(chosen)}"]`)) show(chosen);
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-group]');
    if (tab) {
      show(tab.dataset.group);
      if (address) history.replaceState(null, '', `#${tab.dataset.group}`);
      return;
    }
    const button = e.target.closest('[data-goto]');
    if (!button) return;
    const panel = button.closest('[role=tabpanel]');
    if (button.dataset.plan) panel.querySelector('[name=plan]').value = button.dataset.plan;
    panel.querySelector(`[data-part=${button.dataset.goto}]`).scrollIntoView({ behavior: 'smooth' });
    if (button.dataset.goto === 'anfrage') panel.querySelector('[name=company]').focus({ preventScroll: true });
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
