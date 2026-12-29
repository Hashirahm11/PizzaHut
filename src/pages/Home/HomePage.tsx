import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Leaf, UtensilsCrossed } from 'lucide-react';
import { MEDIA } from '../../data/siteConfig';
import { PIZZAS } from '../../data/pizzaData';
import { GALLERY_ITEMS } from '../../data/galleryData';
import { SafeImage } from '../../components/common/SafeImage';
import { Reveal } from '../../components/common/Reveal';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { formatCurrency } from '../../utils/storeLogic';

const FEATURED_PIZZAS = [
  PIZZAS.find((p) => p.slug === 'margherita-verace')!,
  PIZZAS.find((p) => p.slug === 'diavola-del-forno')!,
  PIZZAS.find((p) => p.slug === 'red-crown-detroit')!,
  PIZZAS.find((p) => p.slug === 'bosco-e-tartufo')!,
];

const FOOD_CATEGORIES = [
  {
    title: 'Signature Pizzas',
    subtitle: 'Neapolitan, Detroit, NY & Roman',
    to: '/pizzas',
    image: MEDIA.margherita,
    alt: 'Neapolitan Margherita pizza with charred crust and basil',
  },
  {
    title: 'Burgers',
    subtitle: 'Double beef & crispy chicken',
    to: '/menu?category=Burgers',
    image: MEDIA.burgers,
    alt: 'Double beef cheeseburger and crispy chicken burger on dark slate',
  },
  {
    title: 'Handmade Pasta',
    subtitle: 'Truffle cream & tomato ribbons',
    to: '/menu?category=Pasta',
    image: MEDIA.creamyPasta,
    alt: 'Creamy fettuccine pasta topped with shaved Parmigiano',
  },
  {
    title: 'Starters & Bruschetta',
    subtitle: 'Garlic bread & mozzarella sticks',
    to: '/menu?category=Antipasti',
    image: MEDIA.startersPlatter,
    alt: 'Tomato basil bruschetta, garlic bread, and crispy mozzarella sticks',
  },
  {
    title: 'Desserts',
    subtitle: 'Cheesecake, chocolate & tiramisù',
    to: '/menu?category=Desserts',
    image: MEDIA.dessertsDuo,
    alt: 'Baked berry cheesecake and rich dark chocolate ganache cake',
  },
  {
    title: 'Cold Beverages',
    subtitle: 'Lemonade & craft milkshakes',
    to: '/menu?category=Beverages',
    image: MEDIA.coldDrinks,
    alt: 'Fresh Sicilian lemonade and dark chocolate milkshake',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'The blistered crust on the Margherita feels effortless—light, deeply savory, and balanced with bright tomato and olive oil from first bite to last.',
    author: 'Elena Moretti',
    context: 'Weekend Dining Guest',
  },
  {
    quote:
      'We came curious about the Detroit and Roman pies side by side. Having both traditions treated with the same quiet discipline makes this table unforgettable.',
    author: 'Daniel Park',
    context: 'Family Table Reservation',
  },
  {
    quote:
      'From the warm brass light to the pace of the open hearth, dinner unfolds slowly and graciously without ever feeling hurried.',
    author: 'Sofia Almeida',
    context: 'Private Dining Host',
  },
];

export function HomePage() {
  useDocumentMeta(
    'The Art of Authentic Pizza',
    'Discover FORNO ROSSO — contemporary Italian restaurant presenting regional pizzas, gourmet burgers, creamy pasta, starters, desserts, and warm hospitality.'
  );

  return (
    <div className="bg-[#F7F1E7] text-[#211F1C]">
      {/* Hero Section */}
      <section className="relative w-full min-h-[90vh] max-h-[940px] flex items-end bg-[#2B241E] overflow-hidden pt-32 pb-16 md:pb-24">
        <SafeImage
          src={MEDIA.heroOven}
          alt="Freshly baked Neapolitan pizza resting on a wooden peel before the glowing brick oven"
          eager
          className="animate-hero-image absolute inset-0 w-full h-full object-cover object-center brightness-[1.2] contrast-[1.04] saturate-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211F1C]/62 via-[#211F1C]/16 to-[#211F1C]/12" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#211F1C]/62 via-[#211F1C]/20 to-transparent" />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="animate-hero-fade text-xs font-semibold tracking-[0.16em] uppercase text-[#F2E3C2] mb-4 drop-shadow-sm">
              Forno Rosso · Italian Kitchen &amp; Hearth
            </p>
            <h1 className="animate-hero-fade text-4xl sm:text-6xl lg:text-[68px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#FBF8F3] drop-shadow-[0_2px_12px_rgba(0,0,0,0.28)]">
              A Tradition Worth Every Slice.
            </h1>
            <p className="animate-hero-fade-delay mt-5 text-base md:text-lg leading-relaxed text-[#FBF8F3]/95 max-w-xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.25)]">
              Slow-fermented doughs, live-fire baking, fresh pastas, and bold Italian classics—crafted
              for unhurried tables and effortless online ordering.
            </p>
            <div className="animate-hero-fade-delay-2 mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold tracking-[0.06em] uppercase hover:bg-[#4B151F] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shadow-lg"
              >
                Explore Our Menu
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/order"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#F7F1E7]/16 backdrop-blur-sm border border-[#F7F1E7]/65 text-[#FBF8F3] text-xs font-semibold tracking-[0.06em] uppercase hover:bg-[#F7F1E7] hover:text-[#211F1C] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
              >
                Order Online
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pizzas Grid */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-24">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#641F2B] mb-2">
                Featured Menu
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#211F1C]">
                Signature Pizzas From the Hearth
              </h2>
            </div>
            <Link
              to="/pizzas"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#641F2B] hover:text-[#211F1C] transition-colors whitespace-nowrap"
            >
              View Full Collection
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_PIZZAS.map((pizza, idx) => (
            <Reveal key={pizza.slug} delayMs={idx * 70}>
              <article className="group h-full flex flex-col rounded-xl bg-[#FBF8F3] border border-[#211F1C]/10 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <Link
                  to={`/pizzas/${pizza.slug}`}
                  className="block aspect-[4/3] overflow-hidden bg-[#EBE2D3]"
                >
                  <SafeImage
                    src={pizza.image}
                    alt={pizza.imageAlt}
                    className={`w-full h-full object-cover ${pizza.imagePosition ?? 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                  />
                </Link>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="text-[#641F2B]">{pizza.style}</span>
                    <span className="tabular-nums text-[#211F1C]">
                      {formatCurrency(pizza.price)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#211F1C] mt-1.5">
                    <Link to={`/pizzas/${pizza.slug}`} className="hover:text-[#641F2B] transition-colors">
                      {pizza.name}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-[#36322D]/78 mt-1.5 flex-1">
                    {pizza.shortDescription}
                  </p>
                  <Link
                    to={`/pizzas/${pizza.slug}`}
                    className="mt-4 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full border border-[#211F1C]/18 text-xs font-semibold text-[#211F1C] hover:bg-[#641F2B] hover:border-[#641F2B] hover:text-[#F7F1E7] transition-all duration-200"
                  >
                    View Details
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Food Categories Showcase */}
      <section className="bg-[#FBF8F3] border-y border-[#211F1C]/10 py-20 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#641F2B] mb-2">
                Explore Our Kitchen
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#211F1C]">
                Built for Every Craving at the Table
              </h2>
              <p className="mt-3 text-base text-[#36322D]/78 leading-relaxed">
                From blistered wood-fired pizzas and juicy brioche burgers to creamy handmade pasta,
                crispy starters, desserts, and chilled beverages.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOOD_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.title} delayMs={idx * 60}>
                <Link
                  to={cat.to}
                  className="group relative block aspect-[4/3] rounded-xl overflow-hidden bg-[#211F1C] shadow-xs hover:shadow-lg transition-all duration-300"
                >
                  <SafeImage
                    src={cat.image}
                    alt={cat.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#211F1C]/88 via-[#211F1C]/28 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-[#F7F1E7]">{cat.title}</h3>
                      <p className="text-xs text-[#E7D6B5] mt-1 font-medium">{cat.subtitle}</p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-[#F7F1E7]/15 backdrop-blur-sm border border-[#F7F1E7]/30 flex items-center justify-center text-[#F7F1E7] group-hover:bg-[#641F2B] group-hover:border-[#641F2B] transition-colors shrink-0">
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Kitchen & Fresh Ingredients Split */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-24 space-y-20">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 aspect-[4/3] rounded-2xl overflow-hidden bg-[#EBE2D3] shadow-sm">
              <SafeImage
                src={MEDIA.chefDough}
                alt="Italian pizza chef hand-stretching fermented dough on marble"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#68734B]">
                Our Kitchen
              </p>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight text-[#211F1C]">
                Patience in the dough, warmth at the table.
              </h2>
              <p className="text-base leading-relaxed text-[#36322D]/82">
                Every morning begins before the doors open: weighing wheat flour blends, gently
                folding cool water and sea salt, and letting naturally leavened dough rest until
                light and expressive.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {[
                  { icon: Flame, label: 'Live-Fire Hearth', desc: 'Crisp blistered edges' },
                  { icon: Leaf, label: 'Fresh Produce', desc: 'Seasonal daily prep' },
                  { icon: UtensilsCrossed, label: 'Hand Stretched', desc: 'Never machine rolled' },
                ].map((feat) => (
                  <div
                    key={feat.label}
                    className="rounded-xl bg-[#FBF8F3] border border-[#211F1C]/10 p-4 space-y-1.5"
                  >
                    <feat.icon className="w-4 h-4 text-[#641F2B]" aria-hidden="true" />
                    <p className="text-sm font-bold text-[#211F1C]">{feat.label}</p>
                    <p className="text-xs text-[#36322D]/72">{feat.desc}</p>
                  </div>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/story"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#211F1C] text-[#F7F1E7] text-xs font-semibold tracking-[0.04em] hover:bg-[#641F2B] transition-colors"
                >
                  Read Our Story
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/craft"
                  className="inline-flex items-center px-6 py-3 rounded-full border border-[#211F1C]/20 text-[#211F1C] text-xs font-semibold tracking-[0.04em] hover:border-[#641F2B] hover:text-[#641F2B] transition-colors"
                >
                  Explore Our Craft
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#641F2B]">
                Fresh Ingredients
              </p>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight text-[#211F1C]">
                Simple ingredients chosen with care.
              </h2>
              <p className="text-base leading-relaxed text-[#36322D]/82">
                Vine-ripened plum tomatoes, fragrant sweet basil, creamy buffalo mozzarella, finely
                milled wheat flour, and first-press extra virgin olive oil form the heart of every
                pizza, pasta, and starter we serve.
              </p>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#641F2B] hover:text-[#211F1C] transition-colors pt-1"
              >
                Browse Seasonal Menu
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2 aspect-[16/10] rounded-2xl overflow-hidden bg-[#EBE2D3] shadow-sm">
              <SafeImage
                src={MEDIA.ingredientsFresh}
                alt="Fresh vine tomatoes, basil bunches, mozzarella balls, wheat flour, and olive oil"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Evening Gathering Feature Band */}
      <section className="bg-[#641F2B] text-[#F7F1E7] py-20 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E7D6B5]">
                  Featured Table Spread
                </p>
                <h2 className="text-3xl md:text-5xl font-bold leading-[1.08]">
                  Share the Full Evening Experience
                </h2>
                <p className="text-base leading-relaxed text-[#F7F1E7]/85 max-w-lg">
                  Gather around warm plates of tomato-basil bruschetta, signature hearth-baked
                  pizzas, velvety truffle fettuccine, and chilled Sicilian lemonades made for long
                  dinners with family and friends.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/catering"
                    className="px-7 py-3 rounded-full bg-[#F7F1E7] text-[#211F1C] text-xs font-semibold tracking-[0.04em] hover:bg-[#E7D6B5] transition-colors"
                  >
                    Private Events &amp; Catering
                  </Link>
                  <Link
                    to="/order"
                    className="px-7 py-3 rounded-full border border-[#F7F1E7]/45 text-[#F7F1E7] text-xs font-semibold tracking-[0.04em] hover:bg-[#F7F1E7]/10 transition-colors"
                  >
                    Build an Order
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
                  <SafeImage
                    src={MEDIA.startersPlatter}
                    alt="Bruschetta, garlic bread, and crispy mozzarella sticks platter"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg mt-6">
                  <SafeImage
                    src={MEDIA.dessertsDuo}
                    alt="Baked berry cheesecake and rich dark chocolate cake"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Restaurant Experience & Testimonials */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-24">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-7 aspect-[16/10] rounded-2xl overflow-hidden bg-[#EBE2D3] shadow-sm">
              <SafeImage
                src={MEDIA.diningRoom}
                alt="Forno Rosso evening dining room with burgundy velvet banquettes and glowing open kitchen"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#641F2B]">
                Restaurant Experience
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#211F1C]">
                Built for Unhurried Evenings
              </h2>
              <p className="text-base leading-relaxed text-[#36322D]/80">
                Deep burgundy banquettes, warm limewash plaster walls, honed travertine tables, and
                soft brass pendants frame our open brick hearth.
              </p>
              <Link
                to="/visit"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#641F2B] hover:text-[#211F1C] transition-colors"
              >
                Plan Your Visit
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <Reveal key={t.author} delayMs={idx * 70}>
              <blockquote className="h-full flex flex-col justify-between rounded-xl bg-[#FBF8F3] border border-[#211F1C]/10 p-6 shadow-xs">
                <p className="text-sm leading-relaxed text-[#211F1C]/88">
                  “{t.quote}”
                </p>
                <footer className="mt-5 pt-4 border-t border-[#211F1C]/10">
                  <p className="text-sm font-bold text-[#211F1C]">{t.author}</p>
                  <p className="text-xs text-[#641F2B] mt-0.5 font-medium">{t.context}</p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery Preview (8 Distinct Photos) */}
      <section className="bg-[#FBF8F3] border-t border-[#211F1C]/10 py-20 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#641F2B] mb-2">
                  Gallery Preview
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#211F1C]">
                  From the Table &amp; Kitchen
                </h2>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#641F2B] hover:text-[#211F1C] transition-colors whitespace-nowrap"
              >
                View All 14 Photos
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
            {GALLERY_ITEMS.slice(0, 8).map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 45}>
                <Link
                  to="/gallery"
                  className="group block aspect-square rounded-xl overflow-hidden bg-[#EBE2D3] shadow-xs hover:shadow-md transition-all duration-300"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className={`w-full h-full object-cover ${item.position ?? 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final Reservation & Ordering CTA */}
      <section className="relative w-full min-h-[440px] flex items-center bg-[#211F1C] overflow-hidden">
        <SafeImage
          src={MEDIA.diningRoom}
          alt="Warm candlelight inside the Forno Rosso dining room"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-[#211F1C]/62" />
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-10 py-20 text-center w-full">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E7D6B5] mb-3">
              Join Us This Evening
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F7F1E7] max-w-2xl mx-auto leading-[1.08]">
              Reserve a Table or Order Fresh Tonight
            </h2>
            <p className="mt-4 text-base text-[#F7F1E7]/82 max-w-lg mx-auto">
              Book your seat by the open brick hearth or build a takeaway demo order straight from
              our seasonal kitchen.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/reservations"
                className="px-8 py-3.5 rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold tracking-[0.06em] uppercase hover:bg-[#4B151F] hover:-translate-y-0.5 transition-all duration-200 shadow-lg"
              >
                Book a Table
              </Link>
              <Link
                to="/order"
                className="px-8 py-3.5 rounded-full border border-[#F7F1E7]/60 text-[#F7F1E7] text-xs font-semibold tracking-[0.06em] uppercase hover:bg-[#F7F1E7] hover:text-[#211F1C] hover:-translate-y-0.5 transition-all duration-200"
              >
                Order Online
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
