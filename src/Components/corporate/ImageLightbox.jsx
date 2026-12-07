"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Icon from "./Icon";

export default function ImageLightbox({ src, alt, fit = "cover", onClose }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!src) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [src, onClose]);

  if (!src || !mounted) return null;

  const content = (
    <div
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#1a0b2e]/92 p-4 pt-20 backdrop-blur-sm sm:p-6 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Enlarged image"
      onClick={onClose}
    >
      <div className="absolute inset-x-0 top-0 z-[10001] flex items-center justify-between gap-3 px-4 pb-2 pt-4 sm:px-6 sm:pt-5">
        <p className="text-sm text-[#c4b5fd]">Press Esc or tap outside to close</p>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2.5 text-sm font-semibold text-white shadow-lg hover:bg-white/25"
        >
          <Icon name="close" className="h-4 w-4" strokeWidth={2.5} />
          Close
        </button>
      </div>

      <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div
          className={`relative mx-auto max-h-[min(85vh,720px)] min-h-[200px] w-full overflow-hidden rounded-xl ring-1 ring-white/10 ${
            fit === "contain" ? "bg-[#f5f3ff]" : "bg-[#1e1b4b]"
          }`}
          style={{ aspectRatio: "16/10" }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            className={fit === "contain" ? "object-contain p-4" : "object-contain"}
            sizes="100vw"
            priority
          />
        </div>
        {alt ? <p className="mt-4 text-center text-sm text-[#e9e0f5]">{alt}</p> : null}
        <button
          type="button"
          onClick={onClose}
          className="btn-primary mx-auto mt-6 flex min-w-[10rem] px-8 py-3"
        >
          Close
        </button>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}