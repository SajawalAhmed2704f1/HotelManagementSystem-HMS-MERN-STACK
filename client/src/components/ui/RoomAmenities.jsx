const suiteFeatures = [
  {
    id: "climate",
    title: "Smart Climate & Lighting",
    description:
      "Touch-panel dimming scenes and silent climate control tuned to your comfort.",
  },
  {
    id: "spa-bath",
    title: "Marble Spa Bathrooms",
    description:
      "Deep soaking tubs, rainfall showers, and organic botanical bath essentials.",
  },
  {
    id: "wifi",
    title: "High-Speed Fiber Wi-Fi",
    description:
      "Dedicated gigabit connectivity and ergonomic workspace for business travelers.",
  },
  {
    id: "dining",
    title: "24/7 In-Suite Dining",
    description:
      "Private dining service delivering chef-crafted courses straight to your suite.",
  },
];

const AmenityIcon = ({ id }) => {
  const icons = {
    climate: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </>
    ),
    "spa-bath": (
      <>
        <path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3Z" />
        <path d="M6 12V6a2 2 0 0 1 4 0v1M7 20l-1 2M17 20l1 2" />
      </>
    ),
    wifi: (
      <>
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" />
      </>
    ),
    dining: (
      <>
        <path d="M12 5v2M10 5h4" />
        <path d="M4 16a8 8 0 0 1 16 0" />
        <path d="M3 18h18" />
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
      className="h-7 w-7 text-[#b88635]"
      aria-hidden="true"
    >
      {icons[id]}
    </svg>
  );
};

export const RoomAmenities = ({ onReserveClick }) => {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left: Showcase Image */}
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border border-[#b88635]/35 sm:-left-5 sm:-top-5" />
            <div className="relative h-80 overflow-hidden rounded-3xl shadow-xl sm:h-[440px]">
              <img
                src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85"
                alt="Luxury suite bedroom and lounge"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080d16]/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-[#d6a64c]/40 bg-[#080d16]/75 px-5 py-4 text-white backdrop-blur-md">
                <span className="text-[11px] font-semibold uppercase tracking-[3px] text-[#e5b45b]">
                  SIGNATURE SUITE STANDARD
                </span>
                <p className="mt-1 font-serif text-lg font-medium md:text-xl">
                  Thoughtful Luxury in Every Detail
                </p>
              </div>
            </div>
          </div>

          {/* Right: Heading + 4 In-Room Comforts */}
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-0.5 w-10 bg-[#b88635]" />
              <span className="text-xs font-semibold uppercase tracking-[4px] text-[#a87516]">
                IN-SUITE COMFORTS
              </span>
              <span className="h-0.5 w-10 bg-[#b88635]" />
            </div>

            <h2 className="font-serif text-3xl font-medium leading-tight text-[#171717] sm:text-4xl md:text-5xl">
              Crafted for{" "}
              <span className="text-[#b88635]">Restful Stays</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#77727f] md:text-base">
              Every room and suite at Luxury Star Hotel combines soothing
              textures, intuitive technology, and attentive personal service.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {suiteFeatures.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#b88635]/15 bg-[#faf7f2]/80 p-5 transition-all duration-300 hover:border-[#b88635]/45 hover:bg-[#faf7f2]"
                >
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#f5e8d4]">
                    <AmenityIcon id={item.id} />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-6 text-[#77727f] sm:text-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onReserveClick}
              className="group mt-8 inline-flex items-center gap-4 rounded-full bg-[#171717] px-7 py-3.5 text-sm font-medium text-white shadow-md transition-all duration-300 hover:bg-[#b88635]"
            >
              Request Custom Stay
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
