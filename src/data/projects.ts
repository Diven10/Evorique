export type ProjectFilterCategory =
  | 'All'
  | 'Boutique & Showcase'
  | 'Web Platforms';

export interface Project {
  id: string;
  slug: string;
  index: string;
  title: string;
  filterCategory: Exclude<ProjectFilterCategory, 'All'>;
  tag: string;
  focus: string;
  deliverable: string;
  liveUrl: string;
  liveLabel: string;
  githubUrl?: string;
  imagePath: string;
  summary: string;
  brief: string;
  approach: string;
  highlights: {
    title: string;
    description: string;
  }[];
  nextSlug: string;
}

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  'All',
  'Boutique & Showcase',
  'Web Platforms',
];

export const PROJECTS: Project[] = [
  {
    id: 'sanyam-arts',
    slug: 'sanyam-arts',
    index: '01',
    title: 'Sanyam Arts',
    filterCategory: 'Boutique & Showcase',
    tag: 'Boutique Showcase · Web Experience',
    focus: 'Editorial Showcase & Custom Frontend',
    deliverable: 'Responsive Web Experience',
    liveUrl: 'https://sanyamarts.vercel.app',
    liveLabel: 'sanyamarts.vercel.app',
    githubUrl: 'https://github.com/Diven10/Sanyam_Arts',
    imagePath: '/images/projects/sanyam-arts.png',
    summary:
      'A calm, editorial web experience designed to let handcrafted work take center stage—replacing cluttered templates with clean typography, tactile pacing, and effortless browsing.',
    brief:
      'Handcrafted work loses its quiet presence inside crowded, cookie-cutter templates. Sanyam Arts needed a gallery-like digital home where pieces could breathe—free of visual clutter, loud pop-ups, or generic storefront chrome.',
    approach:
      'We anchored the layout in generous editorial spacing, restrained typography, and clear navigation. Collections are presented responsively across phone and desktop so the visual rhythm stays calm and deliberate from the first fold onward.',
    highlights: [
      {
        title: 'Mobile-first browsing',
        description:
          'Thoughtful spacing, legible type scale, and smooth touch navigation designed for visitors arriving on phones.',
      },
      {
        title: 'Restrained visual hierarchy',
        description:
          'Minimal hairline structure and uncluttered framing ensure handcrafted work remains the focal point.',
      },
      {
        title: 'Custom frontend implementation',
        description:
          'Built from scratch without recycled theme bloat, deployed cleanly on Vercel for fast initial loads.',
      },
    ],
    nextSlug: 'gdg-recruitment',
  },
  {
    id: 'gdg-recruitment',
    slug: 'gdg-recruitment',
    index: '02',
    title: 'GDG on Campus VITM Recruitment',
    filterCategory: 'Web Platforms',
    tag: 'Interactive Web Experience · Campus Platform',
    focus: 'Interactive Recruitment & Discovery Flow',
    deliverable: 'Responsive Campus Portal',
    liveUrl: 'https://gdg-recruitment2.vercel.app',
    liveLabel: 'gdg-recruitment2.vercel.app',
    imagePath: '/images/projects/gdg-recruitment.png',
    summary:
      'A structured, responsive recruitment portal built for Google Developer Groups on Campus at VIT Mumbai—turning applications and domain discovery into a fast, cohesive digital experience.',
    brief:
      'Campus recruitment drives often scatter information across static posters, long messages, and flat forms. GDG on Campus VIT Mumbai needed a single cohesive portal that centralized domain discovery and streamlined the applicant journey.',
    approach:
      'We structured the experience around a strong typographic hierarchy and clear application steps. Layouts adapt seamlessly between mobile and desktop so prospective members can understand each domain and apply without friction.',
    highlights: [
      {
        title: 'Guided domain exploration',
        description:
          'Clear breakdown of teams and roles helps applicants quickly discover where their strengths fit.',
      },
      {
        title: 'Streamlined onboarding flow',
        description:
          'Focused step-by-step experience built to keep applicants moving smoothly from discovery to submission.',
      },
      {
        title: 'Fast Vercel deployment',
        description:
          'Engineered as a responsive, reliable web platform ready to handle peak campus recruitment traffic.',
      },
    ],
    nextSlug: 'innovest',
  },
  {
    id: 'innovest',
    slug: 'innovest',
    index: '03',
    title: 'Innovest',
    filterCategory: 'Web Platforms',
    tag: 'Digital Product · Full-Stack Platform',
    focus: 'Full-Stack Architecture & Data Clarity',
    deliverable: 'End-to-End Web Product',
    liveUrl: 'https://innovest-mocha.vercel.app',
    liveLabel: 'innovest-mocha.vercel.app',
    githubUrl: 'https://github.com/Diven10/Innovest',
    imagePath: '/images/projects/innovest.png',
    summary:
      'An end-to-end digital product engineered for clarity and speed—combining structured data presentation with a frictionless, modern user flow.',
    brief:
      'Presenting structured information clearly without overwhelming the user is a common product challenge. Innovest required a clean, functional web product capable of turning complex details into a calm, scannable experience.',
    approach:
      'Built on a component-driven architecture with legible data states and crisp responsive interactions. Every screen prioritizes clarity over ornament so users can navigate information quickly on any device.',
    highlights: [
      {
        title: 'Full-stack product execution',
        description:
          'Engineered end-to-end with modular, maintainable components structured for future iteration.',
      },
      {
        title: 'Fast page rendering',
        description:
          'Lightweight assets and clean interaction patterns keep navigation responsive across desktop and mobile.',
      },
      {
        title: 'Deployed on Vercel',
        description:
          'Shipped with modern build tooling and continuous production deployment.',
      },
    ],
    nextSlug: 'sanyam-arts',
  },
];

export function getProjectBySlug(slug: string | undefined): Project | undefined {
  if (!slug) return undefined;
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): Project {
  const current = getProjectBySlug(currentSlug);
  const next = current ? getProjectBySlug(current.nextSlug) : undefined;
  return next ?? PROJECTS[0];
}
