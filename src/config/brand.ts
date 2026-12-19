export interface BrandConfig {
  name: string;
  tagline: string;
  philosophy: string;
  positioning: string;
  email: string;
  availability: string;
  socials: {
    label: string;
    url: string;
    handle: string;
  }[];
  navLinks: {
    label: string;
    href: string;
  }[];
  form: {
    endpoint: string;
    fallbackEmail: string;
    isDemoMode: boolean;
  };
}

export const BRAND: BrandConfig = {
  name: 'Evorique',
  tagline: 'Digital experiences that leave a mark.',
  philosophy: 'Good work speaks through the details.',
  positioning:
    'Evorique is a creative technology studio crafting template-free storefronts and digital products for boutique D2C brands and modern founders.',
  email: 'contact@evorique.dev',
  availability: 'Currently booking founding client slots',
  socials: [
    {
      label: 'Instagram',
      url: 'https://instagram.com/evorique.dev',
      handle: '@evorique.dev',
    },
    {
      label: 'WhatsApp',
      url: 'https://wa.me/',
      handle: 'WhatsApp',
    },
    {
      label: 'GitHub',
      url: 'https://github.com/Diven10',
      handle: 'GitHub',
    },
  ],
  navLinks: [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Philosophy', href: '#philosophy' },
    { label: 'Process', href: '#process' },
  ],
  form: {
    endpoint: '',
    fallbackEmail: 'contact@evorique.dev',
    isDemoMode: true,
  },
};
