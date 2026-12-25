// "Let's Talk!" buttons (.btn-magnet) lean and stretch toward the cursor when it comes near.
// Mouse/trackpad only, never with reduced motion. Buttons are looked up each frame, so ones React renders later still work.
export {};

const REACH = 140; // px beyond the button's edge where the pull starts
const moved = new WeakMap<HTMLElement, { tx: number; ty: number }>();

if (matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let x = -1e4, y = -1e4, queued = false;
  const update = () => {
    queued = false;
    document.querySelectorAll<HTMLElement>('.btn-magnet').forEach(btn => {
      const m = moved.get(btn) ?? { tx: 0, ty: 0 };
      const r = btn.getBoundingClientRect();
      // measure from the resting centre, not the already-moved one
      const dx = x - (r.left + r.width / 2 - m.tx), dy = y - (r.top + r.height / 2 - m.ty);
      const pull = Math.max(0, 1 - Math.hypot(dx, dy) / (REACH + r.width / 2));
      m.tx = dx * 0.22 * pull; m.ty = dy * 0.22 * pull;
      moved.set(btn, m);
      btn.style.setProperty('--tx', `${m.tx}px`);
      btn.style.setProperty('--ty', `${m.ty}px`);
      btn.style.setProperty('--a', `${Math.atan2(dy, dx)}rad`);
      btn.style.setProperty('--s', String(1 + 0.14 * pull));
    });
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; queue(); }, { passive: true });
  document.addEventListener('pointerleave', () => { x = y = -1e4; queue(); });
}
