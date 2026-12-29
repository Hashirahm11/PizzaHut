import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../../data/galleryData';
import { SafeImage } from '../common/SafeImage';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'ArrowLeft') {
        onPrev();
        return;
      }
      if (e.key === 'ArrowRight') {
        onNext();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [activeIndex, onClose, onPrev, onNext]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 bg-[#211F1C]/94 backdrop-blur-md flex flex-col justify-between p-4 md:p-8"
    >
      <div className="flex items-center justify-between text-[#F7F1E7]">
        <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E7D6B5] tabular-nums">
          {activeIndex + 1} / {items.length} · {item.category}
        </p>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="w-11 h-11 rounded-full flex items-center justify-center border border-[#F7F1E7]/20 hover:bg-[#641F2B] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
        {items.length > 1 && (
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous photograph"
            className="absolute left-0 md:left-4 z-10 w-11 h-11 rounded-full flex items-center justify-center bg-[#211F1C]/75 text-[#F7F1E7] border border-[#F7F1E7]/25 hover:bg-[#641F2B] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        <div
          key={item.id}
          className="animate-lightbox max-w-4xl w-full h-full max-h-[72vh] flex items-center justify-center"
        >
          <SafeImage
            src={item.image}
            alt={item.alt}
            eager
            className={`max-h-full max-w-full rounded-xl object-contain ${item.position ?? 'object-center'}`}
          />
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={onNext}
            aria-label="Next photograph"
            className="absolute right-0 md:right-4 z-10 w-11 h-11 rounded-full flex items-center justify-center bg-[#211F1C]/75 text-[#F7F1E7] border border-[#F7F1E7]/25 hover:bg-[#641F2B] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="text-center max-w-2xl mx-auto text-[#F7F1E7]">
        <h2 className="text-xl md:text-2xl font-bold">{item.title}</h2>
        <p className="text-sm text-[#F7F1E7]/75 mt-1">{item.caption}</p>
      </div>
    </div>
  );
}
