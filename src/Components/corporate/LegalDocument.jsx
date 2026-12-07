import PageHero from "./PageHero";

/**
 * parts: [{ id, title, sections: [{ id, title, tag, content }] }]
 * Section text is rendered verbatim — legal copy must not be edited here.
 */
export default function LegalDocument({ breadcrumb, title, description, effectiveDate, parts, note }) {
  const showToc = parts.length > 1 || parts[0].sections.length > 4;

  return (
    <>
      <PageHero breadcrumb={breadcrumb} eyebrow="Legal" title={title} description={description}>
        <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-sm text-[#DCE6F5]">
          Effective date: <span className="font-semibold text-white">{effectiveDate}</span>
        </p>
      </PageHero>

      <section className="section-light merge-wave-top section-pad">
        <div className={`mx-auto max-w-7xl px-5 sm:px-8 ${showToc ? "lg:grid lg:grid-cols-[260px_1fr] lg:gap-16" : ""}`}>
          {showToc ? (
            <nav aria-label="On this page" className="hidden lg:block">
              <div className="sticky top-28">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">On this page</p>
                <ul className="mt-5 flex flex-col gap-1 border-l border-[#DCE6F5]">
                  {parts.map((part) =>
                    parts.length > 1 ? (
                      <li key={part.id}>
                        <a
                          href={`#${part.id}`}
                          className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm font-medium text-[#334155] transition-colors hover:border-[#9333EA] hover:text-[#9333EA]"
                        >
                          {part.title}
                        </a>
                      </li>
                    ) : (
                      part.sections.map((s) => (
                        <li key={s.id}>
                          <a
                            href={`#${part.id}-${s.id}`}
                            className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-[#526079] transition-colors hover:border-[#9333EA] hover:text-[#9333EA]"
                          >
                            {s.id}. {s.title}
                          </a>
                        </li>
                      ))
                    ),
                  )}
                </ul>
              </div>
            </nav>
          ) : null}

          <div className="mx-auto max-w-3xl lg:mx-0">
            {parts.map((part, pi) => (
              <div key={part.id} id={part.id} className={pi > 0 ? "mt-20 border-t border-[#DCE6F5] pt-16" : ""}>
                {parts.length > 1 ? (
                  <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#1e1b4b] sm:text-3xl">{part.title}</h2>
                ) : null}
                <div className={`flex flex-col divide-y divide-[#DCE6F5] ${parts.length > 1 ? "mt-6" : ""}`}>
                  {part.sections.map((s) => (
                    <article key={s.id} id={`${part.id}-${s.id}`} className="py-8 first:pt-0">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9333EA]">{s.tag}</span>
                      {parts.length > 1 ? (
                        <h3 className="mt-2 text-lg font-semibold text-[#1e1b4b]">
                          {s.id}. {s.title}
                        </h3>
                      ) : (
                        <h2 className="mt-2 text-xl font-semibold text-[#1e1b4b]">
                          {s.id}. {s.title}
                        </h2>
                      )}
                      <p className="mt-3 leading-[1.8] text-[#334155]">{s.content}</p>
                    </article>
                  ))}
                </div>
              </div>
            ))}

            {note ? (
              <div className="mt-12 rounded-xl border border-[#DCE6F5] border-l-[3px] border-l-[#9333EA] bg-[#f5f3ff] p-6 text-sm leading-relaxed text-[#334155]">
                {note}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}