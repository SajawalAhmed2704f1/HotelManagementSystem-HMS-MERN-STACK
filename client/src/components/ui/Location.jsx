import hotelKarachi from "../../assets/images/hotelKarachi.jpg";
import hotelSingapore from "../../assets/images/hotelSingapor.jpg";
import hotelUAE from "../../assets/images/hotelUAE.jpg";
import hotelIstanbul from "../../assets/images/hotelIstanbul.webp";

const locations = [
  { city: "Karachi", count: "6 Hotels", image: hotelKarachi },
  { city: "Singapor", count: "4 Hotels", image: hotelSingapore },
  { city: "UAE (Dubai)", count: "3 Hotels", image: hotelUAE },
  { city: "Istanbul", count: "2 Hotels", image: hotelIstanbul },
];

export const Location = () => {
  return (
    <section
      id="locations"
      className="bg-[#faf7f2] px-5 py-20 text-center md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-0.5 w-10 bg-[#b88635]" />
            <span className="text-xs font-semibold uppercase tracking-[4px] text-[#a87516]">
              Hotels Location
            </span>
            <span className="h-0.5 w-10 bg-[#b88635]" />
          </div>

          <h2 className="font-serif text-4xl font-medium text-[#171717] sm:text-5xl md:text-6xl lg:text-7xl">
            A World Of <span className="text-[#b88635]">Welcomes</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77727f] md:text-lg">
            Explore our handpicked selection of hotels, each chosen for its
            exceptional service, prime locations, and commitment to excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {locations.map((item) => (
            <div
            key= {item.city}
              style={{ backgroundImage: `url(${item.image})` }}
              className='group flex h-96 items-end justify-center overflow-hidden rounded-3xl border border-[#b88635]/15  bg-cover bg-center shadow-[0_10px_35px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-[#b88635]/50 hover:shadow-xl'
            >
              <div className="flex h-32 w-full items-center justify-between bg-[#080d16]/55 px-7 text-left text-white backdrop-blur-[3px]">
                <div>
                  <h3 className="mb-1.5 font-serif text-2xl font-semibold md:text-3xl">
                    {item.city}
                  </h3>
                  <p className="flex items-center gap-1.5 text-sm font-light text-white/85">
                    {item.count}
                  </p>
                </div>

                <a
                  href="#locations"
                  aria-label={`Explore hotels in ${item.city}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-md transition-transform duration-300 group-hover:scale-110"
                >
                  <span className="text-lg transition-transform duration-300 group-hover:translate-x-0.5">
                    →
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
