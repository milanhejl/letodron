const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
if (matchMedia('(any-hover: hover)').matches && !connection?.saveData) {
  void import('./scripts/preload');
}

const menu = document.querySelector<HTMLElement>('#menu')!;
const toggle = document.querySelector<HTMLButtonElement>('.toggle')!;
const header = document.querySelector('header')!;
const dropdown = menu.querySelector('details')!;

function openMenu(open: boolean) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
  if (!open) dropdown.open = false;
}
const mobile = matchMedia('(max-width: 830px)');
function arrangeMenu() {
  openMenu(false);
  if (mobile.matches) toggle.after(menu);
  else header.querySelector('.brand')!.after(menu);
}
arrangeMenu();
mobile.addEventListener('change', arrangeMenu);
toggle.addEventListener('click', () => openMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  const target = event.target as Element;
  if (!dropdown.contains(target)) dropdown.open = false;
  if ((!header.contains(target) || target.closest('a')) && !toggle.contains(target)) openMenu(false);
});
document.addEventListener('focusin', event => {
  const target = event.target as Node;
  if (!dropdown.contains(target)) dropdown.open = false;
  if (!header.contains(target)) openMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (dropdown.open) {
    dropdown.open = false;
    dropdown.querySelector('summary')!.focus();
  } else if (menu.classList.contains('open')) {
    openMenu(false);
    toggle.focus();
  }
});
