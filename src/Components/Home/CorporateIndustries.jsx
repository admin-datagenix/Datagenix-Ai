import Icon from "@/Components/corporate/Icon";
import Reveal from "@/Components/corporate/Reveal";
import SectionHeading from "@/Components/corporate/SectionHeading";
import { INDUSTRIES } from "@/lib/site-data";

export default function CorporateIndustries() {
  return (
    <section id="industries" className="section-dark section-pad relative overflow-hidden text-white">
      <div
        className="absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#9333EA]/15 blur-[140px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            dark
            eyebrow="Industries We Serve"
            title="Technology for Every Industry."
            description="Domain-aware engineering for sectors that run on data, automation and connected systems."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:mt-16 sm:grid-cols-2 xl:grid-cols-4">
          {INDUSTRIES.map((industry, i) => (
            <Reveal
              key={industry.name}
              delay={(i % 4) * 70}
              className={i === INDUSTRIES.length - 1 && INDUSTRIES.length % 4 !== 0 ? "lg:col-span-2" : undefined}
            >
              <div className="group relative h-full overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#3B82F6]/45 hover:bg-white/[0.07]">
                <div
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#9333EA]/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#9333EA]/15 text-[#93C5FD] transition-colors duration-300 group-hover:border-transparent group-hover:bg-[#9333EA] group-hover:text-white">
                  <Icon name={industry.icon} className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <h3 className="relative mt-6 text-lg font-semibold tracking-[-0.01em]">{industry.name}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-[#9AAACB]">{industry.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}