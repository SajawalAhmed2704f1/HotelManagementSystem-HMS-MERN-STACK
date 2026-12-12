const offerings = [
  {
    id: "fine-dining",
    title: "Fine Dining",
    description: "Indulge in gourmet dishes crafted by expert chefs.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85",
    alt: "Gourmet steak fine dining plate",
  },
  {
    id: "buffet",
    title: "Buffet Experience",
    description: "A lavish buffet with a wide selection of cuisines.",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=85",
    alt: "Luxury hotel buffet spread",
  },
  {
    id: "coffee",
    title: "Coffee Lounge",
    description: "Relax with premium coffee and beverages.",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85",
    alt: "Artisan latte coffee cup",
  },
  {
    id: "poolside",
    title: "Poolside Dining",
    description: "Enjoy meals by the poolside in a serene setting.",
    image:
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=85",
    alt: "Evening luxury resort poolside dining",
  },
];

const OfferingIcon = ({ id }) => {
  const icons = {
    "fine-dining": (
      <>
        <path d="M7 3v7a2.5 2.5 0 0 0 5 0V3M9.5 3v18" />
        <path d="M16.5 3v18M16.5 3c2.5 2 2.5 6 0 8" />
      </>
    ),
    buffet: (
      <>
        <path d="M12 5v2M10 5h4" />
        <path d="M4 16a8 8 0 0 1 16 0" />
        <path d="M3 18h18" />
      </>
    ),
    coffee: (
      <>
        <path d="M5 8h11v5.5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 13.5V8Z" />
        <path d="M16 10h1.5a2 2 0 0 1 0 4H16M4 20h14" />
      </>
    ),
    poolside: (
      <>
        <path d="M8 3h8l-1 6a3 3 0 0 1-6 0L8 3Z" />
        <path d="M12 12v8M8 20h8" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 text-[#b88635]"
      aria-hidden="true"
    >
      {icons[id]}
    </svg>
  );
};

export const DiningOfferings = () => {
  return (
    <section
      id="dining-offerings"
      className="relative overflow-hidden bg-[#faf7f2] px-5 py-20 md:px-10 lg:px-16"
    >
      {/* Subtle Decorative Botanical Silhouette - Left */}
      <svg
        viewBox="0 0 180 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-8 h-72 w-40 opacity-15"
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

      {/* Subtle Decorative Botanical Silhouette - Right */}
      <svg
        viewBox="0 0 180 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-8 h-72 w-40 -scale-x-100 opacity-15"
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
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <div className="mb-4 flex items-center justify-center gap-4">
            <span className="h-[1.5px] w-10 bg-[#b88635]" />
            <span className="text-xs font-semibold tracking-[4px] text-[#a87516]">
              OUR DINING
            </span>
            <span className="h-[1.5px] w-10 bg-[#b88635]" />
          </div>

          <h2 className="font-serif text-3xl font-medium text-[#171717] sm:text-4xl md:text-5xl">
            Our Dining{" "}
            <span className="text-[#b88635]">Offerings</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77727f] md:text-base">
            From fine dining to casual bites, enjoy a variety of culinary
            delights.
          </p>
        </div>

        {/* 4-Card Offerings Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offerings.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-[#efe3cf] bg-[#fbf6ee] shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:border-[#d6a64c]/60 hover:shadow-xl"
            >
              {/* Card Image */}
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Overlapping Circular Icon Badge */}
              <div className="relative z-10 mx-auto -mt-7 flex h-14 w-14 items-center justify-center rounded-full border border-[#efe1c8] bg-white shadow-md transition-transform duration-300 group-hover:scale-110">
                <OfferingIcon id={item.id} />
              </div>

              {/* Card Text */}
              <div className="px-6 pb-8 pt-4 text-center">
                <h3 className="font-serif text-xl font-semibold text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#77727f]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
