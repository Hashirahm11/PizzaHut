import { SafeImage } from './SafeImage';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  align?: 'left' | 'center';
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  align = 'left',
  breadcrumbs,
}: PageHeroProps) {
  if (image) {
    return (
      <section className="relative w-full min-h-[410px] md:min-h-[470px] flex items-end bg-[#211F1C] overflow-hidden pt-32 pb-14 md:pb-20">
        <SafeImage
          src={image}
          alt={imageAlt || title}
          eager
          className="animate-hero-image absolute inset-0 w-full h-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211F1C]/90 via-[#211F1C]/48 to-[#211F1C]/28" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#211F1C]/72 via-[#211F1C]/25 to-transparent" />
        <div
          className={`relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-10 ${
            align === 'center' ? 'text-center' : 'text-left'
          }`}
        >
          {breadcrumbs && breadcrumbs.length > 0 && (
            <Breadcrumbs
              items={breadcrumbs}
              tone="dark"
              className={`mb-4 ${align === 'center' ? 'flex justify-center' : ''}`}
            />
          )}
          <p className="animate-hero-fade text-xs font-semibold tracking-[0.14em] uppercase text-[#E7D6B5] mb-3">
            {eyebrow}
          </p>
          <h1 className="animate-hero-fade text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.06] text-[#F7F1E7] max-w-3xl">
            {title}
          </h1>
          <p
            className={`animate-hero-fade-delay mt-4 text-base md:text-lg leading-relaxed text-[#F7F1E7]/85 max-w-2xl ${
              align === 'center' ? 'mx-auto' : ''
            }`}
          >
            {description}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full pt-10 md:pt-14 pb-10 md:pb-12 border-b border-[#211F1C]/10 bg-[#F7F1E7]">
      <div
        className={`w-full max-w-[1280px] mx-auto px-6 md:px-10 ${
          align === 'center' ? 'text-center' : 'text-left'
        }`}
      >
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumbs
            items={breadcrumbs}
            tone="light"
            className={`mb-4 ${align === 'center' ? 'flex justify-center' : ''}`}
          />
        )}
        <p className="animate-hero-fade text-xs font-semibold tracking-[0.14em] uppercase text-[#641F2B] mb-2.5">
          {eyebrow}
        </p>
        <h1
          className={`animate-hero-fade text-4xl sm:text-5xl md:text-[52px] font-bold leading-[1.08] text-[#211F1C] max-w-3xl ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {title}
        </h1>
        <p
          className={`animate-hero-fade-delay mt-4 text-base md:text-[17px] leading-relaxed text-[#36322D]/82 max-w-2xl ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      </div>
    </section>
  );
}
