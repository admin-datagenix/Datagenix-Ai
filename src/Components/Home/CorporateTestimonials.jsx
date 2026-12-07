"use client";

import { useCallback, useState } from "react";
import Icon from "@/Components/corporate/Icon";
import Reveal from "@/Components/corporate/Reveal";
import SectionHeading from "@/Components/corporate/SectionHeading";
import { TESTIMONIALS } from "@/lib/site-data";

import { WaveToLight } from "@/Components/corporate/SectionWave";

const PER_PAGE = 4;

function initials(name) {
  return name
    .replace(/^(Mr|Mrs|Ms|Dr)\.\s*/, "")
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

export default function CorporateTestimonials() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(TESTIMONIALS.length / PER_PAGE);
  const start = page * PER_PAGE;
  const visible = TESTIMONIALS.slice(start, start + PER_PAGE);

  const prev = useCallback(() => setPage((p) => Math.max(0, p - 1)), []);
  const next = useCallback(() => setPage((p) => Math.min(totalPages - 1, p + 1)), [totalPages]);

  return (
    <>
      <section id="testimonials" className="section-dark merge-wave-top relative !pb-0 section-pad">
        <div className="relative z-[1] mx-auto max-w-7xl px-5 pb-8 sm:px-8 sm:pb-10">
          <Reveal>
            <SectionHeading
              dark
              align="center"
              eyebrow="Client Testimonials"
              title="Real Transformations. Sustainable Impact. Proven AI Excellence."
              singleLineTitle
              description="From businesses to healthcare and education, DatagenixAI delivers practical, scalable, and impactful AI solutions."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((t) => (
              <article key={t.name} className="card-dark flex h-full flex-col p-5">
                <span className="text-[10px] font-bold uppercase tracking-wide text-[#22d3ee]">{t.sector}</span>
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-[#d8deef]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#9333EA] text-xs font-bold">
                    {initials(t.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-white">{t.name}</p>
                    <p className="text-xs text-[#9aaacb]">
                      {[t.designation, t.company].filter(Boolean).join(t.company ? ", " : "")}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              disabled={page === 0}
              aria-label="Previous testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-[#22d3ee] disabled:opacity-30 hover:bg-white/5"
            >
              <Icon name="arrowLeft" className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPage(i)}
                  aria-label={`Testimonials page ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${page === i ? "w-8 bg-[#22d3ee]" : "w-2 bg-white/30"}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              disabled={page >= totalPages - 1}
              aria-label="Next testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-[#22d3ee] disabled:opacity-30 hover:bg-white/5"
            >
              <Icon name="arrowRight" className="h-5 w-5" />
            </button>
          </div>
        </div>
        <WaveToLight />
      </section>
    </>
  );
}