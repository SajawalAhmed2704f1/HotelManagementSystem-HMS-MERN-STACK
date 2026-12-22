import { useState } from "react";

export const SupportContactForm = ({
  eyebrow = "CONCIERGE DESK",
  heading = "Send Us a Support Request",
  description = "Our dedicated guest relations specialists respond within 15 minutes around the clock.",
  topics = [
    "Reservation Modification",
    "Billing & Invoice Inquiry",
    "Airport Transfer / Concierge",
    "Dining & Special Requests",
    "General Feedback",
  ],
}) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    bookingRef: "",
    topic: topics[0],
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-white px-5 py-16 md:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-5">
        {/* Left: Direct Channels */}
        <div className="space-y-5 lg:col-span-2">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-8 bg-[#b88635]" />
            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a87516]">
              {eyebrow}
            </span>
          </div>

          <h2 className="font-serif text-3xl font-medium text-[#171717] sm:text-4xl">
            {heading}
          </h2>
          <p className="text-sm leading-7 text-[#77727f]">{description}</p>

          <div className="space-y-4 pt-2">
            <div className="rounded-2xl border border-[#b88635]/15 bg-[#faf7f2] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#a87516]">
                24/7 Reservations &amp; Front Desk
              </p>
              <p className="mt-1 font-serif text-xl font-semibold text-[#171717]">
                +92 300 123 4567
              </p>
              <p className="mt-1 text-xs text-[#77727f]">
                Immediate assistance for check-ins and urgent changes
              </p>
            </div>

            <div className="rounded-2xl border border-[#b88635]/15 bg-[#faf7f2] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#a87516]">
                Guest Relations Email
              </p>
              <p className="mt-1 font-serif text-xl font-semibold text-[#171717]">
                support@luxurystar.com
              </p>
              <p className="mt-1 text-xs text-[#77727f]">
                Invoice copies, special requests &amp; feedback
              </p>
            </div>
          </div>
        </div>

        {/* Right: Interactive Form */}
        <div className="rounded-3xl border border-[#b88635]/20 bg-[#faf7f2] p-6 shadow-sm sm:p-8 lg:col-span-3">
          {submitted ? (
            <div className="py-10 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#b88635]/15 text-2xl text-[#b88635]">
                ✓
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#171717]">
                Support Ticket Received
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#77727f]">
                Thank you, {form.name || "Guest"}. Our concierge desk has
                logged your inquiry regarding{" "}
                <strong className="text-[#171717]">{form.topic}</strong> and
                will reply to {form.email} shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: "",
                    email: "",
                    bookingRef: "",
                    topic: topics[0],
                    message: "",
                  });
                }}
                className="mt-6 rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-7 py-2.5 text-sm font-medium text-white shadow-sm hover:brightness-110"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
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
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#b88635]"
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
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Booking ID (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.bookingRef}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, bookingRef: e.target.value }))
                    }
                    placeholder="e.g. BK-8421"
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Topic
                  </label>
                  <select
                    value={form.topic}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, topic: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  >
                    {topics.map((topic) => (
                      <option key={topic}>{topic}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                  How Can We Assist You?
                </label>
                <textarea
                  rows="4"
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  placeholder="Share your request or question..."
                  className="w-full rounded-xl border border-[#e2d2b7] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#b88635]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] py-3.5 text-sm font-medium text-white shadow-md transition-all hover:brightness-110"
              >
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
