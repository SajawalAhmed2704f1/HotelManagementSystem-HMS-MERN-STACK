const facilities = [
  {
    icon: "🛏️",
    title: "Luxurious Rooms",
    description: "Elegant and spacious rooms & suites.",
  },
  {
    icon: "🍽️",
    title: "Fine Dining",
    description: "Delicious cuisine at our restaurant.",
  },
  {
    icon: "🏊",
    title: "Swimming Pool",
    description: "Relax by our premium pool.",
  },
  {
    icon: "🏋️",
    title: "Fitness Center",
    description: "Stay fit with modern equipment.",
  },
  {
    icon: "🧘",
    title: "Spa & Wellness",
    description: "Rejuvenate your mind and body.",
  },
  {
    icon: "📶",
    title: "Free Wi-Fi",
    description: "Stay connected anytime.",
  },
  {
    icon: "🅿️",
    title: "Free Parking",
    description: "Secure parking for our guests.",
  },
  {
    icon: "🛎️",
    title: "24/7 Concierge",
    description: "Always here to assist you.",
  },
];
export const Facilities = () => {
  return (
    <>
    <section id="facilities" className="overflow-hidden bg-[#faf7f2] px-5 py-20 md:px-10 lg:px-16">

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-14 text-center">

          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-0.5 w-10 bg-[#b88635]" />

            <span className="text-xs font-semibold tracking-[4px] text-[#a87516]">
              HOTEL FACILITIES
            </span>

            <span className="h-0.5 w-10 bg-[#b88635]" />
          </div>

          <h2 className="font-serif text-4xl font-medium text-[#171717] sm:text-5xl md:text-6xl lg:text-7xl">
            World-Class <span className="text-[#b88635]">Amenities</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77727f] md:text-lg">
            Luxury Star believes that every stay is the foundation of a memorable journey, of feeling comfort, connection, and a place to truly belong.
          </p>

        </div>
        
        {/* Main Content */}
        <div className="grid items-stretch gap-8 lg:grid-cols-[1.2fr_0.8fr]">

          {/* Facilities Cards */}
          <div className="flex flex-col justify-between gap-8">

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">

              {facilities.map((facility, index) => (
                <div
                  key={index}
                  className="group rounded-2xl border border-[#b88635]/10 bg-white/80 px-3 py-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#b88635]/40 hover:shadow-xl md:rounded-3xl md:px-4"
                >

                  {/* Icon */}
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#f4eadb] text-2xl transition-transform duration-300 group-hover:scale-110 md:h-20 md:w-20 md:text-3xl">
                    {facility.icon}
                  </div>

                  {/* Title */}
                  <h3 className="mb-3 font-serif text-sm font-semibold text-[#18213b] md:text-lg">
                    {facility.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs leading-6 text-[#77727f] md:text-sm">
                    {facility.description}
                  </p>

                </div>
              ))}

            </div>

            {/* Explore Button */}
            <a
              href="/facilities"
              className="group flex w-full items-center justify-between rounded-full border border-[#b88635] bg-[#171717] px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-[#b88635] sm:w-fit sm:gap-8"
            >
              Explore All Facilities

              <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </a>

          </div>

          {/* Hotel Image */}
          <div className="group min-h-[350px] overflow-hidden rounded-3xl lg:min-h-[520px]">

            <img
              src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85"
              alt="Luxury hotel swimming pool and resort"
              className="h-full min-h-[350px] w-full object-cover transition-transform duration-700 group-hover:scale-105 lg:min-h-[520px]"
            />

          </div>

        </div>

      </div>

    </section>
    </>
  )
}
