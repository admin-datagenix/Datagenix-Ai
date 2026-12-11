import { notFound } from "next/navigation";
import Link from "next/link";
import Icon from "@/Components/corporate/Icon";
import CTABand from "@/Components/corporate/CTABand";
import { WaveToLight } from "@/Components/corporate/SectionWave";
import { getBlogBySlug, getAllSlugs, BLOGS } from "@/lib/blog";

export async function generateStaticParams() {
  return getAllSlugs();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) return {};
  return {
    title: blog.title,
    description: blog.excerpt,
    openGraph: { title: blog.title, description: blog.excerpt, type: "article" },
  };
}

function RenderBlock({ block }) {
  switch (block.type) {
    case "paragraph":
      return <p className="text-[1.0625rem] leading-[1.85] text-[#334155]">{block.text}</p>;
    case "heading":
      return (
        <h2 className="pt-6 text-2xl font-semibold leading-snug tracking-[-0.02em] text-[#1e1b4b]">{block.text}</h2>
      );
    case "subheading":
      return <h3 className="pt-2 text-lg font-semibold leading-snug text-[#1e1b4b]">{block.text}</h3>;
    case "callout":
      return (
        <div className="rounded-xl border border-[#DCE6F5] border-l-[3px] border-l-[#9333EA] bg-[#f5f3ff] px-6 py-5">
          {block.label ? (
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#9333EA]">
              {block.label}
            </span>
          ) : null}
          <p className="leading-relaxed text-[#334155]">{block.text}</p>
        </div>
      );
    case "quote":
      return (
        <blockquote className="border-l-2 border-[#9333EA] pl-6">
          <p className="text-xl font-medium leading-relaxed text-[#1e1b4b]">“{block.text}”</p>
          {block.author ? <cite className="mt-3 block text-sm not-italic text-[#64748B]">— {block.author}</cite> : null}
        </blockquote>
      );
    case "list":
      return (
        <ul className="flex flex-col gap-3">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[1.0625rem] leading-relaxed text-[#334155]">
              <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#9333EA]" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "divider":
      return <hr className="border-[#DCE6F5]" />;
    default:
      return null;
  }
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) notFound();

  const related = BLOGS.filter((b) => b.slug !== blog.slug && b.category === blog.category).slice(0, 3);

  return (
    <>
      <section className="section-dark relative overflow-hidden text-white">
        <div className="relative mx-auto max-w-3xl px-5 pb-10 pt-36 sm:px-8 sm:pt-40">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-[#8FA1C0]">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/Blogs" className="transition-colors hover:text-white">
              Insights
            </Link>
          </nav>
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#9AAACB]">
            <span className="font-semibold text-[#28e7c5]">{blog.category}</span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <time>{blog.date}</time>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span>{blog.readTime}</span>
          </div>
          <h1 className="mt-5 text-[2rem] font-semibold leading-[1.15] tracking-[-0.03em] text-balance sm:text-[2.75rem]">
            {blog.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[#B6C3DA]">{blog.excerpt}</p>
        </div>
        <WaveToLight />
      </section>

      <article className="section-light merge-wave-top">
        <div className="mx-auto flex max-w-3xl flex-col gap-6 px-5 py-12 sm:px-8 sm:py-14">
          {blog.content.map((block, i) => (
            <RenderBlock key={i} block={block} />
          ))}

          <div className="mt-10 border-t border-[#DCE6F5] pt-8">
            <Link
              href="/Blogs"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#9333EA] hover:text-[#7C3AED]"
            >
              <Icon name="arrowLeft" className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" strokeWidth={2} />
              Back to all insights
            </Link>
          </div>
        </div>
      </article>

      {related.length ? (
        <section className="section-light section-pad">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#1e1b4b]">More in {blog.category}</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col rounded-2xl border border-[#DCE6F5] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(16,28,53,0.22)]"
                >
                  <span className="text-sm text-[#64748B]">
                    {post.date} · {post.readTime}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-[#1e1b4b] transition-colors group-hover:text-[#9333EA]">
                    {post.title}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-[#9333EA]">
                    Read article
                    <Icon name="arrowRight" className="h-4 w-4" strokeWidth={2} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CTABand />
    </>
  );
}