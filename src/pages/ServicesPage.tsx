import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Accordion, type AccordionItem } from '../components/Accordion';

const OFFERINGS = [
  {
    number: '01',
    title: 'Boutique D2C Storefronts',
    description:
      'Custom, mobile-first stores with Razorpay/UPI and WhatsApp checkout—built from scratch with zero Shopify bloat or template restrictions.',
  },
  {
    number: '02',
    title: 'Digital Products & Web Apps',
    description:
      'Fast, scalable web platforms engineered with clean modern architectures and intentional UX.',
  },
  {
    number: '03',
    title: 'Brand & Interactive Design',
    description:
      'Swiss-minimalist visual systems, refined typography, and subtle scroll-driven storytelling that elevate indie brands from day one.',
  },
];

interface PackageTier {
  name: string;
  badge?: string;
  foundingInr: string;
  standardInr: string;
  internationalUsd: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

const PACKAGES: PackageTier[] = [
  {
    name: 'Launch Store',
    badge: 'Starter',
    foundingInr: '₹15,000 – ₹20,000',
    standardInr: '₹25,000 – ₹35,000',
    internationalUsd: '$500 – $700',
    description: 'A sharp, custom editorial home for boutique brands moving beyond Instagram DMs.',
    features: [
      '4-page custom site (Home, Collection, Product Page, About/Contact)',
      'Mobile-first UI with clean typography & hairline pacing',
      'WhatsApp & UPI direct checkout flow',
      'Fast Vercel deployment with full handover',
    ],
  },
  {
    name: 'Full Storefront',
    badge: 'Recommended',
    foundingInr: '₹25,000 – ₹35,000',
    standardInr: '₹40,000 – ₹60,000',
    internationalUsd: '$850 – $1,200',
    description: 'Complete custom commerce experience ready to take card, UPI, and wallet payments.',
    features: [
      'Everything in Launch Store',
      'Razorpay / payment gateway integration',
      'Slide-out cart drawer & product variant selector',
      'Basic SEO metadata & analytics setup',
    ],
    recommended: true,
  },
  {
    name: 'Custom Flagship',
    badge: 'Bespoke',
    foundingInr: '₹45,000 – ₹65,000',
    standardInr: '₹75,000+',
    internationalUsd: '$1,500+',
    description: 'Tailored storytelling and custom product infrastructure for scaling brands.',
    features: [
      'Everything in Full Storefront',
      'Bespoke scroll animations & interactive storytelling',
      'Custom admin / inventory dashboard (e.g., Supabase)',
      'Extended launch support & architectural polish',
    ],
  },
];

const PROCESS_TIMELINE = [
  {
    number: '01',
    title: 'Direction',
    whatHappens:
      "We map your brand's story, product catalog structure, and checkout experience before writing a single line of code.",
    clientReviews: 'Site map, visual direction, copy hierarchy, and scope confirmation.',
  },
  {
    number: '02',
    title: 'Craft',
    whatHappens:
      'Custom design and development—built mobile-first with restrained typography, crisp spacing, and zero bloated plugins.',
    clientReviews: 'Interactive staging link tested across phone and desktop viewports.',
  },
  {
    number: '03',
    title: 'Launch',
    whatHappens:
      'Domain connection, final checkout checks, and full handover ready to take orders—with optional ongoing care as your catalog grows.',
    clientReviews: 'Live storefront walkthrough, accounts transfer, and launch checklist.',
  },
];

const FAQ_ITEMS: AccordionItem[] = [
  {
    id: 'shopify-vs-custom',
    number: '01',
    question: 'Why build a custom storefront instead of using Shopify?',
    answer:
      'Shopify Basic costs ₹1,499/month (billed annually) or ₹1,994/month (monthly), plus an extra ~2% third-party payment gateway fee on top of Razorpay’s ~2% fee in India—roughly 4% per order before GST. A custom storefront removes recurring platform lock-in, eliminates bloated theme scripts, and gives your brand a distinct digital home that matches the quality of your product.',
  },
  {
    id: 'timeline',
    number: '02',
    question: 'How long does a typical build take?',
    answer:
      'Typically 2–3 weeks for Launch Store and Full Storefront builds, depending on how quickly product photos, pricing, and brand copy are ready. Custom Flagship builds are scoped individually with a clear milestone calendar up front.',
  },
  {
    id: 'ownership',
    number: '03',
    question: 'Who owns the domain, code, and accounts?',
    answer:
      'You do. Your domain, hosting accounts, database, and payment gateway (such as Razorpay) are registered directly under your ownership so you maintain full control from day one.',
  },
  {
    id: 'payments',
    number: '04',
    question: 'How do payments and milestones work?',
    answer:
      'For builds under ₹45,000, we work on a simple 50% deposit to lock your start date and 50% final payment upon staging approval before live domain connection. For builds of ₹45,000+, payments split into 40% / 30% / 30% across milestones.',
  },
  {
    id: 'after-launch',
    number: '05',
    question: 'What happens after launch?',
    answer:
      'Your site is handed over ready to take orders, along with a concise guide covering day-to-day basics. If you prefer ongoing support, our optional care retainer is ₹3,000 – ₹6,000/month for minor product or banner updates, layout tweaks, and uptime checks.',
  },
];

export const ServicesPage: React.FC = () => {
  const [region, setRegion] = useState<'IN' | 'INTL'>('IN');

  return (
    <main className="bg-[#F5F1E7] pt-32 pb-24 px-6 sm:pt-40 sm:px-10 md:pt-44 lg:px-12">
      <PageMeta
        title="Services & Packages — Evorique"
        description="Custom boutique D2C storefronts, digital products, and brand-led web design built without templates."
      />

      <div className="mx-auto max-w-7xl space-y-24 sm:space-y-32">
        {/* 1. Header */}
        <header className="max-w-3xl space-y-5">
          <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
            Services
          </p>
          <h1 className="font-serif text-5xl font-normal leading-[1.03] tracking-tight text-[#292622] sm:text-6xl md:text-7xl">
            Crafted for brands outgrowing <span className="italic">templates.</span>
          </h1>
          <p className="font-sans text-base leading-relaxed text-[#5E584F] sm:text-lg">
            We partner with boutique D2C brands and modern founders to design and engineer fast, mobile-first digital experiences built for longevity—not rented themes.
          </p>
        </header>

        {/* 2. Core Offerings (3 detailed hairline-separated rows) */}
        <section className="divide-y divide-[#D8D1C5] border-y border-[#D8D1C5]" aria-label="Core offerings">
          {OFFERINGS.map((item) => (
            <div
              key={item.number}
              className="grid grid-cols-1 gap-4 py-10 sm:py-12 md:grid-cols-12 md:items-baseline md:gap-10"
            >
              <span className="font-sans text-xs tracking-[0.12em] text-[#756F65] md:col-span-1">
                {item.number}
              </span>
              <h2 className="font-serif text-3xl font-normal tracking-tight text-[#292622] md:col-span-5">
                {item.title}
              </h2>
              <p className="font-sans text-sm leading-relaxed text-[#5E584F] sm:text-[15px] md:col-span-6">
                {item.description}
              </p>
            </div>
          ))}
        </section>

        {/* 3. Founding Client Packages */}
        <section className="space-y-10" aria-labelledby="packages-heading">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
                Founding Client Packages
              </p>
              <h2
                id="packages-heading"
                className="font-serif text-4xl font-normal tracking-tight text-[#292622] sm:text-5xl"
              >
                Transparent <span className="italic">starting rates.</span>
              </h2>
              <p className="font-sans text-sm leading-relaxed text-[#5E584F]">
                Founding rates apply to a limited set of initial portfolio slots in exchange for a testimonial and portfolio feature rights.
              </p>
            </div>

            {/* Subtle Region Toggle */}
            <div className="inline-flex self-start border border-[#D8D1C5] p-0.5 sm:self-end">
              <button
                type="button"
                onClick={() => setRegion('IN')}
                className={`cursor-pointer px-3.5 py-1.5 font-sans text-[11px] tracking-wide transition-colors ${
                  region === 'IN'
                    ? 'bg-[#292622] text-[#F5F1E7]'
                    : 'text-[#756F65] hover:text-[#292622]'
                }`}
              >
                India (INR)
              </button>
              <button
                type="button"
                onClick={() => setRegion('INTL')}
                className={`cursor-pointer px-3.5 py-1.5 font-sans text-[11px] tracking-wide transition-colors ${
                  region === 'INTL'
                    ? 'bg-[#292622] text-[#F5F1E7]'
                    : 'text-[#756F65] hover:text-[#292622]'
                }`}
              >
                International (USD)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={`flex flex-col justify-between border p-7 sm:p-9 ${
                  pkg.recommended
                    ? 'border-[#292622] bg-[#FAF7F0]'
                    : 'border-[#D8D1C5] bg-[#F5F1E7]'
                }`}
              >
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-3xl font-normal tracking-tight text-[#292622]">
                      {pkg.name}
                    </h3>
                    {pkg.badge && (
                      <span
                        className={`font-sans text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 border ${
                          pkg.recommended
                            ? 'border-[#292622] bg-[#292622] text-[#F5F1E7]'
                            : 'border-[#D8D1C5] text-[#756F65]'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1 border-y border-[#D8D1C5] py-4">
                    <p className="font-sans text-[10px] uppercase tracking-[0.12em] text-[#756F65]">
                      {region === 'IN' ? 'Founding Rate' : 'Indicative International Rate'}
                    </p>
                    <p className="font-serif text-3xl font-normal text-[#292622]">
                      {region === 'IN' ? pkg.foundingInr : pkg.internationalUsd}
                    </p>
                    {region === 'IN' && (
                      <p className="font-sans text-xs text-[#756F65]">
                        Standard: <span className="line-through">{pkg.standardInr}</span>
                      </p>
                    )}
                  </div>

                  <p className="font-sans text-sm leading-relaxed text-[#5E584F]">
                    {pkg.description}
                  </p>

                  <ul className="space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-[#3D3934]"
                      >
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-[#292622]/50" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <Link
                    to="/contact"
                    className={`block w-full border py-3 text-center font-serif italic text-lg transition-colors ${
                      pkg.recommended
                        ? 'border-[#292622] bg-[#292622] text-[#F5F1E7] hover:bg-[#3D3934]'
                        : 'border-[#292622]/40 text-[#292622] hover:border-[#292622] hover:bg-[#292622] hover:text-[#F5F1E7]'
                    }`}
                  >
                    Inquire about {pkg.name}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Transparent Footnotes */}
          <div className="grid grid-cols-1 gap-6 border-t border-[#D8D1C5] pt-8 text-xs leading-relaxed text-[#5E584F] md:grid-cols-3 font-sans">
            <p>
              <strong className="font-medium text-[#292622]">Separate costs:</strong> Domain (~₹800–₹1,200/year), hosting/database plans, and payment gateway transaction fees (Razorpay typically ~2%) are billed directly to the client by those providers.
            </p>
            <p>
              <strong className="font-medium text-[#292622]">Payment milestones:</strong> 50% deposit to lock your start date, 50% final payment on staging approval before live domain connection (40% / 30% / 30% for builds of ₹45,000+).
            </p>
            <p>
              <strong className="font-medium text-[#292622]">Optional care retainer:</strong> ₹3,000 – ₹6,000/month for minor product or banner updates, layout tweaks, and uptime checks. International boutique builds typically range $500–$1,200.
            </p>
          </div>
        </section>

        {/* 4. How We Work (#process) */}
        <section id="process" className="scroll-mt-24 space-y-12 border-t border-[#D8D1C5] pt-20">
          <div className="space-y-2">
            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
              How We Work
            </p>
            <h2 className="font-serif text-4xl font-normal tracking-tight text-[#292622] sm:text-5xl">
              Three calm, clear <span className="italic">stages.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#D8D1C5] border-y border-[#D8D1C5] md:grid-cols-3 md:divide-x md:divide-y-0">
            {PROCESS_TIMELINE.map((stage) => (
              <div
                key={stage.number}
                className="flex flex-col justify-between gap-6 py-8 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0"
              >
                <div className="space-y-3">
                  <p className="font-sans text-xs tracking-[0.12em] text-[#756F65]">
                    {stage.number}
                  </p>
                  <h3 className="font-serif text-3xl font-normal text-[#292622]">
                    {stage.title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-[#5E584F]">
                    {stage.whatHappens}
                  </p>
                </div>

                <div className="border-t border-[#D8D1C5]/80 pt-4">
                  <p className="font-sans text-[10px] uppercase tracking-[0.12em] text-[#756F65]">
                    What you review
                  </p>
                  <p className="mt-1 font-serif italic text-base text-[#292622]">
                    {stage.clientReviews}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. FAQ Accordion */}
        <section className="space-y-10" aria-labelledby="faq-heading">
          <div className="space-y-2">
            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
              FAQ
            </p>
            <h2
              id="faq-heading"
              className="font-serif text-4xl font-normal tracking-tight text-[#292622] sm:text-5xl"
            >
              Common <span className="italic">questions.</span>
            </h2>
          </div>

          <Accordion items={FAQ_ITEMS} />
        </section>

        {/* 6. CTA Strip */}
        <section className="flex flex-col items-start justify-between gap-6 border-t border-[#D8D1C5] pt-14 sm:flex-row sm:items-end">
          <div className="max-w-lg space-y-2">
            <h2 className="font-serif text-3xl font-normal text-[#292622] sm:text-4xl">
              Have a project in mind<span className="italic">?</span>
            </h2>
            <p className="font-sans text-sm text-[#5E584F]">
              Share what you&apos;re building and we&apos;ll reply within 24 hours with a clear plan.
            </p>
          </div>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-1.5 border border-[#292622] bg-[#292622] px-7 py-3.5 font-serif italic text-lg text-[#F5F1E7] transition-colors hover:bg-[#3D3934]"
          >
            <span>Start a project</span>
            <ArrowRight className="h-4 w-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </section>
      </div>
    </main>
  );
};
