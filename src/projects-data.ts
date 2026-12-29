export {};
// Add / edit / reorder projects here — the homepage renders
// this list automatically, nothing else needs to change.
// Skill tags: one fixed vocabulary, colour by kind (design / build / research). See docs/CASE-STUDY-GUIDE.md.
const TAG_KIND: Record<string, string> = {
  'UI design': 'butter', 'Industrial design': 'butter', '3D modelling': 'butter', 'Prototyping': 'butter',
  'Front-end code': 'peri', 'AI workflow': 'peri', 'Hardware': 'peri',
  'UX research': 'mint', 'Usability testing': 'mint', 'Accessibility': 'mint',
};

const PROJECTS: { title: string; description: string; tags?: string[]; image: string | null; small?: string; color?: string; link: string | null }[] = [
  {
    title: 'ö.Space',
    description: "Walls that move give people many ways to plan a home. As product and design lead, and a developer, I helped turn those choices into a web app that's easier to think through.",
    tags: ['UX research', 'UI design', 'Front-end code', 'AI workflow'],
    image: 'assets/images/web/thumb-ospace.webp',
    small: 'assets/images/web/thumb-ospace-480.webp',
    color: 'mint',
    link: 'projects/ospace.html'
  },
  {
    title: 'FirstDate',
    description: "GovTech's dating pilot needed to feel trustworthy yet warm. I designed the homepage, tested two concepts, and it went live.",
    tags: ['UX research', 'UI design', 'Usability testing', 'Accessibility'],
    image: 'assets/images/web/thumb-firstdate.webp',
    small: 'assets/images/web/thumb-firstdate-480.webp',
    color: 'accent',
    link: 'projects/firstdate.html'
  },
  {
    title: 'Embodied Robotic Mediator',
    description: "Teaching online, it's hard to tell if students are following. We built a flower robot that shows how attentive they are, and tested it against an on-screen version.",
    tags: ['UX research', 'Prototyping', 'Hardware', 'Usability testing'],
    image: 'assets/images/web/thumb-flowerRobot.webp',
    small: 'assets/images/web/thumb-flowerRobot-480.webp',
    color: 'mint',
    link: 'projects/robotic-mediator.html'
  },
  {
    title: '66 Days',
    description: 'Budgeting apps lose people to manual logging. I designed and built the front end of a low-friction app that keeps them going.',
    tags: ['UX research', 'UI design', 'Front-end code', 'Usability testing'],
    image: 'assets/images/web/thumb-66days.webp',
    small: 'assets/images/web/thumb-66days-480.webp',
    color: 'butter',
    link: 'projects/66-days.html'
  },
  {
    title: 'Redesigning EV Charging',
    description: 'EV charging is tied to fixed bays. We designed a mobile charging pod that comes to the car.',
    tags: ['UX research', 'Industrial design', '3D modelling'],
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

  // data-limit (home page) shows only the first N; the projects page shows them all
  const limit = Number(list.dataset.limit) || PROJECTS.length;
  list.innerHTML = PROJECTS.slice(0, limit).map(p => `
    <article class="project-card" style="--c: var(--${p.color || 'accent'});${p.link ? '' : ' opacity: 0.85;'}">
      <div class="project-media ${p.image ? '' : 'placeholder'}">
        ${p.image 
          ? `<img src="${ROOT}${p.image}"${p.small ? ` srcset="${ROOT}${p.small} 480w, ${ROOT}${p.image} 900w" sizes="(max-width: 768px) calc(100vw - 48px), 340px"` : ''} alt="${p.title} preview" loading="lazy" decoding="async">` 
          : '<div style="display:grid; place-items:center; height:100%; color:#888; font-size:0.9rem;">Visual in progress</div>'}
      </div>
      <div>
        <${h} class="project-title">${p.title}</${h}>
        ${p.tags ? `<ul class="project-tags" aria-label="Skills">${p.tags.map(t => `<li class="t-${TAG_KIND[t] || 'butter'}">${t}</li>`).join('')}</ul>` : ''}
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