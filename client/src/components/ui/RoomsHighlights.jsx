const roomHighlights = [
  {
    id: "bedding",
    line1: "Plush King",
    line2: "& Twin Beds",
  },
  {
    id: "butler",
    line1: "24/7 Butler",
    line2: "Concierge",
  },
  {
    id: "views",
    line1: "Panoramic",
    line2: "City & Sea Views",
  },
  {
    id: "breakfast",
    line1: "Complimentary",
    line2: "Breakfast",
  },
];

const HighlightIcon = ({ id }) => {
  const icons = {
    bedding: (
      <>
        <path d="M3 7v11M21 18v-7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v7M3 14h18" />
        <path d="M7 10V8a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2" />
      </>
    ),
    butler: (
      <>
        <path d="M12 5v2M10 5h4" />
        <path d="M4 16a8 8 0 0 1 16 0" />
        <path d="M3 18h18" />
      </>
    ),
    views: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M12 4v16M3 12h18" />
      </>
    ),
    breakfast: (
      <>
        <path d="M5 8h11v5.5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 13.5V8Z" />
        <path d="M16 10h1.5a2 2 0 0 1 0 4H16M4 20h14" />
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
      className="h-9 w-9 shrink-0 text-[#b88635]"
      aria-hidden="true"
    >
      {icons[id]}
    </svg>
  );
};

export const RoomsHighlights = () => {
  return (
    <section className="relative z-20 -mt-12 px-5 md:-mt-16 md:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl rounded-2xl border border-[#e7d6ba] bg-[#faf3e8]/95 px-4 py-5 shadow-[0_14px_40px_rgba(24,18,10,0.08)] backdrop-blur-sm md:px-8">
        <div className="grid grid-cols-1 divide-y divide-[#e4d2b4] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {roomHighlights.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-center gap-4 px-4 py-3 sm:py-4 lg:py-2"
            >
              <HighlightIcon id={item.id} />
              <h3 className="font-serif text-sm font-medium leading-snug text-[#171717] md:text-base">
                <span className="block">{item.line1}</span>
                {item.line2 && <span className="block">{item.line2}</span>}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
