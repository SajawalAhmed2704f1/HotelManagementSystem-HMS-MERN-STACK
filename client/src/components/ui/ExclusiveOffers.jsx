const exclusiveOffers = [
  {
    id: "summer-getaway",
    discount: "25%",
    title: "Summer Getaway",
    description: "Enjoy 25% off on all room categories this summer.",
    validUntil: "Aug 31, 2025",
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=85",
    alt: "Luxury suite bedroom for summer getaway",
  },
  {
    id: "romantic-escape",
    discount: "30%",
    title: "Romantic Escape",
    description: "Special 30% discount for couples.",
    validUntil: "Sep 30, 2025",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=85",
    alt: "Candlelit romantic dinner setting with roses and wine",
  },
  {
    id: "weekend-retreat",
    discount: "40%",
    title: "Weekend Retreat",
    description: "Get 40% off for weekend stays.",
    validUntil: "Sep 30, 2025",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=85",
    alt: "Luxury resort swimming pool and palm trees",
  },
  {
    id: "family-fun",
    discount: "20%",
    title: "Family Fun Package",
    description: "20% off for family bookings.",
    validUntil: "Dec 31, 2025",
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=85",
    alt: "Family enjoying luxury resort poolside",
  },
  {
    id: "relax-rejuvenate",
    discount: "35%",
    title: "Relax & Rejuvenate",
    description: "Get 35% off on spa services.",
    validUntil: "Aug 31, 2025",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=85",
    alt: "Luxury spa massage and wellness treatment",
  },
  {
    id: "dining-delight",
    discount: "15%",
    title: "Dining Delight",
    description: "15% off on dining at our premium restaurant.",
    validUntil: "Dec 31, 2025",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85",
    alt: "Fine dining tables at luxury restaurant",
  },
];

export const ExclusiveOffers = ({ onBookOffer }) => {
  return (
    <section
      id="exclusive-offers"
      className="relative overflow-hidden bg-[#faf7f2] px-5 pb-14 pt-12 md:px-10 lg:px-16"
    >
      {/* Subtle Decorative Botanical Leaf - Left */}
      <svg
        viewBox="0 0 180 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-4 h-72 w-40 opacity-15"
      >
        <path
          d="M20 300 C 40 200, 75 110, 140 30"
          stroke="#c99a46"
          strokeWidth="2"
        />
        <ellipse
          cx="58"
          cy="150"
          rx="40"
          ry="18"
          transform="rotate(-30 58 150)"
          fill="#d6a64c"
        />
        <ellipse
          cx="95"
          cy="100"
          rx="36"
          ry="16"
          transform="rotate(-40 95 100)"
          fill="#d6a64c"
        />
        <ellipse
          cx="45"
          cy="215"
          rx="42"
          ry="18"
          transform="rotate(-20 45 215)"
          fill="#d6a64c"
        />
      </svg>

      {/* Subtle Decorative Botanical Leaf - Right */}
      <svg
        viewBox="0 0 180 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-4 h-72 w-40 -scale-x-100 opacity-15"
      >
        <path
          d="M20 300 C 40 200, 75 110, 140 30"
          stroke="#c99a46"
          strokeWidth="2"
        />
        <ellipse
          cx="58"
          cy="150"
          rx="40"
          ry="18"
          transform="rotate(-30 58 150)"
          fill="#d6a64c"
        />
        <ellipse
          cx="95"
          cy="100"
          rx="36"
          ry="16"
          transform="rotate(-40 95 100)"
          fill="#d6a64c"
        />
        <ellipse
          cx="45"
          cy="215"
          rx="42"
          ry="18"
          transform="rotate(-20 45 215)"
          fill="#d6a64c"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Centered Heading with Eyebrow */}
        <div className="mb-14 text-center">
          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-0.5 w-10 bg-[#b88635]" />
            <span className="text-xs font-semibold uppercase tracking-[4px] text-[#a87516]">
              SPECIAL DEALS
            </span>
            <span className="h-0.5 w-10 bg-[#b88635]" />
          </div>

          <h2 className="font-serif text-4xl font-medium text-[#171717] sm:text-5xl md:text-6xl">
            Our{" "}
            <span className="text-[#b88635]">
              Exclusive <span className="italic">Offers</span>
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77727f] md:text-lg">
            Limited time deals for an extraordinary experience.
          </p>
        </div>

        {/* 6-Card Offers Grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {exclusiveOffers.map((offer) => (
            <article
              key={offer.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#b88635]/15 bg-white p-3.5 shadow-[0_10px_35px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:border-[#b88635]/50 hover:shadow-xl"
            >
              {/* Offer Image with Discount Badge */}
              <div className="relative h-52 w-full overflow-hidden rounded-xl">
                <img
                  src={offer.image}
                  alt={offer.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Circular Gold Discount Badge */}
                <div className="absolute right-3 top-3 flex h-16 w-16 flex-col items-center justify-center rounded-full border border-white/40 bg-gradient-to-br from-[#c99a46] to-[#9b6c1d] text-white shadow-lg">
                  <span className="font-serif text-lg font-bold leading-none">
                    {offer.discount}
                  </span>
                  <span className="mt-0.5 text-[10px] font-semibold tracking-wider">
                    OFF
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col px-2 pt-4">
                <h3 className="font-serif text-xl font-semibold text-[#171717]">
                  {offer.title}
                </h3>

                <p className="mt-1.5 text-sm leading-6 text-[#6e6974]">
                  {offer.description}
                </p>

                {/* Card Footer */}
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#f0e5d3] pt-4">
                  <div className="flex items-center gap-2 text-xs text-[#6e6974]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 shrink-0 text-[#b88635]"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="16" rx="2" />
                      <path d="M16 3v4M8 3v4M3 10h18" />
                    </svg>
                    <span>
                      Valid Until:{" "}
                      <strong className="font-semibold text-[#171717]">
                        {offer.validUntil}
                      </strong>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookOffer?.(offer)}
                    className="group/btn inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-4 py-2 text-xs font-medium text-white shadow-sm transition-all duration-300 hover:brightness-110"
                  >
                    Book Now
                    <span className="transition-transform duration-300 group-hover/btn:translate-x-1">
                      →
                    </span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
