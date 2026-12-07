import Link from "next/link";
import Icon from "@/Components/corporate/Icon";
import Reveal from "@/Components/corporate/Reveal";
import SectionHeading from "@/Components/corporate/SectionHeading";
import Button from "@/Components/corporate/Button";
import MediaFrame from "@/Components/corporate/MediaFrame";
import { HOME_PRODUCT_IDS, PRODUCTS } from "@/lib/site-data";

const featured = HOME_PRODUCT_IDS.map((id) => PRODUCTS.find((p) => p.id === id));

function ProductCard({ product, large = false }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE6F5] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#9333EA]/30 hover:shadow-[0_24px_48px_-20px_rgba(16,28,53,0.25)]">
      <MediaFrame
        image={product.images?.[0]}
        visual={product.visual}
        alt={product.name}
        className={large ? "aspect-[16/9]" : "aspect-[16/10]"}
        imageClassName="transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em]">
          <span className="text-[#9333EA]">{product.industry}</span>
          <span className="h-1 w-1 rounded-full bg-[#CBD5E1]" />
          <span className="text-[#0F9488]">{product.tag}</span>
        </div>
        <h3 className={`mt-3 font-semibold leading-snug tracking-[-0.015em] text-[#1e1b4b] ${large ? "text-2xl" : "text-xl"}`}>
          {product.name}
        </h3>
        <p className="mt-3 leading-relaxed text-[#526079]">{product.description}</p>
        <ul className="mt-5 flex flex-col gap-2.5">
          {product.capabilities.slice(0, 3).map((c) => (
            <li key={c} className="flex items-start gap-2.5 text-sm text-[#334155]">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#9333EA]" strokeWidth={2.2} />
              {c}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-7">
          <Link
            href={`/Products#${product.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9333EA] hover:text-[#7C3AED]"
          >
            Explore product
            <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function CorporateProducts() {
  return (
    <section id="products" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Products & Solutions"
            title="Building Products That Solve Real Problems."
            description="Intelligent machines and platforms engineered by Datagenix for agriculture, industry, retail and enterprise operations."
          />
          <Button href="/Products" variant="secondary" arrow className="shrink-0 self-start lg:self-auto">
            All products
          </Button>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {featured.map((product, i) => (
            <Reveal key={product.id} delay={(i % 2) * 90}>
              <ProductCard product={product} large={i < 2} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}