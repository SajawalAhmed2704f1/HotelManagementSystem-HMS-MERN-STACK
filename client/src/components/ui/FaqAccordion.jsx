import { useState } from "react";

export const FaqAccordion = ({ categories, items }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState(items[0]?.id || null);

  const filtered = items.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const query = search.trim().toLowerCase();
    const matchesQuery =
      !query ||
      item.question.toLowerCase().includes(query) ||
      item.answer.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  return (
    <section className="bg-[#faf7f2] px-5 py-16 md:px-10 lg:px-16">
      <div className="mx-auto max-w-4xl">
        {/* Search & Category Filter */}
        <div className="mb-10 space-y-5">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions (e.g. check-in, breakfast, refund, parking)..."
            className="w-full rounded-full border border-[#b88635]/25 bg-white px-6 py-3.5 text-sm text-[#171717] shadow-sm outline-none focus:border-[#b88635]"
          />

          <div className="flex flex-wrap justify-center gap-2">
            {["All", ...categories].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  activeCategory === category
                    ? "border-[#b88635] bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-sm"
                    : "border-[#b88635]/20 bg-white text-[#5c5763] hover:border-[#b88635]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-[#b88635]/15 bg-white p-10 text-center">
              <h3 className="font-serif text-2xl font-semibold text-[#171717]">
                No matching questions found
              </h3>
              <p className="mt-2 text-sm text-[#77727f]">
                Try a different keyword or reach out to our 24/7 Help Center.
              </p>
            </div>
          ) : (
            filtered.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-3xl border bg-white transition-all duration-300 ${
                    isOpen
                      ? "border-[#b88635]/60 shadow-md"
                      : "border-[#b88635]/15 shadow-sm"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#a87516]">
                        {item.category}
                      </span>
                      <h3 className="mt-1 font-serif text-lg font-semibold text-[#171717] sm:text-xl">
                        {item.question}
                      </h3>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#b88635]/30 text-lg transition-transform duration-300 ${
                        isOpen
                          ? "rotate-45 bg-[#b88635] text-white"
                          : "bg-[#faf7f2] text-[#a87516]"
                      }`}
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#f0e5d3] px-6 pb-6 pt-4 text-sm leading-7 text-[#5c5763]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
