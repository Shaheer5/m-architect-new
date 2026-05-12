"use client";

import { useEffect, useState, useRef } from "react";

export default function Loader() {
  const [phase, setPhase] = useState("hold");
  const [isDesktop, setIsDesktop] = useState(false);

  // We measure the combined logo+text width so we can
  // push the seam left by half that, centering the pair
  const logoRef = useRef(null);
  const textRef = useRef(null);
  const [offset, setOffset] = useState(0); // px to shift seam left

  useEffect(() => {
    setIsDesktop(window.innerWidth >= 1024);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    // After first paint, measure both sides and compute centering offset
    const raf = requestAnimationFrame(() => {
      const logoW = logoRef.current?.offsetWidth ?? 48;
      const textW = textRef.current?.offsetWidth ?? 160;
      const gap = 32; // pr-8 + pl-8 = 64px total gap across seam, 32 each side
      // Total unit width = logoW + gap + textW
      // The seam is at 50vw. Logo sits gap px left of seam, text gap px right.
      // To visually center the pair: shift seam left by (textW - logoW) / 2
      setOffset(Math.round((textW - logoW) / 2));
    });

    const t1 = setTimeout(() => setPhase("splitting"), 1300);
    const t2 = setTimeout(() => setPhase("done"), 2200);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isDesktop]);

  if (!isDesktop || phase === "done") return null;

  const splitting = phase === "splitting";
  const ease = "cubic-bezier(0.76, 0, 0.24, 1)";
  const dur = splitting ? "800ms" : "0ms";

  // The seam sits at `calc(50% - ${offset}px)`
  const seamLeft = `calc(50% - ${offset}px)`;

  return (
    <>
      {/* ── LEFT PANEL ── */}
      <div
        aria-hidden
        className="fixed inset-y-0 left-0 z-9999 bg-cream"
        style={{
          right: `calc(50% + ${offset}px)`,
          transform: splitting ? "translateX(-100%)" : "translateX(0)",
          transition: `transform ${dur} ${ease}`,
        }}
      >
        {/* Logo — right-aligned inside panel, pr-8 from seam */}
        <div
          ref={logoRef}
          className="absolute inset-y-0 right-0 flex items-center pr-8"
          style={{
            opacity: splitting ? 0 : 1,
            transition: splitting ? "opacity 200ms ease" : "none",
          }}
        >
          <img src="/images/Marchitect-logo.webp" alt="M-Architect Logo" className="w-12 h-12 object-contain" />
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div
        aria-hidden
        className="fixed inset-y-0 right-0 z-9999 bg-cream"
        style={{
          left: `calc(50% - ${offset}px)`,
          transform: splitting ? "translateX(100%)" : "translateX(0)",
          transition: `transform ${dur} ${ease}`,
        }}
      >
        {/* Text — left-aligned inside panel, pl-8 from seam */}
        <div
          ref={textRef}
          className="absolute inset-y-0 left-0 flex items-center pl-8"
          style={{
            opacity: splitting ? 0 : 1,
            transition: splitting ? "opacity 200ms ease" : "none",
          }}
        >
          <div className="flex flex-col leading-none">
            <span className="text-2xl font-semibold text-black/90 tracking-wide">M-Architect</span>
            <span className="text-[10px] font-mono tracking-[0.25em] text-black/55 uppercase mt-1">
              Solution Providers
            </span>
          </div>
        </div>
      </div>

      {/* ── VERTICAL SEAM LINE ── */}
      <div
        aria-hidden
        className="fixed z-9999 w-px bg-wood-200"
        style={{
          left: seamLeft,
          top: "50%",
          transform: "translateY(-50%)",
          height: "120px", // adjust this value
          opacity: splitting ? 0 : 1,
          transition: splitting ? "opacity 300ms ease" : "none",
        }}
      />
    </>
  );
}
