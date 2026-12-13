import { useState } from "react";

const occasions = [
  {
    id: "romantic",
    title: "Romantic Dinners",
    subtitle: "in a Luxurious Setting",
  },
  {
    id: "family",
    title: "Family Gatherings",
    subtitle: "with Special Menu",
  },
  {
    id: "business",
    title: "Business Dining",
    subtitle: "in a Professional Space",
  },
];

const OccasionIcon = ({ id }) => {
  const icons = {
    romantic: (
      <path
        fill="currentColor"
        stroke="none"
        d="M12 20.5s-7-4.35-9.2-8.4C1.2 9.15 2.7 5.5 6.2 5.1c2-.23 3.7.7 4.8 2.1 1.1-1.4 2.8-2.33 4.8-2.1 3.5.4 5 4.05 3.4 7-2.2 4.05-9.2 8.4-9.2 8.4Z"
      />
    ),
    family: (
      <>
        <circle cx="9" cy="8" r="2.5" fill="currentColor" stroke="none" />
        <circle cx="15.5" cy="9" r="2" fill="currentColor" stroke="none" />
        <path
          fill="currentColor"
          stroke="none"
          d="M4.5 18c0-2.7 2.1-4.5 4.5-4.5s4.5 1.8 4.5 4.5H4.5Zm9.5 0c0-2 1.4-3.5 3.2-3.5 1.7 0 3.3 1.4 3.3 3.5H14Z"
        />
      </>
    ),
    business: (
      <>
        <rect x="3" y="7" width="18" height="12" rx="2" fill="currentColor" stroke="none" />
        <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
        <path d="M3 12h18" stroke="#faf3e7" strokeWidth="1.5" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 shrink-0 text-[#b88635]"
      aria-hidden="true"
    >
      {icons[id]}
    </svg>
  );
};

export const SpecialExperience = ({ onReserveClick }) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <section className="bg-white px-5 py-16 md:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#b88635]/20 bg-[#faf7f2] shadow-[0_14px_40px_rgba(0,0,0,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Video / Image Showcase */}
            <div className="relative min-h-[290px] overflow-hidden lg:col-span-5 lg:min-h-[370px]">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=85"
                alt="Candlelit dining experience with city lights"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/25" />

              {/* Curved Gold Accent Edge on Desktop */}
              <svg
                viewBox="0 0 80 400"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute -right-px top-0 hidden h-full w-16 lg:block"
              >
                <path
                  d="M0 0 C 58 115, 58 285, 0 400 L80 400 L80 0 Z"
                  fill="#faf7f2"
                />
                <path
                  d="M0 0 C 58 115, 58 285, 0 400"
                  fill="none"
                  stroke="#c99a46"
                  strokeWidth="4"
                />
              </svg>

              {/* Play Button & Caption */}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                <button
                  type="button"
                  onClick={() => setIsVideoOpen(true)}
                  aria-label="Watch Our Dining Experience"
                  className="group flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/85 bg-black/45 text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#d6a64c] hover:bg-[#b88635]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="ml-1 h-7 w-7"
                    aria-hidden="true"
                  >
                    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                  </svg>
                </button>
                <p className="mt-4 font-serif text-base font-medium tracking-wide text-white drop-shadow">
                  Watch Our Dining Experience
                </p>
              </div>
            </div>

            {/* Center Description & CTA */}
            <div className="flex flex-col justify-center px-7 py-9 md:px-10 lg:col-span-4 lg:py-10">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#b88635]" />
                <span className="text-[11px] font-semibold tracking-[3px] text-[#a87516]">
                  SPECIAL EXPERIENCE
                </span>
              </div>

              <h2 className="font-serif text-2xl font-semibold leading-snug text-[#171717] md:text-3xl">
                A Perfect Setting
                <br />
                for Every Occasion
              </h2>

              <p className="mt-4 text-sm leading-6 text-[#6e6974]">
                Whether it&apos;s a romantic dinner, a family gathering, or a
                business meal, our dining venues are designed to make every
                occasion memorable.
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={onReserveClick}
                  className="group inline-flex items-center gap-4 rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-7 py-3 text-sm font-medium text-white shadow-md transition-all duration-300 hover:brightness-110"
                >
                  Reserve a Table
                  <span className="text-lg transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </button>
              </div>
            </div>

            {/* Right Occasion Highlights */}
            <div className="flex flex-col justify-center border-t border-[#e5d4b6] px-7 py-8 lg:col-span-3 lg:border-l lg:border-t-0 lg:px-8">
              <div className="divide-y divide-[#e5d4b6]">
                {occasions.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-4 ${
                      idx === 0
                        ? "pb-5"
                        : idx === occasions.length - 1
                        ? "pt-5"
                        : "py-5"
                    }`}
                  >
                    <OccasionIcon id={item.id} />
                    <div>
                      <h3 className="font-serif text-base font-semibold text-[#171717]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#6e6974]">{item.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dining Experience Showcase Modal */}
      {isVideoOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Dining Experience Showcase"
        >
          <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#c99a46]/50 bg-[#0d1320] text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setIsVideoOpen(false)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-lg text-white transition-colors hover:bg-[#b88635]"
            >
              ✕
            </button>

            <div className="relative aspect-video w-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85"
                alt="LuxuryStay culinary showcase"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1320] via-black/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-xs font-semibold tracking-[3px] text-[#e5b45b]">
                  LUXURYSTAY CULINARY TOUR
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold md:text-3xl">
                  Crafted Flavors &amp; Candlelit Ambience
                </h3>
                <p className="mt-2 max-w-xl text-sm text-white/80">
                  Experience chef-curated tasting menus, signature beverages,
                  and attentive hospitality across all our signature dining
                  venues.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
