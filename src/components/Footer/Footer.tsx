import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE } from '../../data/siteConfig';
import { validateNewsletterEmail } from '../../utils/storeLogic';

const FOOTER_CATEGORIES = [
  'Neapolitan Pizza',
  'Detroit Pizza',
  'New York Pizza',
  'Burgers',
  'Pasta',
  'Antipasti',
  'Desserts',
  'Beverages',
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationError = validateNewsletterEmail(email);
    if (validationError) {
      setError(validationError);
      setSubscribed(false);
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#211F1C] text-[#F7F1E7] border-t border-[#F7F1E7]/10">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#F7F1E7]/12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Link to="/" className="text-2xl font-extrabold tracking-[0.08em] text-[#F7F1E7]">
              FORNO ROSSO
            </Link>
            <p className="text-sm font-medium text-[#E7D6B5]">{SITE.tagline}</p>
            <p className="text-sm leading-relaxed text-[#F7F1E7]/72 max-w-sm">
              A contemporary Italian kitchen celebrating regional pizza traditions, fresh pastas,
              gourmet burgers, and warm evening hospitality.
            </p>
            <form onSubmit={handleSubmit} noValidate className="pt-3 max-w-sm">
              <label
                htmlFor="footer-newsletter"
                className="block text-xs font-semibold tracking-[0.08em] uppercase text-[#E7D6B5] mb-2"
              >
                Newsletter (Preview)
              </label>
              <div className="flex items-center rounded-full bg-[#F7F1E7]/8 border border-[#F7F1E7]/20 focus-within:border-[#B99A64] px-4 transition-colors">
                <input
                  id="footer-newsletter"
                  type="email"
                  autoComplete="email"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'footer-newsletter-error' : subscribed ? 'footer-newsletter-ok' : undefined}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter your email"
                  className="flex-1 bg-transparent py-2.5 text-sm text-[#F7F1E7] placeholder:text-[#F7F1E7]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="p-2 rounded-full text-[#E7D6B5] hover:text-[#F7F1E7] hover:bg-[#F7F1E7]/10 cursor-pointer transition-colors"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              {error && (
                <p id="footer-newsletter-error" role="alert" className="text-xs text-[#F2A6A6] mt-2 pl-2">
                  {error}
                </p>
              )}
              {subscribed && (
                <p id="footer-newsletter-ok" role="status" aria-live="polite" className="text-xs text-[#C6D2A3] mt-2 pl-2">
                  Subscribed locally for this preview session. No email was sent.
                </p>
              )}
            </form>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-semibold tracking-[0.1em] uppercase text-[#E7D6B5]">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F7F1E7]/75">
              <li><Link to="/" className="hover:text-[#F7F1E7] transition-colors">Home</Link></li>
              <li><Link to="/menu" className="hover:text-[#F7F1E7] transition-colors">Menu</Link></li>
              <li><Link to="/pizzas" className="hover:text-[#F7F1E7] transition-colors">Pizza Collection</Link></li>
              <li><Link to="/story" className="hover:text-[#F7F1E7] transition-colors">Our Story</Link></li>
              <li><Link to="/craft" className="hover:text-[#F7F1E7] transition-colors">Our Craft</Link></li>
              <li><Link to="/gallery" className="hover:text-[#F7F1E7] transition-colors">Gallery</Link></li>
            </ul>
          </div>

          {/* Menu Categories */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-semibold tracking-[0.1em] uppercase text-[#E7D6B5]">
              Menu
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F7F1E7]/75">
              {FOOTER_CATEGORIES.map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/menu?category=${encodeURIComponent(cat)}`}
                    className="hover:text-[#F7F1E7] transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hospitality & Hours */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <h2 className="text-xs font-semibold tracking-[0.1em] uppercase text-[#E7D6B5]">
              Visit &amp; Contact
            </h2>
            <div className="text-sm text-[#F7F1E7]/75 space-y-1">
              {SITE.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="pt-1 tabular-nums">{SITE.phone}</p>
              <p>{SITE.email}</p>
            </div>
            <dl className="pt-1 space-y-1.5 text-xs text-[#F7F1E7]/70 max-w-xs">
              {SITE.hours.map((row) => (
                <div key={row.days} className="flex justify-between gap-4">
                  <dt>{row.days}</dt>
                  <dd className="tabular-nums text-[#F7F1E7]/90 font-medium">{row.time}</dd>
                </div>
              ))}
            </dl>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/reservations"
                className="px-4 py-2 rounded-full border border-[#F7F1E7]/25 text-xs font-semibold text-[#F7F1E7] hover:bg-[#F7F1E7] hover:text-[#211F1C] transition-colors"
              >
                Reservations
              </Link>
              <Link
                to="/catering"
                className="px-4 py-2 rounded-full border border-[#F7F1E7]/25 text-xs font-semibold text-[#F7F1E7] hover:bg-[#F7F1E7] hover:text-[#211F1C] transition-colors"
              >
                Catering
              </Link>
              <Link
                to="/contact"
                className="px-4 py-2 rounded-full border border-[#F7F1E7]/25 text-xs font-semibold text-[#F7F1E7] hover:bg-[#F7F1E7] hover:text-[#211F1C] transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F7F1E7]/60">
          <div className="space-y-1 max-w-2xl">
            <p>© {new Date().getFullYear()} {SITE.name}. Fictional restaurant brand created for preview.</p>
            <p>{SITE.demoNotice}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {SITE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} (placeholder link)`}
                className="hover:text-[#E7D6B5] transition-colors font-medium"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
