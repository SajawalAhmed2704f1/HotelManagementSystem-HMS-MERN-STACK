import { useState } from "react";
import { Navbar } from "../layout/Navbar";
import { DiningHero } from "../ui/DiningHero";
import { DiningHighlights } from "../ui/DiningHighlights";
import { DiningOfferings } from "../ui/DiningOfferings";
import { SpecialExperience } from "../ui/SpecialExperience";
import { DiningCTA } from "../ui/DiningCTA";
import { TableReservationModal } from "../ui/TableReservationModal";
import { Footer } from "../ui/Footer";

export const Dining = () => {
  const [isReserveOpen, setIsReserveOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      <Navbar />
      <DiningHero />
      <DiningHighlights />
      <DiningOfferings />
      <SpecialExperience onReserveClick={() => setIsReserveOpen(true)} />
      <DiningCTA onReserveClick={() => setIsReserveOpen(true)} />
      <Footer />
      <TableReservationModal
        isOpen={isReserveOpen}
        onClose={() => setIsReserveOpen(false)}
      />
    </div>
  );
};
