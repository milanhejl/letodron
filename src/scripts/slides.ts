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
