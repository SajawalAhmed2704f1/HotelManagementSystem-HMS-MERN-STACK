import { useState } from "react";
import { Navbar } from "../layout/Navbar";
import { OffersHero } from "../ui/OffersHero";
import { ExclusiveOffers } from "../ui/ExclusiveOffers";
import { StayLongerBanner } from "../ui/StayLongerBanner";
import { OfferBookingModal } from "../ui/OfferBookingModal";
import { Footer } from "../ui/Footer";

export const Offer = () => {
  const [selectedOffer, setSelectedOffer] = useState(null);

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      <Navbar />
      <OffersHero />
      <ExclusiveOffers onBookOffer={setSelectedOffer} />
      <StayLongerBanner onBookOffer={setSelectedOffer} />
      <Footer />
      <OfferBookingModal
        offer={selectedOffer}
        onClose={() => setSelectedOffer(null)}
      />
    </div>
  );
};
