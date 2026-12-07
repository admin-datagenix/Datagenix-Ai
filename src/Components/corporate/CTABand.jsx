import Image from "next/image";
import Button from "./Button";
import Reveal from "./Reveal";
import { WaveToDark } from "./SectionWave";

const CTA_ROBOT = "/Images/CTA/robot-mascot.png";

/** Ends with wave so the global footer merge does not overlap this card. */
export default function CTABand() {
  return (
    <section className="section-light section-pad !pb-0">
      <div className="mx-auto max-w-7xl px-5 pb-6 sm:px-8 sm:pb-8">
        <Reveal>
          <div className="card flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="flex min-w-0 flex-1 items-center gap-4 sm:gap-5">
              <div className="relative h-16 w-16 shrink-0 sm:h-[4.75rem] sm:w-[4.75rem]">
                <Image
                  src={CTA_ROBOT}
                  alt=""
                  fill
                  sizes="76px"
                  className="object-contain object-center"
                />
              </div>
              <div className="min-w-0">
                <h2 className="text-2xl font-bold text-[#1e1b4b] sm:text-3xl">Ready to build your next solution?</h2>
                <p className="mt-2 text-base text-[#5b5675]">
                  Tell us about your challenge — we&apos;ll respond within one business day.
                </p>
              </div>
            </div>
            <Button href="/#contact" arrow className="w-full shrink-0 sm:w-auto">
              Contact Us
            </Button>
          </div>
        </Reveal>
      </div>
      <div className="h-3 sm:h-4" aria-hidden="true" />
      <WaveToDark />
    </section>
  );
}