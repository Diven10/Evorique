import { siteConfig } from '../lib/siteConfig';

export interface BrandConfig {
  name: string;
  tagline: string;
  philosophy: string;
  positioning: string;
  email: string;
  availability: string;
  location: string;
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
  name: siteConfig.wordmark,
  tagline: siteConfig.tagline,
  philosophy: 'Good work speaks through the details.',
  positioning: siteConfig.description,
  email: siteConfig.email,
  availability: 'Currently booking founding client slots',
  location: siteConfig.location,
  socials: [
    {
      label: 'Instagram',
      url: siteConfig.instagram,
      handle: '@evoriquestudios',
    },
  ],
  navLinks: [
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
  ],
  form: {
    endpoint: siteConfig.formEndpoint,
    fallbackEmail: siteConfig.email,
    isDemoMode: !siteConfig.formEndpoint,
  },
};
