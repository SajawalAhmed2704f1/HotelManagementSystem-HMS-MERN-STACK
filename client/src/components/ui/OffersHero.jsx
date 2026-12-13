export const OffersHero = () => {
  return (
    <section className="relative overflow-hidden bg-[#080d16] pt-36 pb-32 text-white md:pt-44 md:pb-40">
      {/* Background Luxury Suite Image */}
      <img
        src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1920&q=85"
        alt="Luxury hotel suite overlooking the ocean"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Left-weighted Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#080c14]/92 via-[#0b101b]/75 to-[#080c14]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080c14]/65 via-transparent to-[#080c14]/55" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <div className="mb-5 flex items-center gap-4">
            <span className="h-0.5 w-10 bg-[#d6a64c]" />
            <span className="text-xs font-semibold uppercase tracking-[4px] text-[#e5b45b]">
              SPECIAL OFFERS
            </span>
            <span className="h-0.5 w-10 bg-[#d6a64c]" />
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl font-medium leading-[1.15] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Unforgettable Stays
            <br />
            <span className="text-[#d6a64c]">at Exclusive Prices</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-md text-sm leading-7 text-white/85 md:text-base">
            Discover our latest offers and make your stay more memorable with
            LuxuryStay.
          </p>

          {/* Primary CTA */}
          <a
            href="#exclusive-offers"
            className="group mt-8 inline-flex items-center gap-4 rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-7 py-3.5 text-sm font-medium text-white shadow-[0_10px_25px_rgba(184,134,53,0.35)] transition-all duration-300 hover:brightness-110"
          >
            Explore Offers
            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </a>
        </div>
      </div>

      {/* Bottom Double Gold Swoop Wave Transition */}
      <div className="pointer-events-none absolute -bottom-px left-0 right-0 z-10 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          className="h-16 w-full md:h-24"
        >
          <path
            d="M0 32 C 260 110, 620 42, 980 76 C 1200 96, 1340 62, 1440 42 L1440 120 L0 120 Z"
            fill="#c99a46"
            fillOpacity="0.35"
          />
          <path
            d="M0 54 C 290 116, 670 30, 1020 78 C 1220 104, 1360 70, 1440 50 L1440 120 L0 120 Z"
            fill="#faf7f2"
          />
          <path
            d="M0 54 C 290 116, 670 30, 1020 78 C 1220 104, 1360 70, 1440 50"
            stroke="#b88635"
            strokeOpacity="0.6"
            strokeWidth="2"
          />
        </svg>
      </div>
    </section>
  );
};
