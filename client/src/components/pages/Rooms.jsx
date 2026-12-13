import { useState } from "react";
import { Navbar } from "../layout/Navbar";
import { RoomsHero } from "../ui/RoomsHero";
import { RoomsHighlights } from "../ui/RoomsHighlights";
import { RoomsCollection } from "../ui/RoomsCollection";
import { RoomAmenities } from "../ui/RoomAmenities";
import { RoomsCTA } from "../ui/RoomsCTA";
import { RoomBookingModal } from "../ui/RoomBookingModal";
import { Footer } from "../ui/Footer";

export const Rooms = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      <Navbar />
      <RoomsHero />
      <RoomsHighlights />
      <RoomsCollection onBookRoom={setSelectedRoom} />
      <RoomAmenities onReserveClick={() => setSelectedRoom({ id: "custom" })} />
      <RoomsCTA onReserveClick={() => setSelectedRoom({ id: "custom" })} />
      <Footer />
      {selectedRoom && (
        <RoomBookingModal
          key={selectedRoom.id}
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
        />
      )}
    </div>
  );
};
