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
    tag: 'Event Registration · Campus Platform',
    focus: 'Event Registration & Discovery',
    deliverable: 'Responsive Registration Site',
    liveUrl: 'https://innovest-mocha.vercel.app',
    liveLabel: 'innovest-mocha.vercel.app',
    githubUrl: 'https://github.com/Diven10/Innovest',
    imagePath: '/images/projects/innovest.png',
    summary:
      'The event registration page built for GDG on Campus VIT Mumbai’s Innovest—where founders came to invest in student projects. Designed for clarity, fast browsing, and effortless sign-ups.',
    brief:
      'Innovest was a flagship GDG on Campus VIT Mumbai event connecting student builders with real founders looking to invest in student projects. The event needed a dedicated, credible registration page that explained the opportunity clearly and made signing up effortless.',
    approach:
      'We structured the page around a clear event flow—highlighting what founders and student teams could expect, keeping key details easy to scan, and ensuring a fast, responsive registration experience across both mobile and desktop.',
    highlights: [
      {
        title: 'Event-focused storytelling',
        description:
          'Presents the Innovest concept clearly so student teams and founders immediately understand the format and stakes.',
      },
      {
        title: 'Effortless registration flow',
        description:
          'Streamlined, mobile-friendly layout built to make registering quick with zero unnecessary friction.',
      },
      {
        title: 'Deployed on Vercel',
        description:
          'Shipped with modern frontend tooling and fast page loads for smooth event-day traffic.',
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
