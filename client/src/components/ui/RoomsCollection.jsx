import { useState } from "react";

const categories = [
  "All",
  "Deluxe Rooms",
  "Executive Suites",
  "Presidential",
  "Family Villas",
];

const roomsData = [
  {
    id: "deluxe-king",
    category: "Deluxe Rooms",
    title: "Deluxe King Room",
    price: "$240",
    period: "Night",
    size: "420 sq ft",
    guests: "2 Guests",
    bed: "1 King Bed",
    view: "City Skyline",
    tag: "Most Popular",
    description:
      "Warm ambient lighting, bespoke oak finishes, and a marble rainfall bath overlooking the skyline.",
    features: ["King Bed", "Rain Shower", "Breakfast Included"],
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "premier-twin",
    category: "Deluxe Rooms",
    title: "Premier Twin Room",
    price: "$265",
    period: "Night",
    size: "460 sq ft",
    guests: "2 Guests",
    bed: "2 Queen Beds",
    view: "Courtyard Garden",
    tag: "Garden View",
    description:
      "Spacious dual-bed sanctuary with a quiet garden balcony, reading lounge, and artisan coffee bar.",
    features: ["2 Queen Beds", "Private Balcony", "High-Speed Wi-Fi"],
    image:
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "executive-ocean-suite",
    category: "Executive Suites",
    title: "Executive Ocean Suite",
    price: "$420",
    period: "Night",
    size: "740 sq ft",
    guests: "3 Guests",
    bed: "1 King Bed",
    view: "Ocean Panorama",
    tag: "Club Access",
    description:
      "Separate living salon, private sunset terrace, and exclusive access to the Luxury Star Executive Lounge.",
    features: ["Living Salon", "Lounge Access", "Soaking Tub"],
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "grand-executive-suite",
    category: "Executive Suites",
    title: "Grand Heritage Suite",
    price: "$485",
    period: "Night",
    size: "820 sq ft",
    guests: "3 Guests",
    bed: "1 King Bed",
    view: "Harbor View",
    tag: "Butler Service",
    description:
      "Hand-crafted walnut interiors, private dining nook, and 24-hour dedicated butler service for effortless stays.",
    features: ["Dining Area", "24/7 Butler", "Airport Transfer"],
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "royal-presidential-suite",
    category: "Presidential",
    title: "Royal Presidential Suite",
    price: "$980",
    period: "Night",
    size: "1,650 sq ft",
    guests: "4 Guests",
    bed: "2 King Suites",
    view: "360° Rooftop",
    tag: "Signature Suite",
    description:
      "Top-floor penthouse featuring a grand formal dining room, private spa sauna, and wraparound terrace.",
    features: ["Private Terrace", "Spa Sauna", "Chauffeur Service"],
    image:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "garden-family-villa",
    category: "Family Villas",
    title: "Garden Pool Villa",
    price: "$690",
    period: "Night",
    size: "1,280 sq ft",
    guests: "5 Guests",
    bed: "1 King + 2 Twins",
    view: "Private Plunge Pool",
    tag: "Family Favorite",
    description:
      "Two-bedroom private villa opening directly onto a heated courtyard plunge pool and shaded cabana.",
    features: ["2 Bedrooms", "Private Pool", "Kids Welcome Kit"],
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
  },
];

export const RoomsCollection = ({ onBookRoom }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredRooms =
    selectedCategory === "All"
      ? roomsData
      : roomsData.filter((room) => room.category === selectedCategory);

  return (
    <section
      id="rooms-collection"
      className="relative overflow-hidden bg-[#faf7f2] px-5 py-20 md:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#ead8bd]/30 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-0.5 w-10 bg-[#b88635]" />
            <span className="text-xs font-semibold uppercase tracking-[4px] text-[#a87516]">
              ACCOMMODATIONS
            </span>
            <span className="h-0.5 w-10 bg-[#b88635]" />
          </div>

          <h2 className="font-serif text-4xl font-medium text-[#171717] sm:text-5xl md:text-6xl">
            Curated <span className="text-[#b88635]">Rooms &amp; Suites</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77727f] md:text-lg">
            Choose from serene deluxe rooms, club-level suites, and private
            villas tailored for both leisure escapes and executive travel.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-5 py-2.5 text-xs font-medium transition-all duration-300 sm:text-sm ${
                  active
                    ? "border-[#b88635] bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-md"
                    : "border-[#b88635]/25 bg-white text-[#5c5763] hover:border-[#b88635] hover:text-[#171717]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredRooms.map((room) => (
            <article
              key={room.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#b88635]/15 bg-white p-3.5 shadow-[0_10px_35px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:border-[#b88635]/50 hover:shadow-xl"
            >
              {/* Image + Badges */}
              <div className="relative h-56 w-full overflow-hidden rounded-2xl">
                <img
                  src={room.image}
                  alt={room.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080d16]/55 via-transparent to-transparent" />

                {/* Category Tag */}
                <span className="absolute left-3.5 top-3.5 rounded-full border border-[#d6a64c]/40 bg-[#080d16]/75 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-[#f3d28e] backdrop-blur-sm">
                  {room.tag}
                </span>

                {/* Nightly Rate Badge */}
                <div className="absolute bottom-3.5 right-3.5 rounded-xl bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-3.5 py-1.5 text-white shadow-lg">
                  <span className="font-serif text-lg font-semibold">
                    {room.price}
                  </span>
                  <span className="text-xs text-white/90"> / {room.period}</span>
                </div>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#a87516]">
                  <span>{room.size}</span>
                  <span className="h-1 w-1 rounded-full bg-[#b88635]/60" />
                  <span>{room.guests}</span>
                  <span className="h-1 w-1 rounded-full bg-[#b88635]/60" />
                  <span>{room.bed}</span>
                </div>

                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#171717]">
                  {room.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-[#77727f]">
                  {room.description}
                </p>

                {/* Feature Pills */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {room.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-full bg-[#faf7f2] px-3 py-1 text-xs font-medium text-[#5c5763] ring-1 ring-[#b88635]/15"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Footer Action */}
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#f0e5d3] pt-4">
                  <span className="text-xs text-[#77727f]">
                    View:{" "}
                    <strong className="font-semibold text-[#171717]">
                      {room.view}
                    </strong>
                  </span>

                  <button
                    type="button"
                    onClick={() => onBookRoom?.(room)}
                    className="group/btn inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:brightness-110"
                  >
                    Book Room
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
