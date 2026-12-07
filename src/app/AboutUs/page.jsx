import Image from "next/image";
import PageHero from "@/Components/corporate/PageHero";
import SectionHeading, { Eyebrow } from "@/Components/corporate/SectionHeading";
import Reveal from "@/Components/corporate/Reveal";
import Icon from "@/Components/corporate/Icon";
import Button from "@/Components/corporate/Button";
import CTABand from "@/Components/corporate/CTABand";
import { STATS } from "@/lib/site-data";

export const metadata = {
  title: "About Us",
  description:
    "Datagenix is an AI and technology company built on 12+ years of industrial R&D in electronics, embedded systems, IoT and artificial intelligence.",
};

const STORY = [
  "Our journey began with deep roots in electronics, embedded systems and industrial engineering. Over 12+ years, we worked closely with industries, understanding their operations from the inside out.",
  "We saw a recurring pattern — and a second challenge emerging alongside it: a growing gap between AI innovation and the capability needed to implement it in the real world.",
  "That is where Datagenix was born — not just to build AI products, but to build the complete engineering ecosystem around them.",
];

const TIMELINE = [
  {
    stage: "Roots",
    title: "Electronics & Embedded Systems",
    body: "Deep expertise built across industrial R&D, hardware engineering and embedded technology.",
  },
  {
    stage: "Shift",
    title: "Data Without Intelligence",
    body: "Industries generated massive data but couldn't convert it into actionable intelligence.",
  },
  {
    stage: "Gap",
    title: "Capability Shortage",
    body: "A growing disconnect between AI innovation and the skilled teams needed to implement it.",
  },
  {
    stage: "Today",
    title: "Datagenix Founded",
    body: "Created to bridge engineering depth with AI intelligence — for businesses and institutions alike.",
  },
];

const PURPOSE = [
  {
    label: "Our Mission",
    icon: "target",
    title: "Democratise AI Across Industries",
    body: [
      "To make Artificial Intelligence accessible, practical and impactful for every business, industry and individual — not just large technology corporations.",
      "We build scalable AI systems, deliver real-world solutions, and help organisations move from data to intelligent decision-making.",
    ],
  },
  {
    label: "Our Vision",
    icon: "compass",
    title: "Building an AI-Empowered Nation",
    body: [
      "A future where every business operates with intelligence, every professional is equipped with AI capabilities, and technology contributes to sustainable growth.",
      "We aspire to position India at the forefront of the next wave of AI-driven industrial transformation.",
    ],
  },
];

const GAPS = [
  {
    icon: "layers",
    title: "Industries couldn't convert data into intelligence",
    body: "Machines and businesses generated enormous amounts of data, yet the tools, expertise and systems to turn it into decisions didn't exist at the ground level.",
  },
  {
    icon: "users",
    title: "A gap between AI innovation and skilled talent",
    body: "AI advanced rapidly in research labs and large tech companies, but the organisations that needed it most lacked practical skills and real-world exposure.",
  },
  {
    icon: "workflow",
    title: "Lack of scalable real-world implementation",
    body: "Even when solutions existed, they weren't scalable or adaptable for diverse industries — creating a disconnect between innovation and execution.",
  },
];

const PILLARS = [
  {
    icon: "cpu",
    title: "AI & IoT Product Innovation",
    body: "Building intelligent hardware-software systems that bring AI into the physical world — from smart sensors to autonomous monitoring platforms.",
  },
  {
    icon: "layers",
    title: "Custom AI Solutions for Businesses",
    body: "Designing and deploying tailored AI and automation solutions that solve real operational challenges — improving efficiency, reducing costs and enabling smarter decisions.",
  },
  {
    icon: "graduation",
    title: "Institutional Capability Building",
    body: "Faculty development programmes and corporate sessions that help institutions and teams apply AI with confidence.",
  },
];

const VALUES = [
  { icon: "lightbulb", title: "Innovation First", body: "We pursue novel, AI-native approaches to every challenge rather than adapting legacy thinking." },
  { icon: "shield", title: "Responsible AI", body: "Aligned with IndiaAI, Skill India and UN SDGs — we build technology that serves society." },
  { icon: "factory", title: "Industry Depth", body: "12+ years of hands-on industrial experience informs every product and solution we build." },
  { icon: "globe", title: "Social Impact", body: "From smart cities to community initiatives — our mission is societal, not just technological." },
  { icon: "target", title: "Practical Problem Solving", body: "Every solution is designed to deliver measurable business impact — not theoretical results." },
  { icon: "users", title: "Capability Empowerment", body: "We invest in people as much as products, helping teams become confident with AI." },
];

const FOUNDER_TAGS = ["Electronics & IoT", "AI Strategy", "Industry R&D", "Community Leadership"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About Us"
        eyebrow="About Datagenix"
        title="Where Engineering Meets Intelligence."
        description="Founded on a simple but powerful belief — Artificial Intelligence should not remain limited to large technology companies. It should empower businesses, industries and people everywhere."
        image="/Images/About/about-hero-handshake.jpg"
        imageAlt="Human and robotic hand in partnership"
        imageLayout="landscape"
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/#contact" arrow>
            Let&apos;s Talk Business
          </Button>
          <Button href="/Services" variant="outlineLight">
            Our Services
          </Button>
        </div>
      </PageHero>

      {/* Stats strip */}
      <section className="section-light merge-wave-top bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#DCE6F5] px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          {STATS.map((s) => (
            <div key={s.label} className="py-8 sm:px-8 sm:first:pl-0">
              <p className="text-4xl font-semibold tracking-tight text-[#1e1b4b]">{s.value}</p>
              <p className="mt-2 font-medium text-[#334155]">{s.label}</p>
              <p className="mt-1 text-sm text-[#64748B]">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="section-white section-pad">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading align="left" eyebrow="How We Started" title="A Story Born from Industry Reality." />
            <div className="mt-8 flex flex-col gap-5 text-lg leading-relaxed text-[#526079]">
              {STORY.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <blockquote className="mt-10 border-l-2 border-[#9333EA] pl-6 text-xl font-medium leading-relaxed text-[#1e1b4b]">
              “Machines were generating data. Businesses were generating data. But very few were able to convert it into{" "}
              <span className="text-[#9333EA]">intelligence</span>.”
            </blockquote>
          </Reveal>

          <Reveal delay={120}>
            <ol className="relative flex flex-col gap-4">
              {TIMELINE.map((item, i) => (
                <li key={item.stage} className="relative flex gap-5 rounded-xl border border-[#DCE6F5] bg-[#f5f3ff] p-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCE6F5] bg-white text-sm font-semibold text-[#9333EA]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9333EA]">{item.stage}</p>
                    <h3 className="mt-1 text-lg font-semibold text-[#1e1b4b]">{item.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-[#526079]">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-light section-pad">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="Purpose & Direction" title="Our Mission and Vision." />
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {PURPOSE.map((p, i) => (
              <Reveal key={p.label} delay={i * 100}>
                <article className="h-full rounded-2xl border border-[#DCE6F5] bg-white p-8 sm:p-10">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#9333EA]/[0.08] text-[#9333EA]">
                      <Icon name={p.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9333EA]">{p.label}</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-[#1e1b4b]">{p.title}</h3>
                  {p.body.map((b) => (
                    <p key={b} className="mt-4 leading-relaxed text-[#526079]">
                      {b}
                    </p>
                  ))}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The gap */}
      <section className="section-dark section-pad relative overflow-hidden text-white">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading dark eyebrow="The Problem We Solve" title="The Gap We Set Out to Fill." />
          </Reveal>
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {GAPS.map((g, i) => (
              <Reveal key={g.title} delay={i * 90}>
                <div className="h-full rounded-xl border border-white/[0.08] bg-white/[0.03] p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#9333EA]/15 text-[#93C5FD]">
                      <Icon name={g.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold text-white/25">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold leading-snug">{g.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#9AAACB]">{g.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="section-white section-pad">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="What We Do"
              title="Three Pillars of Our Work."
              description="Each pillar reinforces the others — creating a complete ecosystem for applied AI."
            />
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <div className="relative h-full overflow-hidden rounded-2xl border border-[#DCE6F5] bg-white p-8">
                  <span className="absolute inset-x-0 top-0 h-0.5 bg-[#9333EA]" />
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#9333EA]/[0.08] text-[#9333EA]">
                    <Icon name={p.icon} className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-[#1e1b4b]">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#526079]">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section-light section-pad">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-[#DCE6F5] bg-white">
              <Image
                src="/Images/Founder.jpeg"
                alt="Mr. Vinay Khilare, Founder & Director of Datagenix"
                fill
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover object-top"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <Eyebrow>Leadership</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-[#1e1b4b] sm:text-[2.5rem] sm:leading-tight">
              Mr. Vinay Khilare
            </h2>
            <p className="mt-2 font-medium text-[#9333EA]">Founder & Director · Sangli, Maharashtra</p>
            <p className="mt-6 text-lg leading-relaxed text-[#526079]">
              With 12+ years of hands-on industrial R&amp;D experience spanning Electronics, Embedded Systems, IoT and AI —
              a deep commitment to making intelligent technology practical, accessible and impactful across industries and
              communities.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {FOUNDER_TAGS.map((t) => (
                <li key={t} className="rounded-full border border-[#DCE6F5] bg-white px-4 py-2 text-sm font-medium text-[#334155]">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-white section-pad">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="What We Stand For" title="Our Core Values." />
          </Reveal>
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-[#DCE6F5] bg-[#DCE6F5] sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 80} className="bg-white">
                <div className="h-full p-8">
                  <Icon name={v.icon} className="h-6 w-6 text-[#9333EA]" strokeWidth={1.5} />
                  <h3 className="mt-5 text-lg font-semibold text-[#1e1b4b]">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-[#526079]">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}