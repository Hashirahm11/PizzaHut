import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MEDIA, SITE } from '../../data/siteConfig';
import { PageHero } from '../../components/common/PageHero';
import { SafeImage } from '../../components/common/SafeImage';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { validateReservationForm } from '../../utils/storeLogic';

const TIME_SLOTS = [
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
];

export function ReservationsPage() {
  useDocumentMeta(
    'Reservations',
    'Request a table at FORNO ROSSO using our interactive frontend reservation demo form.'
  );

  const today = new Date().toISOString().slice(0, 10);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<typeof form | null>(null);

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
    const validationErrors = validateReservationForm(form, today);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    window.setTimeout(() => {
      setSubmittedData({ ...form });
      setIsSubmitting(false);
    }, 280);
  };

  const inputClass =
    'w-full px-4 py-2.5 rounded-xl bg-[#F7F1E7] border border-[#211F1C]/18 text-sm focus:outline-none focus:border-[#641F2B] transition-colors';

  return (
    <div className="bg-[#F7F1E7] text-[#211F1C] min-h-screen">
      <PageHero
        eyebrow="Reservations"
        title="Reserve Your Table"
        description="Complete the form below to preview our reservation experience. This frontend demo simulates submission and does not create a real booking."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Reservations' }]}
      />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          {submittedData ? (
            <div
              role="status"
              className="rounded-2xl bg-[#FBF8F3] border border-[#68734B]/40 p-8 md:p-10 space-y-5 shadow-xs"
            >
              <div className="flex items-center gap-3 text-[#68734B]">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                <span className="text-xs font-bold tracking-[0.12em] uppercase">
                  Demo Request Received
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#211F1C]">
                Thank you, {submittedData.fullName}.
              </h2>
              <p className="text-sm leading-relaxed text-[#36322D]/82">
                This is a simulated preview confirmation—no real table reservation has been placed
                and no email has been sent.
              </p>
              <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-[#211F1C]/10 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase text-[#36322D]/55">Date</dt>
                  <dd className="mt-1 font-semibold tabular-nums">{submittedData.date}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase text-[#36322D]/55">Time</dt>
                  <dd className="mt-1 font-semibold tabular-nums">{submittedData.time}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase text-[#36322D]/55">Guests</dt>
                  <dd className="mt-1 font-semibold tabular-nums">{submittedData.guests}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase text-[#36322D]/55">Email</dt>
                  <dd className="mt-1 font-semibold break-all">{submittedData.email}</dd>
                </div>
              </dl>
              {submittedData.specialRequests && (
                <div className="pt-2 text-sm">
                  <p className="text-xs font-semibold uppercase text-[#36322D]/55">
                    Special Requests
                  </p>
                  <p className="mt-1 text-[#36322D]/85">{submittedData.specialRequests}</p>
                </div>
              )}
              <button
                type="button"
                onClick={() => {
                  setSubmittedData(null);
                  setForm({
                    fullName: '',
                    email: '',
                    phone: '',
                    date: '',
                    time: '',
                    guests: '2',
                    specialRequests: '',
                  });
                }}
                className="mt-2 px-6 py-3 rounded-full border border-[#211F1C]/20 text-xs font-semibold hover:border-[#641F2B] hover:text-[#641F2B] transition-colors cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-2xl bg-[#FBF8F3] border border-[#211F1C]/10 p-6 md:p-10 shadow-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="res-name" className="block text-xs font-semibold text-[#211F1C] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'res-name-err' : undefined}
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    className={inputClass}
                  />
                  {errors.fullName && <p id="res-name-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="res-email" className="block text-xs font-semibold text-[#211F1C] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'res-email-err' : undefined}
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className={inputClass}
                  />
                  {errors.email && <p id="res-email-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="res-phone" className="block text-xs font-semibold text-[#211F1C] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'res-phone-err' : undefined}
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="(555) 000-0000"
                    className={inputClass}
                  />
                  {errors.phone && <p id="res-phone-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="res-guests" className="block text-xs font-semibold text-[#211F1C] mb-1.5">
                    Number of Guests *
                  </label>
                  <input
                    id="res-guests"
                    type="number"
                    min={1}
                    max={20}
                    aria-invalid={Boolean(errors.guests)}
                    aria-describedby={errors.guests ? 'res-guests-err' : undefined}
                    value={form.guests}
                    onChange={(e) => handleChange('guests', e.target.value)}
                    className={`${inputClass} tabular-nums`}
                  />
                  {errors.guests && <p id="res-guests-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.guests}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="res-date" className="block text-xs font-semibold text-[#211F1C] mb-1.5">
                    Preferred Date *
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    min={today}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? 'res-date-err' : undefined}
                    value={form.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    className={`${inputClass} tabular-nums`}
                  />
                  {errors.date && <p id="res-date-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.date}</p>}
                </div>

                <div>
                  <label htmlFor="res-time" className="block text-xs font-semibold text-[#211F1C] mb-1.5">
                    Preferred Time *
                  </label>
                  <select
                    id="res-time"
                    aria-invalid={Boolean(errors.time)}
                    aria-describedby={errors.time ? 'res-time-err' : undefined}
                    value={form.time}
                    onChange={(e) => handleChange('time', e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select a seating time</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.time && <p id="res-time-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.time}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="res-notes" className="block text-xs font-semibold text-[#211F1C] mb-1.5">
                  Special Requests (Optional)
                </label>
                <textarea
                  id="res-notes"
                  rows={4}
                  value={form.specialRequests}
                  onChange={(e) => handleChange('specialRequests', e.target.value)}
                  placeholder="Dietary preferences, celebrations, seating requests..."
                  className={inputClass}
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#36322D]/68 max-w-xs">
                  Demo notice: Submissions are simulated locally and not sent to a live booking desk.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3.5 rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold hover:bg-[#4B151F] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? 'Sending Demo Request...' : 'Request Reservation'}
                </button>
              </div>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#EBE2D3] shadow-sm">
            <SafeImage
              src={MEDIA.diningRoom}
              alt="Dining room set with glassware and olive branches for evening service"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-2xl bg-[#FBF8F3] border border-[#211F1C]/10 p-6 space-y-4 shadow-xs">
            <h2 className="text-lg font-bold text-[#211F1C]">Dining Hours</h2>
            <dl className="space-y-2 text-sm">
              {SITE.hours.map((row) => (
                <div key={row.days} className="flex justify-between gap-4">
                  <dt className="text-[#36322D]/80">{row.days}</dt>
                  <dd className="tabular-nums font-semibold">{row.time}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-[#36322D]/70 pt-2 border-t border-[#211F1C]/10">
              Parties larger than 8 guests are invited to inquire through our Catering &amp; Private
              Events page.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
