import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryItem } from '../config/branding';
import ImageWithFallback from './ImageWithFallback';

interface GalleryLightboxProps {
  items: GalleryItem[];
  layout?: 'horizontal' | 'masonry';
}

export default function GalleryLightbox({
  items,
  layout = 'horizontal',
}: GalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <div>
      {layout === 'horizontal' ? (
        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative w-[290px] sm:w-[340px] shrink-0 snap-start overflow-hidden rounded-3xl border border-white/80 bg-white text-left shadow-md transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-teal-700"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/70 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div className="p-4">
                <p className="text-xs font-medium text-teal-700">{item.category}</p>
                <h3 className="mt-0.5 font-display text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden rounded-3xl border border-slate-200 bg-white text-left shadow-sm transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-indigo-600 ${
                idx === 1 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                className={`relative overflow-hidden bg-slate-100 ${
                  idx === 1 ? 'aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-medium text-indigo-200">{item.category}</p>
                  <h3 className="mt-0.5 font-display text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-200 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <div>
                <p className="text-xs font-medium text-teal-700">
                  {activeItem.category} · {activeIndex + 1} / {items.length}
                </p>
                <h3 className="font-display text-base font-bold text-slate-900">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close image preview"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative bg-slate-950">
              <ImageWithFallback
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[68vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-lg hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-lg hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="px-5 py-4 text-sm text-slate-600">
              {activeItem.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
