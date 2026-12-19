export interface Service {
  number: string;
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  focus: string;
}

export const SERVICES: Service[] = [
  {
    number: '01',
    id: 'websites-and-landing-pages',
    title: 'Websites & Landing Pages',
    tagline: 'Distinctive architecture built for high-intent visitors.',
    description:
      'Professional websites with distinctive layouts, responsive design, clear messaging, and purposeful enquiry flows.',
    deliverables: [
      'Business websites',
      'Landing pages',
      'Responsive frontend development',
      'Contact forms and enquiry flows',
      'Basic on-page SEO',
      'Deployment and handover',
    ],
    focus: 'Brand positioning, visual rhythm, editorial typography, conversion architecture.',
  },
  {
    number: '02',
    id: 'full-stack-web-applications',
    title: 'Full-Stack Web Applications',
    tagline: 'Reliable engineering for tools, portals, and product MVPs.',
    description:
      'Custom interfaces, dashboards, portals, MVPs, and web applications developed to an agreed scope.',
    deliverables: [
      'React-based web interfaces',
      'Backend API development',
      'Database integration',
      'Authentication and user flows where required',
      'Dashboards and custom business tools',
    ],
    focus: 'Data visualization, performance, state management, secure endpoint architecture.',
  },
  {
    number: '03',
    id: 'maintenance-and-improvements',
    title: 'Maintenance & Improvements',
    tagline: 'Proactive support and technical refinement for live platforms.',
    description:
      'Bug fixes, responsive improvements, performance work, feature enhancements, and ongoing website support.',
    deliverables: [
      'Frontend bug fixes',
      'Responsive layout corrections',
      'Existing website improvements',
      'Feature additions',
      'Agreed maintenance arrangements',
    ],
    focus: 'Speed optimization, cross-device testing, technical debt reduction, ongoing care.',
  },
];
