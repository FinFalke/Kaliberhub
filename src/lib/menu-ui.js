/** Closes the menu in the header after a choice, a click elsewhere or Escape. It opens and closes without this script too. */
export function startMenu() {
  const close = () => document.querySelector('[data-menu][open]')?.removeAttribute('open');
  document.addEventListener('click', (e) => { if (!e.target.closest('[data-menu]') || e.target.closest('[data-menu] a')) close(); });
  document.addEventListener('keydown', (e) => {
    const menu = e.key === 'Escape' && document.querySelector('[data-menu][open]');
    if (!menu) return;
    close();
    menu.querySelector('summary').focus();
  });
}
