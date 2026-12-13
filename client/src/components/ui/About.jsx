import p1 from "../../assets/images/p1.jpg";
import p2 from "../../assets/images/p2.jpg";
import p3 from "../../assets/images/p3.jpeg";

const highlights = [
  {
    title: "Quality And Comfort First",
    description:
      "We are committed to providing a sanctuary where guests can relax, recharge, and immerse themselves in the local culture while enjoying world-class amenities and personalized service.",
  },
  {
    title: "Tailored Hospitality",
    description:
      "From seamless private check-ins to 24/7 concierge assistance, every detail of your itinerary is thoughtfully curated around your personal preferences.",
  },
  {
    title: "Timeless Architectural Elegance",
    description:
      "Each suite and lounge blends warm luxury finishes, serene lighting, and contemporary comfort to create an unforgettable atmosphere.",
  },
  {
    title: "Signature Culinary Artistry",
    description:
      "Our master chefs craft local delicacies and international favorites using the finest seasonal ingredients for every dining occasion.",
  },
];

export const About = () => {
  return (
    <section
      id="about"
      className="overflow-hidden bg-white px-5 py-20 text-center md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-0.5 w-10 bg-[#b88635]" />
            <span className="text-xs font-semibold uppercase tracking-[4px] text-[#a87516]">
              About
            </span>
            <span className="h-0.5 w-10 bg-[#b88635]" />
          </div>

          <h2 className="font-serif text-4xl font-medium text-[#171717] sm:text-5xl md:text-6xl lg:text-7xl">
            What Makes <span className="text-[#b88635]">Luxury Star</span>{" "}
            Unique
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77727f] md:text-lg">
            Luxury Star believes that every stay is the foundation of a
            memorable journey, of feeling comfort, connection, and a place to
            truly belong.
          </p>
        </div>

        <div className="grid items-center gap-12 text-left lg:grid-cols-2">
          <div className="space-y-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#b88635]/10 bg-[#faf7f2]/60 px-7 py-5 transition-all duration-300 hover:border-[#b88635]/40 hover:bg-[#faf7f2]"
              >
                <h3 className="mb-2.5 font-serif text-2xl font-semibold text-[#171717] md:text-3xl">
                  {item.title}
                </h3>
                <p className="text-sm leading-7 text-[#77727f] md:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="relative mx-auto h-[420px] w-full max-w-md sm:h-[460px] lg:h-[540px] lg:max-w-none">
            <div className='relative ml-auto h-[380px] w-[86%] rounded-3xl border border-[#b88635]/20 bg-[url("./assets/images/hero-bg.png")] bg-cover bg-center shadow-xl sm:h-[420px] sm:w-[80%] lg:h-[480px] lg:w-[75%]'>
              <div className="absolute -top-5 right-4 rounded-xl bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-lg sm:right-6 sm:px-6 sm:py-3 sm:text-base md:text-lg">
                ★ 4.8 Avg Rating
              </div>

              <div className='absolute bottom-24 -left-8 h-36 w-48 rounded-2xl border-8 border-white bg-[url("./assets/images/hero-bg.png")] bg-cover bg-center shadow-lg sm:bottom-28 sm:-left-16 sm:h-48 sm:w-72' />

              <div className="absolute bottom-5 -left-6 flex items-center rounded-full border border-[#d6a64c]/45 bg-[#faf7f2]/95 px-3 py-2 shadow-lg backdrop-blur-md sm:bottom-6 sm:-left-16 sm:px-4 sm:py-2.5">
                <div className="flex -space-x-3">
                  <img
                    src={p1}
                    className="h-8 w-8 rounded-full border-2 border-[#d6a64c] object-cover sm:h-10 sm:w-10"
                    alt="Guest"
                  />
                  <img
                    src={p2}
                    className="h-8 w-8 rounded-full border-2 border-[#d6a64c] object-cover sm:h-10 sm:w-10"
                    alt="Guest"
                  />
                  <img
                    src={p3}
                    className="h-8 w-8 rounded-full border-2 border-[#d6a64c] object-cover sm:h-10 sm:w-10"
                    alt="Guest"
                  />
                </div>
                <p className="ms-2.5 text-xs font-semibold text-[#171717] sm:ms-3 sm:text-sm">
                  140K+ Bookings
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
