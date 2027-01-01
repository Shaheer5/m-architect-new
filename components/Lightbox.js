"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

const animations = `
  @keyframes lb-fade { from { opacity: 0 } to { opacity: 1 } }
  @keyframes lb-open { from { opacity: 0; transform: scale(.94) } to { opacity: 1; transform: none } }
  @keyframes lb-next { from { opacity: 0; transform: translateX(32px) } to { opacity: 1; transform: none } }
  @keyframes lb-prev { from { opacity: 0; transform: translateX(-32px) } to { opacity: 1; transform: none } }
  .lb-fade { animation: lb-fade .25s ease-out }
  .lb-open { animation: lb-open .3s ease-out }
  .lb-next { animation: lb-next .3s ease-out }
  .lb-prev { animation: lb-prev .3s ease-out }
  @media (prefers-reduced-motion: reduce) {
    .lb-fade, .lb-open, .lb-next, .lb-prev { animation: none }
  }
`;

const buttonStyle =
  "w-11 h-11 shrink-0 rounded-full border border-wood-600 flex items-center justify-center text-wood-300 hover:text-cream hover:border-wood-400 disabled:opacity-30 disabled:pointer-events-none transition-colors";

export default function Lightbox({ images, activeIndex, onClose, onNav }) {
  const [motion, setMotion] = useState("lb-open");
  const image = images[activeIndex];
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === images.length - 1;

  const go = useCallback(
    (dir) => {
      const target = activeIndex + dir;
      if (target < 0 || target >= images.length) return;
      setMotion(dir > 0 ? "lb-next" : "lb-prev");
      onNav(dir);
    },
    [activeIndex, images.length, onNav],
  );

  // Keyboard: Esc closes, arrow keys move
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  // Stop the page scrolling behind the lightbox
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Project images"
      className="lb-fade fixed inset-0 z-50 flex flex-col bg-wood-950/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <style>{animations}</style>

      {/* Top bar */}
      <div className="flex h-20 shrink-0 items-center justify-end px-5">
        <button onClick={onClose} aria-label="Close" className={buttonStyle}>
          <X size={18} />
        </button>
      </div>

      {/* Image stage: takes the remaining height, whatever the image size */}
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div className="absolute inset-0 px-4 sm:px-10">
          <img
            key={image.src}
            src={image.src}
            alt={image.label}
            className={`${motion} h-full w-full object-contain`}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      </div>

      {/* Bottom bar: fixed height, so the buttons never move */}
      <div className="flex h-28 shrink-0 items-center justify-center gap-4 px-4" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => go(-1)} disabled={isFirst} aria-label="Previous image" className={buttonStyle}>
          <ArrowLeft size={16} />
        </button>
        <div className="w-56 text-center sm:w-96">
          <div className="truncate text-xs font-mono uppercase tracking-widest text-sand-300">{image.label}</div>
          <div className="mt-2 text-xs font-mono text-wood-500">
            {activeIndex + 1} / {images.length}
          </div>
        </div>
        <button onClick={() => go(1)} disabled={isLast} aria-label="Next image" className={buttonStyle}>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
