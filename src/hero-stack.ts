export {};
// Home hero: the project cards follow the mouse (tilt + parallax, nearer cards move more)
// and fan apart as you scroll. Motion is skipped for reduced-motion users.
const stack = document.querySelector<HTMLElement>('.hero-stack');
const hero = document.getElementById('orbit-hero');
if (stack && hero && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let mx = 0, my = 0, queued = false;
  const paint = () => {
    queued = false;
    stack.style.setProperty('--mx', mx.toFixed(3));
    stack.style.setProperty('--my', my.toFixed(3));
    stack.style.setProperty('--fan', Math.min(1, Math.max(0, scrollY / (hero.offsetHeight * 0.6))).toFixed(3));
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  if (matchMedia('(hover: hover)').matches) {
    addEventListener('pointermove', e => { mx = (e.clientX / innerWidth) * 2 - 1; my = (e.clientY / innerHeight) * 2 - 1; queue(); }, { passive: true });
  }
  addEventListener('scroll', queue, { passive: true });
  queue();
}
