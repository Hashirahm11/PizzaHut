import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MEDIA } from '../../data/siteConfig';
import { PageHero } from '../../components/common/PageHero';
import { SafeImage } from '../../components/common/SafeImage';
import { Reveal } from '../../components/common/Reveal';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { validateCateringForm } from '../../utils/storeLogic';

const OFFERINGS = [
  {
    title: 'Private Dining',
    description: 'Candlelit long-table dinners tailored with family-style antipasti, seasonal pizzas, handmade pasta, and classic desserts.',
    image: MEDIA.diningRoom,
    alt: 'Private dining table setting in warm evening light',
  },
  {
    title: 'Corporate Events',
    description: 'Polished lunches, team dinners, and client receptions paced smoothly with curated Italian spreads.',
    image: MEDIA.startersPlatter,
    alt: 'Bruschetta, garlic bread, and mozzarella sticks catering spread',
  },
  {
    title: 'Birthday Celebrations',
    description: 'Warm, convivial seating built around shared Detroit squares, Neapolitan classics, and dessert platters.',
    image: MEDIA.dessertsDuo,
    alt: 'Baked berry cheesecake and rich dark chocolate cake for celebrations',
  },
  {
    title: 'Group Reservations',
    description: 'Pre-arranged tasting menus for gatherings of eight or more guests enjoying the energy of the main dining room.',
    image: MEDIA.italianTable,
    alt: 'Overhead Italian dinner spread for family-style group dining',
  },
  {
    title: 'Catering Services',
    description: 'Off-site pizza trays, vibrant salads, burgers, antipasti boards, and tiramisù prepared fresh for office and home hosting.',
    image: MEDIA.detroitPepperoni,
    alt: 'Detroit-style rectangular pizza platter ideal for catering',
  },
];

const EVENT_TYPES = [
  'Private Dining',
  'Corporate Event',
  'Birthday Celebration',
  'Group Reservation',
  'Off-Site Catering',
];

export function CateringPage() {
  useDocumentMeta(
    'Catering & Private Events',
    'Host private dining, corporate gatherings, birthday celebrations, and catered Italian feasts with FORNO ROSSO.'
  );

  const today = new Date().toISOString().slice(0, 10);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    guests: '20',
    eventDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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
    const validationErrors = validateCateringForm(form, today);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    window.setTimeout(() => {
      setSubmitted(true);
      setIsSubmitting(false);
    }, 280);
  };

  const inputClass =
    'w-full px-4 py-2.5 rounded-xl bg-[#F7F1E7] border border-[#211F1C]/18 text-sm focus:outline-none focus:border-[#641F2B] transition-colors';

  return (
    <div className="bg-[#F7F1E7] text-[#211F1C]">
      <PageHero
        eyebrow="Catering & Private Events"
        title="Gatherings Around a Shared Table"
        description="From intimate anniversary dinners to lively corporate evenings and catered celebrations, our kitchen brings generous Italian hospitality to your occasion."
        image={MEDIA.italianTable}
        imageAlt="Italian table spread with burrata, pasta, crostini, and tiramisu"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Catering & Events' }]}
      />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-24 space-y-20">
        <section>
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#641F2B] mb-2">
                Hospitality Options
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#211F1C]">
                Tailored for Every Occasion
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OFFERINGS.map((offer, idx) => (
              <Reveal key={offer.title} delayMs={idx * 55}>
                <article className="group h-full rounded-xl bg-[#FBF8F3] border border-[#211F1C]/10 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden bg-[#EBE2D3]">
                    <SafeImage
                      src={offer.image}
                      alt={offer.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <span className="text-xs font-bold tabular-nums text-[#641F2B]">
                      0{idx + 1}
                    </span>
                    <h3 className="text-xl font-bold text-[#211F1C]">{offer.title}</h3>
                    <p className="text-sm leading-relaxed text-[#36322D]/78">
                      {offer.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-10 border-t border-[#211F1C]/10">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#641F2B]">
              Event Enquiry
            </p>
            <h2 className="text-3xl font-bold text-[#211F1C]">
              Tell Us About Your Gathering
            </h2>
            <p className="text-sm leading-relaxed text-[#36322D]/80">
              Share your expected guest count, preferred date, and dining vision. Note that this is
              a frontend preview form and does not send emails to an external server.
            </p>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div role="status" className="rounded-2xl bg-[#FBF8F3] border border-[#68734B]/40 p-8 space-y-4">
                <div className="flex items-center gap-2.5 text-[#68734B]">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span className="text-xs font-bold tracking-[0.12em] uppercase">
                    Demo Enquiry Submitted
                  </span>
                </div>
                <h3 className="text-2xl font-bold">Thank you, {form.name}.</h3>
                <p className="text-sm text-[#36322D]/82">
                  Your simulated {form.eventType.toLowerCase()} enquiry for {form.guests} guests on{' '}
                  {form.eventDate} has been recorded in this preview session only.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      email: '',
                      phone: '',
                      eventType: '',
                      guests: '20',
                      eventDate: '',
                      message: '',
                    });
                  }}
                  className="px-6 py-2.5 rounded-full border border-[#211F1C]/20 text-xs font-semibold cursor-pointer"
                >
                  Send Another Enquiry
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
                    <label htmlFor="cat-name" className="block text-xs font-semibold mb-1.5">
                      Name *
                    </label>
                    <input id="cat-name" type="text" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'cat-name-err' : undefined} value={form.name} onChange={(e) => handleChange('name', e.target.value)} className={inputClass} />
                    {errors.name && <p id="cat-name-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="cat-email" className="block text-xs font-semibold mb-1.5">
                      Email *
                    </label>
                    <input id="cat-email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'cat-email-err' : undefined} value={form.email} onChange={(e) => handleChange('email', e.target.value)} className={inputClass} />
                    {errors.email && <p id="cat-email-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="cat-phone" className="block text-xs font-semibold mb-1.5">
                      Phone *
                    </label>
                    <input id="cat-phone" type="tel" autoComplete="tel" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'cat-phone-err' : undefined} value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} className={inputClass} />
                    {errors.phone && <p id="cat-phone-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="cat-type" className="block text-xs font-semibold mb-1.5">
                      Event Type *
                    </label>
                    <select id="cat-type" aria-invalid={Boolean(errors.eventType)} aria-describedby={errors.eventType ? 'cat-type-err' : undefined} value={form.eventType} onChange={(e) => handleChange('eventType', e.target.value)} className={inputClass}>
                      <option value="">Select event type</option>
                      {EVENT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    {errors.eventType && <p id="cat-type-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.eventType}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="cat-guests" className="block text-xs font-semibold mb-1.5">
                      Expected Guests *
                    </label>
                    <input id="cat-guests" type="number" min={6} max={300} aria-invalid={Boolean(errors.guests)} aria-describedby={errors.guests ? 'cat-guests-err' : undefined} value={form.guests} onChange={(e) => handleChange('guests', e.target.value)} className={`${inputClass} tabular-nums`} />
                    {errors.guests && <p id="cat-guests-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.guests}</p>}
                  </div>
                  <div>
                    <label htmlFor="cat-date" className="block text-xs font-semibold mb-1.5">
                      Event Date *
                    </label>
                    <input id="cat-date" type="date" min={today} aria-invalid={Boolean(errors.eventDate)} aria-describedby={errors.eventDate ? 'cat-date-err' : undefined} value={form.eventDate} onChange={(e) => handleChange('eventDate', e.target.value)} className={`${inputClass} tabular-nums`} />
                    {errors.eventDate && <p id="cat-date-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.eventDate}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="cat-message" className="block text-xs font-semibold mb-1.5">
                    Message *
                  </label>
                  <textarea id="cat-message" rows={4} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'cat-message-err' : undefined} value={form.message} onChange={(e) => handleChange('message', e.target.value)} placeholder="Share menu preferences, timing, or any questions..." className={inputClass} />
                  {errors.message && <p id="cat-message-err" role="alert" className="text-xs text-[#641F2B] mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3.5 rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold hover:bg-[#4B151F] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? 'Submitting Demo Enquiry...' : 'Submit Event Enquiry'}
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
