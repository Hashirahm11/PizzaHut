import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PIZZAS, PIZZA_STYLES, type PizzaStyle } from '../../data/pizzaData';
import { PageHero } from '../../components/common/PageHero';
import { SafeImage } from '../../components/common/SafeImage';
import { Reveal } from '../../components/common/Reveal';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { formatCurrency } from '../../utils/storeLogic';

export function PizzaCollectionPage() {
  useDocumentMeta(
    'Pizza Collection',
    'Explore twelve regional pizzas across Neapolitan, New York, Detroit, Sicilian, Roman, and classic Italian styles at FORNO ROSSO.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('style') as PizzaStyle | null;
  const validInitial: PizzaStyle | 'All' =
    initialParam && PIZZA_STYLES.includes(initialParam) ? initialParam : 'All';

  const [activeStyle, setActiveStyle] = useState<PizzaStyle | 'All'>(validInitial);

  useEffect(() => {
    const param = searchParams.get('style') as PizzaStyle | null;
    if (param && PIZZA_STYLES.includes(param)) {
      setActiveStyle(param);
    } else if (!param) {
      setActiveStyle('All');
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    if (activeStyle === 'All') return PIZZAS;
    return PIZZAS.filter((p) => p.style === activeStyle);
  }, [activeStyle]);

  const handleStyleSelect = (style: PizzaStyle | 'All') => {
    setActiveStyle(style);
    if (style === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ style });
    }
  };

  return (
    <div className="bg-[#F7F1E7] text-[#211F1C] min-h-screen">
      <PageHero
        eyebrow="Pizza Collection"
        title="Twelve Pies, Six Traditions"
        description="Filter across our regional repertoire—from soft, blistered Neapolitan rounds to crisp-edged Detroit and thin-rolled Roman crusts."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Pizza Collection' }]}
      />

      <div className="border-b border-[#211F1C]/10 bg-[#FBF8F3]">
        <div
          role="tablist"
          aria-label="Pizza style filters"
          className="max-w-[1280px] mx-auto px-6 md:px-10 py-5 flex md:flex-wrap items-center gap-2 overflow-x-auto md:overflow-visible no-scrollbar"
        >
          {(['All', ...PIZZA_STYLES] as const).map((style) => {
            const active = activeStyle === style;
            return (
              <button
                key={style}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleStyleSelect(style)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-all duration-200 ${
                  active
                    ? 'bg-[#641F2B] text-[#F7F1E7] border-[#641F2B] shadow-xs'
                    : 'bg-[#F7F1E7] text-[#211F1C]/80 border-[#211F1C]/14 hover:border-[#641F2B] hover:text-[#641F2B]'
                }`}
              >
                {style === 'All' ? 'All Styles' : style}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filtered.map((pizza, idx) => (
            <Reveal key={pizza.slug} delayMs={idx * 45}>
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
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="text-[#641F2B]">
                      {pizza.style}
                      {pizza.vegetarian ? ' · Vegetarian' : ''}
                    </span>
                    <span className="tabular-nums text-[#211F1C]">
                      {formatCurrency(pizza.price)}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-[#211F1C] mt-1.5">
                    <Link to={`/pizzas/${pizza.slug}`} className="hover:text-[#641F2B] transition-colors">
                      {pizza.name}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#36322D]/82">
                    {pizza.shortDescription}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#36322D]/65 flex-1">
                    {pizza.ingredients.slice(0, 4).join(' · ')}
                  </p>
                  <div className="mt-5">
                    <Link
                      to={`/pizzas/${pizza.slug}`}
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-full border border-[#211F1C]/18 text-xs font-semibold text-[#211F1C] hover:bg-[#641F2B] hover:border-[#641F2B] hover:text-[#F7F1E7] transition-all duration-200"
                    >
                      View Details
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
