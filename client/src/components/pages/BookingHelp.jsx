import { Link } from "react-router-dom";
import { SupportPageShell } from "../ui/SupportPageShell";
import { PolicySections } from "../ui/PolicySections";
import { SupportContactForm } from "../ui/SupportContactForm";

const bookingHighlights = [
  {
    label: "STEP 01",
    title: "Choose Your Suite",
    description:
      "Browse Deluxe Rooms, Executive Suites, or Family Villas and select your preferred dates and guest count.",
  },
  {
    label: "STEP 02",
    title: "Instant Confirmation",
    description:
      "Receive a dedicated Booking ID and digital folio summary immediately upon submitting your reservation.",
  },
  {
    label: "STEP 03",
    title: "Tailored Arrival",
    description:
      "Request airport pickup, dietary notes, or early check-in anytime prior to arrival.",
  },
];

const bookingSections = [
  {
    title: "Modifying Dates or Suite Categories",
    body: "Plans change — our reservations team can adjust your check-in dates, extend your stay, or upgrade your suite without rebooking fees when requested at least 24 hours before arrival.",
    points: [
      "Keep your Booking Reference ID (e.g., BK-8421) ready when contacting us.",
      "Suite upgrades depend on live room availability and rate difference.",
      "Extended stays of 3+ nights automatically qualify for Stay Longer savings.",
    ],
  },
  {
    title: "Group, Family & Corporate Bookings",
    body: "Booking 3 or more rooms for a family celebration or executive retreat? Our dedicated group desk coordinates adjoining suites, banquet dining, and consolidated corporate invoicing.",
    points: [
      "Adjoining rooms and private Family Villas available upon early request.",
      "Custom corporate rates and tax-compliant invoices provided on checkout.",
    ],
  },
];

export const BookingHelp = () => {
  return (
    <SupportPageShell
      eyebrow="RESERVATIONS ASSISTANCE"
      title="Seamless"
      accent="Booking Help"
      subtitle="Guidance on reserving your room, modifying stay dates, applying exclusive offers, and coordinating special arrival requests."
    >
      <PolicySections highlights={bookingHighlights} sections={bookingSections} />

      <div className="bg-[#faf7f2] px-5 pb-12 text-center">
        <Link
          to="/rooms"
          className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-8 py-3.5 text-sm font-medium text-white shadow-md transition-all hover:brightness-110"
        >
          Browse Rooms &amp; Suites →
        </Link>
      </div>

      <SupportContactForm
        eyebrow="RESERVATION DESK"
        heading="Modify or Confirm a Booking"
        description="Share your Booking ID and requested changes below and our front-desk reservations team will confirm promptly."
      />
    </SupportPageShell>
  );
};
