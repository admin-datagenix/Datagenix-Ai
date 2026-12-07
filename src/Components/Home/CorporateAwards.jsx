"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Icon from "@/Components/corporate/Icon";
import Reveal from "@/Components/corporate/Reveal";
import SectionHeading from "@/Components/corporate/SectionHeading";
import ImageLightbox from "@/Components/corporate/ImageLightbox";
import { AWARDS } from "@/lib/site-data";

function awardGallery(award) {
  if (award.gallery?.length) return award.gallery;
  return award.image ? [award.image] : [];
}

function Meta({ award }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.65rem] font-semibold uppercase tracking-wide text-[#9333EA] sm:text-xs">
      <Icon
        name={award.category === "Media Coverage" || award.category === "Digital Media" ? "newspaper" : "award"}
        className="h-3.5 w-3.5 shrink-0"
      />
      <span className="break-words">{award.category}</span>
      {award.date ? <span className="text-[#94a3b8]">· {award.date}</span> : null}
    </div>
  );
}

export default function CorporateAwards() {
  const [slide, setSlide] = useState(0);
  const [imgIdx, setImgIdx] = useState(0);
  const [lightbox, setLightbox] = useState(null);

  const award = AWARDS[slide];
  const gallery = awardGallery(award);
  const activeSrc = gallery[imgIdx] ?? award.image;
  const fit =
    award.imageFit ??
    (award.category === "Media Coverage" ||
    award.category === "Digital Media" ||
    award.category === "Appreciation"
      ? "contain"
      : "cover");

  useEffect(() => {
    setImgIdx(0);
  }, [slide]);

  const prevSlide = useCallback(() => setSlide((s) => (s - 1 + AWARDS.length) % AWARDS.length), []);
  const nextSlide = useCallback(() => setSlide((s) => (s + 1) % AWARDS.length), []);

  const prevImage = useCallback(() => {
    if (gallery.length <= 1) return;
    setImgIdx((i) => (i - 1 + gallery.length) % gallery.length);
  }, [gallery.length]);

  const nextImage = useCallback(() => {
    if (gallery.length <= 1) return;
    setImgIdx((i) => (i + 1) % gallery.length);
  }, [gallery.length]);

  const framed = fit === "contain";

  return (
    <section id="awards" className="section-light merge-wave-top section-pad overflow-hidden">
      <div className="mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Awards & Recognition"
            title="Awards and Media Coverage"
            singleLineTitle
          />
        </Reveal>

        <Reveal className="mt-8 sm:mt-10">
          <article className="card grid min-w-0 grid-cols-1 overflow-hidden lg:grid-cols-2 lg:items-stretch">
            <div
              className={`relative flex min-w-0 flex-col ${framed ? "bg-[#f5f3ff]" : "bg-[#1e1b4b]"}`}
            >
              <button
                type="button"
                onClick={() => setLightbox({ src: activeSrc, alt: award.title, fit })}
                className="group relative w-full min-w-0 cursor-zoom-in text-left"
                aria-label={`View larger image: ${award.title}`}
              >
                <div className="relative aspect-[4/3] w-full sm:aspect-[5/4] lg:aspect-auto lg:min-h-[min(56vw,32rem)] lg:max-h-[36rem] xl:min-h-[34rem]">
                  <div
                    className={`absolute inset-3 sm:inset-5 lg:inset-8 ${
                      framed
                        ? "rounded-lg border-2 border-[#c4b5fd] bg-white p-2 shadow-[0_10px_28px_-14px_rgba(147,51,234,0.35)] sm:rounded-xl sm:p-4"
                        : "overflow-hidden rounded-lg sm:rounded-xl"
                    }`}
                  >
                      <Image
                        src={activeSrc}
                        alt={award.title}
                        fill
                        className={
                          framed
                            ? "object-contain object-center transition duration-300 group-hover:scale-[1.02]"
                            : "object-cover object-center transition duration-300 group-hover:scale-[1.02]"
                        }
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                  </div>
                </div>
                <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-[#1a0b2e]/75 px-2 py-1 text-[0.65rem] font-semibold text-white opacity-90 backdrop-blur-sm sm:bottom-3 sm:right-3 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs">
                  <Icon name="search" className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  <span className="hidden sm:inline">Tap to zoom</span>
                </span>
              </button>

              {gallery.length > 1 ? (
                <div
                  className={`flex min-w-0 items-center gap-1 border-t px-2 py-2 sm:gap-2 sm:px-3 ${
                    framed ? "border-[#e9e0f5] bg-white/80" : "border-white/10 bg-[#1a0b2e]/50"
                  }`}
                >
                  <button
                    type="button"
                    onClick={prevImage}
                    className={`shrink-0 rounded-lg p-2 hover:bg-black/5 ${framed ? "text-[#9333ea]" : "text-[#e9e0f5] hover:bg-white/10"}`}
                    aria-label="Previous image"
                  >
                    <Icon name="arrowLeft" className="h-4 w-4" />
                  </button>
                  <div className="-mx-1 flex min-w-0 flex-1 justify-center gap-1.5 overflow-x-auto px-1 py-0.5 sm:gap-2">
                    {gallery.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setImgIdx(i)}
                        className={`relative h-10 w-14 shrink-0 overflow-hidden rounded-md border-2 transition sm:h-12 sm:w-16 ${
                          i === imgIdx ? "border-[#a855f7]" : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                      >
                        <Image src={src} alt="" fill className="object-cover" sizes="64px" />
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={nextImage}
                    className={`shrink-0 rounded-lg p-2 hover:bg-black/5 ${framed ? "text-[#9333ea]" : "text-[#e9e0f5] hover:bg-white/10"}`}
                    aria-label="Next image"
                  >
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </button>
                </div>
              ) : null}
            </div>

            <div className="flex min-w-0 flex-col bg-[#faf8ff] p-3 sm:p-5 lg:p-6">
              <div className="card flex min-w-0 flex-1 flex-col p-4 sm:p-6 lg:p-8">
                <Meta award={award} />
                <h3 className="mt-2 break-words text-lg font-bold leading-snug text-[#1e1b4b] sm:mt-3 sm:text-xl md:text-2xl">
                  {award.title}
                </h3>
                <p className="mt-2 flex-1 break-words text-sm leading-relaxed text-[#5b5675] sm:mt-3 sm:text-base">
                  {award.body}
                </p>
                <p className="mt-3 break-words text-xs font-medium text-[#334155] sm:mt-4 sm:text-sm">{award.source}</p>

                <div className="mt-5 flex min-w-0 items-center justify-between gap-2 border-t border-[#e9e0f5] pt-5 sm:mt-6 sm:gap-4 sm:pt-6">
                  <button
                    type="button"
                    onClick={prevSlide}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#e9e0f5] text-[#9333ea] hover:bg-[#9333ea]/5 sm:h-11 sm:w-11"
                    aria-label="Previous award"
                  >
                    <Icon name="arrowLeft" className="h-5 w-5" />
                  </button>
                  <div className="flex min-w-0 max-w-[calc(100%-6rem)] flex-wrap justify-center gap-1.5 sm:max-w-none sm:gap-2">
                    {AWARDS.map((a, i) => (
                      <button
                        key={a.title}
                        type="button"
                        onClick={() => setSlide(i)}
                        aria-label={`Show ${a.title}`}
                        aria-current={slide === i}
                        className={`h-2 shrink-0 rounded-full transition-all ${slide === i ? "w-7 bg-[#9333ea] sm:w-8" : "w-2 bg-[#d8b4fe] hover:bg-[#c084fc]"}`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={nextSlide}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#e9e0f5] text-[#9333ea] hover:bg-[#9333ea]/5 sm:h-11 sm:w-11"
                    aria-label="Next award"
                  >
                    <Icon name="arrowRight" className="h-5 w-5" />
                  </button>
                </div>
                <p className="mt-2 text-center text-[0.65rem] font-medium text-[#94a3b8] sm:mt-3 sm:text-xs">
                  {slide + 1} of {AWARDS.length}
                </p>
              </div>
            </div>
          </article>
        </Reveal>
      </div>

      <ImageLightbox
        src={lightbox?.src}
        alt={lightbox?.alt}
        fit={lightbox?.fit}
        onClose={() => setLightbox(null)}
      />
    </section>
  );
}