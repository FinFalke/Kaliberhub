/** Closes the menus in the header (pages and languages) after a choice, a click elsewhere or Escape. It opens and closes without this script too. */
export function startMenu() {
  const close = (but) => document.querySelectorAll('[data-menu][open]').forEach((menu) => menu !== but && menu.removeAttribute('open'));
  document.addEventListener('click', (e) => { close(e.target.closest('[data-menu] a') ? null : e.target.closest('[data-menu]')); });
  document.addEventListener('keydown', (e) => {
    const menu = e.key === 'Escape' && document.querySelector('[data-menu][open]');
    if (!menu) return;
    close();
    menu.querySelector('summary').focus();
  });
}
