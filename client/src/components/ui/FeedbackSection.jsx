import { useState } from "react";

const initialFeedbacks = [
  {
    id: 1,
    name: "Zoya Siddiqui",
    branch: "Karachi Flagship",
    category: "Rooms & Suites",
    rating: 5,
    date: "Dec 18, 2026",
    comment:
      "The Executive Ocean Suite felt like a calm sanctuary. Impeccable housekeeping and warm evening tea service.",
  },
  {
    id: 2,
    name: "Hamza Tariq",
    branch: "Lahore Heritage",
    category: "Dining Experience",
    rating: 5,
    date: "Dec 14, 2026",
    comment:
      "Our anniversary dinner was unforgettable. The culinary team customized a tasting menu with extraordinary care.",
  },
  {
    id: 3,
    name: "Mariam Naveed",
    branch: "Islamabad Diplomatic",
    category: "Staff & Concierge",
    rating: 4,
    date: "Dec 10, 2026",
    comment:
      "Seamless airport transfer and early check-in after a long flight. Truly thoughtful hospitality.",
  },
];

const metrics = [
  { value: "4.8 / 5", label: "Average Rating" },
  { value: "98%", label: "Guest Recommendation" },
  { value: "10K+", label: "Verified Reviews" },
  { value: "< 24h", label: "Manager Follow-Up" },
];

const branches = [
  "Karachi Flagship",
  "Lahore Heritage",
  "Islamabad Diplomatic",
  "Murree Alpine Resort",
];

const categories = [
  "Overall Stay",
  "Rooms & Suites",
  "Dining Experience",
  "Staff & Concierge",
  "Spa & Facilities",
];

export const FeedbackSection = () => {
  const [feedbacks, setFeedbacks] = useState(initialFeedbacks);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    branch: branches[0],
    category: categories[0],
    rating: 5,
    comment: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newEntry = {
      id: Date.now(),
      name: form.name.trim(),
      branch: form.branch,
      category: form.category,
      rating: form.rating,
      date: "Just now",
      comment: form.comment.trim(),
    };
    setFeedbacks((prev) => [newEntry, ...prev]);
    setSubmitted(true);
    setForm({
      name: "",
      email: "",
      branch: branches[0],
      category: categories[0],
      rating: 5,
      comment: "",
    });
  };

  return (
    <section
      id="feedback-form"
      className="bg-[#faf7f2] px-5 py-20 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl space-y-16">
        {/* Metrics Bar */}
        <div className="grid grid-cols-2 gap-4 rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-sm md:grid-cols-4 md:p-8">
          {metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`text-center ${
                idx !== 0 ? "md:border-l md:border-[#f0e5d3]" : ""
              }`}
            >
              <p className="font-serif text-3xl font-semibold text-[#b88635] md:text-4xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#77727f]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Form + Recent Feedback Grid */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Feedback Form */}
          <div className="rounded-3xl border border-[#b88635]/20 bg-white p-6 shadow-[0_10px_35px_rgba(0,0,0,0.05)] sm:p-8 lg:col-span-7">
            <div className="mb-6">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-0.5 w-8 bg-[#b88635]" />
                <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a87516]">
                  SHARE YOUR EXPERIENCE
                </span>
              </div>
              <h2 className="font-serif text-3xl font-medium text-[#171717] sm:text-4xl">
                Rate Your <span className="text-[#b88635]">Stay</span>
              </h2>
            </div>

            {submitted && (
              <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-800">
                <span>
                  Thank you! Your feedback has been posted and shared with our
                  hospitality leadership.
                </span>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="shrink-0 text-xs font-semibold underline"
                >
                  Dismiss
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Interactive Star Rating */}
              <div>
                <label className="mb-2 block text-xs font-medium text-[#5c5763]">
                  Overall Experience Rating
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, rating: star }))}
                      aria-label={`Rate ${star} stars`}
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border text-xl transition-all ${
                        star <= form.rating
                          ? "border-[#b88635] bg-[#faf7f2] text-[#d6a64c] shadow-sm"
                          : "border-[#e2d2b7] bg-white text-stone-300 hover:text-[#d6a64c]"
                      }`}
                    >
                      ★
                    </button>
                  ))}
                  <span className="ml-2 text-xs font-semibold text-[#a87516]">
                    {form.rating} / 5 Stars
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#e2d2b7] bg-[#faf7f2]/60 px-4 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#e2d2b7] bg-[#faf7f2]/60 px-4 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Hotel Branch
                  </label>
                  <select
                    value={form.branch}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, branch: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-[#faf7f2]/60 px-4 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  >
                    {branches.map((branch) => (
                      <option key={branch}>{branch}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Experience Area
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, category: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-[#faf7f2]/60 px-4 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  >
                    {categories.map((cat) => (
                      <option key={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                  Your Feedback
                </label>
                <textarea
                  rows="4"
                  required
                  value={form.comment}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, comment: e.target.value }))
                  }
                  placeholder="Tell us what made your stay memorable or how we can improve..."
                  className="w-full rounded-xl border border-[#e2d2b7] bg-[#faf7f2]/60 px-4 py-2.5 text-sm outline-none focus:border-[#b88635]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] py-3.5 text-sm font-medium text-white shadow-md transition-all hover:brightness-110"
              >
                Submit Feedback →
              </button>
            </form>
          </div>

          {/* Right: Recent Guest Reflections */}
          <div className="space-y-4 lg:col-span-5">
            <div className="mb-2">
              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a87516]">
                RECENT REFLECTIONS
              </span>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#171717]">
                Latest Guest Stories
              </h3>
            </div>

            {feedbacks.map((item) => (
              <article
                key={item.id}
                className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-sm transition-all hover:border-[#b88635]/45"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-[#171717]">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#77727f]">
                      {item.branch} • {item.category}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#a87516]">
                    {item.date}
                  </span>
                </div>

                <div className="my-3 flex gap-0.5 text-base text-[#d6a64c]">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <span key={idx}>★</span>
                  ))}
                </div>

                <p className="text-sm leading-6 text-[#5c5763]">
                  {item.comment}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
