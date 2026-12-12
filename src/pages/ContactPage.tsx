import React, { useEffect, useState } from 'react';
import { Box, CheckCircle2, Clock, FileText } from 'lucide-react';
import {
  CONTACT_REASONS,
  ContactFormValues,
  validateContactForm,
} from '../data/catalog';

interface ContactPageProps {
  prefillMessage?: string;
}

const INITIAL_FORM: ContactFormValues = {
  name: '',
  company: '',
  email: '',
  phone: '',
  reason: '',
  message: '',
};

export function ContactPage({ prefillMessage = '' }: ContactPageProps) {
  const [values, setValues] = useState<ContactFormValues>({
    ...INITIAL_FORM,
    reason: prefillMessage ? 'Request a quote' : '',
    message: prefillMessage,
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillMessage) {
      setValues((prev) => ({
        ...prev,
        reason: prev.reason || 'Request a quote',
        message: prefillMessage,
      }));
    }
  }, [prefillMessage]);

  const handleChange = (
    field: keyof ContactFormValues,
    nextValue: string,
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(values);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !payload?.ok) {
        setSubmitError(
          payload?.error ||
            'Unable to send your enquiry right now. Please try again shortly.',
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        'Unable to reach the server right now. Please try again shortly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_FORM);
    setErrors({});
    setSubmitError(null);
    setSubmitted(false);
  };

  return (
    <div>
      {/* Dotted Halftone Page Hero */}
      <section className="bg-halftone-dots border-b border-[#111318]/12 dark:border-[#FAF8F4]/12">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-20">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[#D8006C]">
            Contact us
          </p>
          <h1 className="mt-3 sm:mt-4 font-display font-black text-3xl sm:text-6xl leading-[0.98] tracking-tight uppercase max-w-3xl text-[#111318] dark:text-[#FAF8F4] text-balance">
            Let&apos;s make something{' '}
            <span className="text-[#D8006C]">great.</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#4B5563] dark:text-[#D1D5DB] max-w-xl">
            Tell us about your print or packaging requirement and our team will
            get back to you.
          </p>
        </div>
      </section>

      {/* Two-Column Contact Section */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          {/* Left Column: What happens next */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight uppercase text-[#111318] dark:text-[#FAF8F4]">
              What happens next
            </h2>

            <div className="mt-6 sm:mt-8 space-y-5 sm:space-y-7">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div
                  className="w-10 h-10 sm:w-11 sm:h-11 bg-[#F7D117] text-[#111318] flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-base uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                    Quick response
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                    Our team replies to every enquiry promptly.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 sm:gap-4">
                <div
                  className="w-10 h-10 sm:w-11 sm:h-11 bg-[#F7D117] text-[#111318] flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-base uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                    Clear quotes
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                    Detailed pricing based on size, stock and finish.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 sm:gap-4">
                <div
                  className="w-10 h-10 sm:w-11 sm:h-11 bg-[#F7D117] text-[#111318] flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Box className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-base uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                    Samples first
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                    Dummies and digital proofs before bulk production.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form Card with Signature Magenta Offset Shadow */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-[#181B22] border-2 border-[#111318] dark:border-[#FAF8F4]/30 shadow-[4px_4px_0px_#D8006C] sm:shadow-[6px_6px_0px_#D8006C] p-5 sm:p-10">
              {submitted ? (
                <div
                  role="status"
                  className="py-8 space-y-5"
                >
                  <div className="w-12 h-12 bg-[#F7D117] text-[#111318] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#111318] dark:text-[#FAF8F4]">
                    Enquiry sent
                  </h3>
                  <p className="text-base leading-relaxed text-[#4B5563] dark:text-[#D1D5DB]">
                    Thank you, <strong>{values.name}</strong> ({values.company}
                    ). Your enquiry regarding <strong>{values.reason}</strong>{' '}
                    has been sent to our team and we will reply to{' '}
                    <strong>{values.email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-6 py-3.5 bg-[#111318] hover:bg-black dark:bg-[#FAF8F4] dark:text-[#111318] text-white font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Rahul Sharma"
                        className="mt-2 w-full px-3.5 py-2.5 bg-white dark:bg-[#111318] border border-[#111318]/25 dark:border-[#FAF8F4]/25 text-sm text-[#111318] dark:text-[#FAF8F4] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#D8006C]"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#D8006C] font-medium">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4]"
                      >
                        Company name
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={values.company}
                        onChange={(e) => handleChange('company', e.target.value)}
                        placeholder="Acme Foods Pvt. Ltd."
                        className="mt-2 w-full px-3.5 py-2.5 bg-white dark:bg-[#111318] border border-[#111318]/25 dark:border-[#FAF8F4]/25 text-sm text-[#111318] dark:text-[#FAF8F4] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#D8006C]"
                      />
                      {errors.company && (
                        <p className="mt-1.5 text-xs text-[#D8006C] font-medium">
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4]"
                      >
                        Email ID
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="rahul@example.com"
                        className="mt-2 w-full px-3.5 py-2.5 bg-white dark:bg-[#111318] border border-[#111318]/25 dark:border-[#FAF8F4]/25 text-sm text-[#111318] dark:text-[#FAF8F4] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#D8006C]"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#D8006C] font-medium">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4]"
                      >
                        Phone number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+91 98765 43210"
                        className="mt-2 w-full px-3.5 py-2.5 bg-white dark:bg-[#111318] border border-[#111318]/25 dark:border-[#FAF8F4]/25 text-sm text-[#111318] dark:text-[#FAF8F4] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#D8006C]"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#D8006C] font-medium">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-reason"
                      className="block font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4]"
                    >
                      Reason for contacting
                    </label>
                    <select
                      id="contact-reason"
                      value={values.reason}
                      onChange={(e) => handleChange('reason', e.target.value)}
                      className="mt-2 w-full px-3.5 py-2.5 bg-white dark:bg-[#111318] border border-[#111318]/25 dark:border-[#FAF8F4]/25 text-sm text-[#111318] dark:text-[#FAF8F4] focus:outline-none focus:border-[#D8006C]"
                    >
                      <option value="">Select a reason</option>
                      {CONTACT_REASONS.map((reason) => (
                        <option key={reason} value={reason}>
                          {reason}
                        </option>
                      ))}
                    </select>
                    {errors.reason && (
                      <p className="mt-1.5 text-xs text-[#D8006C] font-medium">
                        {errors.reason}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111318] dark:text-[#FAF8F4]"
                    >
                      Message{' '}
                      <span className="font-normal text-[#6B7280]">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us about the product, quantity and timeline"
                      className="mt-2 w-full px-3.5 py-2.5 bg-white dark:bg-[#111318] border border-[#111318]/25 dark:border-[#FAF8F4]/25 text-sm text-[#111318] dark:text-[#FAF8F4] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#D8006C]"
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="p-4 border border-[#D8006C] bg-[#D8006C]/5"
                    >
                      <p className="text-xs leading-relaxed text-[#111318] dark:text-[#FAF8F4]">
                        {submitError}
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-8 py-4 bg-[#D8006C] hover:bg-[#B8005B] disabled:opacity-60 disabled:cursor-not-allowed text-white font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    {submitting ? 'Sending enquiry...' : 'Send enquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
