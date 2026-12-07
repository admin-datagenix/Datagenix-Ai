"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/Components/corporate/Logo";
import Icon from "@/Components/corporate/Icon";
import { NAV_LINKS } from "@/lib/site-data";

const BAR_BASE =
  "border-b border-white/10 bg-[#1a0b2e]/95 backdrop-blur-md";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (link) => {
    if (link.href === "/") return pathname === "/";
    if (link.href.startsWith("/#")) return false;
    return pathname.toLowerCase().startsWith(link.href.toLowerCase());
  };

  const linkClass = (active) =>
    active ? "text-[#e879f9]" : "text-[#e9e0f5] hover:text-white";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-shadow duration-300 ${BAR_BASE} ${
        scrolled ? "shadow-[0_8px_32px_-8px_rgba(26,11,46,0.85)]" : ""
      }`}
    >
      <nav className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="Datagenix home" className="shrink-0">
          <Logo className="h-8" />
        </Link>

        <ul className="hidden xl:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className={`rounded-lg px-3 py-2 text-[0.95rem] font-medium ${linkClass(isActive(link))}`}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link href="/#contact" className="btn-primary hidden sm:inline-flex px-5 py-2.5 text-sm">
            Let&apos;s Talk Business
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="xl:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/10"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {open ? (
        <div className="xl:hidden border-t border-white/10 bg-[#1a0b2e] px-5 pb-6 pt-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block py-3 font-medium ${linkClass(isActive(link))}`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/#contact" className="btn-primary mt-4 flex w-full justify-center py-3 text-sm">
            Let&apos;s Talk Business
          </Link>
        </div>
      ) : null}
    </header>
  );
}