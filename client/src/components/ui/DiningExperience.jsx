import { Link } from "react-router-dom";

const diningFeatures = [
  {
    icon: "chef",
    title: "World-Class Cuisine",
    description: "A variety of international and local dishes.",
  },
  {
    icon: "service",
    title: "24/7 Room Service",
    description: "Enjoy delicious meals anytime, in the comfort of your room.",
  },
  {
    icon: "dining",
    title: "Elegant Restaurant",
    description: "A fine dining experience in a luxurious setting.",
  },
  {
    icon: "coffee",
    title: "Coffee Lounge",
    description: "Relax with premium coffee and beverages.",
  },
];

const DiningIcon = ({ type }) => {
  const icons = {
    chef: (
      <>
        <path d="M12 3a4 4 0 0 0-4 4 4 4 0 0 0-4 4 4 4 0 0 0 2 3.5V19h12v-4.5a4 4 0 0 0 2-3.5 4 4 0 0 0-4-4 4 4 0 0 0-4-4Z" />
        <path d="M8 19v-5h8v5M9 14v-3m3 3v-3m3 3v-3" />
      </>
    ),
    service: (
      <>
        <path d="M4 17h16M6 17v3m12-3v3M12 4v3m-4 0h8" />
        <path d="M7 10h10a3 3 0 0 1 3 3v4H4v-4a3 3 0 0 1 3-3Z" />
      </>
    ),
    dining: (
      <>
        <path d="M7 3v7m-3-7v5a3 3 0 0 0 6 0V3M7 11v10" />
        <path d="M16 3v18m0-18c3 3 3 7 0 10" />
      </>
    ),
    coffee: (
      <>
        <path d="M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V8Z" />
        <path d="M17 10h2a2 2 0 0 1 0 4h-2M4 21h16" />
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
      className="h-9 w-9"
      aria-hidden="true"
    >
      {icons[type]}
    </svg>
  );
};
export const DiningExperience = () => {
  return (
    <>
    <section className="relative overflow-hidden bg-white px-5 py-20 md:px-10 lg:px-16">

      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#ead8bd]/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          <div className="relative z-10">

            <div className="mb-6 flex items-center gap-4">
              <span className="h-0.5 w-12 bg-[#b88635]" />

              <span className="text-xs font-semibold tracking-[4px] text-[#a87516]">
                DINING EXPERIENCE
              </span>

              <span className="h-0.5 w-12 bg-[#b88635]" />
            </div>

            <h2 className="max-w-xl font-serif text-4xl font-medium leading-tight text-[#171717] md:text-5xl lg:text-6xl">
              A Culinary Journey
              <br />
              Like{" "}
              <span className="text-[#b88635]">
                No Other
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-7 text-[#77727f] md:text-lg">
              Indulge in exquisite flavors at our premium
              restaurant, where every meal is a delightful
              experience.
            </p>

            <Link
              to="/dining"
              className="group mt-8 inline-flex items-center gap-8 rounded-full bg-[#b88635] px-8 py-4 text-sm font-medium text-white shadow-md transition-all duration-300 hover:bg-[#171717]"
            >
              Explore Dining

              <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>

          </div>

          <div className="relative">

            <div className="absolute -right-5 -top-5 h-full w-full rounded-[40%_10%_10%_10%] border border-[#b88635]/40" />

            <div className="relative h-87.5 overflow-hidden rounded-[40%_10%_10%_10%] md:h-120">

              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85"
                alt="Luxury hotel restaurant dining experience"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

            </div>

          </div>

        </div>

        <div className="relative z-10 mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {diningFeatures.map((feature, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-white bg-white/90 px-6 py-8 text-center shadow-[0_10px_35px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#f5e8d4] text-[#b88635] transition-transform duration-300 group-hover:scale-110">
                <DiningIcon type={feature.icon} />
              </div>

              <h3 className="mb-3 font-serif text-lg font-semibold text-[#171717]">
                {feature.title}
              </h3>

              <p className="text-sm leading-6 text-[#77727f]">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
    </>
  )
}
