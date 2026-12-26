import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { useState } from 'react';

/**
 * Interactive screenshot carousel and thumbnail strip with click-to-preview support.
 */
export function ProjectGallery({ screenshots = [], onPreview, compact = false }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!screenshots.length) return null;

  const currentSlide = screenshots[activeIndex] || screenshots[0];
  const total = screenshots.length;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <div className={compact ? 'mt-5' : 'mt-6'}>
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
          Interface Preview ({activeIndex + 1}/{total})
        </p>

        {total > 1 ? (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous screenshot"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next screenshot"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>

      {/* Main clickable preview */}
      <button
        type="button"
        onClick={() => onPreview?.(screenshots, activeIndex)}
        aria-label={`Open larger preview of ${currentSlide.caption}`}
        className="group/preview relative block w-full overflow-hidden rounded-xl border border-slate-800/90 bg-[#06080f] text-left transition-all duration-300 hover:border-cyan-400/55 hover:shadow-[0_14px_34px_rgba(34,211,238,0.12)]"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <img
            src={currentSlide.src}
            alt={currentSlide.alt || currentSlide.caption}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/preview:scale-[1.025]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06080f]/80 via-transparent to-transparent opacity-80 transition-opacity group-hover/preview:opacity-90"
            aria-hidden="true"
          />

          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#070a12]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200 backdrop-blur-md transition-colors group-hover/preview:border-cyan-400/50 group-hover/preview:text-cyan-200">
            <Expand className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            <span>Preview</span>
          </span>

          <span className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2 text-xs font-medium text-slate-100">
            <span>{currentSlide.caption}</span>
          </span>
        </div>
      </button>

      {/* Thumbnail strip */}
      {total > 1 ? (
        <div className="mt-3 grid grid-cols-2 gap-3">
          {screenshots.map((shot, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={shot.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isSelected}
                className={`group/thumb flex items-center gap-2.5 rounded-xl border p-1.5 text-left transition-all duration-200 ${
                  isSelected
                    ? 'border-cyan-400/55 bg-purple-500/15 text-slate-100 shadow-[0_0_18px_rgba(56,189,248,0.12)]'
                    : 'border-slate-800/85 bg-slate-900/50 text-slate-400 hover:border-slate-700 hover:bg-slate-900/80 hover:text-slate-200'
                }`}
              >
                <img
                  src={shot.src}
                  alt=""
                  aria-hidden="true"
                  className="h-10 w-16 shrink-0 rounded-lg border border-slate-800 object-cover object-top"
                />
                <span className="line-clamp-2 text-[11px] font-medium leading-tight sm:text-xs">
                  {shot.caption}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
