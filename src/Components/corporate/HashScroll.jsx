"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** In-page # links (e.g. Contact); full refresh on home always opens at the hero. */
export default function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined" || pathname !== "/") return;

    window.history.scrollRestoration = "manual";

    const scrollHomeTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    };

    const clearHash = () => {
      if (!window.location.hash) return;
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    };

    const scrollToHash = () => {
      const hash = window.location.hash?.slice(1);
      if (!hash) return;
      const el = document.getElementById(hash);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    };

    const isReload = () => {
      const nav = performance.getEntriesByType("navigation")[0];
      return nav?.type === "reload";
    };

    if (isReload()) {
      clearHash();
      scrollHomeTop();
      setTimeout(scrollHomeTop, 0);
      setTimeout(scrollHomeTop, 100);
    } else if (window.location.hash) {
      requestAnimationFrame(() => requestAnimationFrame(scrollToHash));
    } else {
      scrollHomeTop();
    }

    const onHashChange = () => {
      if (window.location.hash) scrollToHash();
      else scrollHomeTop();
    };

    const onPageShow = (event) => {
      if (!event.persisted) return;
      clearHash();
      scrollHomeTop();
    };

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [pathname]);

  return null;
}