import Icon from "@/Components/corporate/Icon";
import Reveal from "@/Components/corporate/Reveal";
import SectionHeading from "@/Components/corporate/SectionHeading";
import { STATS, WHY_CHOOSE } from "@/lib/site-data";

export default function CorporateWhyChoose() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Why Choose Datagenix"
              title="Your Technology Partner for What's Next."
              description="From research to deployment, we help organisations adopt AI and digital systems with clarity — combining engineering depth with a focus on outcomes."
            />
          </Reveal>
          <Reveal delay={120} className="mt-12 grid grid-cols-3 divide-x divide-[#DCE6F5] rounded-2xl border border-[#DCE6F5] bg-[#f5f3ff]">
            {STATS.map((s) => (
              <div key={s.label} className="p-5 sm:p-6">
                <p className="text-3xl font-semibold tracking-tight text-[#9333EA] sm:text-4xl">{s.value}</p>
                <p className="mt-2 text-xs font-medium leading-snug text-[#334155] sm:text-sm">{s.label}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {WHY_CHOOSE.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 80}>
              <div className="group h-full rounded-xl border border-[#DCE6F5] bg-white p-7 transition-all duration-300 hover:border-[#9333EA]/30 hover:shadow-[0_20px_40px_-20px_rgba(16,28,53,0.2)]">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#9333EA]/[0.08] text-[#9333EA]">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-[#CBD5E1]">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-[#1e1b4b]">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-[#526079]">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}