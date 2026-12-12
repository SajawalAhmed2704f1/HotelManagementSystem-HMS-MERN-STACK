export const StayLongerBanner = ({ onBookOffer }) => {
  const promoOffer = {
    id: "stay-longer",
    discount: "30%",
    title: "Stay Longer, Save More",
    description: "Book for 3 nights or more and get up to 30% off.",
  };

  return (
    <section className="bg-[#faf7f2] px-5 pb-16 pt-2 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl border border-[#c99a46]/40 bg-[#0b0f18] px-6 py-8 shadow-[0_14px_35px_rgba(0,0,0,0.16)] md:px-12 md:py-10">
          {/* Background Resort Twilight Pool Image */}
          <img
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=85"
            alt="Luxury resort pool and villas at twilight"
            className="absolute inset-0 h-full w-full object-cover object-right"
          />

          {/* Smooth Left-to-Right Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#090d16] via-[#0b101b]/90 to-[#090d16]/25" />

          {/* Content Row */}
          <div className="relative z-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            {/* Gold Price Tag Icon */}
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#d6a64c]/35 bg-[#121827]/70 text-[#d6a64c]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-10 w-10"
                aria-hidden="true"
              >
                <path d="M12.5 3H19a2 2 0 0 1 2 2v6.5a2 2 0 0 1-.59 1.41l-8.5 8.5a2 2 0 0 1-2.82 0l-6.5-6.5a2 2 0 0 1 0-2.82l8.5-8.5A2 2 0 0 1 12.5 3Z" />
                <circle cx="16.5" cy="7.5" r="1" fill="currentColor" />
                <path d="M9.5 14.5l4-4" />
                <circle cx="9.5" cy="10.5" r="0.8" fill="currentColor" />
                <circle cx="13.5" cy="14.5" r="0.8" fill="currentColor" />
              </svg>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-medium text-white sm:text-3xl md:text-4xl">
                Stay <span className="text-[#d6a64c]">Longer, Save More</span>
              </h2>
              <p className="mt-2 text-sm text-white/80 md:text-base">
                Book for 3 nights or more and get up to 30% off.
              </p>

              <button
                type="button"
                onClick={() => onBookOffer?.(promoOffer)}
                className="group mt-5 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-6 py-2.5 text-sm font-medium text-white shadow-lg transition-all duration-300 hover:brightness-110"
              >
                Book Now
                <span className="text-base transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
