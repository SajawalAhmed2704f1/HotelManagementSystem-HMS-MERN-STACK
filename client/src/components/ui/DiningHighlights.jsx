const highlights = [
  {
    id: "cuisine",
    line1: "World-Class",
    line2: "Cuisine",
  },
  {
    id: "service",
    line1: "24/7 Room",
    line2: "Service",
  },
  {
    id: "ambience",
    line1: "Elegant",
    line2: "Ambience",
  },
  {
    id: "coffee",
    line1: "Coffee Lounge",
    line2: null,
  },
];

const HighlightIcon = ({ id }) => {
  const icons = {
    cuisine: (
      <>
        <path d="M7 13a4 4 0 0 1-1.5-7.7A4.5 4.5 0 0 1 12 3a4.5 4.5 0 0 1 6.5 2.3A4 4 0 0 1 17 13v5H7v-5Z" />
        <path d="M7 18h10v2H7zM10 13v2M14 13v2" />
      </>
    ),
    service: (
      <>
        <path d="M12 5v2M10 5h4" />
        <path d="M4 16a8 8 0 0 1 16 0" />
        <path d="M3 18h18" />
        <path d="M8 12.5a4.5 4.5 0 0 1 4-2.5" />
      </>
    ),
    ambience: (
      <>
        <path d="M6 4h12l4 5-10 11L2 9l4-5Z" />
        <path d="M2 9h20M8 4l4 5 4-5M12 9v11" />
      </>
    ),
    coffee: (
      <>
        <path d="M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" />
        <path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2" />
        <path d="M3 20h14M9 3v2M12 3v2" />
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

export const DiningHighlights = () => {
  return (
    <section className="relative z-20 -mt-12 px-5 md:-mt-16 md:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl rounded-2xl border border-[#e7d6ba] bg-[#faf3e8]/95 px-4 py-5 shadow-[0_14px_40px_rgba(24,18,10,0.08)] backdrop-blur-sm md:px-8">
        <div className="grid grid-cols-1 divide-y divide-[#e4d2b4] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {highlights.map((item) => (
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
