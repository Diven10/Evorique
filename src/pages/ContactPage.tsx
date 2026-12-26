import React, { useState } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { siteConfig, getWhatsAppUrl } from '../lib/siteConfig';

const PROJECT_TYPES = [
  'Boutique D2C Storefront',
  'Digital Product / Web App',
  'Brand & Interactive Site',
];

const PACKAGE_OPTIONS = [
  'Brand Site',
  'Starter Store',
  'Full Online Store',
  'Studio Care',
  'Not sure yet',
];

interface FormState {
  projectType: string;
  selectedPackage: string;
  name: string;
  brand: string;
  contact: string;
  message: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    projectType: PROJECT_TYPES[0],
    selectedPackage: 'Not sure yet',
    name: '',
    brand: '',
    contact: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const whatsappUrl = getWhatsAppUrl(siteConfig.whatsappNumber);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; silently ignore
    }
  };

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.contact.trim()) {
      next.contact = 'Please enter your email or WhatsApp number.';
    }
    if (!form.message.trim()) {
      next.message = 'Please tell us briefly what you are building.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      if (siteConfig.formEndpoint) {
        await fetch(siteConfig.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            ...form,
            timestamp: new Date().toISOString(),
          }),
        });
      } else {
        await new Promise((resolve) => setTimeout(resolve, 400));
      }
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoSubject = encodeURIComponent(
    `Project Inquiry — ${form.brand || form.projectType}`
  );
  const mailtoBody = encodeURIComponent(
    `Project Type: ${form.projectType}\nPackage: ${form.selectedPackage}\nName: ${form.name}\nBrand / Project: ${form.brand || 'N/A'}\nEmail / WhatsApp: ${form.contact}\n\n${form.message}`
  );

  return (
    <main className="bg-[#F5F1E7] pt-32 pb-24 px-6 sm:pt-40 sm:px-10 md:pt-44 lg:px-12">
      <PageMeta
        title="Start a project — Evorique"
        description="Currently booking founding client slots for boutique D2C storefronts and custom web builds. Typically replies within 24 hours."
      />

      <div className="mx-auto max-w-7xl space-y-16 sm:space-y-20">
        {/* Header */}
        <header className="max-w-3xl space-y-5">
          <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
            Start a project
          </p>
          <h1 className="font-serif text-5xl font-normal leading-[1.03] tracking-tight text-[#292622] sm:text-6xl md:text-7xl">
            Have something meaningful to <span className="italic">build?</span>
          </h1>
          <p className="font-sans text-base leading-relaxed text-[#5E584F] sm:text-lg">
            Currently booking founding client slots for boutique D2C storefronts and custom web builds. Typically replies within 24 hours.
          </p>
        </header>

        {/* 2-Column Editorial Layout */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Inquiry Form */}
          <div className="border border-[#D8D1C5] bg-[#FAF7F0] p-6 sm:p-10 lg:col-span-7 lg:p-12">
            {submitted ? (
              <div className="space-y-6 py-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#292622] text-[#292622]">
                  <CheckCircle2 className="h-6 w-6 stroke-[1.5]" />
                </div>

                <div className="space-y-2">
                  <h2 className="font-serif text-3xl font-normal text-[#292622] sm:text-4xl">
                    Thank you, {form.name}.
                  </h2>
                  <p className="mx-auto max-w-md font-sans text-sm leading-relaxed text-[#5E584F]">
                    We&apos;ve captured your brief for{' '}
                    <span className="text-[#292622]">{form.projectType}</span> ({form.selectedPackage}). Use the button below to launch a pre-filled email directly to {siteConfig.email}.
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
                  <a
                    href={`mailto:${siteConfig.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                    className="inline-flex items-center justify-center gap-1.5 border border-[#292622] bg-[#292622] px-7 py-3 font-serif italic text-lg text-[#F5F1E7] transition-colors hover:bg-[#3D3934]"
                  >
                    <span>Send via email app</span>
                    <ArrowUpRight className="h-4 w-4 stroke-[1.5]" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        projectType: PROJECT_TYPES[0],
                        selectedPackage: 'Not sure yet',
                        name: '',
                        brand: '',
                        contact: '',
                        message: '',
                      });
                    }}
                    className="font-sans text-xs text-[#756F65] underline underline-offset-4 transition-colors hover:text-[#292622]"
                  >
                    Start another note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7" noValidate>
                {/* Project Type Pills */}
                <fieldset className="space-y-3">
                  <legend className="font-sans text-xs font-medium text-[#292622]">
                    Project Type
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => {
                      const active = form.projectType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, projectType: type }))}
                          aria-pressed={active}
                          className={`cursor-pointer border px-3.5 py-2 font-sans text-xs transition-colors ${
                            active
                              ? 'border-[#292622] bg-[#292622] text-[#F5F1E7]'
                              : 'border-[#D8D1C5] bg-[#FFFFFF] text-[#5E584F] hover:border-[#292622] hover:text-[#292622]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Package Pills */}
                <fieldset className="space-y-3">
                  <legend className="font-sans text-xs font-medium text-[#292622]">
                    Package
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {PACKAGE_OPTIONS.map((pkg) => {
                      const active = form.selectedPackage === pkg;
                      return (
                        <button
                          key={pkg}
                          type="button"
                          onClick={() =>
                            setForm((p) => ({ ...p, selectedPackage: pkg }))
                          }
                          aria-pressed={active}
                          className={`cursor-pointer border px-3.5 py-2 font-sans text-xs transition-colors ${
                            active
                              ? 'border-[#292622] bg-[#292622] text-[#F5F1E7]'
                              : 'border-[#D8D1C5] bg-[#FFFFFF] text-[#5E584F] hover:border-[#292622] hover:text-[#292622]'
                          }`}
                        >
                          {pkg}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Name & Brand */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block font-sans text-xs font-medium text-[#292622]"
                    >
                      Name <span className="text-[#756F65]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={`w-full border bg-[#FFFFFF] px-3.5 py-2.5 font-sans text-sm text-[#292622] placeholder:text-[#756F65]/60 focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-red-400'
                          : 'border-[#D8D1C5] focus:border-[#292622]'
                      }`}
                    />
                    {errors.name && (
                      <p className="font-sans text-[11px] text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-brand"
                      className="block font-sans text-xs font-medium text-[#292622]"
                    >
                      Brand / Project Name
                    </label>
                    <input
                      id="contact-brand"
                      name="brand"
                      type="text"
                      value={form.brand}
                      onChange={handleChange}
                      placeholder="e.g. Atelier Studio"
                      className="w-full border border-[#D8D1C5] bg-[#FFFFFF] px-3.5 py-2.5 font-sans text-sm text-[#292622] placeholder:text-[#756F65]/60 focus:border-[#292622] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Email or WhatsApp */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-reach"
                    className="block font-sans text-xs font-medium text-[#292622]"
                  >
                    Email or WhatsApp <span className="text-[#756F65]">*</span>
                  </label>
                  <input
                    id="contact-reach"
                    name="contact"
                    type="text"
                    required
                    value={form.contact}
                    onChange={handleChange}
                    placeholder="you@brand.com or +91 ..."
                    className={`w-full border bg-[#FFFFFF] px-3.5 py-2.5 font-sans text-sm text-[#292622] placeholder:text-[#756F65]/60 focus:outline-none transition-colors ${
                      errors.contact
                        ? 'border-red-400'
                        : 'border-[#D8D1C5] focus:border-[#292622]'
                    }`}
                  />
                  {errors.contact && (
                    <p className="font-sans text-[11px] text-red-600">{errors.contact}</p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block font-sans text-xs font-medium text-[#292622]"
                  >
                    Tell us what you&apos;re building <span className="text-[#756F65]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share a quick overview of your storefront, product catalog, or launch timeline..."
                    className={`w-full resize-none border bg-[#FFFFFF] px-3.5 py-2.5 font-sans text-sm leading-relaxed text-[#292622] placeholder:text-[#756F65]/60 focus:outline-none transition-colors ${
                      errors.message
                        ? 'border-red-400'
                        : 'border-[#D8D1C5] focus:border-[#292622]'
                    }`}
                  />
                  {errors.message && (
                    <p className="font-sans text-[11px] text-red-600">{errors.message}</p>
                  )}
                </div>

                <div className="space-y-3 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full cursor-pointer border border-[#292622] bg-[#292622] px-6 py-3.5 font-serif italic text-lg text-[#F5F1E7] transition-colors hover:bg-[#3D3934] disabled:opacity-50"
                  >
                    {isSubmitting ? 'Preparing inquiry…' : 'Send inquiry'}
                  </button>

                  <p className="text-center font-sans text-xs text-[#756F65]">
                    Prefer direct email?{' '}
                    <a
                      href={`mailto:${siteConfig.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                      className="text-[#292622] underline underline-offset-4 transition-colors hover:text-[#756F65]"
                    >
                      {siteConfig.email}
                    </a>
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right: Direct Contact Details */}
          <aside className="space-y-10 lg:col-span-5 lg:pt-2">
            <div className="space-y-3 border-b border-[#D8D1C5] pb-8">
              <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#756F65]">
                Direct Email
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="block font-serif text-2xl text-[#292622] underline underline-offset-4 decoration-[#D8D1C5] transition-colors hover:text-[#756F65] hover:decoration-[#292622] sm:text-3xl"
              >
                {siteConfig.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 font-sans text-xs text-[#756F65] transition-colors hover:text-[#292622]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 stroke-[1.75]" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 stroke-[1.5]" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-2 border-b border-[#D8D1C5] pb-8">
              <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#756F65]">
                Studio Location
              </p>
              <p className="font-serif text-2xl text-[#292622]">
                {siteConfig.location}
              </p>
              <p className="font-sans text-xs text-[#756F65]">
                Working with boutique brands across India and worldwide.
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#756F65]">
                Elsewhere
              </p>
              <div className="flex flex-col items-start gap-2.5">
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-serif text-xl text-[#292622] transition-colors hover:text-[#756F65]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4 stroke-[1.5] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                {siteConfig.instagram && (
                  <a
                    href={siteConfig.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 font-serif text-xl text-[#292622] transition-colors hover:text-[#756F65]"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-4 w-4 stroke-[1.5] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )}

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 font-serif text-xl text-[#292622] transition-colors hover:text-[#756F65]"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4 stroke-[1.5] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};
