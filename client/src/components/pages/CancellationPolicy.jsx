import { SupportPageShell } from "../ui/SupportPageShell";
import { PolicySections } from "../ui/PolicySections";

const highlights = [
  {
    label: "FLEXIBLE RATE",
    title: "Free Up to 48 Hours",
    description:
      "Standard reservations cancelled 48+ hours before 2:00 PM check-in receive a full 100% refund.",
  },
  {
    label: "LATE NOTICE",
    title: "Within 48 Hours",
    description:
      "Cancellations made under 48 hours incur a 1-night room charge plus applicable taxes.",
  },
  {
    label: "REFUND TIMELINE",
    title: "5–7 Business Days",
    description:
      "Approved refunds are returned automatically to your original payment method.",
  },
];

const sections = [
  {
    title: "Standard Room & Suite Reservations",
    body: "Guests booking standard flexible rates may cancel or reschedule free of charge up to 48 hours prior to the scheduled check-in date (2:00 PM local hotel time).",
    points: [
      "Cancellations within 48 hours of arrival are subject to a one-night stay fee.",
      "Date modifications requested 48+ hours ahead carry zero penalty, subject to seasonal rate differences.",
    ],
  },
  {
    title: "Exclusive Offers & Promotional Packages",
    body: "Discounted seasonal packages (such as Summer Getaway, Weekend Retreat, and Stay Longer deals) include preferential pricing and may carry dedicated cancellation windows.",
    points: [
      "Advance-purchase promotional bookings are non-refundable unless cancelled within 24 hours of initial booking.",
      "Date changes on promotional stays are permitted once, up to 7 days prior to arrival.",
    ],
  },
  {
    title: "No-Show & Early Departure",
    body: "If a guest does not arrive on the scheduled check-in date without prior notice, the reservation is treated as a no-show after midnight and the first night's tariff applies.",
    points: [
      "Please notify our 24/7 front desk in case of flight delays so we can hold your suite.",
      "Early check-outs on multi-night stays require 24 hours notice to waive remaining nights.",
    ],
  },
];

export const CancellationPolicy = () => {
  return (
    <SupportPageShell
      eyebrow="STAY FLEXIBILITY"
      title="Cancellation"
      accent="Policy"
      subtitle="Clear, transparent cancellation and rescheduling guidelines designed to give you peace of mind when planning your stay."
    >
      <PolicySections
        highlights={highlights}
        sections={sections}
        updatedAt="December 2026"
      />
    </SupportPageShell>
  );
};
