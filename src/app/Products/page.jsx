import Image from "next/image";
import PageHero from "@/Components/corporate/PageHero";
import Reveal from "@/Components/corporate/Reveal";
import Icon from "@/Components/corporate/Icon";
import Button from "@/Components/corporate/Button";
import CTABand from "@/Components/corporate/CTABand";
import MediaFrame from "@/Components/corporate/MediaFrame";
import ProductScrollNav from "@/Components/corporate/ProductScrollNav";
import { PRODUCTS } from "@/lib/site-data";

export const metadata = {
  title: "Products & Solutions",
  description:
    "AI and IoT products engineered by Datagenix — autonomous agriculture robots, predictive maintenance, smart vending, AI agents, business automation and automated vehicle washing.",
};

function ProductMedia({ product }) {
  if (product.visual) {
    return <MediaFrame visual={product.visual} alt={product.name} className="aspect-[4/3] rounded-xl" />;
  }
  const [main, second] = product.images;
  return (
    <div className="flex flex-col gap-4">
      <MediaFrame
        image={main}
        alt={product.name}
        fit={product.imageFit ?? "cover"}
        className={`aspect-[4/3] rounded-xl ${product.id === "ai-agents" ? "!bg-[#121212]" : ""}`}
      />
      {second ? (
        <div className="relative aspect-[16/7] overflow-hidden rounded-xl bg-[#1e1b4b]">
          <Image
            src={second}
            alt={`${product.shortName} in use`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      ) : null}
    </div>
  );
}

function outcomeBullets(text) {
  return text
    .split(/,(?![^()]*\))/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function BulletList({ items, className = "" }) {
  return (
    <ul className={`flex flex-col gap-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base leading-relaxed text-[#334155]">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9333ea]" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProductsPage() {
  const total = PRODUCTS.length;

  return (
    <>
      <PageHero
        breadcrumb="Products & Solutions"
        eyebrow="Products & Solutions"
        title="Building Products That Solve Real Problems."
        singleLineTitle
        description="Intelligent machines and platforms engineered by Datagenix — combining AI, IoT and automation to deliver measurable outcomes in the field."
      >
        <ul className="flex flex-wrap gap-2">
          {PRODUCTS.map((p) => (
            <li key={p.id}>
              <a
                href={`#${p.id}`}
                className="inline-flex rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-sm text-[#DCE6F5] transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                {p.shortName}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="section-light merge-wave-top !pt-[calc(var(--wave-h)+0.35rem)]">
      <nav
        aria-label="Jump to product"
        className="sticky top-[68px] z-40 border-b border-[#e9e0f5]/80 bg-[#f5f3ff]/95 shadow-[0_2px_12px_-8px_rgba(76,29,149,0.2)] backdrop-blur-md"
      >
        <ProductScrollNav products={PRODUCTS} />
      </nav>

      <div>
        {PRODUCTS.map((product, i) => {
          const outcomes = outcomeBullets(product.outcomes);
          return (
            <section
              key={product.id}
              id={product.id}
              className="scroll-mt-[7.5rem] px-5 pb-10 pt-4 sm:px-8 sm:pb-12 sm:pt-5"
            >
              <div className="mx-auto max-w-7xl">
                <Reveal>
                  <header className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-[#6b21a8] px-5 py-4 text-white sm:px-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 text-sm font-bold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#e9d5ff]">
                          Product {i + 1} of {total}
                        </p>
                        <p className="text-lg font-bold sm:text-xl">{product.shortName}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">{product.industry}</span>
                      <span className="rounded-full bg-[#22d3ee]/20 px-3 py-1 text-xs font-semibold text-[#a5f3fc]">
                        {product.tag}
                      </span>
                    </div>
                  </header>
                </Reveal>

                <div className="card mt-6 overflow-hidden p-6 sm:p-8 lg:p-10">
                  <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
                    <Reveal className={i % 2 === 1 ? "lg:order-2" : ""}>
                      <ProductMedia product={product} />
                    </Reveal>

                    <Reveal delay={80} className={i % 2 === 1 ? "lg:order-1" : ""}>
                      <h2 className="text-2xl font-bold leading-tight text-[#1e1b4b] sm:text-3xl">{product.name}</h2>
                      <p className="mt-2 text-lg font-medium text-[#9333ea]">{product.tagline}</p>

                      <div className="mt-8 space-y-8">
                        <div>
                          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#1e1b4b]">
                            <Icon name="layers" className="h-4 w-4 text-[#9333ea]" />
                            About this product
                          </h3>
                          <p className="mt-3 text-base leading-relaxed text-[#5b5675]">{product.description}</p>
                        </div>

                        <div>
                          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#1e1b4b]">
                            <Icon name="check" className="h-4 w-4 text-[#9333ea]" />
                            Key capabilities
                          </h3>
                          <BulletList items={product.capabilities} className="mt-3" />
                        </div>

                        <div className="rounded-xl border border-[#e9e0f5] bg-[#faf8ff] p-5 sm:p-6">
                          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#1e1b4b]">
                            <Icon name="target" className="h-4 w-4 text-[#9333ea]" />
                            Business outcomes
                          </h3>
                          <BulletList items={outcomes} className="mt-3" />
                        </div>
                      </div>

                      <div className="mt-8">
                        <Button href="/#contact" arrow>
                          Enquire about {product.shortName}
                        </Button>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
      </div>

      <CTABand />
    </>
  );
}
