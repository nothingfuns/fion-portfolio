// FirstDate case study: fade sections in on scroll, and highlight the current chapter in the story nav.

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals = document.querySelectorAll<HTMLElement>('.reveal');

if (!reduced && 'IntersectionObserver' in window) {
  // anything already on screen shows straight away, so nothing flashes out and back in
  reveals.forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-in'); });
  document.documentElement.classList.add('js-reveal');
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { threshold: 0.1 });
  reveals.forEach(el => { if (!el.classList.contains('is-in')) io.observe(el); });
}

const links = [...document.querySelectorAll<HTMLAnchorElement>('.story-nav a')];
const chapters = [...document.querySelectorAll<HTMLElement>('[data-chapter]')];
// current stage = the last chapter whose top has passed the middle of the screen; earlier stages count as done.
// Computed from scroll position (not from enter/leave events) so jumping with End, the scrollbar or a reload mid-page is still right.
let queued = false;
const update = () => {
  queued = false;
  let now = -1;
  for (const s of chapters) if (s.getBoundingClientRect().top <= innerHeight * 0.5) now = links.findIndex(a => a.hash === `#${s.dataset.chapter}`);
  links.forEach((a, i) => {
    a.toggleAttribute('data-done', i < now);
    if (i === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
};
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
update();

// Mood: the page background follows the current section (serious / playful / romantic / blend).
const main = document.querySelector<HTMLElement>('main.fd')!;
const moods = [...document.querySelectorAll<HTMLElement>('[data-mood]')];
const setMood = () => {
  let m = 'serious';
  for (const s of moods) if (s.getBoundingClientRect().top <= innerHeight * 0.5) m = s.dataset.mood!;
  if (main.dataset.mood !== m) main.dataset.mood = m;
};
addEventListener('scroll', setMood, { passive: true });
addEventListener('resize', setMood);
setMood();

// Click-to-enlarge: one shared dialog for every button.zoom.
const dlg = document.createElement('dialog');
dlg.className = 'fd-lightbox';
dlg.setAttribute('aria-label', 'Enlarged image');
dlg.innerHTML = '<div class="lb-scroll"><img alt=""></div><p></p><button type="button" class="lb-close" aria-label="Close">\u00d7</button>';
document.body.append(dlg);
const lbImg = dlg.querySelector('img')!;
const lbCap = dlg.querySelector('p')!;
let opener: HTMLElement | null = null;
document.addEventListener('click', e => {
  const b = (e.target as Element).closest<HTMLElement>('.zoom');
  if (!b) return;
  const img = (b.querySelector('img') ?? b.closest('.frame')?.querySelector('img')) as HTMLImageElement | null;
  if (!img) return;
  opener = b;
  lbImg.src = img.currentSrc || img.src;
  lbImg.alt = img.alt;
  lbCap.textContent = b.closest('figure')?.querySelector('figcaption')?.textContent ?? '';
  dlg.showModal();
  dlg.querySelector('.lb-scroll')!.scrollTop = 0;
});
dlg.addEventListener('click', e => { if (e.target === dlg || (e.target as Element).closest('.lb-close')) dlg.close(); });
dlg.addEventListener('close', () => opener?.focus());

export {};
