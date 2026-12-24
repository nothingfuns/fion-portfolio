export {};
// Page transition: four colour sheets (coral, butter, periwinkle, mint) swipe across, left to right.
//  - Leaving: clicking a same-site link slides the sheets in one after another, then navigates.
//  - Arriving: an inline script in each page's <head> marks the page covered before first paint
//    (html.wipe-pending, mint). Here the four sheets take over and slide away to the right.
// Decorative only (aria-hidden, no pointer events). Skipped for prefers-reduced-motion.
// The previous paper-flight version is kept in transition-paper.ts (and the old CSS in style.css).

(function () {
  const html = document.documentElement;
  const KEY = 'fion-wipe';
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLOURS = ['#f99094', '#ffd966', '#8c9bff', '#8fe3b5'];   // bottom to top; mint is what the arriving page starts under
  const DUR = 450, STAGGER = 70, EASE = 'cubic-bezier(0.6, 0, 0.3, 1)';
  const LEAVE_MS = DUR + STAGGER * (COLOURS.length - 1);

  let host: HTMLElement | null = null;
  let sheets: HTMLElement[] = [];
  function build(covered: boolean) {
    host?.remove();
    host = document.createElement('div');
    host.className = 'swipe';
    host.setAttribute('aria-hidden', 'true');
    sheets = COLOURS.map(c => {
      const s = document.createElement('i');
      s.style.background = c;
      s.style.transform = covered ? 'none' : 'translateX(-101%)';
      host!.appendChild(s);
      return s;
    });
    (document.body || html).appendChild(host);
  }
  const clearFlag = () => { try { sessionStorage.removeItem(KEY); } catch (e) { /* storage blocked */ } };

  // ---------- Arriving ----------
  let revealed = false;
  function reveal() {
    if (revealed) return;
    revealed = true;
    clearFlag();
    if (!html.classList.contains('wipe-pending')) return;
    build(true);
    html.classList.remove('wipe-pending');            // the sheets now cover the page
    sheets.forEach((s, i) => s.animate(
      [{ transform: 'none' }, { transform: 'translateX(101%)' }],
      { duration: DUR, delay: (COLOURS.length - 1 - i) * STAGGER, easing: EASE, fill: 'forwards' }
    ));
    setTimeout(() => { host?.remove(); host = null; }, LEAVE_MS + 80);
  }

  if (html.classList.contains('wipe-pending')) {
    const ready = () => {
      const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
      Promise.race([fonts, new Promise(r => setTimeout(r, 120))]).then(() => requestAnimationFrame(() => requestAnimationFrame(reveal)));
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
    setTimeout(reveal, 1500);                          // failsafe: never leave the page covered
  } else {
    clearFlag();
  }

  // Back/forward cache: the page may be frozen mid-swipe.
  addEventListener('pageshow', e => {
    if (e.persisted) { host?.remove(); host = null; html.classList.remove('wipe-pending'); }
  });

  // ---------- Leaving ----------
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest('a[href]') as HTMLAnchorElement | null;
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
    if (url.pathname === location.pathname && url.search === location.search) return;   // same page: just scroll
    if (reduced()) return;

    e.preventDefault();
    try { sessionStorage.setItem(KEY, '1'); } catch (err) { /* still navigate */ }
    build(false);
    sheets.forEach((s, i) => s.animate(
      [{ transform: 'translateX(-101%)' }, { transform: 'none' }],
      { duration: DUR, delay: i * STAGGER, easing: EASE, fill: 'forwards' }
    ));
    setTimeout(() => { location.href = url.href; }, LEAVE_MS);
  });
})();
