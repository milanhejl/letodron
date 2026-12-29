const menu = document.querySelector<HTMLElement>('#menu')!;
const toggle = document.querySelector<HTMLButtonElement>('.toggle')!;
const header = document.querySelector('header')!;

function openMenu(open: boolean) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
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
  if (!toggle.contains(event.target as Node)) openMenu(false);
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget as Node)) openMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    openMenu(false);
    toggle.focus();
  }
});

// Keep extra slides inside inert templates until requested.
const backdrop = document.querySelector<HTMLElement>('.backdrop')!;
const first = backdrop.querySelector('picture')!;
const slides = [first, ...Array.from(backdrop.querySelectorAll('template'), t => t.content.querySelector('picture')!)];
const controls = document.querySelector<HTMLElement>('.controls')!;
let slide = 0;
const counter = controls.querySelector('span')!;
controls.hidden = false;
controls.querySelectorAll('button').forEach((button, index) => {
  button.addEventListener('click', async () => {
    slide = (slide + (index ? 1 : -1) + slides.length) % slides.length;
    const target = slides[slide];
    const image = target.querySelector('img')!;
    if (!target.isConnected) {
      target.hidden = true;
      backdrop.append(target);
    }
    const status = controls.querySelector('.sr')!;
    try {
      await image.decode();
      if (target !== slides[slide]) return;
      slides.forEach(item => item.hidden = item !== target);
      controls.dataset.slide = String(slide);
      counter.textContent = String(slide + 1).padStart(2, '0');
      status.textContent = image.alt;
    } catch {
      if (target === slides[slide]) status.textContent = 'Snímek se nepodařilo načíst.';
    }
  });
});

const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.gallery a'));
const modal = document.querySelector('dialog')!;
const enlarged = modal.querySelector('img')!;
const caption = modal.querySelector('figcaption')!;
let current = 0;
function show(index: number) {
  current = (index + links.length) % links.length;
  const item = links[current];
  enlarged.srcset = item.dataset.srcset!;
  enlarged.src = item.href;
  enlarged.alt = item.querySelector('img')!.alt;
  caption.textContent = (current + 1) + ' / ' + links.length + '　' + item.dataset.caption;
}
if (typeof modal.showModal === 'function') {
  links.forEach((item, index) => item.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(index);
    modal.showModal();
  }));
}
modal.querySelector('.close')!.addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
modal.querySelector('.previous')!.addEventListener('click', () => show(current - 1));
modal.querySelector('.next')!.addEventListener('click', () => show(current + 1));
modal.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') show(current + 1);
  if (e.key === 'ArrowLeft') show(current - 1);
});
let startX = 0;
modal.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
modal.addEventListener('touchend', e => {
  const change = e.changedTouches[0].clientX - startX;
  if (Math.abs(change) > 65 && !e.touches.length) show(current + (change > 0 ? -1 : 1));
});
