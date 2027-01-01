import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProjectCTA({ category }) {
  // "Design" -> "design", so it reads naturally mid-sentence
  const type = category ? `${category.toLowerCase()} ` : "";

  return (
    <section
      aria-labelledby="project-cta-title"
      className="mt-12 rounded-2xl bg-wood-900 px-6 py-12 sm:px-10 lg:px-14 lg:py-16"
    >
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <div>
          <h2
            id="project-cta-title"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-light leading-tight text-cream mb-4"
          >
            {`Planning your next ${type}project?`}
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-wood-300">
            Build it with M-Architect. Get a free site visit and quotation anywhere in Saudi Arabia.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 lg:items-end">
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-sand-200 px-6 py-3 text-sm font-medium text-wood-900 transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sand-200"
          >
            Book a free site visit
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href="mailto:info@m-architectpvt.com"
            className="text-sm text-wood-300 underline underline-offset-4 transition-colors hover:text-cream"
          >
            info@m-architectpvt.com
          </a>
        </div>
      </div>
    </section>
  );
}
