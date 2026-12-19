export interface FAQItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    id: 'what-do-you-build',
    number: '01',
    question: 'What do you build?',
    answer:
      'We build business websites, landing pages, and custom web applications. The right solution depends on your goals, requirements, and budget.',
  },
  {
    id: 'project-cost',
    number: '02',
    question: 'How much does a project cost?',
    answer:
      'Pricing depends on the number of pages, custom functionality, integrations, and complexity. We define the scope and send a written proposal before starting.',
  },
  {
    id: 'project-timeline',
    number: '03',
    question: 'How long does a project take?',
    answer:
      'Small websites can take several working days, while more complex applications require longer. The timeline is agreed upon after the scope is understood.',
  },
  {
    id: 'domain-and-hosting',
    number: '04',
    question: 'Who pays for the domain and hosting?',
    answer:
      'Domain registration, hosting, and third-party services are discussed separately. We generally recommend that clients own their essential accounts.',
  },
  {
    id: 'maintenance',
    number: '05',
    question: 'Do you provide maintenance?',
    answer:
      'Yes. Maintenance, updates, and ongoing support can be arranged under an agreed scope.',
  },
];
