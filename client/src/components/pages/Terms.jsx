import { SupportPageShell } from "../ui/SupportPageShell";
import { PolicySections } from "../ui/PolicySections";

const highlights = [
  {
    label: "CHECK-IN",
    title: "From 2:00 PM",
    description:
      "Valid government-issued photo ID or passport is required for all primary guests upon arrival.",
  },
  {
    label: "CHECK-OUT",
    title: "Until 12:00 PM",
    description:
      "Complimentary luggage storage is available before check-in and after check-out.",
  },
  {
    label: "NON-SMOKING",
    title: "100% Smoke-Free",
    description:
      "All indoor suites and dining lounges are smoke-free; designated outdoor terraces are available.",
  },
];

const sections = [
  {
    title: "Reservations & Registration",
    body: "All bookings are subject to room availability and confirmation via Luxury Star Hotel. Primary guests must be at least 18 years of age and present valid identification during check-in.",
    points: [
      "Published nightly rates are subject to applicable local hospitality taxes and service charges.",
      "Special requests (bedding configuration, floor preference, baby cribs) are accommodated whenever available.",
    ],
  },
  {
    title: "Guest Conduct & Suite Care",
    body: "To preserve a tranquil sanctuary for all guests, quiet hours are observed in residential wings from 10:30 PM to 7:00 AM. Guests are responsible for any intentional or negligent damage to suite furnishings or amenities.",
  },
  {
    title: "Dining, Pool & Wellness Facilities",
    body: "Access to our swimming pool, fitness studio, and coffee lounge is included for registered hotel guests. Outside catering and unauthorized commercial photography require prior management approval.",
  },
  {
    title: "Liability & Lost Items",
    body: "In-room electronic safes are provided for valuables. Luxury Star Hotel is not liable for unattended items left in public lounges, though our Housekeeping Lost & Found desk securely logs and holds recovered items for 90 days.",
  },
];

export const Terms = () => {
  return (
    <SupportPageShell
      eyebrow="HOUSE GUIDELINES"
      title="Terms &"
      accent="Conditions"
      subtitle="Essential stay guidelines, registration requirements, and service terms for guests at Luxury Star Hotel & Resort."
    >
      <PolicySections
        highlights={highlights}
        sections={sections}
        updatedAt="December 2026"
      />
    </SupportPageShell>
  );
};
