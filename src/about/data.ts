// Edit entries here; the About page renders them. Newest first. (No org logos: none of these
// organisations clearly permit reuse, so names are shown as text.)

export interface Entry {
  id: string;
  org: string;
  place: string;
  dates: string;
  title: string;
  bullets: string[];
  tags?: string[];
  /** Optional button under the bullets, e.g. to a case study. */
  link?: { href: string; label: string };
}

export const WORK: Entry[] = [
  {
    id: 'ospace', org: 'ö.Space (SUTD Spatial Design Studio)', place: 'Singapore',
    dates: 'Sep – Dec 2026', title: 'Product & Design Lead, Developer',
    bullets: [
      'Wrote 60 of 184 pull requests, including the sight-line (isovist) feature and UI-to-backend integration, and set up our sprints. We stopped adding features 2 weeks before the showcase to focus on refining, so we shipped without a single all-nighter.',
      'Built with AI in a planned way: Sonnet for most work, Haiku for simple tasks, Opus for hard problems like the wall mechanism and the layout algorithm. Planned before coding so 3 parallel sessions never clashed, and never needed extra tokens.',
      'Led product and design for an end-to-end B2C web app for planning homes with ö.Space’s modular, movable walls, from 2D layout editing and 3D visualisation to a client quotation. Also led discovery, positioning, branding, front-end code and most of the testing, and shaped the final pitch with a teammate.',
      'Designed an interactive landing page around the idea of walls that move, and unified the UI with ö.Space’s warm palette, subtle glassmorphism and a ShadCN design system, keeping AI use lean to limit the client’s running costs.',
      'Ran a user survey and led most of our 2 rounds of usability testing; insights led us to pivot my layout-suggestion algorithm into drag-and-drop space templates, and to cut copy, group actions and add a guided walkthrough.',
    ],
    link: { href: 'projects/ospace.html', label: 'Read the case study' },
  },
  {
    id: 'firstdate', org: 'FirstDate (GovTech)', place: 'Singapore',
    dates: 'Jul – Sep 2026', title: 'UX Designer Intern',
    bullets: [
      'Designed and shipped the pilot landing page in collaboration with 2 design interns, establishing an end-to-end visual direction tailored to 3 responsive breakpoints (desktop, tablet, and mobile).',
      'Refined content strategy and microcopy to transition value propositions from feature-heavy descriptions to clear, benefit-driven messaging for a broader audience.',
      'Used Figma Make to turn ideas into interactive prototypes from references, so we could try more directions before committing.',
      'Conducted guerrilla usability testing comparing two divergent design concepts to validate user comprehension, brand resonance, and aesthetic alignment.',
      'Enforced WCAG accessibility compliance across the interface, systematically auditing color contrast ratios and interactive patterns (e.g., keyboard-navigable accordions).',
      'Conducted QA desk checks alongside developers, resolving visual and functional discrepancies between Figma specifications and the staging environment prior to release.',
    ],
    link: { href: 'projects/firstdate.html', label: 'Read the case study' },
  },
  {
    id: 'git', org: 'GovTech Girls-In-Tech Program', place: 'Singapore',
    dates: 'May 2026 – Aug 2026', title: 'UX Designer',
    bullets: [
      'Rebuilt my portfolio from Google Sites: designed it in Figma, coded it with AI, then refined the microinteractions by trying ideas out with AI.',
      'Built a design system with reusable components, utilizing Auto Layout with dynamic constraints to ensure scalable and consistent interface construction.',
      'Moved from static mockups to coded prototypes, so layout, motion and loading speed could be tested in the browser.',
    ],
  },
  {
    id: 'htx', org: 'Home Team Science and Technology Agency (HTX)', place: 'Singapore',
    dates: 'Aug 2025 – Present', title: 'UI/UX Design Intern',
    bullets: [
      'Designed informative one-pagers and 3D visualisations using Blender and Adobe Illustrator to communicate complex startup technologies to non-technical audiences.',
      'Conducted country-level research on innovation and science & technology ecosystems across the UK and Europe to inform startup collaboration strategies.',
      'Researched and synthesised emerging technologies such as radio-frequency sensing and immersive displays, tailoring content and visuals to target audiences.',
    ],
  },
  {
    id: 'sutd-intern', org: 'Singapore University of Technology and Design', place: 'Singapore',
    dates: 'Jun – Aug 2024', title: 'Graphics Design and Scientific Data Analysis Intern',
    bullets: [
      'Worked closely with Professor and PhD students to present computational chemistry data in a visually appealing manner for a research paper.',
      'Visualised complex computational chemistry data using Matlab and Adobe tools to enhance clarity and visual communication in research publications.',
    ],
  },
];

export const EDUCATION: Entry[] = [
  {
    id: 'sutd', org: 'Singapore University of Technology and Design', place: 'Singapore',
    dates: 'Sept 2023 – May 2027', title: 'Bachelor of Science (Design and Artificial Intelligence)',
    bullets: ['Minor in Computer Science', 'Minor in Design, Technology and Society', 'Date of graduation: May 2027'],
    tags: ['GPA 4.43/5.0', 'Global Merit Scholar'],
  },
  {
    id: 'chalmers', org: 'Chalmers University of Technology', place: 'Gothenburg, Sweden',
    dates: 'Jan 2026 – Jun 2026', title: 'Exchange',
    bullets: [
      'Broadened design perspectives through specialized interaction and industrial design coursework, fully immersing in Swedish culture and academic methodologies.',
      '<strong>Design for Experience (Grade 5):</strong> Reinvented automotive exterior lighting to enhance vehicle-to-vehicle (V2V) communication among drivers. Conducted rigorous user studies utilizing UX Curves and AttrakDiff, applied ideation techniques like Dreamscape, and pitched final concepts directly to Lynk & Co.',
      '<strong>Human-Robot Interaction (Grade 5):</strong> Designed educational robotics concepts to assist teachers in monitoring student comprehension. The research addressed cultural barriers and social anxieties (fear of peer judgment) that prevent students from raising their hands in class.',
      '<strong>Activities & Societies:</strong> Active participant in the campus volleyball community.',
    ],
  },
  {
    id: 'smu', org: 'Singapore Management University × Universiti Brunei Darussalam', place: 'Singapore & Brunei',
    dates: 'Jun – Jul 2024', title: 'TF LEaRN Summer Program',
    bullets: [
      '1-month cultural immersion program (2 weeks in Brunei, 2 weeks in SMU) focused on digital transformation in E-business and artificial intelligence.',
      'Awarded to only 3 students in SUTD.',
    ],
  },
  {
    id: 'sota', org: 'School of the Arts Singapore', place: 'Singapore',
    dates: 'Jan 2017 – Nov 2022', title: 'International Baccalaureate (IB) — Visual Arts Specialisation',
    bullets: [
      '6 HL Visual Arts, 6 HL Chemistry, 6 HL Mathematics AA.',
      'Distinction in Visual Arts (2020).',
      'Distinction in CAS — Community Service (2022).',
    ],
    tags: ['IB Score: 40/45'],
  },
];
