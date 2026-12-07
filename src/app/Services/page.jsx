import Link from "next/link";
import PageHero from "@/Components/corporate/PageHero";
import SectionHeading from "@/Components/corporate/SectionHeading";
import Reveal from "@/Components/corporate/Reveal";
import Icon from "@/Components/corporate/Icon";
import Button from "@/Components/corporate/Button";
import CTABand from "@/Components/corporate/CTABand";
import { SERVICES, TRAINING_CAPABILITY } from "@/lib/site-data";

export const metadata = {
  title: "Services",
  description:
    "AI & machine learning, custom software, web & mobile, IoT & embedded systems, business automation, data analytics and digital transformation services from Datagenix.",
};

const PROCESS = [
  {
    icon: "search",
    title: "Understand",
    body: "We study your operations, data and goals to find where technology will create measurable value.",
  },
  {
    icon: "compass",
    title: "Design",
    body: "We define the architecture, scope and success metrics — built around your existing systems.",
  },
  {
    icon: "code",
    title: "Build & integrate",
    body: "Our engineers develop, test and integrate the solution across hardware, software and AI layers.",
  },
  {
    icon: "rocket",
    title: "Deploy & optimise",
    body: "We roll out, monitor real-world performance and keep improving as your business evolves.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Services"
        eyebrow="Our Services"
        title="Technology Solutions Designed for Your Business."
        singleLineTitle
        description="From AI strategy to embedded hardware, we design, build and deploy technology that solves real operational challenges — end to end."
      >
        <ul className="flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-sm text-[#DCE6F5] transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                <Icon name={s.icon} className="h-3.5 w-3.5" />
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="section-light merge-wave-top section-pad">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id}>
              <article
                id={service.id}
                className="grid gap-10 rounded-2xl border border-[#DCE6F5] bg-white p-8 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:p-14"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#9333EA]/[0.08] text-[#9333EA]">
                      <Icon name={service.icon} className="h-6 w-6" strokeWidth={1.5} />
                    </span>
                    <span className="text-sm font-semibold text-[#94A3B8]">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h2 className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-[#1e1b4b] sm:text-[2rem] sm:leading-tight">
                    {service.title}
                  </h2>
                  <p className="mt-3 font-medium text-[#9333EA]">{service.tagline}</p>
                  <p className="mt-5 text-lg leading-relaxed text-[#526079]">{service.description}</p>
                  <div className="mt-8">
                    <Button href="/#contact" variant="secondary" arrow>
                      Discuss this service
                    </Button>
                  </div>
                </div>
                <div className="rounded-xl bg-[#f5f3ff] p-7 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">What we deliver</p>
                  <ul className="mt-5 flex flex-col gap-4">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[#334155]">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#9333EA] text-white">
                          <Icon name="check" className="h-3 w-3" strokeWidth={2.6} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-light section-pad">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="How We Work"
              title="A Clear Path from Problem to Production."
              description="A proven engineering process that keeps every engagement focused on business outcomes."
            />
          </Reveal>
          <ol className="mt-10 grid gap-6 sm:mt-16 sm:grid-cols-2 xl:grid-cols-4">
            {PROCESS.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90}>
                <div className="relative h-full rounded-2xl border border-[#DCE6F5] bg-white p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1e1b4b] text-white">
                      <Icon name={step.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold text-[#9333EA]">Step {i + 1}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-[#1e1b4b]">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-[#526079]">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-white section-pad">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="grid items-center gap-10 rounded-2xl border border-[#DCE6F5] p-8 sm:p-12 lg:grid-cols-[auto_1fr_auto] lg:gap-12">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#13B8A6]/10 text-[#0F9488]">
                <Icon name="graduation" className="h-8 w-8" strokeWidth={1.4} />
              </span>
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#1e1b4b]">{TRAINING_CAPABILITY.title}</h2>
                <p className="mt-3 max-w-3xl leading-relaxed text-[#526079]">{TRAINING_CAPABILITY.body}</p>
              </div>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#9333EA] hover:text-[#7C3AED]"
              >
                Enquire about a programme
                <Icon name="arrowRight" className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}