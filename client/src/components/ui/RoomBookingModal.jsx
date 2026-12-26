import { useState } from "react";
import { roomsData } from "../../features/rooms/roomsData";
import { useHms } from "../../features/admin/HmsContext";

export const RoomBookingModal = ({ room, onClose }) => {
  const { addBooking } = useHms();
  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    checkIn: room?.prefillCheckIn || "",
    checkOut: room?.prefillCheckOut || "",
    guests: room?.prefillGuests || room?.guests || "2 Guests",
    roomId: room?.id && room.id !== "custom" ? room.id : roomsData[0].id,
  });
  const [error, setError] = useState("");
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  if (!room) return null;

  const isLockedRoom = Boolean(room.title);
  const selectedRoomObj = isLockedRoom
    ? room
    : roomsData.find((r) => r.id === formData.roomId) || roomsData[0];

  const nightsCount = (() => {
    if (!formData.checkIn || !formData.checkOut) return 1;
    const start = new Date(formData.checkIn);
    const end = new Date(formData.checkOut);
    const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  })();

  const nightlyRate = selectedRoomObj.priceValue || 240;
  const effectiveNights = nightsCount > 0 ? nightsCount : 1;
  const subtotal = nightlyRate * effectiveNights;
  const estimatedTax = Math.round(subtotal * 0.1);
  const estimatedTotal = subtotal + estimatedTax;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.checkIn && formData.checkOut && nightsCount <= 0) {
      setError("Check-out date must be at least 1 night after check-in date.");
      return;
    }

    const numericGuests = Number.parseInt(formData.guests, 10) || 2;
    const created = addBooking({
      guestName: formData.name.trim(),
      email: formData.email.trim(),
      roomNumber: selectedRoomObj.roomNumber || "101",
      roomName: selectedRoomObj.title,
      checkIn: formData.checkIn,
      checkOut: formData.checkOut,
      guests: numericGuests,
      total: subtotal,
      status: "Confirmed",
    });

    setConfirmedBooking({
      id: created?.id || "BK-CONFIRMED",
      roomTitle: selectedRoomObj.title,
      nights: effectiveNights,
      totalWithTax: estimatedTotal,
    });
  };

  const handleClose = () => {
    setConfirmedBooking(null);
    setError("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Reserve ${selectedRoomObj.title}`}
      onClick={handleClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#d6a64c]/40 bg-[#faf7f2] p-6 text-[#171717] shadow-2xl sm:p-7 md:p-9"
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close room reservation modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#e3d2b4] text-sm text-[#171717] transition-colors hover:bg-[#b88635] hover:text-white"
        >
          ✕
        </button>

        {confirmedBooking ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#b88635]/15 text-2xl text-[#b88635]">
              ✓
            </div>
            <span className="inline-block rounded-full bg-[#b88635]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[2px] text-[#a87516]">
              Booking ID: {confirmedBooking.id}
            </span>
            <h3 className="mt-3 font-serif text-2xl font-semibold">
              Suite Reservation Confirmed
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#77727f]">
              Thank you, <strong className="text-[#171717]">{formData.name}</strong>.
              Your reservation for{" "}
              <strong className="text-[#171717]">
                {confirmedBooking.roomTitle}
              </strong>{" "}
              ({confirmedBooking.nights}{" "}
              {confirmedBooking.nights === 1 ? "Night" : "Nights"},{" "}
              {formData.guests}) from {formData.checkIn} to {formData.checkOut}{" "}
              is confirmed.
            </p>
            <div className="mx-auto mt-4 max-w-xs rounded-2xl border border-[#b88635]/20 bg-white p-3.5 text-xs">
              <div className="flex justify-between text-[#77727f]">
                <span>Estimated Total (incl. tax)</span>
                <strong className="text-sm text-[#b88635]">
                  ${confirmedBooking.totalWithTax.toLocaleString()}
                </strong>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-8 py-2.5 text-sm font-medium text-white shadow-md transition-all hover:brightness-110"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="mb-5 pr-8">
              <span className="inline-block rounded-full bg-[#b88635]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[2px] text-[#a87516]">
                {selectedRoomObj.price} / {selectedRoomObj.period} •{" "}
                {selectedRoomObj.destination}
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold md:text-3xl">
                {isLockedRoom ? selectedRoomObj.title : "Reserve Your Suite"}
              </h3>
              <p className="mt-1 text-sm text-[#77727f]">
                {selectedRoomObj.size} • {selectedRoomObj.bed} •{" "}
                {selectedRoomObj.view}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    name="checkIn"
                    min={today}
                    required
                    value={formData.checkIn}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Check-out Date
                  </label>
                  <input
                    type="date"
                    name="checkOut"
                    min={formData.checkIn || today}
                    required
                    value={formData.checkOut}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Suite Preference
                  </label>
                  <select
                    name="roomId"
                    value={selectedRoomObj.id}
                    onChange={handleChange}
                    disabled={isLockedRoom}
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635] disabled:bg-[#f4eee4]"
                  >
                    {roomsData.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.title} ({r.price}/nt)
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Guests
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  >
                    <option>1 Guest</option>
                    <option>2 Guests</option>
                    <option>3 Guests</option>
                    <option>4 Guests</option>
                    <option>5+ Guests</option>
                  </select>
                </div>
              </div>

              {/* Live Price Breakdown */}
              <div className="rounded-2xl border border-[#b88635]/20 bg-white p-4 text-xs">
                <div className="flex justify-between text-[#5c5763]">
                  <span>
                    {selectedRoomObj.price} × {effectiveNights}{" "}
                    {effectiveNights === 1 ? "night" : "nights"}
                  </span>
                  <span className="font-medium text-[#171717]">
                    ${subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="mt-1.5 flex justify-between text-[#5c5763]">
                  <span>Hospitality Tax (10%)</span>
                  <span className="font-medium text-[#171717]">
                    ${estimatedTax.toLocaleString()}
                  </span>
                </div>
                <div className="mt-2.5 flex justify-between border-t border-[#f0e5d3] pt-2.5 text-sm font-semibold text-[#171717]">
                  <span>Total Stay Estimate</span>
                  <span className="font-serif text-base text-[#b88635]">
                    ${estimatedTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {error && (
                <p className="text-xs font-medium text-rose-600">{error}</p>
              )}

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] py-3 text-sm font-medium text-white shadow-md transition-all duration-300 hover:brightness-110"
              >
                Confirm &amp; Book Room →
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
