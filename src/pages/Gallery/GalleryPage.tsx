import { useMemo, useState } from 'react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../../data/galleryData';
import { PageHero } from '../../components/common/PageHero';
import { SafeImage } from '../../components/common/SafeImage';
import { LightboxModal } from '../../components/Gallery/LightboxModal';
import { Reveal } from '../../components/common/Reveal';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';

export function GalleryPage() {
  useDocumentMeta(
    'Food & Restaurant Gallery',
    'Browse 14 curated photographs of signature pizzas, gourmet burgers, pasta, starters, desserts, cold drinks, and the FORNO ROSSO dining room.'
  );

  const [category, setCategory] = useState<GalleryCategory | 'All'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (category === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === category);
  }, [category]);

  return (
    <div className="bg-[#F7F1E7] text-[#211F1C] min-h-screen">
      <PageHero
        eyebrow="Food & Restaurant Gallery"
        title="Inside the Hearth & Dining Room"
        description="Fourteen curated photographs spanning blistered pizzas, handmade pasta, brioche burgers, fresh starters, desserts, beverages, and dining interiors."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
      />

      <div className="border-b border-[#211F1C]/10 bg-[#FBF8F3]">
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="max-w-[1280px] mx-auto px-6 md:px-10 py-5 flex md:flex-wrap items-center gap-2 overflow-x-auto md:overflow-visible no-scrollbar"
        >
          {(['All', ...GALLERY_CATEGORIES] as const).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-all duration-200 ${
                  active
                    ? 'bg-[#641F2B] text-[#F7F1E7] border-[#641F2B] shadow-xs'
                    : 'bg-[#F7F1E7] text-[#211F1C]/80 border-[#211F1C]/14 hover:border-[#641F2B] hover:text-[#641F2B]'
                }`}
              >
                {cat === 'All' ? 'All Photographs' : cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 md:py-20">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleItems.map((item, idx) => (
            <Reveal key={item.id} delayMs={Math.min(idx * 35, 240)}>
              <figure className="break-inside-avoid group rounded-xl bg-[#FBF8F3] border border-[#211F1C]/10 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open photograph: ${item.title}`}
                  className={`block w-full overflow-hidden bg-[#EBE2D3] cursor-pointer text-left ${
                    item.aspect === 'portrait'
                      ? 'aspect-[3/4]'
                      : item.aspect === 'landscape'
                        ? 'aspect-[16/10]'
                        : 'aspect-square'
                  }`}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className={`w-full h-full object-cover ${item.position ?? 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                  />
                </button>
                <figcaption className="p-4">
                  <p className="text-xs font-semibold text-[#641F2B]">{item.category}</p>
                  <p className="text-base font-bold text-[#211F1C] mt-0.5">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#36322D]/74 mt-1 leading-relaxed">{item.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      <LightboxModal
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
          )
        }
        onNext={() =>
          setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length))
        }
      />
    </div>
  );
}
