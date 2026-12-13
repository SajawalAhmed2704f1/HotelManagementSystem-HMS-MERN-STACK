import { SupportPageShell } from "../ui/SupportPageShell";
import { FaqAccordion } from "../ui/FaqAccordion";
import { SupportContactForm } from "../ui/SupportContactForm";

const faqCategories = [
  "Reservations",
  "Check-In & Stay",
  "Dining & Facilities",
  "Payments & Policies",
];

const faqItems = [
  {
    id: "checkin-time",
    category: "Check-In & Stay",
    question: "What are the standard check-in and check-out times?",
    answer:
      "Standard check-in begins at 2:00 PM and check-out is until 12:00 PM noon. Early check-in or late check-out can be requested through our front desk or Booking Help page, subject to suite availability.",
  },
  {
    id: "airport-transfer",
    category: "Check-In & Stay",
    question: "Do you offer private airport pickup and drop-off?",
    answer:
      "Yes. Chauffeur airport transfers are complimentary for Royal Presidential Suite guests and available upon request for all room categories with at least 6 hours advance notice.",
  },
  {
    id: "modify-booking",
    category: "Reservations",
    question: "How can I modify dates or upgrade my room after booking?",
    answer:
      "You can update your stay dates, guest count, or suite category anytime up to 24 hours before arrival by contacting our 24/7 Reservations Desk with your Booking ID.",
  },
  {
    id: "breakfast-included",
    category: "Dining & Facilities",
    question: "Is breakfast included with room bookings?",
    answer:
      "Complimentary gourmet breakfast at our signature dining hall is included with Deluxe King, Executive Suites, Presidential Suites, and Family Villa bookings.",
  },
  {
    id: "room-service-hours",
    category: "Dining & Facilities",
    question: "What hours are room service, pool, and spa open?",
    answer:
      "In-suite dining operates 24/7. The infinity swimming pool and fitness center are open daily from 6:00 AM to 11:00 PM, while spa treatments run from 9:00 AM to 10:00 PM.",
  },
  {
    id: "free-cancellation",
    category: "Payments & Policies",
    question: "Can I cancel my reservation without a fee?",
    answer:
      "Flexible standard bookings can be cancelled free of charge up to 48 hours prior to check-in. Promotional or seasonal offer packages follow the specific terms shown during booking.",
  },
  {
    id: "payment-methods",
    category: "Payments & Policies",
    question: "Which payment methods are accepted at Luxury Star Hotel?",
    answer:
      "We accept all major credit and debit cards (Visa, Mastercard, American Express), corporate bank transfers, and cash settlement at check-in or check-out.",
  },
];

export const FAQs = () => {
  return (
    <SupportPageShell
      eyebrow="GUEST SUPPORT"
      title="Frequently Asked"
      accent="Questions"
      subtitle="Quick answers regarding suite reservations, check-in schedules, dining privileges, and stay policies at Luxury Star Hotel."
    >
      <FaqAccordion categories={faqCategories} items={faqItems} />
      <SupportContactForm
        eyebrow="STILL HAVE QUESTIONS?"
        heading="Ask Our Concierge Team"
        description="Didn't find what you were looking for? Send your question directly and our team will assist you right away."
      />
    </SupportPageShell>
  );
};
