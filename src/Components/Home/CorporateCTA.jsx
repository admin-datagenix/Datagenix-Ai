import Link from "next/link";
import Reveal from "@/Components/corporate/Reveal";
import { WaveToDark } from "@/Components/corporate/SectionWave";
import { HOME_CTA } from "@/lib/site-data";

export default function CorporateCTA() {
  return (
    <section className="section-white relative !pb-0 section-pad">
      <div className="mx-auto max-w-7xl px-5 pb-8 sm:px-8 sm:pb-10">
        <Reveal>
          <div className="card mx-auto max-w-3xl px-6 py-10 text-center sm:px-10">
            <h2 className="text-3xl font-bold text-[#1e1b4b] sm:text-4xl">{HOME_CTA.title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#5b5675] sm:text-lg">{HOME_CTA.body}</p>
            <Link href={HOME_CTA.button.href} className="btn-primary mt-8 px-8 py-3.5 text-base">
              {HOME_CTA.button.label}
            </Link>
          </div>
        </Reveal>
      </div>
      <WaveToDark />
    </section>
  );
}