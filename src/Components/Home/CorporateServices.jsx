import Link from "next/link";
import Icon from "@/Components/corporate/Icon";
import Reveal from "@/Components/corporate/Reveal";
import SectionHeading from "@/Components/corporate/SectionHeading";
import Button from "@/Components/corporate/Button";
import { SERVICES } from "@/lib/site-data";

export default function CorporateServices() {
  return (
    <section id="services" className="relative bg-[#f5f3ff] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Our Services"
            title="Technology Solutions Designed for Your Business."
            description="End-to-end capabilities across AI, software, connected devices and digital transformation — engineered around your operations."
          />
          <Button href="/Services" variant="secondary" arrow className="shrink-0 self-start lg:self-auto">
            View all services
          </Button>
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-[#DCE6F5] bg-[#DCE6F5] sm:mt-16 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={(i % 4) * 70} className="bg-white">
              <article className="group relative flex h-full flex-col p-7 transition-colors duration-300 hover:bg-[#FBFCFF]">
              <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#9333EA] transition-transform duration-300 group-hover:scale-x-100" />
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#9333EA]/[0.08] text-[#9333EA] transition-colors duration-300 group-hover:bg-[#9333EA] group-hover:text-white">
                <Icon name={service.icon} className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <h3 className="mt-6 text-[1.05rem] font-semibold leading-snug text-[#1e1b4b]">{service.title}</h3>
              <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-[#526079]">{service.summary}</p>
              <Link
                href={`/Services#${service.id}`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9333EA] after:absolute after:inset-0"
                aria-label={`Learn more about ${service.title}`}
              >
                Learn more
                <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
              </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}