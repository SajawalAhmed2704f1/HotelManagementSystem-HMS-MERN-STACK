import { useState } from "react";

const reviews = [
  {
    id: 1,
    name: "Ahmed Khan",
    location: "Lahore, Pakistan",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    review:
      "An absolutely wonderful stay! The rooms were luxurious, the staff was incredibly helpful, and the dining experience was exceptional.",
  },
  {
    id: 2,
    name: "Sara Malik",
    location: "Karachi, Pakistan",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    rating: 4,
    review:
      "LuxuryStay exceeded all expectations. The service, ambiance and comfort were top-notch. Highly recommended!",
    verified: true,
  },
  {
    id: 3,
    name: "Usman Raza",
    location: "Islamabad, Pakistan",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    verified: true,
    review:
      "A perfect place for relaxation. The pool, restaurant and room quality were excellent. Will definitely visit again.",
  },
];

const stats = [
  {
    icon: "♙",
    value: "10K+",
    label: "Happy Guests",
  },
  {
    icon: "▦",
    value: "5+",
    label: "Hotel Locations",
  },
  {
    icon: "★",
    value: "4.8/5",
    label: "Guest Rating",
  },
  {
    icon: "♧",
    value: "24/7",
    label: "Support",
  },
];

export const GuestReviews = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const previousReview = () => {
    setActiveIndex(
      (prev) => (prev - 1 + reviews.length) % reviews.length
    );
  };

  // Show 3 reviews, rotating the starting index
  const visibleReviews = [
    reviews[activeIndex],
    reviews[(activeIndex + 1) % reviews.length],
    reviews[(activeIndex + 2) % reviews.length],
  ];
  

  return (
    <>
        <section className="relative overflow-hidden bg-[#faf7f2] px-5 py-20 md:px-10 lg:px-16">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#ead8bd]/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14 text-center">

          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-0.5 w-10 bg-[#b88635]" />

            <span className="text-xs font-semibold tracking-[4px] text-[#a87516]">
               GUEST REVIEWS
            </span>

            <span className="h-0.5 w-10 bg-[#b88635]" />
          </div>

          <h2 className="font-serif text-4xl font-medium text-[#171717] sm:text-5xl md:text-6xl lg:text-7xl">
            What Our Guests <span className="text-[#b88635]">Say</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77727f] md:text-lg">
            Real experiences from our valued guests who made
            their stay memorable with us.
          </p>

        </div>
        
        {/* Reviews */}
        <div className="relative">

          {/* Previous Button */}
          <button
            onClick={previousReview}
            aria-label="Previous reviews"
            className="absolute -left-3 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white text-3xl text-[#171717] shadow-lg transition hover:bg-[#b88635] hover:text-white lg:flex"
          >
            ‹
          </button>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

            {visibleReviews.map((review, index) => (
              <div
                key={review.id}
                className={`relative rounded-[30px] border bg-white/90 p-7 shadow-[0_15px_40px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 ${
                  index === 1
                    ? "border-2 border-[#b88635]"
                    : "border-white"
                }`}
              >

                {/* Verified Badge */}
                {review.verified && (
                  <div className="absolute -top-4 right-6 rounded-full bg-[#b88635] px-4 py-2 text-xs font-semibold text-white shadow-md">
                    ✓ Verified Guest
                  </div>
                )}

                {/* Quote Icon */}
                <div className="mb-4 font-serif text-6xl leading-none text-[#ead8bd]">
                  “
                </div>

                {/* Review Text */}
                <p className="min-h-30 text-base leading-7 text-[#55515f]">
                  {review.review}
                </p>

                {/* Rating */}
                <div className="my-5 flex gap-1 text-2xl text-[#c28a19]">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>

                {/* Guest Info */}
                <div className="flex items-center gap-4">

                  <img
                    src={review.image}
                    alt={review.name}
                    className="h-16 w-16 rounded-full object-cover ring-2 ring-[#f4eadb]"
                  />

                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#171717]">
                      {review.name}
                    </h3>

                    <p className="mt-1 text-sm text-[#77727f]">
                      {review.location}
                    </p>
                  </div>

                </div>

              </div>
            ))}

          </div>

          {/* Next Button */}
          <button
            onClick={nextReview}
            aria-label="Next reviews"
            className="absolute -right-3 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white text-3xl text-[#171717] shadow-lg transition hover:bg-[#b88635] hover:text-white lg:flex"
          >
            ›
          </button>

        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex justify-center gap-3">
          {reviews.map((review, index) => (
            <button
              key={review.id}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show review ${index + 1}`}
              className={`h-3 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 bg-[#b88635]"
                  : "w-3 bg-[#e5d3b9] hover:bg-[#b88635]"
              }`}
            />
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-12 grid grid-cols-2 gap-4 rounded-[30px] border border-white bg-[#f5e8d4]/70 px-5 py-8 shadow-sm md:grid-cols-4 md:px-8">

          {stats.map((stat, index) => (
            <div
              key={index}
              className={`flex items-center justify-center gap-4 ${
                index !== 0
                  ? "md:border-l md:border-[#b88635]/40"
                  : ""
              }`}
            >

              <span className="text-3xl text-[#b88635] md:text-4xl">
                {stat.icon}
              </span>

              <div>
                <h3 className="font-serif text-2xl font-bold text-[#171717] md:text-3xl">
                  {stat.value}
                </h3>

                <p className="text-xs text-[#77727f] md:text-sm">
                  {stat.label}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
    </>
  )
}
