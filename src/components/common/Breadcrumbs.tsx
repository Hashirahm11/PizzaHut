import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  tone?: 'light' | 'dark';
}

export function Breadcrumbs({
  items,
  className = '',
  tone = 'light',
}: BreadcrumbsProps) {
  const jsonKey = JSON.stringify(items);

  useEffect(() => {
    const parsedItems = JSON.parse(jsonKey) as BreadcrumbItem[];
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const scriptId = 'forno-rosso-breadcrumb-ld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: parsedItems.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.label,
        ...(item.to && origin ? { item: `${origin}${item.to}` } : {}),
      })),
    };

    script.textContent = JSON.stringify(structuredData);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [jsonKey]);

  const linkColor =
    tone === 'dark'
      ? 'text-[#E7D6B5]/85 hover:text-[#F7F1E7]'
      : 'text-[#36322D]/70 hover:text-[#641F2B]';
  const currentColor = tone === 'dark' ? 'text-[#F7F1E7]' : 'text-[#211F1C]';
  const sepColor = tone === 'dark' ? 'text-[#E7D6B5]/45' : 'text-[#36322D]/35';

  return (
    <nav aria-label="Breadcrumb" className={`text-xs font-medium ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className={`w-3 h-3 shrink-0 ${sepColor}`} aria-hidden="true" />}
              {item.to && !isLast ? (
                <Link to={item.to} className={`transition-colors ${linkColor}`}>
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? 'page' : undefined} className={`font-semibold ${currentColor}`}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
