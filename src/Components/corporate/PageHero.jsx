import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "./SectionHeading";
import { WaveToLight } from "./SectionWave";

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
  singleLineTitle = false,
  image,
  imageAlt = "",
  imageLayout = "default",
}) {
  const hasImage = Boolean(image);
  const landscapeImage = imageLayout === "landscape";

  return (
    <section className="section-dark relative overflow-hidden !pb-0">
      <div className="glow-orb right-0 top-0 h-72 w-72 bg-[#a855f7]/35" aria-hidden="true" />
      <div className="glow-orb -left-24 bottom-0 h-64 w-64 bg-[#28e7c5]/15" aria-hidden="true" />
      <div
        className={`relative mx-auto grid max-w-7xl items-center gap-8 px-4 pt-28 pb-10 sm:gap-10 sm:px-6 sm:pt-36 sm:pb-14 lg:px-8 ${
          hasImage ? "lg:grid-cols-2 lg:gap-12" : ""
        }`}
      >
        <div className={hasImage ? "min-w-0" : "max-w-4xl"}>
          {breadcrumb ? (
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-base text-[#c4b5fd]">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#DCE6F5]">{breadcrumb}</span>
            </nav>
          ) : null}
          {eyebrow ? <Eyebrow dark>{eyebrow}</Eyebrow> : null}
          <h1
            className={`mt-4 font-bold text-white ${
              singleLineTitle
                ? "text-balance text-xl sm:text-2xl md:text-3xl lg:text-[2.2rem] xl:text-[2.5rem]"
                : "text-balance text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] leading-tight"
            }`}
          >
            {title}
          </h1>
          {description ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#ddd6fe]">{description}</p> : null}
          {children ? <div className="mt-7">{children}</div> : null}
        </div>

        {hasImage ? (
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="rounded-2xl bg-gradient-to-br from-[#28e7c5]/55 via-[#6d6ef2]/40 to-[#c026d3]/45 p-[3px] shadow-[0_24px_48px_-16px_rgba(124,58,237,0.55)]">
              <div className="card-dark overflow-hidden rounded-[calc(1rem-3px)] p-2">
                <div
                  className={
                    landscapeImage
                      ? "relative aspect-[16/9] w-full overflow-hidden rounded-xl"
                      : "relative aspect-[5/4] min-h-[240px] overflow-hidden rounded-xl sm:min-h-[280px] lg:min-h-[320px]"
                  }
                >
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    priority
                    quality={landscapeImage ? 95 : 90}
                    unoptimized={landscapeImage}
                    className="object-cover object-center"
                    sizes={
                      landscapeImage
                        ? "(max-width: 1024px) 100vw, (max-width: 1280px) 50vw, 736px"
                        : "(max-width: 1024px) 100vw, 540px"
                    }
                  />
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-t via-transparent to-transparent ${
                      landscapeImage ? "from-[#1a0b2e]/15" : "from-[#1a0b2e]/35"
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
      <WaveToLight />
    </section>
  );
}