import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Navbar } from "../layout/Navbar";
import { RoomsHero } from "../ui/RoomsHero";
import { RoomsHighlights } from "../ui/RoomsHighlights";
import { RoomsCollection } from "../ui/RoomsCollection";
import { RoomAmenities } from "../ui/RoomAmenities";
import { RoomsCTA } from "../ui/RoomsCTA";
import { RoomDetailModal } from "../ui/RoomDetailModal";
import { RoomBookingModal } from "../ui/RoomBookingModal";
import { Footer } from "../ui/Footer";

export const Rooms = () => {
  const [detailRoom, setDetailRoom] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const initialDestination =
    searchParams.get("destination") || "All Destinations";
  const initialGuests = searchParams.get("guests") || "0";
  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";

  const hasSearchQuery = Boolean(
    searchParams.get("destination") ||
      searchParams.get("guests") ||
      checkIn ||
      checkOut
  );

  useEffect(() => {
    if (hasSearchQuery) {
      const target = document.getElementById("rooms-collection");
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth" });
        }, 120);
      }
    }
  }, [hasSearchQuery]);

  const handleBookRoom = (room) => {
    const guestLabel =
      initialGuests && initialGuests !== "0"
        ? initialGuests === "1"
          ? "1 Guest"
          : initialGuests === "5"
          ? "5+ Guests"
          : `${initialGuests} Guests`
        : room.guests;

    setDetailRoom(null);
    setSelectedRoom({
      ...room,
      prefillCheckIn: checkIn,
      prefillCheckOut: checkOut,
      prefillGuests: guestLabel,
    });
  };

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      <Navbar />
      <RoomsHero />
      <RoomsHighlights />
      <RoomsCollection
        key={`${initialDestination}-${initialGuests}-${checkIn}-${checkOut}`}
        onBookRoom={handleBookRoom}
        onViewRoom={setDetailRoom}
        initialDestination={initialDestination}
        initialGuests={initialGuests}
        searchDates={{ checkIn, checkOut }}
        onClearSearchParams={() => setSearchParams({})}
      />
      <RoomAmenities
        onReserveClick={() => handleBookRoom({ id: "custom" })}
      />
      <RoomsCTA onReserveClick={() => handleBookRoom({ id: "custom" })} />
      <Footer />

      {detailRoom && (
        <RoomDetailModal
          key={detailRoom.id}
          room={detailRoom}
          onClose={() => setDetailRoom(null)}
          onBook={handleBookRoom}
        />
      )}

      {selectedRoom && (
        <RoomBookingModal
          key={`${selectedRoom.id}-${checkIn}-${checkOut}-${initialGuests}`}
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
        />
      )}
    </div>
  );
};
