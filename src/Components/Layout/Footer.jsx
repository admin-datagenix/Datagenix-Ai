import Link from "next/link";
import Logo from "@/Components/corporate/Logo";
import Icon from "@/Components/corporate/Icon";
import { COMPANY, PRODUCTS, SERVICES, SOCIAL_LINKS } from "@/lib/site-data";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/AboutUs" },
  { label: "Products", href: "/Products" },
  { label: "Services", href: "/Services" },
  { label: "Contact Us", href: "/#contact" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/Privacy" },
  { label: "Terms & Conditions", href: "/Terms" },
  { label: "Cookie & Refund Policy", href: "/Cookies" },
];

function FooterColumn({ title, links }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-3 flex flex-col gap-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-sm text-[#9AAACB] transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const socials = SOCIAL_LINKS.filter((s) => s.href);

  return (
    <footer className="section-dark merge-wave-top relative overflow-hidden text-[#DCE6F5]">
      <div className="mx-auto max-w-7xl px-5 pb-6 pt-2 sm:px-8 sm:pb-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Logo className="h-8" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9AAACB]">
              Datagenix engineers intelligent solutions across AI, software, automation and IoT —
              helping businesses and institutions turn technology into measurable impact.
            </p>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm">
              <li>
                <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-3 text-[#DCE6F5] hover:text-white">
                  <Icon name="mail" className="h-4 w-4 text-[#5EEAD4]" />
                  {COMPANY.email}
                </a>
              </li>
              <li>
                <a href={COMPANY.phoneHref} className="inline-flex items-center gap-3 text-[#DCE6F5] hover:text-white">
                  <Icon name="phone" className="h-4 w-4 text-[#5EEAD4]" />
                  {COMPANY.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-3 text-[#9AAACB]">
                <Icon name="mapPin" className="h-4 w-4 text-[#5EEAD4]" />
                {COMPANY.location}
              </li>
            </ul>
            {socials.length > 0 ? (
              <div className="mt-5 flex gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#9AAACB] transition-colors hover:border-[#9333EA] hover:text-white"
                  >
                    <Icon name={s.icon} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <FooterColumn title="Quick Links" links={QUICK_LINKS} />
            <FooterColumn
              title="Our Services"
              links={SERVICES.map((s) => ({ label: s.title, href: `/Services#${s.id}` }))}
            />
            <FooterColumn
              title="Products & Solutions"
              links={PRODUCTS.map((p) => ({ label: p.shortName, href: `/Products#${p.id}` }))}
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-sm text-[#7F90B0] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}