"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Icon from "@/Components/corporate/Icon";

function PostMeta({ post }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#64748B]">
      <span className="font-semibold text-[#9333EA]">{post.category}</span>
      <span className="h-1 w-1 rounded-full bg-[#CBD5E1]" />
      <time>{post.date}</time>
      <span className="h-1 w-1 rounded-full bg-[#CBD5E1]" />
      <span>{post.readTime}</span>
    </div>
  );
}

export default function BlogExplorer({ posts }) {
  const categories = useMemo(() => ["All", ...new Set(posts.map((p) => p.category))], [posts]);
  const [active, setActive] = useState("All");

  const featured = posts.find((p) => p.featured) ?? posts[0];
  const filtered = active === "All" ? posts.filter((p) => p.slug !== featured.slug) : posts.filter((p) => p.category === active);

  return (
    <>
      {active === "All" ? (
        <Link
          href={`/blog/${featured.slug}`}
          className="group card grid overflow-hidden transition-shadow duration-300 lg:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative flex min-h-[220px] flex-col justify-between overflow-hidden bg-[#1e1b4b] p-8 text-white sm:p-10">
            <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-[#9333EA]/30 blur-[90px]" aria-hidden="true" />
            <span className="relative inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#5EEAD4]">
              Featured insight
            </span>
            <Icon name="newspaper" className="relative h-12 w-12 text-[#60A5FA]" strokeWidth={1.2} />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-10">
            <PostMeta post={featured} />
            <h2 className="mt-4 text-2xl font-semibold leading-snug tracking-[-0.02em] text-[#1e1b4b] transition-colors group-hover:text-[#9333EA] sm:text-[1.75rem]">
              {featured.title}
            </h2>
            <p className="mt-4 leading-relaxed text-[#526079]">{featured.excerpt}</p>
            <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9333EA]">
              Read article
              <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
            </span>
          </div>
        </Link>
      ) : null}

      <div className="mt-14 flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            aria-pressed={active === c}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              active === c
                ? "border-[#1e1b4b] bg-[#1e1b4b] text-white"
                : "border-[#DCE6F5] bg-white text-[#334155] hover:border-[#9333EA]/40 hover:text-[#9333EA]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col rounded-2xl border border-[#DCE6F5] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#9333EA]/30 hover:shadow-[0_20px_40px_-20px_rgba(16,28,53,0.22)]"
          >
            <PostMeta post={post} />
            <h3 className="mt-4 text-lg font-semibold leading-snug text-[#1e1b4b] transition-colors group-hover:text-[#9333EA]">
              {post.title}
            </h3>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#526079]">{post.excerpt}</p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-[#9333EA]">
              Read article
              <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}