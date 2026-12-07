import Link from "next/link";
import Icon from "@/Components/corporate/Icon";
import Reveal from "@/Components/corporate/Reveal";
import SectionHeading from "@/Components/corporate/SectionHeading";
import MediaFrame from "@/Components/corporate/MediaFrame";
import { PROJECTS } from "@/lib/site-data";

export default function CorporateWork() {
  return (
    <section id="work" className="bg-[#f5f3ff] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Our Work"
            title="Turning Ideas into Intelligent Solutions."
            description="Selected implementations for institutions and businesses — from conversational AI to workflow automation and applied AI programmes."
          />
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.name} delay={(i % 2) * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE6F5] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(16,28,53,0.25)]">
                <MediaFrame
                  image={project.image}
                  visual={project.visual}
                  alt={project.name}
                  fit={project.imageFit}
                  className="aspect-[16/9]"
                  imageClassName={project.imageFit === "contain" ? "" : "transition-transform duration-700 group-hover:scale-[1.03]"}
                />
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#9333EA]/[0.08] px-2.5 py-1 text-xs font-semibold text-[#9333EA]">
                      {project.industry}
                    </span>
                    {project.tech.map((t) => (
                      <span key={t} className="rounded-md border border-[#DCE6F5] px-2.5 py-1 text-xs font-medium text-[#526079]">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold leading-snug tracking-[-0.015em] text-[#1e1b4b]">
                    {project.name}
                  </h3>
                  <p className="mt-3 leading-relaxed text-[#526079]">{project.overview}</p>
                  <div className="mt-auto pt-7">
                    <Link
                      href={project.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9333EA] hover:text-[#7C3AED]"
                    >
                      {project.cta}
                      <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}