// Shared header + footer, injected into every page.
// Edit ONCE here and it updates across the whole site.
import './magnet'; // the footer's Let's Talk! button leans toward the cursor on every page

// One hand-drawn coral stroke for the whole nav: it sits under the current
// page and glides to whichever link you hover or focus.
const NAV_INK = '<svg class="nav-ink" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">'
  + '<path d="M2 7 C 25 3, 50 10, 75 5 S 95 6, 98 5"/></svg>';

// Hover / focus: a coral hand-drawn loop scribbles around the word.
const NAV_DOODLE = '<svg class="nav-doodle" viewBox="0 0 120 44" preserveAspectRatio="none" aria-hidden="true" focusable="false">'
  + '<path pathLength="1" d="M 18 30 C 4 16, 30 4, 62 5 C 98 6, 118 16, 110 29 C 102 41, 58 44, 28 38 C 14 35, 10 28, 22 20"/></svg>';

function siteHeader(active) {
  let i = 0;
  // Current page gets aria-current="page"; inside a case study, "Projects" is
  // the current section (aria-current="true").
  const inProjects = location.pathname.includes('/projects/');
  const current = key => active === key ? 'aria-current="page"'
    : key === 'projects' && inProjects ? 'aria-current="true"' : '';
  const link = (href, label, key) =>
    `<a href="${href}" style="--i:${i++}" ${current(key)}><span class="nav-label">${label}</span>${NAV_DOODLE}</a>`;

  return `
    <a class="skip-link" href="#main">Skip to content</a>
    <div class="container">
      <a class="logo" href="${ROOT}index.html" aria-label="Fion, product designer: home"><span class="logo-mark">Fion</span><span class="logo-role">Product Designer</span></a>
      <nav class="nav-links" id="nav-links">
        ${NAV_INK}
        ${link(ROOT + 'index.html', 'Home', 'home')}
        ${link(ROOT + 'projects.html', 'Projects', 'projects')}
        ${link(ROOT + 'about.html', 'About Me', 'about')}
        ${link(ROOT + 'contact.html', 'Contact', 'contact')}
        <a href="${ROOT}assets/Goy%20Kai%20Xuan_Resume.pdf" download style="--i:${i++}"><span class="nav-label">Resume</span>${NAV_DOODLE}</a>
      </nav>
      <div class="nav-backdrop" id="nav-backdrop" aria-hidden="true"></div>
      <button class="nav-toggle" id="nav-toggle" aria-label="Menu" aria-controls="nav-links" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  `;
}

const EMAIL = 'goyfion@gmail.com';
const LINKEDIN_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7.5 0h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-6.9c0-1.65-.03-3.77-2.3-3.77-2.3 0-2.65 1.8-2.65 3.65V23h-4V8z"/></svg>';

// Footer = a closing desk: sign-off + Let's Talk!, a taped email note (click to copy), a "Currently" note
// with live Singapore time, and a one-line colophon. The contact page gets a thank-you instead of the
// Let's Talk! button (it IS the talk page), so the left side isn't left empty.
function siteFooter(active) {
  const signoff = active === 'contact' ? `
      <div class="footer-signoff">
        <h2 class="footer-title">Thanks for stopping by.</h2>
      </div>` : `
      <div class="footer-signoff">
        <h2 class="footer-title">Looking for a product designer?</h2>
        <a class="btn btn-primary btn-magnet" href="${ROOT}contact.html">Let's Talk!</a>
      </div>`;
  return `
    <div class="container footer-desk">
      ${signoff}
      <div class="footer-notes">
        <div class="f-note f-email">
          <span class="tape" aria-hidden="true"></span>
          <span class="f-label">Email me</span>
          <button type="button" class="f-copy" aria-describedby="f-copy-hint">${EMAIL}</button>
          <span class="f-hint" id="f-copy-hint">Click to copy, or <a href="mailto:${EMAIL}">open your mail app</a>.</span>
          <span class="f-stamp" aria-live="polite"></span>
        </div>
        <div class="f-note f-now">
          <span class="tape" aria-hidden="true"></span>
          <span class="f-label">Currently</span>
          <p>Based in Singapore · it's <span class="f-time">--:--</span> here</p>
          <p>Open to product design roles from May 2027</p>
        </div>
      </div>
      <div class="footer-base">
        <p class="footer-colophon">Designed in Figma, coded with AI, tested on real people.</p>
        <div class="footer-contact">
          <a href="https://www.linkedin.com/in/goykaixuan/" target="_blank" rel="noopener" aria-label="LinkedIn (opens in a new tab)">${LINKEDIN_ICON}</a>
        </div>
      </div>
    </div>
  `;
}

function footerBehaviour(footerEl) {
  // live Singapore time, so overseas recruiters know when to expect a reply
  const time = footerEl.querySelector('.f-time');
  const fmt = new Intl.DateTimeFormat('en-SG', { timeZone: 'Asia/Singapore', hour: 'numeric', minute: '2-digit' });
  const tick = () => { if (time) time.textContent = fmt.format(new Date()).toLowerCase(); };
  tick(); setInterval(tick, 30000);

  // click the email to copy it; a "Copied!" stamp lands on the note. No clipboard? Fall back to the mail app.
  const copy = footerEl.querySelector('.f-copy');
  const stamp = footerEl.querySelector('.f-stamp');
  let hide = 0;
  copy?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(EMAIL); }
    catch { location.href = `mailto:${EMAIL}`; return; }
    stamp.textContent = 'Copied!';
    stamp.classList.remove('on'); void stamp.offsetWidth; stamp.classList.add('on');
    clearTimeout(hide);
    hide = window.setTimeout(() => { stamp.classList.remove('on'); stamp.textContent = ''; }, 2200);
  });
}

// The home "About Me" teaser and the footer drift up and fade in, one piece after another, the first time they
// scroll into view. Content stays visible without JS, with reduced motion, or without IntersectionObserver.
function rise() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const groups = ['.about-teaser > *', '.footer-signoff, .f-email, .f-now, .footer-base'];
  const items = [];
  groups.forEach(sel => document.querySelectorAll<HTMLElement>(sel).forEach((el, i) => { el.style.setProperty('--rd', `${i * 0.12}s`); items.push(el); }));
  if (!items.length) return;
  items.forEach(el => el.classList.add('rise'));
  // anything already on screen shows straight away, so nothing flashes out and back in
  items.forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-in'); });
  document.documentElement.classList.add('js-rise');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  items.forEach(el => { if (!el.classList.contains('is-in')) io.observe(el); });
}

document.addEventListener('DOMContentLoaded', () => {
  const headerEl = document.getElementById('site-header');
  const footerEl = document.getElementById('site-footer');
  if (headerEl) headerEl.innerHTML = siteHeader(headerEl.dataset.active);
  if (footerEl) { footerEl.innerHTML = siteFooter(headerEl && headerEl.dataset.active); footerBehaviour(footerEl); }
  rise();

  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if (toggle && links) {
    // Phone menu = a drawer from the right. While it's open, everything else
    // is made inert (can't be tapped, clicked or tabbed to) and the page
    // behind it can't scroll; tapping the dimmed backdrop closes it.
    const backdrop = document.getElementById('nav-backdrop');
    const behind = () => [document.querySelector('main'), document.getElementById('site-footer'),
      headerEl && headerEl.querySelector('.logo'), headerEl && headerEl.querySelector('.skip-link')].filter(Boolean);
    const setOpen = open => {
      const wasOpen = links.classList.contains('open');
      links.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
      document.documentElement.classList.toggle('nav-open', open);
      behind().forEach(el => { if (open) el.setAttribute('inert', ''); else el.removeAttribute('inert'); });
      if (open && !wasOpen) links.querySelector('a').focus({ preventScroll: true });
    };
    if (backdrop) backdrop.addEventListener('click', () => setOpen(false));
    // back on a wide screen, the drawer doesn't apply: make sure nothing stays locked
    window.matchMedia('(min-width: 769px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
    toggle.addEventListener('click', () => setOpen(!links.classList.contains('open')));
    links.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => setOpen(false))
    );
    // Escape closes the menu and returns focus to the button.
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    // Tapping outside the header closes it too.
    document.addEventListener('click', e => {
      if (links.classList.contains('open') && !(e.target as Element).closest('#site-header')) setOpen(false);
    });
  }

  // Ink stroke: underlines the current page only (hovering is shown
  // differently, in css/style.css). Positions use offsets (not bounding boxes)
  // so they stay correct while the mobile menu is mid-unfold.
  const ink = links && links.querySelector('.nav-ink');
  if (ink) {
    const current = links.querySelector('a[aria-current]');
    const moveInk = (target, instant) => {
      if (!target) { ink.classList.remove('is-on'); return; }
      const label = target.querySelector('.nav-label') || target;
      const x = target.offsetLeft + label.offsetLeft;
      const y = target.offsetTop + label.offsetTop + label.offsetHeight + 2;
      if (instant) ink.classList.add('no-glide');
      (ink as HTMLElement).style.width = `${label.offsetWidth}px`;
      (ink as HTMLElement).style.transform = `translate(${x}px, ${y}px)`;
      ink.classList.add('is-on');
      if (instant) requestAnimationFrame(() => requestAnimationFrame(() => ink.classList.remove('no-glide')));
    };
    const settle = () => moveInk(current, true);
    settle();
    window.addEventListener('resize', settle);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle);
  }

  const header = document.getElementById('site-header');
  if (header) {
    // see-through on the paper at the top of the page; frosted with a border once you scroll
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
});
