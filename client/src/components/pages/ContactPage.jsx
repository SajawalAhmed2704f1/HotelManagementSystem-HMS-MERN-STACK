import { Navbar } from "../layout/Navbar";
import { ContactHero } from "../ui/ContactHero";
import { ContactLocations } from "../ui/ContactLocations";
import { SupportContactForm } from "../ui/SupportContactForm";
import { Footer } from "../ui/Footer";

const contactTopics = [
  "Room & Suite Reservations",
  "Private Events & Banquets",
  "Corporate Partnerships",
  "Airport Concierge & Transfers",
  "General Feedback",
];

export const ContactPage = () => {
  return (
    <div className="min-h-screen bg-[#faf7f2]">
      <Navbar />
      <ContactHero />
      <ContactLocations />
      <div id="contact-form">
        <SupportContactForm
          eyebrow="DIRECT MESSAGE"
          heading="Get in Touch With Us"
          description="Planning a signature stay, corporate conference, or celebration? Send us a message and our hospitality team will reply promptly."
          topics={contactTopics}
        />
      </div>
      <Footer />
    </div>
  );
};
