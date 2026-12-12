export const DiningCTA = ({ onReserveClick }) => {
  return (
    <section className="relative overflow-hidden bg-[#faf7f2] px-5 pb-16 pt-10 md:px-10 lg:px-16">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl border border-[#c99a46]/45 bg-[#0e131e] px-6 py-7 shadow-[0_14px_35px_rgba(0,0,0,0.18)] md:px-10 md:py-8">
          {/* Background Restaurant Image */}
          <img
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1600&q=80"
            alt="Candlelit luxury dining hall"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e16]/90 via-[#0d121d]/85 to-[#0a0e16]/75" />

          {/* Content Row */}
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-5">
              {/* Cloche Icon */}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#d6a64c]/40 bg-[#151c2b]/70 text-[#d6a64c]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-8 w-8"
                  aria-hidden="true"
                >
                  <path d="M12 5v2M10 5h4" />
                  <path d="M4 16a8 8 0 0 1 16 0" />
                  <path d="M3 18h18" />
                </svg>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-medium text-white md:text-3xl">
                  Ready to Experience Our Dining?
                </h2>
                <p className="mt-1 text-sm text-white/75">
                  Book your table now and enjoy an unforgettable culinary
                  journey.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onReserveClick}
              className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-7 py-3 text-sm font-medium text-white shadow-lg transition-all duration-300 hover:brightness-110"
            >
              Book a Table
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Gold Wave Lines Transitioning to Footer */}
      <svg
        viewBox="0 0 1440 70"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-12 w-full"
      >
        <path
          d="M0 55 C 360 5, 1080 5, 1440 55"
          stroke="#d6a64c"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
      </svg>
    </section>
  );
};
