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
                ? "bg-gradient-to-r from-[#28e7c5]/45 via-[#6d6ef2]/35 to-[#c026d3]/40 text-[#1e1b4b]"
                : "bg-gradient-to-r from-[#28e7c5]/28 via-[#5b6ee8]/22 to-[#c026d3]/22 text-[#5b21b6] hover:from-[#28e7c5]/38 hover:via-[#6d5ef7]/30 hover:to-[#c026d3]/30"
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