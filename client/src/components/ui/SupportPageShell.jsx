import { NavLink } from "react-router-dom";
import { Navbar } from "../layout/Navbar";
import { Footer } from "./Footer";
import { SupportHero } from "./SupportHero";

const supportNavigation = [
  { label: "FAQs", to: "/faqs" },
  { label: "Booking Help", to: "/booking-help" },
  { label: "Cancellation Policy", to: "/cancellation-policy" },
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Help Center", to: "/help" },
];

export const SupportPageShell = ({
  eyebrow,
  title,
  accent,
  subtitle,
  children,
}) => {
  return (
    <div className="min-h-screen bg-[#faf7f2]">
      <Navbar />
      <SupportHero
        eyebrow={eyebrow}
        title={title}
        accent={accent}
        subtitle={subtitle}
      />

      {/* Quick Guest Support Navigation Strip */}
      <div className="border-b border-[#b88635]/15 bg-[#faf7f2] px-5 py-5 md:px-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2.5">
          {supportNavigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
                  isActive
                    ? "border-[#b88635] bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-sm"
                    : "border-[#b88635]/25 bg-white text-[#5c5763] hover:border-[#b88635] hover:text-[#171717]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>

      <main>{children}</main>
      <Footer />
    </div>
  );
};
