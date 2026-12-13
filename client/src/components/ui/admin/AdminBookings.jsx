import { useState } from "react";
import { useHms } from "../../../features/admin/HmsContext";

const bookingStatuses = [
  "All",
  "Confirmed",
  "Checked In",
  "Pending",
  "Checked Out",
  "Cancelled",
];

const badgeStyles = {
  "Checked In": "bg-emerald-50 text-emerald-700 border-emerald-200",
  Confirmed: "bg-amber-50 text-[#a87516] border-[#d6a64c]/40",
  Pending: "bg-stone-100 text-stone-700 border-stone-200",
  "Checked Out": "bg-slate-100 text-slate-600 border-slate-200",
  Cancelled: "bg-rose-50 text-rose-700 border-rose-200",
};

export const AdminBookings = () => {
  const { bookings, rooms, addBooking, updateBookingStatus } = useHms();
  const [filterStatus, setFilterStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [showNew, setShowNew] = useState(false);

  const defaultRoom = rooms[0] || {
    number: "101",
    name: "Deluxe King Room",
    price: 240,
  };

  const [form, setForm] = useState({
    guestName: "",
    email: "",
    roomNumber: defaultRoom.number,
    checkIn: "2026-12-13",
    checkOut: "2026-12-15",
    guests: "2",
    total: String(defaultRoom.price * 2),
  });

  const filteredBookings = bookings.filter((bk) => {
    const matchesStatus =
      filterStatus === "All" || bk.status === filterStatus;
    const matchesSearch =
      bk.id.toLowerCase().includes(search.toLowerCase()) ||
      bk.guestName.toLowerCase().includes(search.toLowerCase()) ||
      bk.roomNumber.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleRoomSelect = (roomNumber) => {
    const selected = rooms.find((r) => r.number === roomNumber);
    setForm((prev) => ({
      ...prev,
      roomNumber,
      total: selected ? String(selected.price * 2) : prev.total,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const selected = rooms.find((r) => r.number === form.roomNumber);
    addBooking({
      ...form,
      roomName: selected?.name || "Signature Suite",
      status: "Confirmed",
    });
    setShowNew(false);
    setForm({
      guestName: "",
      email: "",
      roomNumber: defaultRoom.number,
      checkIn: "2026-12-13",
      checkOut: "2026-12-15",
      guests: "2",
      total: String(defaultRoom.price * 2),
    });
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 rounded-3xl border border-[#b88635]/15 bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {bookingStatuses.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStatus(st)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                filterStatus === st
                  ? "border-[#b88635] bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-sm"
                  : "border-[#b88635]/20 bg-[#faf7f2] text-[#5c5763] hover:border-[#b88635]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID, guest, or room..."
            className="rounded-full border border-[#e2d2b7] bg-[#faf7f2] px-4 py-2 text-xs text-[#171717] outline-none focus:border-[#b88635] sm:w-56"
          />
          <button
            type="button"
            onClick={() => setShowNew(true)}
            className="rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-110"
          >
            + Walk-in Booking
          </button>
        </div>
      </div>

      {/* Reservations Table */}
      <div className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#f0e5d3] text-xs font-semibold uppercase tracking-wider text-[#77727f]">
                <th className="pb-3 pr-4">Booking</th>
                <th className="pb-3 pr-4">Guest Details</th>
                <th className="pb-3 pr-4">Room / Suite</th>
                <th className="pb-3 pr-4">Check-In / Out</th>
                <th className="pb-3 pr-4">Total</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f5ece0]">
              {filteredBookings.map((bk) => (
                <tr key={bk.id} className="hover:bg-[#faf7f2]/60">
                  <td className="py-4 pr-4 font-semibold text-[#171717]">
                    {bk.id}
                    <p className="text-xs font-normal text-[#77727f]">
                      {bk.guests} Guests
                    </p>
                  </td>
                  <td className="py-4 pr-4">
                    <p className="font-medium text-[#171717]">{bk.guestName}</p>
                    <p className="text-xs text-[#77727f]">{bk.email}</p>
                  </td>
                  <td className="py-4 pr-4 text-[#5c5763]">
                    #{bk.roomNumber} • {bk.roomName}
                  </td>
                  <td className="py-4 pr-4 text-xs text-[#77727f]">
                    {bk.checkIn} → {bk.checkOut}
                  </td>
                  <td className="py-4 pr-4 font-semibold text-[#171717]">
                    ${bk.total}
                  </td>
                  <td className="py-4 pr-4">
                    <span
                      className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${
                        badgeStyles[bk.status] || badgeStyles.Pending
                      }`}
                    >
                      {bk.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="inline-flex flex-wrap justify-end gap-2">
                      {(bk.status === "Confirmed" ||
                        bk.status === "Pending") && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              updateBookingStatus(bk.id, "Checked In")
                            }
                            className="rounded-full bg-[#b88635] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#95671f]"
                          >
                            Check In
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateBookingStatus(bk.id, "Cancelled")
                            }
                            className="rounded-full border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                      {bk.status === "Checked In" && (
                        <button
                          type="button"
                          onClick={() =>
                            updateBookingStatus(bk.id, "Checked Out")
                          }
                          className="rounded-full border border-[#b88635] px-3.5 py-1.5 text-xs font-semibold text-[#a87516] hover:bg-[#b88635] hover:text-white"
                        >
                          Check Out
                        </button>
                      )}
                      {(bk.status === "Checked Out" ||
                        bk.status === "Cancelled") && (
                        <span className="text-xs text-[#77727f]">Archived</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Booking Modal */}
      {showNew && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="New Reservation"
        >
          <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#d6a64c]/40 bg-[#faf7f2] p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setShowNew(false)}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#e3d2b4] text-sm hover:bg-[#b88635] hover:text-white"
            >
              ✕
            </button>
            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a87516]">
              FRONT DESK RESERVATION
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold">
              Create New Booking
            </h3>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Guest Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.guestName}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, guestName: e.target.value }))
                    }
                    placeholder="Full name"
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Guest Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="guest@example.com"
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Assign Room
                  </label>
                  <select
                    value={form.roomNumber}
                    onChange={(e) => handleRoomSelect(e.target.value)}
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  >
                    {rooms.map((rm) => (
                      <option key={rm.id} value={rm.number}>
                        #{rm.number} — {rm.name} (${rm.price}/nt)
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Guests
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="8"
                    required
                    value={form.guests}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, guests: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Check In
                  </label>
                  <input
                    type="date"
                    required
                    value={form.checkIn}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, checkIn: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Check Out
                  </label>
                  <input
                    type="date"
                    required
                    value={form.checkOut}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, checkOut: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Room Total ($)
                  </label>
                  <input
                    type="number"
                    min="50"
                    required
                    value={form.total}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, total: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] py-3 text-sm font-medium text-white shadow-md transition-all hover:brightness-110"
              >
                Confirm Reservation →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
