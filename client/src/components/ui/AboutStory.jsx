import { Link } from "react-router-dom";

const milestones = [
  { value: "15+", label: "Years of Excellence" },
  { value: "15", label: "Signature Properties" },
  { value: "140K+", label: "Memorable Stays" },
  { value: "4.8★", label: "Guest Satisfaction" },
];

const pillars = [
  {
    eyebrow: "OUR MISSION",
    title: "Heartfelt Service, Every Moment",
    description:
      "We combine modern architectural calm with intuitive personal service, ensuring every arrival feels effortless and every stay feels restorative.",
  },
  {
    eyebrow: "OUR VISION",
    title: "Pakistan's Premier Luxury Sanctuary",
    description:
      "To set the benchmark for refined regional hospitality across Karachi, Lahore, Islamabad, and Murree through culinary mastery and timeless design.",
  },
  {
    eyebrow: "OUR PROMISE",
    title: "Crafted Around Your Comfort",
    description:
      "From bespoke bedding and organic wellness rituals to 24/7 concierge care, every detail is thoughtfully curated for leisure and business travelers.",
  },
];

export const AboutStory = () => {
  return (
    <section
      id="about-story"
      className="bg-[#faf7f2] px-5 py-20 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl space-y-16">
        {/* Heritage Split */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-0.5 w-10 bg-[#b88635]" />
              <span className="text-xs font-semibold uppercase tracking-[4px] text-[#a87516]">
                HERITAGE &amp; LEGACY
              </span>
            </div>

            <h2 className="font-serif text-3xl font-medium leading-tight text-[#171717] sm:text-4xl md:text-5xl">
              Where Warm Tradition Meets{" "}
              <span className="text-[#b88635]">Modern Luxury</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#77727f] md:text-base">
              Founded with a passion for authentic hospitality, Luxury Star
              Hotel has grown into a trusted collection of sanctuaries across
              Pakistan&apos;s most vibrant cities and serene mountain retreats.
            </p>
            <p className="mt-4 text-sm leading-7 text-[#77727f] md:text-base">
              Whether hosting diplomats, celebrating family milestones, or
              welcoming weekend explorers, our teams take pride in anticipating
              every need with quiet grace.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/rooms"
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-7 py-3.5 text-sm font-medium text-white shadow-md transition-all hover:brightness-110"
              >
                Explore Suites →
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-[#b88635] bg-white px-7 py-3.5 text-sm font-medium text-[#171717] transition-colors hover:bg-[#b88635] hover:text-white"
              >
                Contact Concierge
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {milestones.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-[#b88635]/15 bg-white p-7 text-center shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b88635]/45"
              >
                <p className="font-serif text-4xl font-semibold text-[#b88635] md:text-5xl">
                  {item.value}
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-wider text-[#5c5763] sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission / Vision / Promise Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-3xl border border-[#b88635]/15 bg-white p-7 shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#b88635]/50"
            >
              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a87516]">
                {pillar.eyebrow}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#171717]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#77727f]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
