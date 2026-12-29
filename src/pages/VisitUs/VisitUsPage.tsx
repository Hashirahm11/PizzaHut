import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { MEDIA, SITE } from '../../data/siteConfig';
import { PageHero } from '../../components/common/PageHero';
import { SafeImage } from '../../components/common/SafeImage';
import { Reveal } from '../../components/common/Reveal';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';

export function VisitUsPage() {
  useDocumentMeta(
    'Visit Us',
    'Plan your visit to FORNO ROSSO with hours, location placeholders, map preview, and reservation details.'
  );

  const [directionsNotice, setDirectionsNotice] = useState(false);

  return (
    <div className="bg-[#F7F1E7] text-[#211F1C]">
      <PageHero
        eyebrow="Visit Us"
        title="Find Us Around the Table"
        description="Placeholder location and hours prepared for deployment. Replace these fields once your restaurant address and phone line are confirmed."
        image={MEDIA.diningRoom}
        imageAlt="Warm evening interior of FORNO ROSSO"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Visit Us' }]}
      />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-24 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 rounded-2xl bg-[#FBF8F3] border border-[#211F1C]/10 p-7 md:p-8 space-y-7 shadow-xs">
            <div className="space-y-2 border-b border-[#211F1C]/10 pb-6">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase text-[#641F2B]">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Location
              </div>
              <p className="text-xl font-bold text-[#211F1C] pt-1">
                {SITE.addressLines[0]}
              </p>
              <p className="text-sm text-[#36322D]/78">{SITE.addressLines[1]}</p>
              <button
                type="button"
                onClick={() => setDirectionsNotice((v) => !v)}
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold hover:bg-[#4B151F] transition-colors cursor-pointer"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                Get Directions
              </button>
              {directionsNotice && (
                <p className="text-xs text-[#641F2B] pt-2 leading-relaxed">
                  Directions placeholder: Connect your verified Google Maps URL here before going live.
                </p>
              )}
            </div>

            <div className="space-y-3 border-b border-[#211F1C]/10 pb-6">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase text-[#641F2B]">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                Opening Hours
              </div>
              <dl className="space-y-2 text-sm pt-1">
                {SITE.hours.map((row) => (
                  <div key={row.days} className="flex justify-between gap-4">
                    <dt className="text-[#36322D]/82">{row.days}</dt>
                    <dd className="tabular-nums font-semibold text-[#211F1C]">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase text-[#641F2B]">
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                Contact
              </div>
              <p className="text-base font-semibold tabular-nums text-[#211F1C] pt-1">{SITE.phone}</p>
              <p className="text-sm text-[#36322D]/78">{SITE.email}</p>
              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  to="/reservations"
                  className="px-6 py-2.5 rounded-full bg-[#211F1C] text-[#F7F1E7] text-xs font-semibold hover:bg-[#641F2B] transition-colors"
                >
                  Reserve a Table
                </Link>
                <Link
                  to="/contact"
                  className="px-6 py-2.5 rounded-full border border-[#211F1C]/20 text-[#211F1C] text-xs font-semibold hover:border-[#641F2B] hover:text-[#641F2B] transition-colors"
                >
                  Send a Message
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#211F1C]/12 bg-[#EBE2D3] aspect-[16/10] flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-18"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #211F1C 1px, transparent 1px), linear-gradient(to bottom, #211F1C 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />
              <div className="relative z-10 max-w-md rounded-2xl bg-[#FBF8F3] border border-[#211F1C]/12 p-8 space-y-3 shadow-sm">
                <MapPin className="w-6 h-6 text-[#641F2B] mx-auto" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#211F1C]">
                  Interactive Map Placeholder
                </h2>
                <p className="text-sm text-[#36322D]/78 leading-relaxed">
                  No real business address is assigned in this demo. Embed your Google Maps iframe
                  here once your storefront location is finalized.
                </p>
              </div>
            </div>
          </div>
        </div>

        <Reveal>
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                image: MEDIA.heroOven,
                alt: 'Brick hearth and pizza peel inside the open kitchen',
                caption: 'Counter seating faces the open brick hearth for an unobstructed view.',
              },
              {
                image: MEDIA.italianTable,
                alt: 'Shared Italian dining spread in sunlit room',
                caption: 'Midday sunlight across travertine tables during lunch and weekend service.',
              },
              {
                image: MEDIA.coldDrinks,
                alt: 'Fresh lemonade and dark chocolate milkshake on marble bar',
                caption: 'Refreshing Sicilian lemonade and craft shakes prepared at the marble bar.',
              },
            ].map((photo) => (
              <figure key={photo.caption} className="rounded-xl overflow-hidden bg-[#FBF8F3] border border-[#211F1C]/10 shadow-xs">
                <div className="aspect-[4/3] overflow-hidden bg-[#EBE2D3]">
                  <SafeImage src={photo.image} alt={photo.alt} className="w-full h-full object-cover" />
                </div>
                <figcaption className="p-4 text-xs text-[#36322D]/78 leading-relaxed">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </section>
        </Reveal>
      </div>
    </div>
  );
}
