export interface Project {
  id: string;
  number: string;
  slug: string;
  title: string;
  tag: string;
  category: string;
  shortDescription: string;
  summary: string;
  statusBadge: string;
  isSelfInitiated: boolean;
  coverImage: string;
  liveUrl: string;
  liveLabel: string;
  liveDemoUrl?: string;
  githubUrl?: string;
  additionalImages?: {
    url: string;
    caption: string;
  }[];
  metrics?: {
    label: string;
    value: string;
    sublabel?: string;
  }[];
  contextProblem: string;
  objectives: string[];
  roleAndContributions: string[];
  designAndTechnicalApproach: string;
  keyFeatures: {
    title: string;
    description: string;
  }[];
  techStack: string[];
  nextProjectId: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'sanyam-arts',
    number: '01',
    slug: 'sanyam-arts',
    title: 'Sanyam Arts',
    tag: 'Boutique Showcase · Web Experience',
    category: 'Boutique Showcase · Web Experience',
    shortDescription:
      'A calm, editorial web experience designed to let handcrafted work take center stage—replacing cluttered templates with clean typography, tactile pacing, and effortless browsing.',
    summary:
      'A calm, editorial web experience designed to let handcrafted work take center stage—replacing cluttered templates with clean typography, tactile pacing, and effortless browsing.',
    statusBadge: 'LIVE SHOWCASE',
    isSelfInitiated: false,
    coverImage: '/og-image.png',
    liveUrl: 'https://sanyamarts.vercel.app',
    liveLabel: 'sanyamarts.vercel.app',
    liveDemoUrl: 'https://sanyamarts.vercel.app',
    githubUrl: 'https://github.com/Diven10/Sanyam_Arts',
    contextProblem:
      'Handcrafted art and boutique collections lose their emotional weight inside cluttered, cookie-cutter e-commerce templates.',
    objectives: [
      'Give handcrafted work generous breathing room and editorial pacing.',
      'Replace template chrome with restrained typography and crisp image framing.',
      'Deliver effortless, mobile-first browsing across desktop and phone screens.',
    ],
    roleAndContributions: [
      'Creative direction, editorial layout system, and typography pairing.',
      'Custom responsive frontend built for fast loading and tactile motion.',
      'Production deployment and ongoing performance tuning on Vercel.',
    ],
    designAndTechnicalApproach:
      'Built around restrained hairline dividers, calm neutral surfaces, and uncluttered navigation so each artwork commands immediate focus.',
    keyFeatures: [
      {
        title: 'Editorial Gallery Layout',
        description:
          'Balanced spacing and thoughtful visual hierarchy keep handcrafted pieces front and center.',
      },
      {
        title: 'Mobile-First Browsing',
        description:
          'Touch-friendly, responsive framing engineered to feel composed on every screen size.',
      },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    nextProjectId: 'gdg-recruitment2',
  },
  {
    id: 'gdg-recruitment2',
    number: '02',
    slug: 'gdg-recruitment2',
    title: 'GDG on Campus VITM Recruitment',
    tag: 'Interactive Web Experience · Campus Platform',
    category: 'Interactive Web Experience · Campus Platform',
    shortDescription:
      'A structured, responsive recruitment portal built for Google Developer Groups on Campus at VIT Mumbai—turning applications and domain discovery into a fast, cohesive digital experience.',
    summary:
      'A structured, responsive recruitment portal built for Google Developer Groups on Campus at VIT Mumbai—turning applications and domain discovery into a fast, cohesive digital experience.',
    statusBadge: 'LIVE PLATFORM',
    isSelfInitiated: false,
    coverImage: '/og-image.png',
    liveUrl: 'https://gdg-recruitment2.vercel.app',
    liveLabel: 'gdg-recruitment2.vercel.app',
    liveDemoUrl: 'https://gdg-recruitment2.vercel.app',
    contextProblem:
      'Standard forms and fragmented announcement threads create friction during campus recruitment drives and blur organizational identity.',
    objectives: [
      'Present domains and role expectations clearly so applicants can self-select with confidence.',
      'Deliver a fast, cohesive, mobile-first application experience.',
      'Maintain high visual polish under peak student traffic.',
    ],
    roleAndContributions: [
      'End-to-end interface design and responsive frontend architecture.',
      'Interactive domain discovery and streamlined recruitment flow.',
      'Zero-downtime deployment on Vercel.',
    ],
    designAndTechnicalApproach:
      'Designed as a focused, high-speed web experience with clear section pacing, accessible controls, and smooth client-side navigation.',
    keyFeatures: [
      {
        title: 'Cohesive Domain Discovery',
        description:
          'Structured breakdown of tracks and responsibilities so candidates immediately find their fit.',
      },
      {
        title: 'Streamlined Application Flow',
        description:
          'Fast, responsive submission experience built to reduce drop-off on mobile devices.',
      },
    ],
    techStack: ['TypeScript', 'React', 'Tailwind CSS', 'Vercel'],
    nextProjectId: 'innovest',
  },
  {
    id: 'innovest',
    number: '03',
    slug: 'innovest',
    title: 'Innovest',
    tag: 'Digital Product · Full-Stack Platform',
    category: 'Digital Product · Full-Stack Platform',
    shortDescription:
      'An end-to-end digital product engineered for clarity and speed—combining structured data presentation with a frictionless, modern user flow.',
    summary:
      'An end-to-end digital product engineered for clarity and speed—combining structured data presentation with a frictionless, modern user flow.',
    statusBadge: 'FULL-STACK PLATFORM',
    isSelfInitiated: false,
    coverImage: '/og-image.png',
    liveUrl: 'https://innovest-mocha.vercel.app',
    liveLabel: 'innovest-mocha.vercel.app',
    liveDemoUrl: 'https://innovest-mocha.vercel.app',
    githubUrl: 'https://github.com/Diven10/Innovest',
    contextProblem:
      'Complex product and venture information often feels dense and difficult to scan, slowing down decision-making for founders and users alike.',
    objectives: [
      'Structure complex data into clear, scannable views without visual clutter.',
      'Engineer a fast, modern full-stack user flow from landing to interaction.',
      'Ensure consistent visual quality across desktop and mobile viewports.',
    ],
    roleAndContributions: [
      'Full-stack architecture and modular component design.',
      'Data presentation, UI polish, and responsive motion choreography.',
      'Production deployment and verification on Vercel.',
    ],
    designAndTechnicalApproach:
      'Combines strict TypeScript modular architecture with restrained motion and clean data layouts engineered for clarity and speed.',
    keyFeatures: [
      {
        title: 'Structured Data Presentation',
        description:
          'Clean visual hierarchy makes dense information effortless to digest at a glance.',
      },
      {
        title: 'Frictionless User Flow',
        description:
          'Fast, responsive interactions tuned for both desktop exploration and mobile use.',
      },
    ],
    techStack: ['TypeScript', 'React', 'Tailwind CSS', 'Vercel'],
    nextProjectId: 'sanyam-arts',
  },
];
