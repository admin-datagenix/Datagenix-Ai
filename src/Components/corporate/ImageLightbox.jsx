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
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#f7f4ff]/80 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Enlarged image"
      onClick={onClose}
    >
      <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1e1b4b] shadow-md hover:bg-[#f5f3ff]"
        >
          <Icon name="close" className="h-5 w-5" strokeWidth={2.4} />
        </button>
        <div className="relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-20px_rgba(76,29,149,0.45)] sm:aspect-[16/10]">
          <Image
            src={src}
            alt={alt || ""}
            fill
            className="object-contain"
            sizes="(max-width: 1024px) 100vw, 896px"
            priority
          />
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}