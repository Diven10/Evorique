import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { BRAND } from '../config/brand';

interface FormData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  timeline: string;
  description: string;
  _honeypot?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  description?: string;
}

export const ContactPage: React.FC = () => {
  const successRef = React.useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    projectType: 'Websites & Landing Pages',
    budget: '',
    timeline: '',
    description: '',
    _honeypot: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  React.useEffect(() => {
    if (submitted && successRef.current) {
      successRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [submitted]);

  const projectTypes = [
    'Websites & Landing Pages',
    'Full-Stack Web Applications',
    'Maintenance & Improvements',
    'Custom Engineering & Data Systems',
  ];

  const budgetOptions = [
    'Under ₹10,000',
    '₹10,000–₹25,000',
    '₹25,000–₹50,000',
    '₹50,000+',
  ];

  const timelineOptions = [
    'Immediate (< 2 weeks)',
    'Within 1 month',
    '1–3 months',
    'Flexible',
  ];

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.projectType) {
      newErrors.projectType = 'Please select a project type.';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Please tell us briefly about your project.';
    } else if (formData.description.trim().length < 15) {
      newErrors.description = 'Please share a few more details (minimum 15 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData._honeypot) {
      console.warn('Bot detected via honeypot.');
      return;
    }

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setServerError(null);

    try {
      if (BRAND.form.endpoint && BRAND.form.endpoint.trim() !== '') {
        const response = await fetch(BRAND.form.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            company: formData.company || 'Not specified',
            projectType: formData.projectType,
            budget: formData.budget || 'Not specified',
            timeline: formData.timeline || 'Not specified',
            description: formData.description,
            timestamp: new Date().toISOString(),
          }),
        });

        if (!response.ok) {
          throw new Error('Endpoint responded with an error. Please email us directly.');
        }
      } else {
        // Honest client-side simulation when no endpoint is configured
        await new Promise((resolve) => setTimeout(resolve, 600));
      }

      setSubmitted(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to send enquiry. Please email us directly.';
      setServerError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      company: '',
      projectType: 'Websites & Landing Pages',
      budget: '',
      timeline: '',
      description: '',
      _honeypot: '',
    });
    setSubmitted(false);
    setErrors({});
  };

  return (
    <div className="pt-32 sm:pt-40 md:pt-48 pb-24 px-6 sm:px-10 lg:px-12 bg-[#F5F1E7]">
      <div className="max-w-5xl mx-auto space-y-16 sm:space-y-24">
        {/* Page Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-serif italic text-base sm:text-lg text-[#756F65]">
              Project Inquiries &amp; Commissions
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-normal text-[#292622] tracking-tight leading-[1.02]">
              Have something meaningful to <span className="italic">build?</span>
            </h1>
            <p className="font-serif text-xl sm:text-2xl text-[#756F65] leading-relaxed">
              Tell us what you're working on. Let's explore how we can bring it to life. We review every brief thoroughly and respond with clear initial suggestions.
            </p>
          </div>

          <div className="lg:col-span-5 lg:text-right space-y-4 pt-2">
            <div className="space-y-1">
              <p className="font-serif text-xs uppercase tracking-wider text-[#756F65]">
                Direct Contact
              </p>
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-1 font-serif text-xl sm:text-2xl text-[#292622] hover:text-[#756F65] underline underline-offset-4 decoration-[#D8D1C5] hover:decoration-[#292622] transition-colors"
              >
                <span>{BRAND.email}</span>
                <ArrowUpRight className="w-5 h-5 stroke-[1.5]" />
              </a>
            </div>

            <div className="space-y-1 font-serif text-base text-[#756F65]">
              <p>Turnaround: Response within 24–48 hours</p>
              <p className="italic">NDA signed on request</p>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="border border-[#D8D1C5] bg-[#FFFFFF] p-8 sm:p-12 md:p-16">
          {submitted ? (
            <div ref={successRef} className="space-y-6 py-6 text-center animate-in fade-in duration-300">
              <div className="w-12 h-12 border border-[#292622] text-[#292622] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 stroke-[1.5]" />
              </div>

              <div className="space-y-2">
                <h2 className="font-serif text-3xl sm:text-4xl text-[#292622] font-normal">
                  Thank you, {formData.name}.
                </h2>
                <p className="font-serif text-lg sm:text-xl text-[#756F65] max-w-md mx-auto leading-relaxed">
                  We've received your note regarding <span className="italic text-[#292622]">{formData.projectType}</span> and will review your specifications thoughtfully.
                </p>
              </div>

              <div className="pt-4 text-xs font-serif text-[#756F65] max-w-md mx-auto border-t border-[#D8D1C5]">
                {BRAND.form.endpoint ? (
                  <span>Delivered to configured endpoint.</span>
                ) : (
                  <span>
                    Note: Form endpoint can be connected in <code className="bg-[#F5F1E7] px-1 py-0.5">src/config/brand.ts</code>. Direct inquiries can also be sent to {BRAND.email}.
                  </span>
                )}
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="font-serif italic text-base text-[#292622] underline underline-offset-4 hover:text-[#756F65]"
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8" noValidate>
              {/* Bot Honeypot */}
              <input
                type="text"
                name="_honeypot"
                value={formData._honeypot || ''}
                onChange={handleChange}
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
              />

              {serverError && (
                <div className="p-4 border border-red-300 bg-red-50 text-red-800 font-serif text-base flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>{serverError}</div>
                </div>
              )}

              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                <div className="space-y-2">
                  <label htmlFor="name" className="block font-serif text-lg text-[#292622]">
                    Your Name <span className="text-[#756F65]">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full bg-[#FFFFFF] border px-4 py-3 font-serif text-lg text-[#292622] placeholder:text-[#756F65]/50 focus:outline-none transition-colors ${
                      errors.name ? 'border-red-400' : 'border-[#D8D1C5] focus:border-[#292622]'
                    }`}
                  />
                  {errors.name && (
                    <p className="font-serif italic text-sm text-red-600">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="block font-serif text-lg text-[#292622]">
                    Email Address <span className="text-[#756F65]">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-[#FFFFFF] border px-4 py-3 font-serif text-lg text-[#292622] placeholder:text-[#756F65]/50 focus:outline-none transition-colors ${
                      errors.email ? 'border-red-400' : 'border-[#D8D1C5] focus:border-[#292622]'
                    }`}
                  />
                  {errors.email && (
                    <p className="font-serif italic text-sm text-red-600">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Company & Project Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                <div className="space-y-2">
                  <label htmlFor="company" className="block font-serif text-lg text-[#292622]">
                    Company or Project <span className="font-serif italic text-sm text-[#756F65]">(Optional)</span>
                  </label>
                  <input
                    id="company"
                    type="text"
                    name="company"
                    placeholder="Acme Studio"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-[#FFFFFF] border border-[#D8D1C5] focus:border-[#292622] px-4 py-3 font-serif text-lg text-[#292622] placeholder:text-[#756F65]/50 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="projectType" className="block font-serif text-lg text-[#292622]">
                    Project Type <span className="text-[#756F65]">*</span>
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full bg-[#FFFFFF] border border-[#D8D1C5] focus:border-[#292622] px-4 py-3 font-serif text-lg text-[#292622] focus:outline-none"
                  >
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Budget & Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                <div className="space-y-2">
                  <label htmlFor="budget" className="block font-serif text-lg text-[#292622]">
                    Budget Range <span className="font-serif italic text-sm text-[#756F65]">(Optional)</span>
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full bg-[#FFFFFF] border border-[#D8D1C5] focus:border-[#292622] px-4 py-3 font-serif text-lg text-[#292622] focus:outline-none"
                  >
                    <option value="">Select a range...</option>
                    {budgetOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="timeline" className="block font-serif text-lg text-[#292622]">
                    Timeline Aspiration <span className="font-serif italic text-sm text-[#756F65]">(Optional)</span>
                  </label>
                  <select
                    id="timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    className="w-full bg-[#FFFFFF] border border-[#D8D1C5] focus:border-[#292622] px-4 py-3 font-serif text-lg text-[#292622] focus:outline-none"
                  >
                    <option value="">Select a timeframe...</option>
                    {timelineOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Project Description */}
              <div className="space-y-2">
                <label htmlFor="description" className="block font-serif text-lg text-[#292622]">
                  Project Description <span className="text-[#756F65]">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  required
                  placeholder="Share what you are looking to build, design aesthetic references, or specific technical goals..."
                  value={formData.description}
                  onChange={handleChange}
                  className={`w-full bg-[#FFFFFF] border px-4 py-3 font-serif text-lg text-[#292622] placeholder:text-[#756F65]/50 focus:outline-none leading-relaxed transition-colors ${
                    errors.description ? 'border-red-400' : 'border-[#D8D1C5] focus:border-[#292622]'
                  }`}
                />
                {errors.description && (
                  <p className="font-serif italic text-sm text-red-600">{errors.description}</p>
                )}
              </div>

              {/* Submit CTA */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="border border-[#292622] bg-[#292622] text-[#F5F1E7] hover:bg-[#3D3934] font-serif italic text-lg sm:text-[19px] px-8 py-3.5 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? 'Sending enquiry...' : 'Send project enquiry'}
                </button>

                <p className="font-serif italic text-sm text-[#756F65]">
                  We reply within 24–48 hours. Zero spam guaranteed.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
