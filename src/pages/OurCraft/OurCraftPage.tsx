import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CRAFT_STEPS } from '../../data/craftData';
import { PageHero } from '../../components/common/PageHero';
import { SafeImage } from '../../components/common/SafeImage';
import { Reveal } from '../../components/common/Reveal';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';

export function OurCraftPage() {
  useDocumentMeta(
    'Our Craft',
    'Step through the seven stages of pizza-making at FORNO ROSSO—from selecting quality flour to traditional oven baking and final presentation.'
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const current = CRAFT_STEPS[activeIndex];

  return (
    <div className="bg-[#F7F1E7] text-[#211F1C] min-h-screen">
      <PageHero
        eyebrow="Our Craft"
        title="Seven Quiet Steps to Every Slice"
        description="Explore our approach to flour, patient fermentation, hand shaping, fresh ingredients, and attentive oven baking."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Craft' }]}
      />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 md:py-20">
        <div
          role="tablist"
          aria-label="Pizza making steps"
          className="flex md:flex-wrap gap-2 overflow-x-auto md:overflow-visible no-scrollbar border-b border-[#211F1C]/10 pb-6 mb-12"
        >
          {CRAFT_STEPS.map((step, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`text-left shrink-0 px-4 py-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-[#641F2B] text-[#F7F1E7] border-[#641F2B] shadow-xs'
                    : 'bg-[#FBF8F3] text-[#211F1C]/80 border-[#211F1C]/12 hover:border-[#641F2B] hover:text-[#641F2B]'
                }`}
              >
                <span className={`block text-[11px] font-bold tabular-nums ${active ? 'text-[#E7D6B5]' : 'text-[#641F2B]'}`}>
                  {step.number}
                </span>
                <span className="block text-xs font-semibold whitespace-nowrap mt-0.5">
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 aspect-[4/3] rounded-2xl overflow-hidden bg-[#EBE2D3] shadow-sm">
            <SafeImage
              key={current.id}
              src={current.image}
              alt={current.imageAlt}
              eager
              className={`animate-lightbox w-full h-full object-cover ${current.imagePosition ?? 'object-center'}`}
            />
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#FBF8F3] border border-[#211F1C]/10 p-7 md:p-9 space-y-5 shadow-xs">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#641F2B] tabular-nums">
              Step {current.number} of 07 · {current.subtitle}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#211F1C] leading-tight">
              {current.title}
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-[#36322D]/82">
              {current.description}
            </p>
            <p className="text-sm leading-relaxed text-[#36322D]/72 border-t border-[#211F1C]/10 pt-4">
              {current.detail}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#211F1C]/18 text-xs font-semibold disabled:opacity-35 hover:border-[#641F2B] hover:text-[#641F2B] transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                disabled={activeIndex === CRAFT_STEPS.length - 1}
                onClick={() => setActiveIndex((i) => Math.min(CRAFT_STEPS.length - 1, i + 1))}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold disabled:opacity-35 hover:bg-[#4B151F] transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                Next Step
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <section className="mt-20 pt-14 border-t border-[#211F1C]/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#211F1C]">
              The Complete Process
            </h2>
            <Link
              to="/pizzas"
              className="text-xs font-semibold text-[#641F2B] hover:text-[#211F1C] transition-colors"
            >
              See the Resulting Pizzas →
            </Link>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CRAFT_STEPS.map((step, idx) => (
              <li key={step.id} className="h-full">
                <Reveal delayMs={idx * 40} className="h-full">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      window.scrollTo({ top: 220, behavior: 'smooth' });
                    }}
                    className={`text-left w-full h-full rounded-xl p-5 border transition-all duration-200 cursor-pointer ${
                      idx === activeIndex
                        ? 'bg-[#641F2B] text-[#F7F1E7] border-[#641F2B]'
                        : 'bg-[#FBF8F3] text-[#211F1C] border-[#211F1C]/10 hover:border-[#641F2B]'
                    }`}
                  >
                    <span className={`text-xs font-bold tabular-nums ${idx === activeIndex ? 'text-[#E7D6B5]' : 'text-[#641F2B]'}`}>
                      {step.number}
                    </span>
                    <h3 className="text-lg font-bold mt-1">{step.title}</h3>
                    <p className={`text-sm mt-2 leading-relaxed ${idx === activeIndex ? 'text-[#F7F1E7]/85' : 'text-[#36322D]/78'}`}>
                      {step.subtitle}. {step.detail}
                    </p>
                  </button>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
