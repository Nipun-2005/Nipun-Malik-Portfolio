import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { closeTopLayerDialog } from '../utils/dialogUtils';

/**
 * Accessible native <dialog> lightbox modal for inspecting project screenshots at large scale.
 */
export function ImageLightboxModal({ screenshots = [], initialIndex = 0, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const closeLightbox = useCallback(() => {
    closeTopLayerDialog(dialogRef.current, onClose);
  }, [onClose]);

  const total = screenshots.length;
  const goPrev = useCallback(() => {
    if (total > 1) setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    if (total > 1) setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !total) return undefined;

    if (!dialog.open) {
      dialog.showModal();
    }

    const handleCancel = (event) => {
      event.preventDefault();
      event.stopPropagation();
      closeLightbox();
    };

    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        goPrev();
      } else if (event.key === 'ArrowRight') {
        goNext();
      }
    };

    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('keydown', handleKeyDown);
    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('keydown', handleKeyDown);
    };
  }, [total, closeLightbox, goPrev, goNext]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      closeLightbox();
    }
  };

  if (!total) return null;

  const activeShot = screenshots[currentIndex] || screenshots[0];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClick={handleBackdropClick}
      className="project-dialog m-auto max-h-[92vh] w-[min(95vw,68rem)] overflow-hidden rounded-2xl border border-slate-700/80 bg-[#070911] p-0 text-slate-100 shadow-[0_32px_96px_rgba(0,0,0,0.9)]"
    >
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-800/90 px-5 py-3.5 sm:px-6">
          <div className="min-w-0">
            <h3 id={titleId} className="truncate font-display text-sm font-semibold text-slate-100 sm:text-base">
              {activeShot.caption}
            </h3>
            {total > 1 ? (
              <p className="font-mono text-xs text-slate-400">
                Screenshot {currentIndex + 1} of {total}
              </p>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            {total > 1 ? (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous screenshot"
                  className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next screenshot"
                  className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            ) : null}

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image preview"
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Large screenshot */}
        <div className="flex items-center justify-center bg-[#04060b] p-3 sm:p-5">
          <img
            src={activeShot.src}
            alt={activeShot.alt || activeShot.caption}
            className="max-h-[74vh] w-auto rounded-xl border border-slate-800/80 object-contain shadow-2xl"
          />
        </div>
      </div>
    </dialog>
  );
}
