import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Search, X } from 'lucide-react';
import {
  CATEGORY_DESCRIPTIONS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
} from '../../data/menuData';
import { SITE } from '../../data/siteConfig';
import { useCart } from '../../context/CartContext';
import { PageHero } from '../../components/common/PageHero';
import { SafeImage } from '../../components/common/SafeImage';
import { Reveal } from '../../components/common/Reveal';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { filterMenuItems, formatCurrency } from '../../utils/storeLogic';

export function MenuPage() {
  useDocumentMeta(
    'Complete Menu',
    `Browse ${MENU_ITEMS.length} seasonal dishes across antipasti, salads, six regional pizza styles, gourmet burgers, handmade pasta, sandwiches, desserts, and cold beverages.`
  );

  const { addItem } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') as MenuCategory | null;
  const validInitial: MenuCategory | 'All' =
    initialCategory && MENU_CATEGORIES.includes(initialCategory) ? initialCategory : 'All';

  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'All'>(validInitial);
  const [searchQuery, setSearchQuery] = useState('');
  const [vegetarianOnly, setVegetarianOnly] = useState(false);

  useEffect(() => {
    const param = searchParams.get('category') as MenuCategory | null;
    if (param && MENU_CATEGORIES.includes(param)) {
      setSelectedCategory(param);
    } else if (!param) {
      setSelectedCategory('All');
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: MenuCategory | 'All') => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredItems = useMemo(
    () =>
      filterMenuItems(MENU_ITEMS, {
        category: selectedCategory,
        query: searchQuery,
        vegetarianOnly,
      }),
    [selectedCategory, searchQuery, vegetarianOnly]
  );

  const groupedSections = useMemo(() => {
    const categoriesToShow =
      selectedCategory === 'All' ? MENU_CATEGORIES : [selectedCategory];
    return categoriesToShow
      .map((category) => ({
        category,
        description: CATEGORY_DESCRIPTIONS[category],
        items: filteredItems.filter((item) => item.category === category),
      }))
      .filter((section) => section.items.length > 0);
  }, [filteredItems, selectedCategory]);

  return (
    <div className="bg-[#F7F1E7] text-[#211F1C] min-h-screen">
      <PageHero
        eyebrow="Complete Menu"
        title="Seasonal Italian Kitchen"
        description="Forty-six selections spanning crisp antipasti, six distinct pizza traditions, beef and chicken burgers, creamy pasta, warm sandwiches, desserts, and cold beverages."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Menu' }]}
      />

      {/* Filter Bar */}
      <div className="border-b border-[#211F1C]/10 bg-[#FBF8F3]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#36322D]/55"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pizzas, burgers, pasta, or drinks"
                aria-label="Search menu items"
                className="w-full pl-10 pr-10 py-2.5 rounded-full bg-[#F7F1E7] border border-[#211F1C]/18 text-sm text-[#211F1C] placeholder:text-[#36322D]/50 focus:outline-none focus:border-[#641F2B] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#36322D]/60 hover:text-[#211F1C] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-5 text-sm">
              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none font-medium">
                <input
                  type="checkbox"
                  checked={vegetarianOnly}
                  onChange={(e) => setVegetarianOnly(e.target.checked)}
                  className="w-4 h-4 accent-[#68734B] cursor-pointer"
                />
                <span>Vegetarian only</span>
              </label>
              <span className="text-xs font-medium text-[#36322D]/65 tabular-nums whitespace-nowrap">
                {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
              </span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex md:flex-wrap items-center gap-2 overflow-x-auto md:overflow-visible no-scrollbar pb-1"
          >
            {(['All', ...MENU_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-all duration-200 ${
                    active
                      ? 'bg-[#641F2B] text-[#F7F1E7] border-[#641F2B] shadow-xs'
                      : 'bg-[#F7F1E7] text-[#211F1C]/80 border-[#211F1C]/14 hover:border-[#641F2B] hover:text-[#641F2B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Menu Content */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-14 md:py-20 space-y-16">
        <p className="rounded-xl border border-[#211F1C]/12 bg-[#FBF8F3] px-5 py-3.5 text-xs text-[#36322D]/80 leading-relaxed">
          <strong className="font-semibold text-[#641F2B]">Allergen Notice:</strong>{' '}
          {SITE.allergenNotice}
        </p>
        {groupedSections.length === 0 ? (
          <div className="py-20 text-center rounded-2xl border border-[#211F1C]/10 bg-[#FBF8F3] px-6">
            <h2 className="text-2xl font-bold text-[#211F1C]">No matching dishes found</h2>
            <p className="text-sm text-[#36322D]/75 mt-2">
              Try clearing your search or showing all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                handleCategoryChange('All');
                setSearchQuery('');
                setVegetarianOnly(false);
              }}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          groupedSections.map((section) => (
            <section key={section.category} className="space-y-8">
              <Reveal>
                <div className="pb-4 border-b border-[#211F1C]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-[#641F2B]">
                      {section.category}
                    </h2>
                    <p className="text-sm text-[#36322D]/72 mt-1">{section.description}</p>
                  </div>
                  <span className="text-xs font-medium text-[#36322D]/60 tabular-nums whitespace-nowrap">
                    {section.items.length} selections
                  </span>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {section.items.map((item, idx) => (
                  <Reveal key={item.id} delayMs={idx * 45}>
                    <article className="group h-full flex flex-col rounded-xl bg-[#FBF8F3] border border-[#211F1C]/10 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                      {item.image && (
                        <div className="aspect-[16/10] overflow-hidden bg-[#EBE2D3]">
                          <SafeImage
                            src={item.image}
                            alt={item.imageAlt || item.name}
                            className={`w-full h-full object-cover ${item.imagePosition ?? 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                          />
                        </div>
                      )}

                      <div className="p-5 flex flex-col flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-lg font-bold text-[#211F1C] leading-snug">
                            {item.name}
                          </h3>
                          <span className="text-base font-bold text-[#211F1C] tabular-nums shrink-0">
                            {formatCurrency(item.price)}
                          </span>
                        </div>

                        {item.dietary.length > 0 && (
                          <p className="mt-1 text-xs font-medium text-[#68734B]">
                            {item.dietary.join(' · ')}
                          </p>
                        )}

                        <p className="mt-2 text-sm leading-relaxed text-[#36322D]/78 flex-1">
                          {item.description}
                        </p>

                        <div className="mt-5">
                          <button
                            type="button"
                            onClick={() =>
                              addItem({
                                id: item.id,
                                name: item.name,
                                price: item.price,
                                category: item.category,
                                image: item.image,
                              })
                            }
                            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#211F1C] hover:bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold py-2.5 px-4 transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            Add to Order
                          </button>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
