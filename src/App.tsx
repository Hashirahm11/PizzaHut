import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar/Navbar';
import { CartDrawer } from './components/Cart/CartDrawer';
import { Footer } from './components/Footer/Footer';
import { ScrollToTop } from './components/common/ScrollToTop';
import { HomePage } from './pages/Home/HomePage';

// Keep HomePage eager for fastest first paint; code-split inner routes.
const MenuPage = lazy(() =>
  import('./pages/Menu/MenuPage').then((m) => ({ default: m.MenuPage }))
);
const PizzaCollectionPage = lazy(() =>
  import('./pages/PizzaCollection/PizzaCollectionPage').then((m) => ({
    default: m.PizzaCollectionPage,
  }))
);
const PizzaDetailPage = lazy(() =>
  import('./pages/PizzaCollection/PizzaDetailPage').then((m) => ({
    default: m.PizzaDetailPage,
  }))
);
const OurStoryPage = lazy(() =>
  import('./pages/OurStory/OurStoryPage').then((m) => ({ default: m.OurStoryPage }))
);
const OurCraftPage = lazy(() =>
  import('./pages/OurCraft/OurCraftPage').then((m) => ({ default: m.OurCraftPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/Gallery/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const VisitUsPage = lazy(() =>
  import('./pages/VisitUs/VisitUsPage').then((m) => ({ default: m.VisitUsPage }))
);
const ReservationsPage = lazy(() =>
  import('./pages/Reservations/ReservationsPage').then((m) => ({
    default: m.ReservationsPage,
  }))
);
const CateringPage = lazy(() =>
  import('./pages/Catering/CateringPage').then((m) => ({ default: m.CateringPage }))
);
const ContactPage = lazy(() =>
  import('./pages/Contact/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const OrderingPage = lazy(() =>
  import('./pages/Ordering/OrderingPage').then((m) => ({ default: m.OrderingPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFound/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteLoadingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[60vh] flex items-center justify-center bg-[#F7F1E7] text-[#36322D]"
    >
      <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.12em] uppercase">
        <span
          aria-hidden="true"
          className="w-4 h-4 rounded-full border-2 border-[#641F2B]/25 border-t-[#641F2B] animate-spin"
        />
        Loading page...
      </div>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-[#F7F1E7] text-[#211F1C]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-5 focus:py-2.5 focus:rounded-full focus:bg-[#641F2B] focus:text-[#F7F1E7] focus:text-xs focus:font-semibold focus:shadow-lg"
          >
            Skip to main content
          </a>
          <ScrollToTop />
          <Navbar />
          <CartDrawer />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            <Suspense fallback={<RouteLoadingFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/menu" element={<MenuPage />} />
                <Route path="/pizzas" element={<PizzaCollectionPage />} />
                <Route path="/pizzas/:slug" element={<PizzaDetailPage />} />
                <Route path="/story" element={<OurStoryPage />} />
                <Route path="/craft" element={<OurCraftPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/visit" element={<VisitUsPage />} />
                <Route path="/reservations" element={<ReservationsPage />} />
                <Route path="/catering" element={<CateringPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/order" element={<OrderingPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
