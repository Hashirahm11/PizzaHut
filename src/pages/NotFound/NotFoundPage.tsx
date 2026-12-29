import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta(
    'Page Not Found',
    'The page you requested could not be found on FORNO ROSSO. Return to our homepage, menu, or regional pizza collection.'
  );

  return (
    <div className="bg-[#F7F1E7] text-[#211F1C] min-h-[70vh] flex items-center">
      <div className="w-full max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Page Not Found' }]} className="mb-8" />
        <div className="max-w-xl rounded-2xl bg-[#FBF8F3] border border-[#211F1C]/10 p-8 md:p-12 shadow-xs space-y-5">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#641F2B]/10 text-[#641F2B]">
            <Compass className="w-6 h-6" aria-hidden="true" />
          </div>
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#641F2B] tabular-nums">
            Error 404
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#211F1C] leading-tight">
            We couldn’t find that table.
          </h1>
          <p className="text-sm md:text-base leading-relaxed text-[#36322D]/80">
            The address you entered may have moved or no longer exists. Explore our seasonal menu,
            browse our six regional pizza styles, or head back to the homepage.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold hover:bg-[#4B151F] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Back to Home
            </Link>
            <Link
              to="/menu"
              className="inline-flex items-center px-6 py-3 rounded-full border border-[#211F1C]/20 text-[#211F1C] text-xs font-semibold hover:border-[#641F2B] hover:text-[#641F2B] transition-colors"
            >
              Explore Menu
            </Link>
            <Link
              to="/pizzas"
              className="inline-flex items-center px-6 py-3 rounded-full border border-[#211F1C]/20 text-[#211F1C] text-xs font-semibold hover:border-[#641F2B] hover:text-[#641F2B] transition-colors"
            >
              Pizza Collection
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
