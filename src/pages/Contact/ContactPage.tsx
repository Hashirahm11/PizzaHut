import { useState, type FormEvent } from 'react';
import { CheckCircle2, MapPin } from 'lucide-react';
import { SITE } from '../../data/siteConfig';
import { PageHero } from '../../components/common/PageHero';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { validateContactForm } from '../../utils/storeLogic';

export function ContactPage() {
  useDocumentMeta(
    'Contact Us',
    'Get in touch with FORNO ROSSO for general questions, dietary requests, hours, and feedback.'
  );

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    window.setTimeout(() => {
      setSent(true);
      setIsSubmitting(false);
    }, 280);
  };

  const inputClass =
    'w-full px-4 py-2.5 rounded-xl bg-[#F7F1E7] border border-[#211F1C]/18 text-sm focus:outline-none focus:border-[#641F2B] transition-colors';

  return (
    <div className="bg-[#F7F1E7] text-[#211F1C] min-h-screen">
      <PageHero
        eyebrow="Contact Us"
        title="We Would Love to Hear From You"
        description="Questions about ingredients, dietary needs, or planning a visit? Send a note below in this frontend preview."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          {sent ? (
            <div role="status" className="rounded-2xl bg-[#FBF8F3] border border-[#68734B]/40 p-8 md:p-10 space-y-4">
              <div className="flex items-center gap-2.5 text-[#68734B]">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs font-bold tracking-[0.12em] uppercase">
                  Demo Message Sent
                </span>
              </div>
              <h2 className="text-2xl font-bold">Thank you for reaching out, {form.name}.</h2>
              <p className="text-sm text-[#36322D]/82">
                This frontend demo simulates submission locally—no message has been emailed.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setForm({ name: '', email: '', subject: '', message: '' });
                }}
                className="px-6 py-2.5 rounded-full border border-[#211F1C]/20 text-xs font-semibold cursor-pointer"
              >
                Write Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-[#FBF8F3] border border-[#211F1C]/10 p-6 md:p-10 space-y-5 shadow-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cnt-name" className="block text-xs font-semibold mb-1.5">
                    Name *
                  </label>
                  <input id="cnt-name" type="text" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'cnt-name-err' : undefined} value={form.name} onChange={(e) => handleChange('name', e.target.value)} className={inputClass} />
                  {errors.name && <p id="cnt-name-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="cnt-email" className="block text-xs font-semibold mb-1.5">
                    Email *
                  </label>
                  <input id="cnt-email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'cnt-email-err' : undefined} value={form.email} onChange={(e) => handleChange('email', e.target.value)} className={inputClass} />
                  {errors.email && <p id="cnt-email-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="cnt-subject" className="block text-xs font-semibold mb-1.5">
                  Subject *
                </label>
                <input id="cnt-subject" type="text" aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'cnt-subject-err' : undefined} value={form.subject} onChange={(e) => handleChange('subject', e.target.value)} className={inputClass} />
                {errors.subject && <p id="cnt-subject-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="cnt-message" className="block text-xs font-semibold mb-1.5">
                  Message *
                </label>
                <textarea id="cnt-message" rows={5} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'cnt-message-err' : undefined} value={form.message} onChange={(e) => handleChange('message', e.target.value)} className={inputClass} />
                {errors.message && <p id="cnt-message-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3.5 rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold hover:bg-[#4B151F] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? 'Sending Demo Message...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl bg-[#FBF8F3] border border-[#211F1C]/10 p-6 space-y-2 shadow-xs">
            <h2 className="text-xs font-bold tracking-[0.12em] uppercase text-[#641F2B]">
              Address &amp; Direct Line
            </h2>
            <p className="text-lg font-bold pt-1">{SITE.addressLines[0]}</p>
            <p className="text-sm text-[#36322D]/78">{SITE.addressLines[1]}</p>
            <p className="text-sm font-semibold tabular-nums pt-1">{SITE.phone}</p>
            <p className="text-sm text-[#36322D]/78">{SITE.email}</p>
          </div>

          <div className="rounded-2xl bg-[#FBF8F3] border border-[#211F1C]/10 p-6 space-y-3 shadow-xs">
            <h2 className="text-xs font-bold tracking-[0.12em] uppercase text-[#641F2B]">
              Hours
            </h2>
            <dl className="space-y-1.5 text-sm">
              {SITE.hours.map((row) => (
                <div key={row.days} className="flex justify-between gap-4">
                  <dt className="text-[#36322D]/80">{row.days}</dt>
                  <dd className="tabular-nums font-semibold">{row.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-2xl border border-[#211F1C]/12 bg-[#EBE2D3] p-8 text-center space-y-2">
            <MapPin className="w-5 h-5 text-[#641F2B] mx-auto" aria-hidden="true" />
            <p className="text-base font-bold">Map Embed Placeholder</p>
            <p className="text-xs text-[#36322D]/75">
              Connect a verified Google Maps embed URL once a physical storefront is assigned.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
