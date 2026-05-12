"use client";
import { useEffect, useRef } from "react";
import { processSteps } from "@/lib/projects";
import Link from "next/link";

export default function Process() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.15 },
    );

    const targets = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    targets?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="process" className="relative bg-wood-950 overflow-hidden">
      {/* Ambient grain texture overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      {/* Subtle radial glow top */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-225 h-125 rounded-full"
        style={{
          background: "radial-gradient(ellipse at center, rgba(180,145,90,0.07) 0%, transparent 70%)",
        }}
      />

      {/* ── HEADER ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 pt-24 lg:pt-36 pb-16 lg:pb-24">
        <div className="max-w-2xl">
          <p className="animate-on-scroll font-mono text-xs font-bold tracking-[0.3em] text-wood-400 uppercase mb-6">
            How We Work
          </p>
          <h2 className="animate-on-scroll font-display text-4xl sm:text-5xl lg:text-7xl font-light text-cream leading-[1.05] mb-6">
            Seven steps to <em className="not-italic lg:italic text-sand-300">built reality.</em>
          </h2>
          <p className="animate-on-scroll text-wood-400 text-base lg:text-lg leading-relaxed max-w-xl">
            A methodical journey from first conversation to final handover — each phase designed to protect your
            investment and honour your vision.
          </p>
        </div>
      </div>

      {/* ── STEPS ── */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-16 pb-28 lg:pb-40">
        {/* Central vertical spine line — desktop only */}
        <div
          aria-hidden
          className="hidden lg:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-wood-800"
        />

        <div className="flex flex-col gap-0">
          {processSteps.map((step, i) => {
            const Icon = step.icon;
            const isRight = i % 2 === 0;

            return (
              <div
                key={step.num}
                className={`
                  animate-on-scroll
                  relative flex items-center
                  lg:grid lg:grid-cols-[1fr_auto_1fr]
                  gap-0 lg:gap-0
                  py-10 lg:py-0
                  ${i !== processSteps.length - 1 ? "border-b border-wood-900 lg:border-none" : ""}
                `}
                style={{ "--delay": `${i * 80}ms` }}
              >
                {/* ── LEFT CONTENT (odd steps on desktop) ── */}
                <div
                  className={`
                    hidden lg:flex flex-col
                    items-end text-right pr-16 py-12
                    ${isRight ? "opacity-0 pointer-events-none" : ""}
                  `}
                >
                  {!isRight && <StepContent step={step} Icon={Icon} align="left" />}
                </div>

                {/* ── CENTER NODE ── */}
                <div className="hidden lg:flex flex-col items-center relative z-10">
                  <div className="relative flex flex-col items-center">
                    <div className="absolute -top-7 font-mono text-[10px] text-wood-600 tracking-widest">
                      {step.num}
                    </div>
                    <div
                      className="
                        relative
                        w-16 h-16
                        rounded-full
                        border border-wood-700
                        bg-wood-900
                        flex items-center justify-center
                        shadow-[0_0_0_6px_rgb(var(--color-wood-950,20_15_10))]
                        transition-all duration-500
                        my-6
                      "
                    >
                      <Icon size={20} className="text-sand-400" />
                      <span
                        aria-hidden
                        className="absolute inset-0 rounded-full border border-sand-600/20 animate-ping"
                        style={{ animationDuration: `${3 + i * 0.4}s` }}
                      />
                    </div>
                  </div>
                </div>

                {/* ── RIGHT CONTENT (even steps on desktop) ── */}
                <div
                  className={`
                    hidden lg:flex flex-col
                    items-start text-left pl-16 py-12
                    ${!isRight ? "opacity-0 pointer-events-none" : ""}
                  `}
                >
                  {isRight && <StepContent step={step} Icon={Icon} align="right" />}
                </div>

                {/* ── MOBILE LAYOUT ── */}
                <div className="flex lg:hidden gap-5 items-start w-full">
                  <div className="shrink-0 flex flex-col items-center gap-2">
                    <div className="w-11 h-11 rounded-full border border-wood-700 bg-wood-900 flex items-center justify-center">
                      <Icon size={16} className="text-sand-400" />
                    </div>
                    <span className="font-mono text-[9px] text-wood-600">{step.num}</span>
                  </div>
                  <div className="pt-1">
                    <span className="inline-block font-mono text-[9px] tracking-widest text-wood-500 uppercase mb-2">
                      {step.tag}
                    </span>
                    <h3 className="font-display text-xl font-light text-cream mb-2">{step.title}</h3>
                    <p className="text-wood-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="animate-on-scroll mt-20 lg:mt-28 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10">
          <div className="h-px w-16 bg-wood-700 shrink-0" />
          <p className="text-wood-500 text-sm leading-relaxed max-w-md">
            Every project is unique. Our process adapts to your scale, timeline, and complexity — contact us to
            understand how we can tailor this journey for you.
          </p>
          <Link
            href="#contact"
            className="shrink-0 font-mono text-xs tracking-widest uppercase text-sand-300 border border-wood-700 hover:border-sand-500 hover:text-sand-200 px-6 py-3 transition-all duration-300 rounded-full"
          >
            Start a Brief →
          </Link>
        </div>
      </div>

      {/* Bottom divider fade */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(10,8,5,0.6))",
        }}
      />

      <style>{`
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s ease calc(var(--delay, 0ms)), transform 0.7s ease calc(var(--delay, 0ms));
        }
        .animate-on-scroll.in-view {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}

function StepContent({ step, Icon, align }) {
  return (
    <div className="max-w-sm group cursor-default">
      {/* Tag */}
      <span className="inline-block font-mono text-[9px] tracking-[0.25em] uppercase text-wood-500 mb-4">
        {step.tag}
      </span>

      {/* Large ghost number */}
      <div
        aria-hidden
        className={`
          font-display text-[5rem] lg:text-[7rem] leading-none
          text-wood-900 font-bold select-none mb-1
          transition-colors duration-500 group-hover:text-wood-800
          ${align === "right" ? "-ml-1" : "-mr-1"}
        `}
      >
        {step.num}
      </div>

      {/* Title */}
      <h3 className="font-display text-2xl lg:text-3xl font-light text-cream mb-3 leading-tight transition-colors duration-300 group-hover:text-sand-200">
        {step.title}
      </h3>

      {/* Accent line — points toward the spine */}
      <div
        className={`
          w-10 h-px bg-wood-600 mb-4
          transition-all duration-500 group-hover:w-16 group-hover:bg-sand-500
          ${align === "left" ? "ml-auto" : "mr-auto"}
        `}
      />

      {/* Description */}
      <p className="text-wood-400 text-sm lg:text-base leading-relaxed">{step.desc}</p>
    </div>
  );
}
