export const RoomsCTA = ({ onReserveClick }) => {
  return (
    <section className="relative overflow-hidden bg-[#faf7f2] px-5 py-16 md:px-10 lg:px-16">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl border border-[#d6a64c]/40 bg-[#080d16] px-6 py-8 shadow-[0_14px_35px_rgba(0,0,0,0.18)] md:px-12 md:py-10">
          {/* Background Luxury Suite Image */}
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80"
            alt="Luxury Star Hotel evening resort"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#080d16]/95 via-[#080d16]/85 to-[#080d16]/65" />

          {/* Content Row */}
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-5 sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#d6a64c]/40 bg-[#101729]/80 text-[#d6a64c]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-7 w-7"
                  aria-hidden="true"
                >
                  <path d="M3 7v11M21 18v-7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v7M3 14h18" />
                  <path d="M7 10V8a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2" />
                </svg>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-medium text-white md:text-3xl">
                  Ready for Your{" "}
                  <span className="text-[#d6a64c]">Signature Stay?</span>
                </h2>
                <p className="mt-1.5 text-sm text-white/75 md:text-base">
                  Reserve your preferred suite directly for best-rate guarantees
                  and complimentary late check-out.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onReserveClick}
              className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-7 py-3.5 text-sm font-medium text-white shadow-lg transition-all duration-300 hover:brightness-110"
            >
              Reserve Your Stay
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
