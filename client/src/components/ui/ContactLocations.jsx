const branches = [
  {
    city: "Karachi Flagship",
    address: "Clifton Block 4, Marine Promenade, Karachi",
    phone: "+92 21 3580 4411",
    email: "karachi@luxurystar.com",
    hours: "24/7 Front Desk & Concierge",
  },
  {
    city: "Lahore Heritage",
    address: "Gulberg III Main Boulevard, Lahore",
    phone: "+92 42 3575 8820",
    email: "lahore@luxurystar.com",
    hours: "24/7 Front Desk & Concierge",
  },
  {
    city: "Islamabad Diplomatic",
    address: "F-6 Margalla Foothills Avenue, Islamabad",
    phone: "+92 51 2820 9100",
    email: "islamabad@luxurystar.com",
    hours: "24/7 Front Desk & Concierge",
  },
  {
    city: "Murree Alpine Resort",
    address: "Kashmir Point Pine Ridge, Murree",
    phone: "+92 51 3412 6640",
    email: "murree@luxurystar.com",
    hours: "24/7 Front Desk & Concierge",
  },
];

export const ContactLocations = () => {
  return (
    <section className="bg-[#faf7f2] px-5 py-20 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-0.5 w-10 bg-[#b88635]" />
            <span className="text-xs font-semibold uppercase tracking-[4px] text-[#a87516]">
              OUR PROPERTIES
            </span>
            <span className="h-0.5 w-10 bg-[#b88635]" />
          </div>

          <h2 className="font-serif text-4xl font-medium text-[#171717] sm:text-5xl md:text-6xl">
            Visit Our <span className="text-[#b88635]">Destinations</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77727f] md:text-lg">
            Reach any of our city sanctuaries or alpine resorts directly for
            tailored reservations and local hospitality assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {branches.map((branch) => (
            <article
              key={branch.city}
              className="flex flex-col justify-between rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#b88635]/50 hover:shadow-xl"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#a87516]">
                  LUXURY STAR HOTEL
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#171717]">
                  {branch.city}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#77727f]">
                  {branch.address}
                </p>
              </div>

              <div className="mt-6 space-y-2 border-t border-[#f0e5d3] pt-4 text-xs text-[#5c5763]">
                <p>
                  <strong className="text-[#171717]">Phone:</strong>{" "}
                  <a
                    href={`tel:${branch.phone.replace(/\s+/g, "")}`}
                    className="hover:text-[#b88635]"
                  >
                    {branch.phone}
                  </a>
                </p>
                <p>
                  <strong className="text-[#171717]">Email:</strong>{" "}
                  <a
                    href={`mailto:${branch.email}`}
                    className="break-all hover:text-[#b88635]"
                  >
                    {branch.email}
                  </a>
                </p>
                <p className="font-medium text-[#a87516]">{branch.hours}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
