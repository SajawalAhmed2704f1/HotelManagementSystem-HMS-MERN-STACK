export const RoomsHero = () => {
  return (
    <section className="relative overflow-hidden bg-[#080d16] pt-36 pb-32 text-white md:pt-44 md:pb-40">
      {/* Background Luxury Suite Image */}
      <img
        src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1920&q=85"
        alt="Luxury Star Hotel signature suite interior"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Rich Dark Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#080c14]/95 via-[#0b101b]/80 to-[#080c14]/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080c14]/70 via-transparent to-[#080c14]/65" />

      {/* Decorative Left Curved Gold Lines */}
      <svg
        viewBox="0 0 260 600"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-12 h-[420px] w-48 opacity-45 md:h-[520px] md:w-64"
      >
        <path
          d="M-20 40 C 120 180, 130 390, -10 560"
          stroke="#d6a64c"
          strokeWidth="1.5"
        />
        <path
          d="M-30 90 C 95 220, 105 405, -20 550"
          stroke="#b88635"
          strokeWidth="1"
          strokeOpacity="0.6"
        />
      </svg>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <div className="mb-5 flex items-center gap-4">
            <span className="h-0.5 w-10 bg-[#d6a64c]" />
            <span className="text-xs font-semibold uppercase tracking-[4px] text-[#e5b45b]">
              ROOMS &amp; SUITES
            </span>
            <span className="h-0.5 w-10 bg-[#d6a64c]" />
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl font-medium leading-[1.15] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Sanctuaries of
            <br />
            <span className="text-[#d6a64c]">Timeless Comfort</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-md text-sm leading-7 text-white/80 md:text-base">
            Retreat into thoughtfully crafted rooms and suites featuring bespoke
            furnishings, serene views, and signature Luxury Star hospitality.
          </p>

          {/* Primary CTA */}
          <a
            href="#rooms-collection"
            className="group mt-8 inline-flex items-center gap-4 rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-7 py-3.5 text-sm font-medium text-white shadow-[0_10px_25px_rgba(184,134,53,0.35)] transition-all duration-300 hover:brightness-110"
          >
            Explore Suites
            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </a>
        </div>
      </div>

      {/* Bottom Curved Cream Transition */}
      <div className="pointer-events-none absolute -bottom-px left-0 right-0 z-10 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 110"
          fill="none"
          preserveAspectRatio="none"
          className="h-14 w-full md:h-24"
        >
          <path
            d="M0 45 C 280 -10, 560 95, 900 72 C 1150 55, 1320 18, 1440 0 L1440 110 L0 110 Z"
            fill="#faf7f2"
          />
          <path
            d="M0 45 C 280 -10, 560 95, 900 72 C 1150 55, 1320 18, 1440 0"
            stroke="#d6a64c"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </section>
  );
};
