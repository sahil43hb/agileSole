"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export function ImageLightbox({
  images,
  index,
  alt = "",
  onClose,
  onIndex,
}: {
  images: string[];
  index: number;
  alt?: string;
  onClose: () => void;
  onIndex: (index: number) => void;
}) {
  const [ready, setReady] = useState(false);
  const total = images.length;
  const src = images[index] || images[0];

  const go = useCallback(
    (next: number) => {
      if (total < 2) return;
      onIndex((next + total) % total);
    },
    [onIndex, total],
  );

  useEffect(() => {
    setReady(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [go, index, onClose]);

  if (!ready || !src) return null;

  return createPortal(
    <div className="fixed inset-0 z-[240] flex items-center justify-center p-4 sm:p-8">
      <button type="button" className="absolute inset-0 bg-ink/80 backdrop-blur-[2px]" aria-label="Close" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Photo"
        className="relative z-10 flex max-h-full w-full max-w-[min(92vw,1080px)] items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <figure className="relative max-h-[min(88dvh,900px)] max-w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className="max-h-[min(88dvh,900px)] max-w-full rounded-2xl object-contain shadow-[0_24px_80px_rgba(0,0,0,0.35)]"
          />
          <button
            type="button"
            aria-label="Close"
            className="absolute end-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-md"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </button>
          {total > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                className="absolute start-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-md"
                onClick={() => go(index - 1)}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                className="absolute end-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-md"
                onClick={() => go(index + 1)}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
                <span className="rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-white">
                  {index + 1} / {total}
                </span>
              </figcaption>
            </>
          ) : null}
        </figure>
      </div>
    </div>,
    document.body,
  );
}
