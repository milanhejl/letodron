const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.gallery a'));
const modal = document.querySelector('dialog')!;
const container = modal.querySelector('.enlarged')!;
const caption = modal.querySelector('figcaption')!;
let current = 0;
function show(index: number) {
  current = (index + links.length) % links.length;
  const item = links[current];
  const picture = item.querySelector('template')!;
  container.replaceChildren(picture.content.cloneNode(true));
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
