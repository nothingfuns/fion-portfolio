export {};
// Add / edit / reorder projects here — the homepage renders
// this list automatically, nothing else needs to change.
const PROJECTS = [
  {
    title: 'ö.Space',
    description: 'Your space, thoughtfully composed: a web app for planning a home with movable, modular walls, from floor plan to 3D walk-through to a priced order.',
    image: 'assets/images/web/thumb-ospace.webp',
    small: 'assets/images/web/thumb-ospace-480.webp',
    color: 'mint',
    link: 'projects/ospace.html'
  },
  {
    title: 'FirstDate',
    description: "Redesigning the homepage of GovTech's dating app pilot to carry the seriousness of a government-backed site while feeling approachable, so it attracts serious daters.",
    image: 'assets/images/web/thumb-firstdate.webp',
    small: 'assets/images/web/thumb-firstdate-480.webp',
    color: 'accent',
    link: 'projects/firstdate.html'
  },
  {
    title: '66 Days',
    description: 'A low-friction budgeting app designed to reduce manual logging and user drop-off.',
    image: 'assets/images/web/thumb-66days.webp',
    small: 'assets/images/web/thumb-66days-480.webp',
    color: 'butter',
    link: 'projects/66-days.html'
  },
  {
    title: 'Robot vs. Digital Feedback in the Classroom',
    description: 'Using an embodied robot mediator to help educators gain real-time situational awareness and connect with shy or reserved learners.',
    image: 'assets/images/web/thumb-flowerRobot.webp',
    small: 'assets/images/web/thumb-flowerRobot-480.webp',
    color: 'mint',
    link: 'projects/robotic-mediator.html'
  },
  {
    title: 'Redesigning EV Charging',
    description: 'A mobile, autonomous charging pod designed to decouple EV charging from fixed parking bays.',
    image: 'assets/images/web/thumb-ev.webp',
    color: 'peri',
    link: 'projects/pip.html'
  },
  // Hidden until their case study pages exist; uncomment to show them again.
  // {
  //   title: 'Portfolio Revamp',
  //   description: 'From a rigid web builder to a custom-deployed responsive portfolio built with Figma design tokens and code.',
  //   image: null,
  //   link: null
  // },
  // {
  //   title: 'Car Exterior Lights',
  //   description: 'Reinventing automotive exterior lighting to enhance vehicle-to-vehicle communication between drivers.',
  //   image: null,
  //   link: null
  // },
];

function renderProjects() {
  const list = document.getElementById('project-list');
  if (!list) return;
  // Card titles sit one level under the page's section heading
  // (h3 on the home page, h2 on projects.html) — set via data-heading.
  const h = list.dataset.heading || 'h3';

  list.innerHTML = PROJECTS.map(p => `
    <article class="project-card" style="--c: var(--${p.color || 'accent'});${p.link ? '' : ' opacity: 0.85;'}">
      <div class="project-media ${p.image ? '' : 'placeholder'}">
        ${p.image 
          ? `<img src="${ROOT}${p.image}"${p.small ? ` srcset="${ROOT}${p.small} 480w, ${ROOT}${p.image} 900w" sizes="(max-width: 768px) calc(100vw - 48px), 340px"` : ''} alt="${p.title} preview" loading="lazy" decoding="async">` 
          : '<div style="display:grid; place-items:center; height:100%; color:#888; font-size:0.9rem;">Visual in progress</div>'}
      </div>
      <div>
        <${h} class="project-title">${p.title}</${h}>
        <p class="project-desc">${p.description}</p>
        ${p.link
          ? `<a class="btn btn-outline" href="${ROOT}${p.link}">Read More...</a>`
          : `<span class="btn btn-outline" style="opacity: 0.8; cursor: default; pointer-events: none; border-style: dashed;">Case Study in Progress</span>`}
      </div>
    </article>
  `).join('');
}

// Cards (and the "Selected Work" heading) drop in each time they scroll into view.
function dropIn() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const items = [...document.querySelectorAll<HTMLElement>('.project-card, #flow-stage')];
  if (!items.length) return;
  document.documentElement.classList.add('js-drop');
  // in at 20% visible, reset once fully off screen, so it drops in again scrolling either way
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.intersectionRatio >= 0.2) e.target.classList.add('is-in');
    else if (!e.isIntersecting) e.target.classList.remove('is-in');
  }), { threshold: [0, 0.2] });
  items.forEach((el, i) => { el.style.setProperty('--dl', `${(i % 2) * 0.08}s`); io.observe(el); });
}

document.addEventListener('DOMContentLoaded', () => { renderProjects(); dropIn(); });