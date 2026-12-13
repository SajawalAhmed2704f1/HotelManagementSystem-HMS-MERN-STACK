import { SupportPageShell } from "../ui/SupportPageShell";
import { PolicySections } from "../ui/PolicySections";

const highlights = [
  {
    label: "DATA SECURITY",
    title: "Encrypted Folios",
    description:
      "Guest details and payment records are safeguarded with strict access controls and encrypted channels.",
  },
  {
    label: "TRANSPARENCY",
    title: "Zero Third-Party Sale",
    description:
      "We never sell or rent your personal profile, stay history, or contact details to external marketers.",
  },
  {
    label: "GUEST CONTROL",
    title: "Access & Deletion",
    description:
      "You may review, update, or request removal of your guest profile records at any time.",
  },
];

const sections = [
  {
    title: "Information We Collect",
    body: "When you reserve a suite, book a dining table, or subscribe to our newsletter, Luxury Star Hotel collects only the information needed to deliver personalized hospitality.",
    points: [
      "Contact & identity details: full name, email address, phone number, and check-in verification.",
      "Stay preferences: room tier, dietary notes, airport pickup details, and special occasion requests.",
      "Billing records: itemized room, dining, and spa charges required for invoices and tax compliance.",
    ],
  },
  {
    title: "How We Use Your Information",
    body: "Your data enables seamless check-ins, accurate billing folios, tailored suite preparation, and timely concierge communication before and during your stay.",
    points: [
      "Confirming reservations, dining bookings, and airport transfers.",
      "Sending digital invoices and optional exclusive offers (when subscribed).",
      "Improving room comfort, concierge responsiveness, and website performance.",
    ],
  },
  {
    title: "Cookies & Session Preferences",
    body: "Essential browser storage and cookies keep your navigation smooth and remember your reservation selections without tracking sensitive personal activity across external websites.",
  },
  {
    title: "Your Privacy Rights & Contact",
    body: "You have the right to request a copy of your stored guest profile, correct inaccurate details, unsubscribe from promotional emails, or request data erasure where legally permissible by emailing support@luxurystar.com.",
  },
];

export const PrivacyPolicy = () => {
  return (
    <SupportPageShell
      eyebrow="GUEST TRUST"
      title="Privacy"
      accent="Policy"
      subtitle="How Luxury Star Hotel & Resort collects, safeguards, and respects your personal data across every stay and digital interaction."
    >
      <PolicySections
        highlights={highlights}
        sections={sections}
        updatedAt="December 2026"
      />
    </SupportPageShell>
  );
};
