import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const MORE_LINKS = [
  { label: 'Gallery', to: '/gallery' },
  { label: 'Visit Us', to: '/visit' },
  { label: 'Catering & Events', to: '/catering' },
  { label: 'Contact Us', to: '/contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const { totals, lastAddedName, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isOverlayHero = pathname === '/' || pathname === '/story' || pathname === '/visit';
  const useDarkPill = isOverlayHero && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `nav-link-animated text-[13px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors py-1 ${
      useDarkPill
        ? isActive
          ? 'text-[#F7F1E7] font-semibold'
          : 'text-[#F7F1E7]/85 hover:text-[#F7F1E7]'
        : isActive
          ? 'text-[#641F2B] font-semibold'
          : 'text-[#211F1C]/80 hover:text-[#641F2B]'
    }`;

  return (
    <div
      className={`sticky top-0 pt-4 sm:pt-5 z-50 w-full px-4 sm:px-6 pointer-events-none ${
        isOverlayHero ? '-mb-[80px] sm:-mb-[88px]' : 'pb-2'
      }`}
    >
      {/* Floating Full-Rounded Pill Header detached from top: 0 */}
      <header
        className={`pointer-events-auto animate-header-in max-w-[1220px] mx-auto rounded-full border transition-all duration-300 ease-out ${
          useDarkPill
            ? 'bg-[#211F1C]/62 backdrop-blur-md border-[#F7F1E7]/20 text-[#F7F1E7] shadow-[0_14px_38px_rgba(0,0,0,0.28)]'
            : 'bg-[#FBF8F3]/95 backdrop-blur-md border-[#211F1C]/12 text-[#211F1C] shadow-[0_12px_32px_rgba(33,31,28,0.12)]'
        }`}
      >
        <div className="h-[62px] sm:h-[66px] px-5 sm:px-7 md:px-8 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className={`text-lg sm:text-xl font-extrabold tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors ${
              useDarkPill ? 'text-[#F7F1E7]' : 'text-[#641F2B]'
            }`}
          >
            FORNO ROSSO
          </Link>

          {/* Zone 2: Clean Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 xl:gap-7">
            <NavLink to="/menu" className={navLinkClass}>
              Menu
            </NavLink>
            <NavLink to="/pizzas" className={navLinkClass}>
              Pizzas
            </NavLink>
            <NavLink to="/story" className={navLinkClass}>
              Story
            </NavLink>
            <NavLink to="/craft" className={navLinkClass}>
              Craft
            </NavLink>
            <NavLink to="/reservations" className={navLinkClass}>
              Reserve
            </NavLink>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                onClick={() => setDropdownOpen((v) => !v)}
                className={`inline-flex items-center gap-1 text-[13px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors ${
                  useDarkPill
                    ? 'text-[#F7F1E7]/85 hover:text-[#F7F1E7]'
                    : 'text-[#211F1C]/80 hover:text-[#641F2B]'
                }`}
              >
                More
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {dropdownOpen && (
                <div
                  role="menu"
                  className="animate-dropdown absolute right-0 top-full mt-4 w-52 bg-[#FBF8F3] text-[#211F1C] rounded-2xl border border-[#211F1C]/12 shadow-xl py-2 overflow-hidden z-50"
                >
                  {MORE_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      role="menuitem"
                      to={item.to}
                      className="block px-5 py-2.5 text-[13px] font-medium text-[#211F1C]/85 hover:bg-[#EBE2D3]/70 hover:text-[#641F2B] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/order"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold tracking-[0.04em] whitespace-nowrap shrink-0 shadow-sm hover:bg-[#4B151F] hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>Order Online</span>
              {totals.itemCount > 0 && (
                <span className="tabular-nums text-[#E7D6B5]">({totals.itemCount})</span>
              )}
            </Link>

            {totals.itemCount > 0 && (
              <button
                type="button"
                onClick={openDrawer}
                aria-label={`Open order cart (${totals.itemCount} items)`}
                className={`sm:hidden relative inline-flex items-center justify-center w-10 h-10 rounded-full cursor-pointer transition-colors ${
                  useDarkPill
                    ? 'text-[#F7F1E7] hover:bg-[#F7F1E7]/10'
                    : 'text-[#211F1C] hover:bg-[#211F1C]/5'
                }`}
              >
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                <span className="absolute top-0.5 right-0.5 text-[10px] font-bold tabular-nums bg-[#641F2B] text-[#F7F1E7] rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                  {totals.itemCount}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full cursor-pointer transition-colors ${
                useDarkPill
                  ? 'text-[#F7F1E7] hover:bg-[#F7F1E7]/12'
                  : 'text-[#211F1C] hover:bg-[#211F1C]/8'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Subtle Floating Cart Confirmation Toast */}
      {lastAddedName && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-auto animate-dropdown max-w-md mx-auto mt-3 rounded-full bg-[#211F1C] text-[#F7F1E7] border border-[#F7F1E7]/15 shadow-xl text-xs font-medium py-2.5 px-5 flex items-center justify-between gap-4"
        >
          <span className="truncate">Added {lastAddedName} to your order.</span>
          <button
            type="button"
            onClick={openDrawer}
            className="text-[#E7D6B5] hover:text-[#F7F1E7] font-semibold whitespace-nowrap cursor-pointer underline underline-offset-4"
          >
            View Cart ({totals.itemCount})
          </button>
        </div>
      )}

      {/* Floating Mobile Menu Card */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="pointer-events-auto animate-dropdown lg:hidden max-w-[1220px] mx-auto mt-2.5 rounded-3xl bg-[#FBF8F3] text-[#211F1C] border border-[#211F1C]/12 shadow-2xl px-6 py-5 max-h-[78vh] overflow-y-auto"
        >
          <div className="flex flex-col divide-y divide-[#211F1C]/8">
            {[
              { label: 'Home', to: '/' },
              { label: 'Complete Menu', to: '/menu' },
              { label: 'Pizza Collection', to: '/pizzas' },
              { label: 'Our Story', to: '/story' },
              { label: 'Our Craft', to: '/craft' },
              { label: 'Gallery', to: '/gallery' },
              { label: 'Visit Us', to: '/visit' },
              { label: 'Reservations', to: '/reservations' },
              { label: 'Catering & Events', to: '/catering' },
              { label: 'Contact Us', to: '/contact' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="py-3 text-[15px] font-semibold text-[#211F1C] hover:text-[#641F2B] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="pt-5">
            <Link
              to="/order"
              className="block w-full py-3.5 px-5 text-center rounded-full bg-[#641F2B] text-[#F7F1E7] text-xs font-semibold tracking-[0.06em]"
            >
              Order Online {totals.itemCount > 0 ? `(${totals.itemCount})` : ''}
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}
