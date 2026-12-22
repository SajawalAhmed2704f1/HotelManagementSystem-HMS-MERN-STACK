export const PolicySections = ({ highlights = [], sections = [], updatedAt }) => {
  return (
    <section className="bg-[#faf7f2] px-5 py-16 md:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Highlight Cards */}
        {highlights.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-[#b88635]/20 bg-white p-6 shadow-sm"
              >
                <span className="text-xs font-semibold uppercase tracking-[2px] text-[#a87516]">
                  {item.label}
                </span>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#171717]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#77727f]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Policy Clauses */}
        <div className="space-y-6">
          {sections.map((section, index) => (
            <article
              key={section.title}
              className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] sm:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f5e8d4] font-serif text-sm font-semibold text-[#a87516]">
                  {index + 1}
                </span>
                <h2 className="font-serif text-2xl font-semibold text-[#171717]">
                  {section.title}
                </h2>
              </div>

              <p className="mt-4 text-sm leading-7 text-[#5c5763] sm:text-base">
                {section.body}
              </p>

              {section.points && (
                <ul className="mt-4 space-y-2.5 border-t border-[#f0e5d3] pt-4">
                  {section.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-6 text-[#5c5763]"
                    >
                      <span className="mt-1 text-xs font-bold text-[#b88635]">
                        ✦
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        {updatedAt && (
          <p className="text-center text-xs text-[#77727f]">
            Last updated: {updatedAt} • Luxury Star Hotel &amp; Resort Guest
            Relations
          </p>
        )}
      </div>
    </section>
  );
};
