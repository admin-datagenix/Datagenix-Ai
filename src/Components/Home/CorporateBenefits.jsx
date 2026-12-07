import Icon from "@/Components/corporate/Icon";
import Reveal from "@/Components/corporate/Reveal";
import SectionHeading from "@/Components/corporate/SectionHeading";
import { WaveToDark } from "@/Components/corporate/SectionWave";
import { HOME_BENEFITS } from "@/lib/site-data";

function BenefitCard({ benefit, delay = 0 }) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="card flex h-full min-h-full flex-col p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#9333ea]/15 to-[#c026d3]/10 text-[#9333ea]">
            <Icon name={benefit.icon} className="h-5 w-5" />
          </span>
          <h3 className="min-w-0 flex-1 text-base font-bold leading-tight text-[#1e1b4b] sm:text-[1.05rem]">
            {benefit.title}
          </h3>
        </div>
        <p className="mt-3 min-h-[2.85rem] text-sm leading-relaxed text-[#5b5675]">{benefit.body}</p>
        <ul className="mt-5 flex flex-1 flex-col gap-2.5 border-t border-[#e9e0f5] pt-5">
          {benefit.points.map((point) => (
            <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-[#334155]">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#9333ea]" strokeWidth={2.4} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}

export default function CorporateBenefits() {
  const topRow = HOME_BENEFITS.slice(0, 3);
  const bottomRow = HOME_BENEFITS.slice(3);

  return (
    <section className="section-light merge-wave-top section-pad !pb-0">
      <div className="mx-auto max-w-7xl px-5 pb-8 sm:px-8 sm:pb-10">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Why Datagenix"
            title="What Sets Us Apart"
            description="Five reasons teams choose Datagenix for AI, automation, and intelligent engineering."
          />
        </Reveal>

        <div className="mt-10 space-y-5">
          <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topRow.map((b, i) => (
              <BenefitCard key={b.title} benefit={b} delay={i * 60} />
            ))}
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:mx-auto lg:w-2/3 lg:grid-cols-2">
            {bottomRow.map((b, i) => (
              <BenefitCard key={b.title} benefit={b} delay={(i + 3) * 60} />
            ))}
          </div>
        </div>
      </div>
      <WaveToDark />
    </section>
  );
}