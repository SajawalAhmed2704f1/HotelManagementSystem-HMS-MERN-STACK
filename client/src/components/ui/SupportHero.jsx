export const SupportHero = ({ eyebrow, title, accent, subtitle }) => {
  return (
    <section className="relative overflow-hidden bg-[#080d16] pt-36 pb-28 text-white md:pt-44 md:pb-36">
      <img
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80"
        alt="Luxury Star Hotel reception and concierge"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080d16]/95 via-[#080d16]/85 to-[#080d16]/65" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
        <div className="max-w-2xl">
          <div className="mb-5 flex items-center gap-4">
            <span className="h-0.5 w-10 bg-[#d6a64c]" />
            <span className="text-xs font-semibold uppercase tracking-[4px] text-[#e5b45b]">
              {eyebrow}
            </span>
            <span className="h-0.5 w-10 bg-[#d6a64c]" />
          </div>

          <h1 className="font-serif text-4xl font-medium leading-[1.15] text-white sm:text-5xl md:text-6xl">
            {title}{" "}
            {accent && <span className="text-[#d6a64c]">{accent}</span>}
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 md:text-base">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Bottom Curved Cream Transition */}
      <div className="pointer-events-none absolute -bottom-px left-0 right-0 z-10 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 110"
          fill="none"
          preserveAspectRatio="none"
          className="h-14 w-full md:h-20"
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
