import { useState } from "react";
import { useNavigate } from "react-router-dom";

const destinations = [
  "Karachi",
  "Singapore",
  "UAE (Dubai)",
  "Istanbul",
  "Lahore",
  "Islamabad",
];

export const Hero = () => {
  const navigate = useNavigate();
  const today = new Date().toISOString().split("T")[0];

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [destination, setDestination] = useState("");
  const [guests, setGuests] = useState("");
  const [error, setError] = useState("");

  const handleCheckAvailability = (e) => {
    e.preventDefault();

    if (checkIn && checkOut && checkOut < checkIn) {
      setError("Check-out date must be after check-in date.");
      return;
    }

    setError("");
    const params = new URLSearchParams();
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (destination) params.set("destination", destination);
    if (guests) params.set("guests", guests);

    const query = params.toString();
    navigate(query ? `/rooms?${query}` : "/rooms");
  };

  return (
    <section className='relative w-full overflow-hidden bg-[#080d16] bg-[url("./assets/images/hero-bg.png")] bg-cover bg-center px-5 pb-28 pt-40 text-center md:px-10 md:pb-36 md:pt-48'>
      {/* Dark Luxury Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080d16]/75 via-[#080d16]/65 to-[#080d16]/85" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <h1 className="mx-auto mb-6 max-w-5xl font-serif text-3xl font-medium leading-tight text-white sm:text-5xl md:text-6xl lg:leading-[1.15]">
          <span className="block font-serif text-4xl text-[#d6a64c] sm:text-7xl md:text-8xl lg:text-9xl">
            Experience Luxury
          </span>
          Beyond Expectations
        </h1>

        <p className="mx-auto mb-16 max-w-3xl text-base font-light leading-relaxed text-white/85 sm:text-xl md:mb-20 md:text-2xl">
          Discover exceptional comfort, premium hospitality, and unforgettable
          stays at Luxury Star Hotel
        </p>

        {/* Booking Search Bar */}
        <form
          onSubmit={handleCheckAvailability}
          className="relative mx-auto max-w-6xl rounded-2xl border border-[#d6a64c]/35 bg-[#0d1320]/65 px-6 py-5 text-left shadow-[0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-md md:px-10"
        >
          <p className="mb-3 font-serif text-lg font-medium tracking-wide text-[#e5b45b] md:absolute md:-top-9 md:left-3 md:mb-0 md:text-xl md:text-white">
            Find Your Stay
          </p>

          <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label
                htmlFor="hero-checkin"
                className="mb-1.5 inline-block text-xs font-medium tracking-wide text-white/80"
              >
                Check in
              </label>
              <input
                id="hero-checkin"
                type="date"
                min={today}
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  setError("");
                }}
                className="w-full rounded-lg border border-[#d6a64c]/30 bg-white px-3 py-2 text-sm text-[#171717] outline-none focus:border-[#d6a64c]"
              />
            </div>

            <div>
              <label
                htmlFor="hero-checkout"
                className="mb-1.5 inline-block text-xs font-medium tracking-wide text-white/80"
              >
                Check out
              </label>
              <input
                id="hero-checkout"
                type="date"
                min={checkIn || today}
                value={checkOut}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  setError("");
                }}
                className="w-full rounded-lg border border-[#d6a64c]/30 bg-white px-3 py-2 text-sm text-[#171717] outline-none focus:border-[#d6a64c]"
              />
            </div>

            <div>
              <label
                htmlFor="hero-destination"
                className="mb-1.5 inline-block text-xs font-medium tracking-wide text-white/80"
              >
                Destination
              </label>
              <select
                id="hero-destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full rounded-lg border border-[#d6a64c]/30 bg-white px-3 py-2 text-sm text-[#171717] outline-none focus:border-[#d6a64c]"
              >
                <option value="">All destinations</option>
                {destinations.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="hero-guests"
                className="mb-1.5 inline-block text-xs font-medium tracking-wide text-white/80"
              >
                Guests
              </label>
              <select
                id="hero-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full rounded-lg border border-[#d6a64c]/30 bg-white px-3 py-2 text-sm text-[#171717] outline-none focus:border-[#d6a64c]"
              >
                <option value="">Any guests</option>
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5+ Guests</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:brightness-110"
            >
              Check Availability
            </button>
          </div>

          {error && (
            <p className="mt-3 text-xs font-medium text-[#f3d28e]">{error}</p>
          )}
        </form>
      </div>
    </section>
  );
};
