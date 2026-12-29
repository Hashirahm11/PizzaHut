import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MEDIA } from '../../data/siteConfig';
import { PageHero } from '../../components/common/PageHero';
import { SafeImage } from '../../components/common/SafeImage';
import { Reveal } from '../../components/common/Reveal';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';

const TEAM = [
  {
    name: 'Matteo Ferraro',
    role: 'Head Pizzaiolo & Founder',
    note: 'Leads dough fermentation, seasonal flour blends, and hearth pacing across all six regional styles.',
  },
  {
    name: 'Chiara Benedetti',
    role: 'Executive Kitchen Director',
    note: 'Oversees handmade pasta, antipasti sourcing, and seasonal vegetable pairings.',
  },
  {
    name: 'Lorenzo Galli',
    role: 'Hospitality & Dining Room',
    note: 'Shapes evening service, beverage pairings, and private dining experiences.',
  },
];

export function OurStoryPage() {
  useDocumentMeta(
    'Our Story',
    'Learn the culinary inspiration, philosophy, seasonal ingredients, and people behind FORNO ROSSO.'
  );

  return (
    <div className="bg-[#F7F1E7] text-[#211F1C]">
      <PageHero
        eyebrow="Our Story"
        title="Born From Reverence for Simple Craft"
        description="A contemporary Italian dining room built around living fire, patient dough, and the timeless comfort of sharing a warm table."
        image={MEDIA.diningRoom}
        imageAlt="Forno Rosso dining room interior at dusk"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Story' }]}
      />

      <section className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-24">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#641F2B] mb-3">
                01 · The Beginning
              </p>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight text-[#211F1C]">
                One hearth, shaped by many Italian tables.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#36322D]/85 max-w-2xl">
              <p>
                Forno Rosso was imagined as a neighborhood gathering place where culinary heritage
                feels alive rather than formal. Drawing inspiration from regional Italian pizzerias
                and American brick-oven traditions alike, we treat every dough style as its own
                conversation between flour, water, rest, and flame.
              </p>
              <p>
                Whether you settle into a deep burgundy banquette for a blistered Neapolitan classic
                or share a crispy-edged Detroit pan with friends, the spirit remains unchanged: honest
                ingredients, attentive warmth, and zero shortcuts in the kitchen.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-[#FBF8F3] border-y border-[#211F1C]/10 py-20 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 space-y-20">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7 aspect-[4/3] rounded-2xl overflow-hidden bg-[#EBE2D3] shadow-sm">
                <SafeImage
                  src={MEDIA.chefDough}
                  alt="Chef stretching fermented dough by hand on flour-dusted marble"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#68734B]">
                  02 · Our Kitchen &amp; Craft
                </p>
                <h2 className="text-3xl font-bold text-[#211F1C]">
                  Respect for rhythm and restraint
                </h2>
                <p className="text-base leading-relaxed text-[#36322D]/82">
                  In Italian cooking, what you leave off the plate matters just as much as what you
                  add. Our kitchen focuses on thoughtful balance—letting sweet plum tomatoes, silky
                  fior di latte, peppery arugula, and toasted grain aromatics stand cleanly.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#641F2B]">
                  03 · Fresh Ingredients
                </p>
                <h2 className="text-3xl font-bold text-[#211F1C]">
                  Chosen with the seasons
                </h2>
                <p className="text-base leading-relaxed text-[#36322D]/82">
                  Our antipasti, salads, and toppings shift quietly throughout the calendar—pairing
                  bright heirloom tomatoes and sweet basil in warmer months with roasted mushrooms,
                  braised onions, and aged cheeses when evenings cool.
                </p>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#641F2B] hover:text-[#211F1C] transition-colors pt-1"
                >
                  Explore the Seasonal Menu
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="lg:col-span-7 order-1 lg:order-2 aspect-[16/10] rounded-2xl overflow-hidden bg-[#EBE2D3] shadow-sm">
                <SafeImage
                  src={MEDIA.ingredientsFresh}
                  alt="Fresh tomatoes, basil, mozzarella, wheat flour, and olive oil"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-24">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#641F2B] mb-2">
              04 · Our Team
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#211F1C]">
              The People Behind the Table
            </h2>
            <p className="mt-2 text-sm text-[#36322D]/70">
              Fictional hospitality team profiles presented for this preview experience.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TEAM.map((member, idx) => (
            <Reveal key={member.name} delayMs={idx * 70}>
              <div className="h-full rounded-xl bg-[#FBF8F3] border border-[#211F1C]/10 p-6 shadow-xs space-y-2">
                <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#68734B]">
                  {member.role}
                </p>
                <h3 className="text-xl font-bold text-[#211F1C]">{member.name}</h3>
                <p className="text-sm leading-relaxed text-[#36322D]/80">{member.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#211F1C] text-[#F7F1E7] py-20 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E7D6B5]">
              05 · Restaurant Atmosphere
            </p>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Designed for conversation, firelight, and good company.
            </h2>
            <p className="text-base leading-relaxed text-[#F7F1E7]/80">
              Soft limewash plaster, honed travertine tables, brass pendants, and the gentle crackle
              of the open oven set a mood welcoming for weeknight dinners and milestone events.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/reservations"
                className="px-7 py-3 rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold hover:bg-[#4B151F] transition-colors"
              >
                Reserve a Table
              </Link>
              <Link
                to="/gallery"
                className="px-7 py-3 rounded-full border border-[#F7F1E7]/40 text-[#F7F1E7] text-xs font-semibold hover:bg-[#F7F1E7] hover:text-[#211F1C] transition-colors"
              >
                View Gallery
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 aspect-[16/10] rounded-2xl overflow-hidden shadow-lg">
            <SafeImage
              src={MEDIA.heroOven}
              alt="Pizza peel resting before the glowing brick oven"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
