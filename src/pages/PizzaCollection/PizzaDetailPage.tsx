import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { PIZZAS } from '../../data/pizzaData';
import { SITE } from '../../data/siteConfig';
import { useCart } from '../../context/CartContext';
import { SafeImage } from '../../components/common/SafeImage';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { formatCurrency } from '../../utils/storeLogic';

export function PizzaDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addItem } = useCart();

  const pizza = PIZZAS.find((p) => p.slug === slug);

  useDocumentMeta(
    pizza ? pizza.name : 'Pizza Not Found',
    pizza
      ? pizza.description
      : 'Explore the regional pizza collection at FORNO ROSSO.'
  );

  if (!pizza) {
    return (
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-28 text-center">
        <h1 className="text-3xl font-bold text-[#211F1C]">Pizza not found</h1>
        <p className="text-sm text-[#36322D]/75 mt-3">
          This selection may have moved or been updated on the seasonal menu.
        </p>
        <Link
          to="/pizzas"
          className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Collection
        </Link>
      </div>
    );
  }

  const related = PIZZAS.filter((p) => p.slug !== pizza.slug)
    .sort((a, b) => Number(b.style === pizza.style) - Number(a.style === pizza.style))
    .slice(0, 3);

  return (
    <div className="bg-[#F7F1E7] text-[#211F1C]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-10 md:pt-14 pb-16 md:pb-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Pizza Collection', to: '/pizzas' },
              { label: pizza.name },
            ]}
          />
          <Link
            to="/pizzas"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] uppercase text-[#641F2B] hover:text-[#211F1C] transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Pizzas
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#EBE2D3] shadow-sm">
              <SafeImage
                src={pizza.image}
                alt={pizza.imageAlt}
                eager
                className={`w-full h-full object-cover ${pizza.imagePosition ?? 'object-center'}`}
              />
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#FBF8F3] border border-[#211F1C]/10 p-7 md:p-8 space-y-6 shadow-xs">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#641F2B]">
                {pizza.style}
                {pizza.vegetarian ? ' · Vegetarian' : ''}
              </p>
              <h1 className="text-3xl md:text-4xl font-extrabold text-[#211F1C] mt-2 leading-tight">
                {pizza.name}
              </h1>
              <p className="text-2xl font-bold tabular-nums text-[#211F1C] mt-3">
                {formatCurrency(pizza.price)}
              </p>
            </div>

            <p className="text-sm md:text-base leading-relaxed text-[#36322D]/85">
              {pizza.description}
            </p>

            <div className="border-t border-[#211F1C]/10 pt-5 space-y-3">
              <h2 className="text-xs font-bold tracking-[0.1em] uppercase text-[#641F2B]">
                Key Ingredients
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-1.5 gap-x-4 text-sm text-[#36322D]/85">
                {pizza.ingredients.map((ing) => (
                  <li key={ing}>• {ing}</li>
                ))}
              </ul>
            </div>

            <dl className="border-t border-[#211F1C]/10 pt-5 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-bold tracking-[0.08em] uppercase text-[#36322D]/60">
                  Dough Profile
                </dt>
                <dd className="text-[#36322D]/88 mt-1">{pizza.doughNotes}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-[0.08em] uppercase text-[#36322D]/60">
                  Serving Note
                </dt>
                <dd className="text-[#36322D]/88 mt-1">{pizza.servingStyle}</dd>
              </div>
            </dl>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  addItem({
                    id: pizza.menuItemId,
                    name: pizza.name,
                    price: pizza.price,
                    category: `${pizza.style} Pizza`,
                    image: pizza.image,
                  })
                }
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold tracking-[0.04em] hover:bg-[#4B151F] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Add to Order
              </button>
              <Link
                to="/order"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-[#211F1C]/20 text-[#211F1C] text-xs font-semibold hover:border-[#641F2B] hover:text-[#641F2B] transition-colors"
              >
                Go to Order
              </Link>
            </div>

            <p className="text-[11px] text-[#36322D]/68 leading-relaxed pt-2 border-t border-[#211F1C]/10">
              {SITE.allergenNotice}
            </p>
          </div>
        </div>

        <section className="mt-20 pt-14 border-t border-[#211F1C]/10">
          <h2 className="text-2xl md:text-3xl font-bold text-[#211F1C] mb-8">
            You May Also Enjoy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/pizzas/${item.slug}`}
                className="group rounded-xl bg-[#FBF8F3] border border-[#211F1C]/10 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EBE2D3]">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    className={`w-full h-full object-cover ${item.imagePosition ?? 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                  />
                </div>
                <div className="p-5 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#641F2B]">{item.style}</p>
                    <h3 className="text-lg font-bold text-[#211F1C] group-hover:text-[#641F2B] transition-colors mt-0.5">
                      {item.name}
                    </h3>
                  </div>
                  <span className="text-sm font-bold tabular-nums">
                    {formatCurrency(item.price)}
                  </span>
                </div>
                <div className="px-5 pb-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#36322D]/70">
                    View Details <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
