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
    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#9333EA]">
      <Icon
        name={award.category === "Media Coverage" || award.category === "Digital Media" ? "newspaper" : "award"}
        className="h-3.5 w-3.5"
      />
      {award.category}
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

  return (
    <section id="awards" className="section-light merge-wave-top section-pad">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Awards & Recognition"
            title="Awards and Media Coverage"
            singleLineTitle
          />
        </Reveal>

        <Reveal className="mt-10">
          <article className="card overflow-hidden lg:grid lg:grid-cols-2 lg:items-stretch">
            <div className={`relative flex min-h-[420px] flex-col sm:min-h-[480px] lg:min-h-[560px] ${fit === "contain" ? "bg-[#f5f3ff]" : "bg-[#1e1b4b]"}`}>
              <button
                type="button"
                onClick={() => setLightbox({ src: activeSrc, alt: award.title, fit })}
                className="group relative flex min-h-[380px] flex-1 cursor-zoom-in flex-col text-left sm:min-h-[440px] lg:min-h-[520px]"
                aria-label={`View larger image: ${award.title}`}
              >
                <div className="relative flex flex-1 items-center justify-center p-5 sm:p-8">
                  <Image
                    src={activeSrc}
                    alt={award.title}
                    fill
                    className={
                      fit === "contain"
                        ? "object-contain object-center p-2 transition duration-300 group-hover:scale-[1.02] sm:p-4"
                        : "object-cover object-center transition duration-300 group-hover:scale-[1.02]"
                    }
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-[#1a0b2e]/75 px-3 py-1.5 text-xs font-semibold text-white opacity-90 backdrop-blur-sm">
                  <Icon name="search" className="h-3.5 w-3.5" />
                  Click to zoom
                </span>
              </button>

              {gallery.length > 1 ? (
                <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#1a0b2e]/50 px-3 py-2">
                  <button type="button" onClick={prevImage} className="rounded-lg p-2 text-[#e9e0f5] hover:bg-white/10" aria-label="Previous image">
                    <Icon name="arrowLeft" className="h-4 w-4" />
                  </button>
                  <div className="flex flex-1 justify-center gap-2">
                    {gallery.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setImgIdx(i)}
                        className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-md border-2 transition ${
                          i === imgIdx ? "border-[#a855f7]" : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                      >
                        <Image src={src} alt="" fill className="object-cover" sizes="64px" />
                      </button>
                    ))}
                  </div>
                  <button type="button" onClick={nextImage} className="rounded-lg p-2 text-[#e9e0f5] hover:bg-white/10" aria-label="Next image">
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </button>
                </div>
              ) : null}
            </div>

            <div className="flex flex-col bg-[#faf8ff] p-4 sm:p-5 lg:p-6">
              <div className="card flex min-h-[min(100%,520px)] flex-1 flex-col p-6 sm:p-8">
                <Meta award={award} />
                <h3 className="mt-3 text-xl font-bold text-[#1e1b4b] sm:text-2xl">{award.title}</h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-[#5b5675]">{award.body}</p>
                <p className="mt-4 text-sm font-medium text-[#334155]">{award.source}</p>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#e9e0f5] pt-6">
                <button
                  type="button"
                  onClick={prevSlide}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#e9e0f5] text-[#9333ea] hover:bg-[#9333ea]/5"
                  aria-label="Previous award"
                >
                  <Icon name="arrowLeft" className="h-5 w-5" />
                </button>
                <div className="flex flex-wrap justify-center gap-2">
                  {AWARDS.map((a, i) => (
                    <button
                      key={a.title}
                      type="button"
                      onClick={() => setSlide(i)}
                      aria-label={`Show ${a.title}`}
                      aria-current={slide === i}
                      className={`h-2 rounded-full transition-all ${slide === i ? "w-8 bg-[#9333ea]" : "w-2 bg-[#d8b4fe] hover:bg-[#c084fc]"}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#e9e0f5] text-[#9333ea] hover:bg-[#9333ea]/5"
                  aria-label="Next award"
                >
                  <Icon name="arrowRight" className="h-5 w-5" />
                </button>
              </div>
                <p className="mt-3 text-center text-xs font-medium text-[#94a3b8]">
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