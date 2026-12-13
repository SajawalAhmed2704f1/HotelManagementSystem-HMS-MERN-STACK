import { useState } from "react";

const benefits = [
  {
    icon: "🎁",
    title: "Exclusive",
    subtitle: "Offers",
  },
  {
    icon: "％",
    title: "Special",
    subtitle: "Discounts",
  },
  {
    icon: "♧",
    title: "Latest",
    subtitle: "Updates",
  },
];

export const NewsletterCTA = () => {
    const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    setMessage("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <>
        <section id="newsletter" className="bg-white px-5 py-16 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Newsletter Banner */}
        <div className="relative overflow-hidden rounded-[35px] border border-[#c99a46] bg-[#172039] px-6 py-16 text-center shadow-xl md:px-12 lg:py-20">

          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1800&q=85"
            alt="Luxury hotel resort"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-[#080d16]/80" />

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-4xl">

            {/* Mail Icon */}
            <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#c99a46] bg-[#172039]/70 text-3xl text-[#e5b45b]">
              ✉
            </div>

            {/* Heading */}
            <h2 className="font-serif text-3xl font-medium leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Subscribe to Our{" "}
              <span className="text-[#e5b45b]">
                Newsletter
              </span>
            </h2>

            {/* Description */}
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/75 md:text-lg">
              Get exclusive offers, special deals and the latest
              updates from LuxuryStay directly in your inbox.
            </p>

            {/* Email Form */}
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-10 flex max-w-3xl flex-col gap-3 rounded-3xl bg-white p-2 sm:flex-row sm:items-center sm:rounded-full"
            >

              {/* Email Icon */}
              <span className="hidden pl-5 text-2xl text-[#8b5e20] sm:block">
                ✉
              </span>

              {/* Input */}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="min-w-0 flex-1 rounded-full px-5 py-4 text-sm text-[#171717] outline-none placeholder:text-[#8b8b94] sm:px-3"
              />

              {/* Submit Button */}
              <button
                type="submit"
                className="group flex items-center justify-center gap-4 rounded-full bg-[#b88635] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#95671f] sm:min-w-[210px]"
              >
                Subscribe
                <span className="text-xl transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>

            </form>

            {/* Form Message */}
            {message && (
              <p className="mt-4 text-sm text-[#f3d28e]">
                {message}
              </p>
            )}

            {/* Divider */}
            <div className="my-10 h-px w-full bg-white/20" />

            {/* Benefits */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-0">

              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-center gap-4 ${
                    index !== 0
                      ? "sm:border-l sm:border-[#c99a46]/60"
                      : ""
                  }`}
                >

                  <span className="text-3xl text-[#e5b45b]">
                    {benefit.icon}
                  </span>

                  <div className="text-left">
                    <p className="text-sm font-medium text-white">
                      {benefit.title}
                    </p>

                    <p className="text-sm text-white/75">
                      {benefit.subtitle}
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </div>
        </div>
      </div>
    </section>
    </>
  )
}
