"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { services } from "@/lib/projects";

/* ─── Modal ─── */
function ServiceModal({ service, onClose }) {
  // Close on Escape
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-9998 flex items-end sm:items-center justify-center p-0 sm:p-6" onClick={onClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-wood-950/80 backdrop-blur-sm" />

      {/* Panel */}
      <div
        className="relative z-10 w-full sm:max-w-xl bg-cream rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div
          className="relative h-52 sm:h-64 w-full overflow-hidden bg-wood-900"
          style={{ background: service.fallback }}
        >
          <img
            src={service.img}
            alt={service.title}
            className="w-full h-full object-cover"
            onError={(e) => (e.target.style.display = "none")}
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-linear-to-b from-wood-950/50 via-transparent to-wood-950/70" />

          {/* Center icon */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-1">
            <div className="w-28 sm:w-36 opacity-70">
              <img
                src={service.icon}
                alt="service icon"
                aria-hidden="true"
                className="w-full h-full object-contain drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>

          {/* Number badge */}
          <span className="absolute top-5 left-5 z-2 font-mono text-xs text-cream tracking-[0.25em]">{service.id}</span>

          {/* Title */}
          <div className="absolute bottom-5 left-5 right-14 z-2">
            <h3 className="font-display text-2xl sm:text-3xl text-cream font-light leading-tight">{service.title}</h3>
          </div>

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-2 w-9 h-9 rounded-full bg-wood-950/50 backdrop-blur-sm border border-white/10 flex items-center justify-center text-cream hover:bg-wood-950/80 transition-colors"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          {/* Description */}
          <p className="text-wood-600 text-sm sm:text-base leading-relaxed mb-7">{service.description}</p>

          {/* Specialities */}
          <p className="font-mono font-bold text-[10px] tracking-[0.25em] uppercase text-wood-400 mb-4">
            We specialise in
          </p>

          <ul className="flex flex-col gap-2.5">
            {service.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3">
                <span className="mt-2 w-1 h-1 rounded-full bg-sand-500 shrink-0" />
                <span className="text-sm text-wood-700 leading-snug">{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ─── Card ─── */
function ServiceCard({ s, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group relative rounded-2xl overflow-hidden h-64 lg:h-72 w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sand-400"
    >
      {/* Background image */}
      <div className="absolute inset-0" style={{ background: s.fallback }}>
        <img
          src={s.img}
          alt={s.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={(e) => (e.target.style.display = "none")}
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-wood-950/50 group-hover:bg-wood-950/65 transition-colors duration-500" />

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-between">
        {/* Number */}
        <span className="font-mono text-[10px] tracking-[0.25em] text-cream">{s.id}</span>

        {/* Bottom */}
        <div>
          <div className="mb-3 transition-transform duration-300 group-hover:scale-105">
            <img
              src={s.icon}
              alt="service image"
              aria-hidden="true"
              className="w-24 h-24 object-contain opacity-90 transition-opacity duration-300 group-hover:opacity-100"
            />
          </div>

          <h3 className="font-display text-xl lg:text-2xl text-cream leading-snug">{s.title}</h3>

          <p className="mt-2 font-mono text-[9px] tracking-widest text-cream/80 uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            View details →
          </p>
        </div>
      </div>
    </button>
  );
}

/* ─── Section ─── */
export default function Services2() {
  const [active, setActive] = useState(null);

  const firstRow = services.slice(0, 4);
  const secondRow = services.slice(4);

  return (
    <section id="services" className="bg-cream py-20 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="mb-10">
          <p className="reveal text-xs font-bold font-mono tracking-[0.25em] text-wood-500 uppercase mb-4">
            What We Offer
          </p>

          <div className="flex flex-col justify-between gap-6">
            <h2 className="reveal reveal-delay-1 font-display text-4xl sm:text-5xl lg:text-6xl font-light text-wood-900 leading-tight">
              End-to-end <span className="italic">solutions</span>
              <br className="hidden sm:block" /> under one roof.
            </h2>

            <p className="reveal reveal-delay-2 text-wood-500 text-sm leading-relaxed">
              Seven service areas — from first sketch to final handover.
            </p>
          </div>
        </div>

        {/* Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {firstRow.map((s) => (
            <ServiceCard key={s.id} s={s} onClick={() => setActive(s)} />
          ))}
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {secondRow.map((s) => (
            <ServiceCard key={s.id} s={s} onClick={() => setActive(s)} />
          ))}
        </div>
      </div>

      {/* Modal */}
      {active && <ServiceModal service={active} onClose={() => setActive(null)} />}
    </section>
  );
}
