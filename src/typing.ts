// Types the landing hero paragraph exactly like the About hero: 14ms per character after a 500ms
// pause, a blinking butter block cursor that disappears 2.5s after the end, marker highlights that
// draw in once typing finishes, click to skip. Skipped entirely for reduced motion.
export {};

const SPEED = 14;
const p = document.querySelector<HTMLElement>('.hero-copy');
if (p && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
  const nodes: { n: Text; full: string }[] = [];
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const t = n as Text;
    if (t.data.trim()) nodes.push({ n: t, full: t.data.replace(/\s+/g, ' ') });
  }
  const full = nodes.map(x => x.full).join('').trim();
  p.style.minHeight = p.offsetHeight + 'px';
  // Screen readers get the whole sentence at once; the typed copy is hidden from them.
  const sr = document.createElement('span');
  sr.textContent = full;
  sr.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';
  p.after(sr);
  p.setAttribute('aria-hidden', 'true');
  p.classList.add('typing');
  nodes.forEach(({ n }) => (n.data = ''));

  const cursor = document.createElement('span');
  cursor.className = 'type-cursor';
  const total = nodes.reduce((a, x) => a + x.full.length, 0);
  let i = 0;
  let timer = 0;

  const render = () => {
    let left = i, last = nodes[0].n;
    nodes.forEach(x => { x.n.data = x.full.slice(0, Math.max(0, left)); if (left > 0) last = x.n; left -= x.full.length; });
    last.after(cursor);
  };
  const finish = () => {
    clearTimeout(timer);
    i = total; render();
    p.classList.remove('typing');
    setTimeout(() => cursor.remove(), 2500);
  };
  const tick = () => { i++; render(); i < total ? (timer = window.setTimeout(tick, SPEED)) : finish(); };

  p.addEventListener('click', () => i < total && finish());
  timer = window.setTimeout(tick, 500 + 400); // 500ms like About, plus a beat for the headline
}
