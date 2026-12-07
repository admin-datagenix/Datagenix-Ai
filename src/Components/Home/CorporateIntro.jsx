import Reveal from "@/Components/corporate/Reveal";
import SectionHeading from "@/Components/corporate/SectionHeading";
import { WaveToDark } from "@/Components/corporate/SectionWave";
import { HOME_ABOUT_CARDS } from "@/lib/site-data";

export default function CorporateIntro() {
  return (
    <section id="about" className="section-light merge-wave-top section-pad !pb-0">
      <div className="mx-auto max-w-7xl px-5 pb-8 sm:px-8 sm:pb-10">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="About DatagenixAi"
            title="Building the Future with Intelligent Data & AI"
            singleLineTitle
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {HOME_ABOUT_CARDS.map((card, i) => (
            <Reveal key={card.tag} delay={i * 80}>
              <article className="card flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl leading-none text-[#9333EA]" aria-hidden="true">
                    {card.symbol}
                  </span>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#9333EA]">{card.tag}</p>
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#1e1b4b]">{card.heading}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#526079]">{card.body}</p>
                <p className="mt-4 text-sm text-[#334155]">• {card.impact}</p>
                <p className="mt-3 border-t border-[#DCE6F5] pt-3 text-sm italic text-[#9333EA]">{card.footer}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      <WaveToDark />
    </section>
  );
}