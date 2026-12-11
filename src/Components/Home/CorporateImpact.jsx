import Icon from "@/Components/corporate/Icon";
import Reveal from "@/Components/corporate/Reveal";
import { HOME_IMPACT } from "@/lib/site-data";
import { WaveToLight } from "@/Components/corporate/SectionWave";

export default function CorporateImpact() {
  return (
    <>
      <section className="section-dark merge-wave-top relative !pb-0 section-pad">
        <div className="relative z-[1] mx-auto max-w-7xl px-5 pb-8 sm:px-8 sm:pb-10">
          <Reveal className="text-center">
            <h2 className="text-3xl font-bold sm:text-4xl lg:text-[2.5rem]">Creating Real-World Impact with AI</h2>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {HOME_IMPACT.map((block, i) => (
              <Reveal key={block.title} delay={i * 80}>
                <article className="card-dark flex h-full flex-col p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#9333EA]/20 text-[#93c5fd]">
                      <Icon name={block.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="min-w-0 flex-1 text-lg font-bold leading-tight">{block.title}</h3>
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#28e7c5]">{block.subtitle}</p>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {block.items.map((line, idx) => (
                      <li key={line} className="flex items-start gap-2.5 text-sm leading-snug text-[#b8c0d9]">
                        <span className="w-6 shrink-0 whitespace-nowrap font-mono text-xs tabular-nums text-[#7c3aed]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1 [overflow-wrap:normal] [word-break:normal]">{line}</span>
                      </li>
                    ))}
                  </ul>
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