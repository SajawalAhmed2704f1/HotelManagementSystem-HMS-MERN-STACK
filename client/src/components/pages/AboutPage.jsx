import { Navbar } from "../layout/Navbar";
import { AboutHero } from "../ui/AboutHero";
import { AboutStory } from "../ui/AboutStory";
import { About } from "../ui/About";
import { GuestReviews } from "../ui/GuestReviews";
import { NewsletterCTA } from "../ui/NewsletterCTA";
import { Footer } from "../ui/Footer";

export const AboutPage = () => {
  return (
    <div className="min-h-screen bg-[#faf7f2]">
      <Navbar />
      <AboutHero />
      <AboutStory />
      <About />
      <GuestReviews />
      <NewsletterCTA />
      <Footer />
    </div>
  );
};
