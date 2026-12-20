import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { siteConfig } from '../lib/siteConfig';

const STANDARDS = [
  {
    number: '01',
    title: 'Template-Free Craft',
    description:
      'Every layout and component is tailored to the product, never poured into a recycled theme.',
  },
  {
    number: '02',
    title: 'Mobile-First Conversion',
    description:
      'Built for shoppers arriving directly from Instagram with crisp typography and fast UPI/WhatsApp/Razorpay checkout.',
  },
  {
    number: '03',
    title: 'Direct Collaboration',
    description:
      'Work directly with the builder from direction to launch, with zero agency handoff bloat.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <main className="bg-[#F5F1E7] pt-32 pb-24 px-6 sm:pt-40 sm:px-10 md:pt-44 lg:px-12">
      <PageMeta
        title="About — Evorique"
        description="Born from evolution, origin, and unique craft. Learn about Evorique's philosophy, standards, and founder."
      />

      <div className="mx-auto max-w-7xl space-y-24 sm:space-y-32">
        {/* 1. Header & Origin Story */}
        <header className="max-w-4xl space-y-8">
          <div className="space-y-3">
            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
              About · {siteConfig.etymology}
            </p>
            <h1 className="font-serif text-5xl font-normal leading-[1.04] tracking-tight text-[#292622] sm:text-6xl md:text-7xl">
              Born from evolution, origin, and <span className="italic">unique craft.</span>
            </h1>
          </div>

          <p className="font-serif text-xl leading-[1.58] text-[#3D3934] sm:text-2xl md:text-[26px]">
            Great products deserve better than a cluttered template or a buried DM. Evorique—born from evolution, origin, and unique—is a creative technology studio that builds custom digital storefronts for boutique D2C brands ready to outgrow &ldquo;link in bio.&rdquo; We trade cookie-cutter themes for high-craft, mobile-first web experiences that feel as intentional as the products you make—combining Swiss minimalist design with fast, frictionless checkout. Because in a crowded feed, blending in is expensive.
          </p>
        </header>

        {/* 2. Philosophy Split Section */}
        <section
          className="grid grid-cols-1 items-start gap-10 border-t border-[#D8D1C5] pt-20 lg:grid-cols-12 lg:gap-16"
          aria-labelledby="philosophy-heading"
        >
          <div className="space-y-3 lg:col-span-5">
            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
              Philosophy
            </p>
            <h2
              id="philosophy-heading"
              className="font-serif text-4xl font-normal leading-[1.06] tracking-tight text-[#292622] sm:text-5xl"
            >
              Good work speaks through the <span className="italic">details.</span>
            </h2>
          </div>

          <div className="space-y-6 lg:col-span-7 lg:pt-6">
            <p className="font-serif text-2xl font-normal leading-[1.5] text-[#3D3934] sm:text-[28px]">
              We favor restraint over noise, calm visual pacing over flashy gimmicks, and structural polish over trendy bloat.
            </p>
            <p className="font-sans text-sm leading-relaxed text-[#5E584F] sm:text-[15px]">
              When the typography is considered, the spacing breathes, and the checkout stays effortless on a phone screen, a brand earns trust quietly—before a visitor ever reads a sales pitch.
            </p>
          </div>
        </section>

        {/* 3. Studio Standards (3-column hairline grid) */}
        <section className="space-y-10 border-t border-[#D8D1C5] pt-20">
          <div className="space-y-2">
            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
              Standards
            </p>
            <h2 className="font-serif text-4xl font-normal tracking-tight text-[#292622] sm:text-5xl">
              How we hold the <span className="italic">bar.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#D8D1C5] border-y border-[#D8D1C5] md:grid-cols-3 md:divide-x md:divide-y-0">
            {STANDARDS.map((item) => (
              <div
                key={item.number}
                className="space-y-3 py-8 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0"
              >
                <span className="block font-sans text-[11px] tracking-[0.12em] text-[#756F65]">
                  {item.number}
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#292622] sm:text-[28px]">
                  {item.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-[#5E584F] sm:text-[15px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Founder Block */}
        <section className="grid grid-cols-1 gap-8 border-t border-[#D8D1C5] pt-20 md:grid-cols-12 md:gap-12">
          <div className="space-y-2 md:col-span-4">
            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
              Founder
            </p>
            <h2 className="font-serif text-3xl font-normal text-[#292622]">
              Deven Magar
            </h2>
            <p className="font-sans text-xs text-[#756F65]">
              Founder, Evorique · {siteConfig.location}
            </p>
          </div>

          <div className="space-y-4 md:col-span-8">
            <p className="font-serif text-xl leading-[1.6] text-[#3D3934] sm:text-2xl">
              Evorique started with a straightforward observation: independent founders put extraordinary care into what they make, yet often settle for hurried, forgettable websites that undersell their work.
            </p>
            <p className="font-sans text-sm leading-relaxed text-[#5E584F] sm:text-[15px]">
              Working directly from Mumbai, the studio focuses on helping boutique brands build thoughtful, fast storefronts and web products that feel grounded, clear, and unmistakably theirs.
            </p>
          </div>
        </section>

        {/* 5. CTA Strip */}
        <section className="flex flex-col items-start justify-between gap-6 border-t border-[#D8D1C5] pt-14 sm:flex-row sm:items-end">
          <div className="max-w-lg space-y-2">
            <h2 className="font-serif text-3xl font-normal text-[#292622] sm:text-4xl">
              Let&apos;s build something <span className="italic">lasting.</span>
            </h2>
            <p className="font-sans text-sm text-[#5E584F]">
              Currently booking founding client slots for boutique D2C storefronts and custom web builds.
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
