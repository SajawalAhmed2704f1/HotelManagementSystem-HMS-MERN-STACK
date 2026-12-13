import { Link } from "react-router-dom";
import { SupportPageShell } from "../ui/SupportPageShell";
import { SupportContactForm } from "../ui/SupportContactForm";

const quickTopics = [
  {
    title: "Frequently Asked Questions",
    description:
      "Instant answers on check-in timings, breakfast, Wi-Fi, and facilities.",
    to: "/faqs",
    action: "Read FAQs",
  },
  {
    title: "Booking & Stay Help",
    description:
      "Learn how to modify reservation dates, upgrade suites, or request pickup.",
    to: "/booking-help",
    action: "Get Booking Help",
  },
  {
    title: "Cancellation & Refunds",
    description:
      "Review our 48-hour flexible cancellation window and refund timelines.",
    to: "/cancellation-policy",
    action: "View Policy",
  },
  {
    title: "Privacy & Stay Terms",
    description:
      "Explore how we protect guest data and our hotel stay guidelines.",
    to: "/privacy-policy",
    action: "Read Policies",
  },
];

export const HelpCenter = () => {
  return (
    <SupportPageShell
      eyebrow="24/7 CONCIERGE"
      title="Guest Help"
      accent="Center"
      subtitle="Everything you need for a smooth, unforgettable stay — explore self-service guides or connect directly with our hospitality specialists."
    >
      <section className="bg-[#faf7f2] px-5 py-16 md:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <div className="mb-4 flex items-center justify-center gap-4">
              <span className="h-0.5 w-10 bg-[#b88635]" />
              <span className="text-xs font-semibold uppercase tracking-[4px] text-[#a87516]">
                SUPPORT TOPICS
              </span>
              <span className="h-0.5 w-10 bg-[#b88635]" />
            </div>
            <h2 className="font-serif text-3xl font-medium text-[#171717] sm:text-4xl md:text-5xl">
              How Can We <span className="text-[#b88635]">Assist You?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {quickTopics.map((topic) => (
              <Link
                key={topic.title}
                to={topic.to}
                className="group flex flex-col justify-between rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#b88635]/50 hover:shadow-xl"
              >
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#171717]">
                    {topic.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-[#77727f]">
                    {topic.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#a87516] group-hover:text-[#b88635]">
                  {topic.action}
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SupportContactForm />
    </SupportPageShell>
  );
};
