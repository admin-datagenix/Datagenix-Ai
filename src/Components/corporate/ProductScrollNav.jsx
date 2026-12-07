"use client";

import { useCallback, useEffect, useState } from "react";

export default function ProductScrollNav({ products }) {
  const [active, setActive] = useState(products[0]?.id ?? "");

  useEffect(() => {
    const sections = products.map((p) => document.getElementById(p.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit?.target?.id) setActive(hit.target.id);
      },
      { rootMargin: "-18% 0px -52% 0px", threshold: [0.08, 0.2, 0.4, 0.6] },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [products]);

  const onJump = useCallback((id) => {
    setActive(id);
  }, []);

  return (
    <div className="mx-auto flex max-w-7xl flex-wrap gap-1.5 px-5 py-1.5 sm:gap-2 sm:px-8 sm:py-2">
      {products.map((p, i) => {
        const selected = active === p.id;
        return (
          <a
            key={p.id}
            href={`#${p.id}`}
            onClick={() => onJump(p.id)}
            aria-current={selected ? "true" : undefined}
            className={`rounded-lg px-2.5 py-1.5 text-sm font-semibold transition-all sm:px-3 sm:py-2 ${
              selected
                ? "bg-white text-[#1e1b4b] shadow-[0_4px_14px_-4px_rgba(76,29,149,0.35)] ring-1 ring-[#e9e0f5]"
                : "bg-gradient-to-r from-[#9333ea]/25 via-[#a855f7]/20 to-[#c026d3]/20 text-[#5b21b6] hover:from-[#9333ea]/35 hover:via-[#a855f7]/28 hover:to-[#c026d3]/28"
            }`}
          >
            <span className={selected ? "text-[#9333ea]" : "text-[#7e22ce]"}>
              {String(i + 1).padStart(2, "0")}.
            </span>{" "}
            {p.shortName}
          </a>
        );
      })}
    </div>
  );
}