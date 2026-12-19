import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { BRAND } from '../config/brand';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface InquiryFormState {
  name: string;
  brand: string;
  contact: string;
  message: string;
}

interface InquiryFormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, onClose }) => {
  const firstInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<InquiryFormState>({
    name: '',
    brand: '',
    contact: '',
    message: '',
  });
  const [errors, setErrors] = useState<InquiryFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const nextErrors: InquiryFormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.contact.trim()) {
      nextErrors.contact = 'Please enter your email or WhatsApp number.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please tell us briefly what you are building.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof InquiryFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setServerError(null);

    try {
      if (BRAND.form.endpoint && BRAND.form.endpoint.trim() !== '') {
        const res = await fetch(BRAND.form.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name,
            brand: form.brand || 'Not specified',
            contact: form.contact,
            message: form.message,
            timestamp: new Date().toISOString(),
          }),
        });
        if (!res.ok) {
          throw new Error('Could not send your note. Please email us directly.');
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 450));
      }
      setSubmitted(true);
    } catch (err: unknown) {
      setServerError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please email us directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setForm({ name: '', brand: '', contact: '', message: '' });
    setErrors({});
    setServerError(null);
    setSubmitted(false);
    onClose();
  };

  const mailtoSubject = encodeURIComponent(
    `New Project Inquiry${form.brand ? ` — ${form.brand}` : ''}`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${form.name}\nBrand / Project: ${form.brand}\nEmail / WhatsApp: ${form.contact}\n\n${form.message}`
  );

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
    >
      {/* Backdrop */}
      <div
        className="animate-modal-backdrop fixed inset-0 bg-[#292622]/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Panel */}
      <div className="animate-modal-panel relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto border border-[#D8D1C5] bg-[#F5F1E7] p-6 shadow-xl sm:p-10">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 p-2 text-[#756F65] transition-colors hover:text-[#292622] sm:right-6 sm:top-6"
          aria-label="Close inquiry modal"
        >
          <X className="h-5 w-5 stroke-[1.5]" />
        </button>

        {submitted ? (
          <div className="space-y-6 py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#292622] text-[#292622]">
              <CheckCircle2 className="h-6 w-6 stroke-[1.5]" />
            </div>

            <div className="space-y-2">
              <h2
                id="inquiry-modal-title"
                className="font-serif text-3xl font-normal text-[#292622]"
              >
                Thank you, {form.name}.
              </h2>
              <p className="font-sans text-sm leading-relaxed text-[#756F65]">
                We&apos;ve received your note
                {form.brand ? ` for ${form.brand}` : ''}. To ensure nothing gets missed,
                you can also send it directly via email below.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-3 pt-2">
              <a
                href={`mailto:${BRAND.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                className="inline-flex w-full items-center justify-center gap-1.5 border border-[#292622] bg-[#292622] px-6 py-3 font-sans text-xs font-medium tracking-wide text-[#F5F1E7] transition-colors hover:bg-[#3D3934]"
              >
                <span>Open in email app</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
              </a>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="font-sans text-xs text-[#756F65] underline underline-offset-4 transition-colors hover:text-[#292622]"
              >
                Close window
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-7">
            <div className="space-y-2 pr-8">
              <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#756F65]">
                Start a project
              </p>
              <h2
                id="inquiry-modal-title"
                className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#292622]"
              >
                Tell us what you&apos;re <span className="italic">building.</span>
              </h2>
              <p className="font-sans text-sm leading-relaxed text-[#756F65]">
                Currently booking founding client slots for boutique D2C storefronts and custom web builds.
              </p>
            </div>

            {serverError && (
              <div className="border border-red-300 bg-red-50 px-4 py-3 font-sans text-xs text-red-700">
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Name */}
              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-name"
                  className="block font-sans text-xs font-medium text-[#292622]"
                >
                  Name <span className="text-[#756F65]">*</span>
                </label>
                <input
                  ref={firstInputRef}
                  id="inquiry-name"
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

              {/* Brand / Project Name */}
              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-brand"
                  className="block font-sans text-xs font-medium text-[#292622]"
                >
                  Brand / Project Name
                </label>
                <input
                  id="inquiry-brand"
                  name="brand"
                  type="text"
                  value={form.brand}
                  onChange={handleChange}
                  placeholder="e.g. Atelier Studio"
                  className="w-full border border-[#D8D1C5] bg-[#FFFFFF] px-3.5 py-2.5 font-sans text-sm text-[#292622] placeholder:text-[#756F65]/60 focus:border-[#292622] focus:outline-none transition-colors"
                />
              </div>

              {/* Email or WhatsApp */}
              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-contact"
                  className="block font-sans text-xs font-medium text-[#292622]"
                >
                  Email or WhatsApp <span className="text-[#756F65]">*</span>
                </label>
                <input
                  id="inquiry-contact"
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

              {/* Tell us what you're building */}
              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-message"
                  className="block font-sans text-xs font-medium text-[#292622]"
                >
                  Tell us what you&apos;re building <span className="text-[#756F65]">*</span>
                </label>
                <textarea
                  id="inquiry-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share a quick overview of your storefront, product, or launch timeline..."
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
                  className="w-full border border-[#292622] bg-[#292622] px-6 py-3.5 font-serif italic text-lg text-[#F5F1E7] transition-colors hover:bg-[#3D3934] disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? 'Sending inquiry…' : 'Send inquiry'}
                </button>

                <p className="text-center font-sans text-xs text-[#756F65]">
                  Prefer email?{' '}
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-[#292622] underline underline-offset-4 transition-colors hover:text-[#756F65]"
                  >
                    {BRAND.email}
                  </a>
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
