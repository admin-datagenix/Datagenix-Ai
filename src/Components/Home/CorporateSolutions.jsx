import Link from "next/link";
import Icon from "@/Components/corporate/Icon";
import Reveal from "@/Components/corporate/Reveal";
import { HOME_SOLUTION_PILLARS } from "@/lib/site-data";
import { WaveToLight } from "@/Components/corporate/SectionWave";

export default function CorporateSolutions() {
  return (
    <>
      <section id="solutions" className="section-dark merge-wave-top relative !pb-0 section-pad">
        <div className="relative z-[1] mx-auto max-w-7xl px-5 pb-8 sm:px-8 sm:pb-10">
          <Reveal className="max-w-4xl">
            <h2 className="text-2xl font-bold leading-snug sm:text-3xl lg:text-[2.25rem] xl:text-[2.4rem] xl:whitespace-nowrap">
              Turning AI into Real Business Impact, Career Growth, and Smart Innovation
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {HOME_SOLUTION_PILLARS.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <article className="card-dark flex h-full flex-col p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#9333EA]/20 text-[#93c5fd]">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="min-w-0 flex-1 text-lg font-bold leading-tight sm:text-xl">{item.title}</h3>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#b8c0d9]">{item.body}</p>
                  <Link href={item.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#22d3ee]">
                    Learn more <Icon name="arrowRight" className="h-4 w-4" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <WaveToLight />
      </section>
    </>
  );
}