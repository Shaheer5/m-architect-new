"use client";

import { Target, Users, Wallet, HardHat, MessageSquare } from "lucide-react";

const beliefs = [
  { icon: Target, label: "Practical & build-oriented design" },
  { icon: Users, label: "Client-centric solutions" },
  { icon: Wallet, label: "Budget-conscious planning" },
  { icon: HardHat, label: "High construction quality" },
  { icon: MessageSquare, label: "Clear communication & accountability" },
];

const delayClasses = ["reveal-delay-1", "reveal-delay-2", "reveal-delay-3", "reveal-delay-4", "reveal-delay-4"];

export default function About() {
  return (
    <section id="about" className="bg-parchment py-20 lg:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* ── ROW 1 ── */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-16 mb-12 lg:mb-16">
          <div className="shrink-0">
            <p className="reveal text-xs font-bold font-mono tracking-[0.25em] text-wood-500 uppercase">
              Company Overview
            </p>
          </div>

          <h2 className="reveal reveal-delay-1 mt-14 font-display text-3xl sm:text-4xl lg:text-5xl font-light text-wood-900 leading-tight max-w-3xl">
            A single responsible entity — from <span className="italic text-wood-500">first sketch</span> to{" "}
            <span className="italic text-wood-500">final handover.</span>
          </h2>
        </div>

        {/* ── OVERVIEW (CENTERED REBALANCE AFTER IMAGE REMOVAL) ── */}
        <div className="max-w-4xl mx-auto mb-12 lg:mb-14 lg:text-center">
          <p className="reveal reveal-delay-1 text-wood-700 text-lg sm:text-xl leading-relaxed mb-6">
            M-Architect (Private) Limited is a Pakistan-based Design &amp; Build Company established in{" "}
            <span className="font-semibold text-wood-900">2019</span>, delivering integrated architectural, interior,
            and construction solutions across residential, commercial, hospitality, and mixed-use developments.
          </p>

          <p className="reveal reveal-delay-2 text-wood-500 text-base leading-relaxed">
            We operate as end-to-end solution providers, managing projects from concept design to turnkey execution —
            ensuring design integrity, cost efficiency, and timely delivery. Our multidisciplinary approach allows
            clients to work with <span className="text-wood-800 font-medium">one team</span>, reducing risk, delays, and
            coordination issues.
          </p>

          {/* Est. badge */}
          <div className="reveal reveal-delay-3 mt-10 inline-flex items-center gap-5 bg-parchment rounded-2xl px-2 lg:px-6 py-4 border border-wood-200">
            <div>
              <div className="font-display text-4xl text-wood-800 font-light leading-none">2019</div>
              <div className="text-[10px] font-mono text-wood-400 tracking-[0.25em] uppercase mt-1">Established</div>
            </div>
            <div className="w-px h-10 bg-wood-200" />
            <div>
              <div className="font-display text-4xl text-wood-800 font-light leading-none">85+</div>
              <div className="text-[10px] font-mono text-wood-400 tracking-[0.25em] uppercase mt-1">Projects</div>
            </div>
            <div className="w-px h-10 bg-wood-200" />
            <div>
              <div className="font-display text-4xl text-wood-800 font-light leading-none">7</div>
              <div className="text-[10px] font-mono text-wood-400 tracking-[0.25em] uppercase mt-1">Services</div>
            </div>
          </div>
        </div>

        {/* ── DIVIDER ── */}
        <div className="reveal flex items-center gap-6 mb-12 lg:mb-14">
          <div className="h-px flex-1 bg-wood-200" />
          <p className="text-sm font-mono tracking-[0.25em] text-wood-400 uppercase shrink-0">Our Philosophy</p>
          <div className="h-px flex-1 bg-wood-200" />
        </div>

        {/* ── PHILOSOPHY (REBALANCED WITHOUT IMAGE COLUMN) ── */}
        <div className="max-w-4xl mx-auto">
          <h3 className="reveal font-display text-3xl sm:text-4xl lg:text-5xl font-light text-wood-900 leading-tight mb-6">
            Design is not only about <span className="italic">aesthetics</span> —
          </h3>

          <p className="reveal reveal-delay-1 text-wood-500 text-base leading-relaxed mb-10 max-w-2xl">
            it is about functionality, buildability, value engineering, and long-term performance. Every decision we
            make is grounded in what works — on paper, on site, and over time.
          </p>

          {/* Beliefs */}
          <div className="flex flex-wrap justify-center gap-4 lg:grid lg:grid-cols-5">
            {beliefs.map((b, i) => {
              const Icon = b.icon;

              return (
                <div
                  key={b.label}
                  className={`reveal ${delayClasses[i]}
        w-[calc(50%-0.5rem)] lg:w-auto
        group flex flex-col items-center text-center gap-3
        px-5 py-6 rounded-xl transition-colors duration-200
        bg-cream hover:bg-wood-800 border border-transparent hover:border-wood-800`}
                >
                  <div className="w-11 h-11 rounded-lg flex items-center justify-center bg-wood-100 hover:bg-wood-700 transition-colors duration-200">
                    <Icon size={18} className="text-wood-600 transition-colors duration-200" />
                  </div>

                  <span className="text-sm font-medium text-wood-800 group-hover:text-cream transition-colors duration-200">
                    {b.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Quote (kept full impact) */}
          <div className="reveal reveal-delay-1 bg-wood-800 rounded-2xl p-8 lg:p-10 relative overflow-hidden mt-12">
            <div
              className="absolute -top-2 left-2 font-display text-[120px] leading-none text-wood-700 select-none pointer-events-none"
              aria-hidden
            >
              "
            </div>

            <p className="relative font-display text-2xl lg:text-3xl text-cream font-light leading-snug">
              We don't just design buildings — we deliver <span className="italic text-sand-300">solutions.</span>
            </p>

            <div className="mt-6 text-xs font-mono text-wood-400 tracking-widest uppercase">
              — M-Architect, Company Ethos
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
