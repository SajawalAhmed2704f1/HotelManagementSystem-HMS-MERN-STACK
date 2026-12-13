import { useState } from "react";

export const OfferBookingModal = ({ offer, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    checkIn: "",
    nights: "3 Nights",
    guests: "2 Guests",
  });
  const [submitted, setSubmitted] = useState(false);

  if (!offer) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Book ${offer.title}`}
    >
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#d6a64c]/40 bg-[#faf7f2] p-6 text-[#171717] shadow-2xl sm:p-7 md:p-9">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close booking modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#e3d2b4] text-sm text-[#171717] transition-colors hover:bg-[#b88635] hover:text-white"
        >
          ✕
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#b88635]/15 text-2xl text-[#b88635]">
              ✓
            </div>
            <h3 className="font-serif text-2xl font-semibold">
              Offer Booking Confirmed
            </h3>
            <p className="mt-2 text-sm text-[#6e6974]">
              Thank you, {formData.name || "Guest"}. Your{" "}
              <strong className="text-[#171717]">
                {offer.title} ({offer.discount} OFF)
              </strong>{" "}
              booking for {formData.nights} ({formData.guests}) has been
              received.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 rounded-full bg-[#b88635] px-7 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#95671f]"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 pr-8">
              <span className="inline-block rounded-full bg-[#b88635]/15 px-3 py-1 text-xs font-semibold tracking-wider text-[#a87516]">
                {offer.discount} OFF SPECIAL OFFER
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold md:text-3xl">
                {offer.title}
              </h3>
              <p className="mt-1 text-sm text-[#6e6974]">{offer.description}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    name="checkIn"
                    required
                    value={formData.checkIn}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Duration
                  </label>
                  <select
                    name="nights"
                    value={formData.nights}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  >
                    <option>2 Nights</option>
                    <option>3 Nights</option>
                    <option>5 Nights</option>
                    <option>7 Nights</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Guests
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  >
                    <option>1 Guest</option>
                    <option>2 Guests</option>
                    <option>4 Guests</option>
                    <option>6+ Guests</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] py-3 text-sm font-medium text-white shadow-md transition-all duration-300 hover:brightness-110"
              >
                Claim Offer &amp; Book →
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
