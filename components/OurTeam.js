"use client";

import { leadership, team } from "@/lib/projects";
import { useEffect, useRef } from "react";

/* ─── Avatar ─── */
function Avatar({ person, size = "md" }) {
  const sizes = {
    md: "w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 text-sm sm:text-base",
    lg: "w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 text-lg sm:text-xl lg:text-2xl",
  };

  if (person.image) {
    return <img src={person.image} alt={person.name} className={`${sizes[size]} rounded-full object-cover shrink-0`} />;
  }

  return (
    <div
      className={`
        ${sizes[size]}
        rounded-full
        bg-wood-800 border border-wood-700
        flex items-center justify-center
        font-mono font-semibold tracking-wider text-sand-300
        shrink-0
      `}
    >
      {person.initials}
    </div>
  );
}

/* ─── Leadership Card ─── */
function LeaderCard({ person, index }) {
  return (
    <div className="animate-on-scroll group relative" style={{ "--delay": `${index * 120}ms` }}>
      {/* Ghost number */}
      <div
        aria-hidden
        className="absolute -top-6 sm:-top-8 right-0 font-display text-[4rem] sm:text-[6rem] lg:text-[7rem] leading-none text-wood-900 font-bold select-none pointer-events-none transition-colors duration-500 group-hover:text-wood-800"
      >
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="relative rounded-2xl bg-wood-900 border border-wood-800 p-4 sm:p-6 lg:p-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-16 sm:w-20 lg:w-24 h-16 sm:h-20 lg:h-24 rounded-bl-[3rem] sm:rounded-bl-[4rem] bg-wood-800/50" />

        {/* Top row */}
        <div className="flex items-start gap-4 sm:gap-5 mb-5 sm:mb-7 relative z-10">
          <Avatar person={person} size="lg" />

          <div className="pt-1 min-w-0">
            <p className="font-mono text-[10px] sm:text-sm tracking-[0.2em] sm:tracking-[0.25em] text-wood-500 uppercase mb-1 sm:mb-2">
              {person.id}
            </p>

            <h3 className="font-display text-xl sm:text-2xl lg:text-3xl text-cream leading-tight mb-1 truncate">
              {person.name}
            </h3>

            <span className="inline-block font-mono text-[10px] sm:text-sm lg:text-md tracking-widest text-sand-400 uppercase">
              {person.designation}
            </span>
          </div>
        </div>

        <div className="w-full h-px bg-wood-800 mb-5 sm:mb-7" />

        <blockquote className="relative z-10">
          <span
            aria-hidden
            className="block font-display text-3xl sm:text-4xl lg:text-5xl text-wood-700 leading-none select-none"
          >
            "
          </span>

          <p className="text-wood-300 text-sm sm:text-base leading-relaxed">{person.message}</p>
        </blockquote>
      </div>
    </div>
  );
}

/* ─── Team Member Row ─── */
function TeamMember({ person, index }) {
  return (
    <div
      className="animate-on-scroll group flex items-center gap-3 sm:gap-4 py-3 sm:py-4 border-b border-wood-900 last:border-none"
      style={{ "--delay": `${index * 60}ms` }}
    >
      <Avatar person={person} size="md" />

      <div className="flex-1 min-w-0">
        <h4 className="font-display text-sm sm:text-lg lg:text-2xl text-cream truncate">{person.name}</h4>

        <span className="font-mono text-[9px] sm:text-xs lg:text-sm tracking-[0.2em] text-wood-500 uppercase">
          {person.designation}
        </span>
      </div>

      <span className="font-mono text-[9px] sm:text-sm lg:text-lg text-wood-700 tracking-widest shrink-0">
        {person.id}
      </span>
    </div>
  );
}

/* ─── Section ─── */
export default function OurTeam() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in-view");
        });
      },
      { threshold: 0.12 },
    );

    sectionRef.current?.querySelectorAll(".animate-on-scroll").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="team" className="relative bg-wood-950 py-24 lg:py-36 overflow-hidden">
      {/* Grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* ── HEADER ── */}
        <div className="mb-12 lg:mb-18">
          <p className="animate-on-scroll font-mono font-bold text-[11px] tracking-[0.3em] text-wood-500 uppercase mb-5">
            The People
          </p>
          <h2 className="animate-on-scroll font-display text-4xl sm:text-5xl lg:text-6xl font-light text-cream leading-tight">
            Built by those who <em className="italic text-sand-300">care deeply.</em>
          </h2>
        </div>

        {/* ── LEADERSHIP ── */}
        <div className="mb-20 lg:mb-28">
          <p className="animate-on-scroll font-mono font-bold text-[10px] tracking-[0.3em] text-wood-600 uppercase mb-10">
            Leadership
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {leadership.map((person, i) => (
              <LeaderCard key={person.id} person={person} index={i} />
            ))}
          </div>
        </div>

        {/* ── DIVIDER ── */}
        <div className="animate-on-scroll flex items-center gap-6 mb-16">
          <div className="h-px flex-1 bg-wood-900" />
          <span className="font-mono text-[9px] tracking-[0.3em] text-wood-700 uppercase">Our Team</span>
          <div className="h-px flex-1 bg-wood-900" />
        </div>

        {/* ── TEAM GRID ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 lg:gap-x-20">
          {team.map((person, i) => (
            <TeamMember key={person.id} person={person} index={i} />
          ))}
        </div>

        {/* ── FOOTER NOTE ── */}
        <div className="animate-on-scroll mt-16 lg:mt-20 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="h-px w-12 bg-wood-800 shrink-0" />
          <p className="text-wood-600 text-xs leading-relaxed max-w-sm font-mono tracking-wide">
            A growing team united by craftsmanship, precision, and a shared belief that great spaces change lives.
          </p>
        </div>
      </div>

      <style>{`
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(24px);
          transition:
            opacity 0.65s ease calc(var(--delay, 0ms)),
            transform 0.65s ease calc(var(--delay, 0ms));
        }
        .animate-on-scroll.in-view {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
