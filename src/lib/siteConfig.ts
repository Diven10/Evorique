export interface SiteConfig {
  name: string;
  wordmark: string;
  tagline: string;
  etymology: string;
  description: string;
  email: string;
  github: string;
  location: string;
  instagram: string;
  whatsappNumber: string;
  formEndpoint: string;
}

export const siteConfig: SiteConfig = {
  name: 'Evorique',
  wordmark: 'EVORIQUE',
  tagline: 'Built to leave a mark.',
  etymology: 'Evolution × Origin × Unique',
  description:
    'Evorique is a creative technology studio crafting template-free storefronts and digital products for boutique D2C brands and modern founders.',
  email: 'contact@evorique.dev',
  github: 'https://github.com/Diven10',
  location: 'Mumbai, India',
  instagram: '',
  whatsappNumber: '',
  formEndpoint: '',
};

export function getWhatsAppUrl(number: string): string {
  const digits = number.replace(/\D/g, '');
  return digits ? `https://wa.me/${digits}` : '';
}
