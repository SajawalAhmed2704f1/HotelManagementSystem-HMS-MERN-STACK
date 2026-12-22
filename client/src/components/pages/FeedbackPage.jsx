import { Navbar } from "../layout/Navbar";
import { FeedbackHero } from "../ui/FeedbackHero";
import { FeedbackSection } from "../ui/FeedbackSection";
import { NewsletterCTA } from "../ui/NewsletterCTA";
import { Footer } from "../ui/Footer";

export const FeedbackPage = () => {
  return (
    <div className="min-h-screen bg-[#faf7f2]">
      <Navbar />
      <FeedbackHero />
      <FeedbackSection />
      <NewsletterCTA />
      <Footer />
    </div>
  );
};
