import Image from "next/image";
import Link from "next/link";
import { HOME_HERO } from "@/lib/site-data";
import { WaveToLight } from "@/Components/corporate/SectionWave";

export default function CorporateHero() {
  return (
    <section id="hero" className="section-dark relative overflow-hidden !pb-0">
      <div className="glow-orb -left-20 top-0 h-80 w-80 bg-[#a855f7]/40" aria-hidden="true" />
      <div className="glow-orb right-0 top-1/4 h-96 w-96 bg-[#c026d3]/25" aria-hidden="true" />
      <div className="glow-orb bottom-0 left-1/3 h-56 w-56 bg-[#22d3ee]/12" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pt-28 pb-10 sm:gap-10 sm:px-6 sm:pt-36 sm:pb-12 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#22d3ee] sm:text-sm sm:tracking-[0.16em]">{HOME_HERO.eyebrow}</p>
          <h1 className="mt-4 max-w-2xl text-balance text-3xl font-bold leading-[1.12] sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
            <span className="block text-white">Building the Future</span>
            <span className="mt-1 block text-white sm:mt-0.5">
              with <span className="text-gradient">Intelligent Data & AI</span>
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#ddd6fe] sm:mt-6 sm:text-lg md:text-xl">{HOME_HERO.subtitle}</p>
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
            <Link href={HOME_HERO.ctaPrimary.href} className="btn-primary w-full px-7 py-3.5 text-base sm:w-auto">
              {HOME_HERO.ctaPrimary.label}
            </Link>
            <Link
              href={HOME_HERO.ctaSecondary.href}
              className="w-full rounded-lg border border-[#c084fc]/40 px-7 py-3.5 text-center text-base font-semibold text-white hover:bg-white/10 sm:w-auto"
            >
              {HOME_HERO.ctaSecondary.label}
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl animate-float lg:max-w-none">
          <div className="rounded-2xl bg-gradient-to-br from-[#a855f7]/50 via-[#c026d3]/30 to-[#22d3ee]/40 p-[3px] shadow-[0_24px_48px_-16px_rgba(124,58,237,0.55)]">
            <div className="card-dark overflow-hidden rounded-[calc(1rem-3px)] p-2">
              <div className="relative aspect-[5/4] min-h-[200px] overflow-hidden rounded-xl sm:min-h-[280px] lg:min-h-[380px]">
                <Image
                  src={HOME_HERO.heroImage}
                  alt={HOME_HERO.heroImageAlt ?? "AI and data-driven innovation"}
                  fill
                  priority
                  quality={90}
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 540px"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a0b2e]/40 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <WaveToLight />
    </section>
  );
}