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
      className={`fixed inset-x-0 top-0 z-50 w-full max-w-[100vw] transition-shadow duration-300 ${BAR_BASE} ${
        scrolled ? "shadow-[0_8px_32px_-8px_rgba(26,11,46,0.85)]" : ""
      }`}
    >
      <nav className="mx-auto flex h-14 min-w-0 max-w-7xl items-center gap-2 px-3 sm:h-[4.25rem] sm:gap-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Datagenix home"
          className="min-w-0 shrink pr-1 sm:pr-0"
        >
          <Logo className="h-7 max-w-[min(38vw,8.5rem)] sm:h-8 sm:max-w-[10rem] xl:max-w-none" />
        </Link>

        <ul className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={`rounded-lg px-2.5 py-2 text-[0.9rem] font-medium lg:px-3 lg:text-[0.95rem] ${linkClass(isActive(link))}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/#contact"
            className="btn-primary-nav shrink-0 whitespace-nowrap px-2.5 py-1.5 text-xs font-semibold sm:px-3 sm:py-2 sm:text-sm xl:px-4 xl:py-2.5 xl:text-sm"
          >
            Contact Us
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/10 sm:h-10 sm:w-10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {open ? (
        <div
          id="mobile-nav"
          className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-white/10 bg-[#1a0b2e] px-4 pb-8 pt-2 sm:max-h-[calc(100dvh-4.25rem)] sm:px-6 lg:hidden"
        >
          <ul className="divide-y divide-white/[0.06]">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3.5 text-base font-medium ${linkClass(isActive(link))}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="btn-primary mt-5 flex w-full justify-center whitespace-nowrap py-3 text-sm sm:text-base"
          >
            Contact Us
          </Link>
        </div>
      ) : null}
    </header>
  );
}