import { useState } from "react";
import { useHms } from "../../../features/admin/HmsContext";

const badgeStyles = {
  "Checked In": "bg-emerald-50 text-emerald-700 border-emerald-200",
  Confirmed: "bg-amber-50 text-[#a87516] border-[#d6a64c]/40",
  Pending: "bg-stone-100 text-stone-700 border-stone-200",
  "Checked Out": "bg-slate-100 text-slate-600 border-slate-200",
  Cancelled: "bg-rose-50 text-rose-700 border-rose-200",
};

const roomStatusStyles = {
  Available: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Occupied: "bg-amber-50 text-[#a87516] border-[#d6a64c]/40",
  Cleaning: "bg-sky-50 text-sky-700 border-sky-200",
  Maintenance: "bg-rose-50 text-rose-700 border-rose-200",
};

export const ReceptionistDashboard = ({ activeTab = "front-desk" }) => {
  const {
    rooms,
    bookings,
    staff,
    housekeepingTasks,
    laundryTasks,
    addBooking,
    updateBookingStatus,
    assignRoomCleaning,
    addLaundryTask,
  } = useHms();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showWalkIn, setShowWalkIn] = useState(false);
  const [cleaningModalRoom, setCleaningModalRoom] = useState(null);
  const [laundryModal, setLaundryModal] = useState(false);
  const [toast, setToast] = useState("");

  const housekeepingWorkers = staff.filter(
    (s) => s.department === "Housekeeping"
  );
  const laundryWorkers = staff.filter((s) => s.department === "Laundry");

  const defaultRoom = rooms.find((r) => r.status === "Available") || rooms[0];

  const [walkInForm, setWalkInForm] = useState({
    guestName: "",
    email: "",
    roomNumber: defaultRoom?.number || "102",
    checkIn: "2026-12-22",
    checkOut: "2026-12-24",
    guests: "2",
    total: String((defaultRoom?.price || 265) * 2),
  });

  const [cleaningForm, setCleaningForm] = useState({
    staffId: housekeepingWorkers[0]?.id || "",
    priority: "Urgent",
    dueTime: "01:30 PM",
    notes: "Prepare suite for upcoming guest check-in.",
  });

  const [laundryForm, setLaundryForm] = useState({
    roomNumber: rooms[0]?.number || "101",
    source: "Guest Request",
    items: "",
    serviceType: "Express (2 Hours)",
    priority: "Urgent",
    assignedToId: laundryWorkers[0]?.id || "",
    dueTime: "02:30 PM",
  });

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const arrivalsCount = bookings.filter(
    (b) => b.status === "Confirmed" || b.status === "Pending"
  ).length;
  const checkedInCount = bookings.filter(
    (b) => b.status === "Checked In"
  ).length;
  const availableRoomsCount = rooms.filter(
    (r) => r.status === "Available"
  ).length;
  const pendingCleaningCount = housekeepingTasks.filter(
    (t) => t.status !== "Completed"
  ).length;

  const filteredBookings = bookings.filter((bk) => {
    const matchesStatus =
      statusFilter === "All" || bk.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      bk.id.toLowerCase().includes(q) ||
      bk.guestName.toLowerCase().includes(q) ||
      bk.roomNumber.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const handleWalkInSubmit = (e) => {
    e.preventDefault();
    const chosenRoom = rooms.find((r) => r.number === walkInForm.roomNumber);
    addBooking({
      ...walkInForm,
      roomName: chosenRoom?.name || "Luxury Suite",
      status: "Checked In",
    });
    notify(
      `Walk-in guest ${walkInForm.guestName} checked into Room #${walkInForm.roomNumber}.`
    );
    setShowWalkIn(false);
    setWalkInForm({
      guestName: "",
      email: "",
      roomNumber: defaultRoom?.number || "102",
      checkIn: "2026-12-22",
      checkOut: "2026-12-24",
      guests: "2",
      total: String((defaultRoom?.price || 265) * 2),
    });
  };

  const handleDispatchCleaning = (e) => {
    e.preventDefault();
    if (!cleaningModalRoom || !cleaningForm.staffId) return;
    assignRoomCleaning(cleaningModalRoom.id, cleaningForm.staffId, {
      priority: cleaningForm.priority,
      dueTime: cleaningForm.dueTime,
      notes: cleaningForm.notes,
      assignedBy: "Receptionist",
    });
    const worker = staff.find((s) => s.id === cleaningForm.staffId);
    notify(
      `Daily cleaning task sent to ${worker?.name || "Housekeeping"} for Room #${cleaningModalRoom.number}.`
    );
    setCleaningModalRoom(null);
  };

  const handleDispatchLaundry = (e) => {
    e.preventDefault();
    addLaundryTask({
      ...laundryForm,
      assignedBy: "Receptionist",
    });
    const worker = staff.find((s) => s.id === laundryForm.assignedToId);
    notify(
      `Laundry task dispatched to ${worker?.name || "Laundry Team"} for Room #${laundryForm.roomNumber}.`
    );
    setLaundryModal(false);
    setLaundryForm({
      roomNumber: rooms[0]?.number || "101",
      source: "Guest Request",
      items: "",
      serviceType: "Express (2 Hours)",
      priority: "Urgent",
      assignedToId: laundryWorkers[0]?.id || "",
      dueTime: "02:30 PM",
    });
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#d6a64c]/40 bg-[#080d16] px-5 py-3.5 text-xs font-medium text-[#f3d28e] shadow-lg sm:text-sm">
          <span>✓ {toast}</span>
          <button
            type="button"
            onClick={() => setToast("")}
            className="text-white/70 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}

      {/* Front Desk KPIs */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-[2px] text-[#a87516]">
            ARRIVALS QUEUE
          </span>
          <p className="mt-3 font-serif text-3xl font-semibold text-[#171717]">
            {arrivalsCount}
          </p>
          <p className="mt-1 text-xs text-[#77727f]">
            Awaiting front-desk check-in
          </p>
        </div>

        <div className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-[2px] text-[#a87516]">
            IN-HOUSE GUESTS
          </span>
          <p className="mt-3 font-serif text-3xl font-semibold text-[#171717]">
            {checkedInCount}
          </p>
          <p className="mt-1 text-xs text-[#77727f]">Currently checked in</p>
        </div>

        <div className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-[2px] text-[#a87516]">
            READY SUITES
          </span>
          <p className="mt-3 font-serif text-3xl font-semibold text-emerald-700">
            {availableRoomsCount}
          </p>
          <p className="mt-1 text-xs text-[#77727f]">
            Clean &amp; ready for walk-ins
          </p>
        </div>

        <div className="rounded-3xl border border-[#d6a64c]/30 bg-[#080d16] p-6 text-white shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-[2px] text-[#e5b45b]">
            DISPATCHED TASKS
          </span>
          <p className="mt-3 font-serif text-3xl font-semibold text-white">
            {pendingCleaningCount +
              laundryTasks.filter((t) => t.status !== "Delivered").length}
          </p>
          <p className="mt-1 text-xs text-white/70">
            {pendingCleaningCount} housekeeping •{" "}
            {laundryTasks.filter((t) => t.status !== "Delivered").length}{" "}
            laundry
          </p>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#b88635]/15 bg-white p-5 shadow-sm">
        <div>
          <h2 className="font-serif text-xl font-semibold text-[#171717]">
            Receptionist Quick Actions
          </h2>
          <p className="text-xs text-[#77727f]">
            Register walk-in guests or send daily tasks to Housekeeping &amp;
            Laundry teams.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setShowWalkIn(true)}
            className="rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:brightness-110"
          >
            + Walk-In Check-In
          </button>
          <button
            type="button"
            onClick={() => setCleaningModalRoom(rooms[0])}
            className="rounded-full border border-[#b88635] bg-[#faf7f2] px-5 py-2.5 text-xs font-semibold text-[#a87516] transition-colors hover:bg-[#b88635] hover:text-white"
          >
            + Send Cleaning Task
          </button>
          <button
            type="button"
            onClick={() => setLaundryModal(true)}
            className="rounded-full border border-[#080d16] bg-[#080d16] px-5 py-2.5 text-xs font-semibold text-[#d6a64c] transition-colors hover:bg-[#162033]"
          >
            + Send Laundry Task
          </button>
        </div>
      </div>

      {/* Check-in / Check-out Desk Section */}
      {(activeTab === "front-desk" || activeTab === "all") && (
        <div className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-sm">
          <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a87516]">
                CHECK-IN &amp; CHECK-OUT
              </span>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#171717]">
                Guest Arrival &amp; Departure Desk
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-1.5">
                {["All", "Confirmed", "Pending", "Checked In", "Checked Out"].map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                        statusFilter === st
                          ? "border-[#b88635] bg-[#b88635] text-white"
                          : "border-[#b88635]/20 bg-[#faf7f2] text-[#5c5763] hover:border-[#b88635]"
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search guest or room #..."
                className="rounded-full border border-[#e2d2b7] bg-[#faf7f2] px-4 py-2 text-xs outline-none focus:border-[#b88635]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#f0e5d3] text-xs font-semibold uppercase tracking-wider text-[#77727f]">
                  <th className="pb-3 pr-4">Booking</th>
                  <th className="pb-3 pr-4">Guest</th>
                  <th className="pb-3 pr-4">Assigned Suite</th>
                  <th className="pb-3 pr-4">Dates</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3 text-right">Desk Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5ece0]">
                {filteredBookings.map((bk) => (
                  <tr key={bk.id} className="hover:bg-[#faf7f2]/60">
                    <td className="py-3.5 pr-4 font-semibold text-[#171717]">
                      {bk.id}
                    </td>
                    <td className="py-3.5 pr-4">
                      <p className="font-medium text-[#171717]">
                        {bk.guestName}
                      </p>
                      <p className="text-xs text-[#77727f]">{bk.email}</p>
                    </td>
                    <td className="py-3.5 pr-4 text-[#5c5763]">
                      #{bk.roomNumber} • {bk.roomName}
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-[#77727f]">
                      {bk.checkIn} → {bk.checkOut}
                    </td>
                    <td className="py-3.5 pr-4">
                      <span
                        className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${
                          badgeStyles[bk.status] || badgeStyles.Pending
                        }`}
                      >
                        {bk.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right">
                      {bk.status === "Confirmed" || bk.status === "Pending" ? (
                        <button
                          type="button"
                          onClick={() => {
                            updateBookingStatus(bk.id, "Checked In");
                            notify(
                              `${bk.guestName} checked into Room #${bk.roomNumber}.`
                            );
                          }}
                          className="rounded-full bg-[#b88635] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#95671f]"
                        >
                          Check In
                        </button>
                      ) : bk.status === "Checked In" ? (
                        <button
                          type="button"
                          onClick={() => {
                            updateBookingStatus(bk.id, "Checked Out");
                            notify(
                              `${bk.guestName} checked out. Room #${bk.roomNumber} sent to Housekeeping queue.`
                            );
                          }}
                          className="rounded-full border border-[#b88635] px-4 py-1.5 text-xs font-semibold text-[#a87516] hover:bg-[#b88635] hover:text-white"
                        >
                          Check Out &amp; Clean
                        </button>
                      ) : (
                        <span className="text-xs text-[#77727f]">Completed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Room Status & Dispatch Board */}
      {(activeTab === "rooms" || activeTab === "front-desk") && (
        <div className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a87516]">
              LIVE ROOM BOARD
            </span>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#171717]">
              Suites Status &amp; Task Dispatch
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <div
                key={room.id}
                className="flex flex-col justify-between rounded-2xl border border-[#b88635]/15 bg-[#faf7f2]/70 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#a87516]">
                      Room #{room.number} • {room.floor}
                    </p>
                    <h3 className="font-serif text-lg font-semibold text-[#171717]">
                      {room.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#77727f]">
                      {room.housekeeping}
                    </p>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                      roomStatusStyles[room.status] ||
                      roomStatusStyles.Available
                    }`}
                  >
                    {room.status}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-[#e8dcc8] pt-3">
                  <button
                    type="button"
                    onClick={() => setCleaningModalRoom(room)}
                    className="rounded-full border border-[#b88635]/40 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#a87516] hover:bg-[#b88635] hover:text-white"
                  >
                    Assign Cleaning
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLaundryForm((p) => ({
                        ...p,
                        roomNumber: room.number,
                      }));
                      setLaundryModal(true);
                    }}
                    className="rounded-full border border-[#080d16]/20 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#171717] hover:bg-[#080d16] hover:text-[#d6a64c]"
                  >
                    Request Laundry
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Walk-In Booking Modal */}
      {showWalkIn && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Walk-in Check-in"
        >
          <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#d6a64c]/40 bg-[#faf7f2] p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setShowWalkIn(false)}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#e3d2b4] text-sm hover:bg-[#b88635] hover:text-white"
            >
              ✕
            </button>
            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a87516]">
              RECEPTION DESK
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold">
              Walk-In Guest Check-In
            </h3>

            <form onSubmit={handleWalkInSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Guest Name
                  </label>
                  <input
                    type="text"
                    required
                    value={walkInForm.guestName}
                    onChange={(e) =>
                      setWalkInForm((p) => ({
                        ...p,
                        guestName: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={walkInForm.email}
                    onChange={(e) =>
                      setWalkInForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Select Room
                  </label>
                  <select
                    value={walkInForm.roomNumber}
                    onChange={(e) => {
                      const rm = rooms.find((r) => r.number === e.target.value);
                      setWalkInForm((p) => ({
                        ...p,
                        roomNumber: e.target.value,
                        total: rm ? String(rm.price * 2) : p.total,
                      }));
                    }}
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  >
                    {rooms.map((rm) => (
                      <option key={rm.id} value={rm.number}>
                        #{rm.number} — {rm.name} ({rm.status})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Total ($)
                  </label>
                  <input
                    type="number"
                    min="50"
                    required
                    value={walkInForm.total}
                    onChange={(e) =>
                      setWalkInForm((p) => ({ ...p, total: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] py-3 text-sm font-medium text-white shadow-md hover:brightness-110"
              >
                Check In Guest Now →
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Dispatch Cleaning Task Modal */}
      {cleaningModalRoom && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Send Cleaning Task"
        >
          <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#d6a64c]/40 bg-[#faf7f2] p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setCleaningModalRoom(null)}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#e3d2b4] text-sm hover:bg-[#b88635] hover:text-white"
            >
              ✕
            </button>
            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a87516]">
              HOUSEKEEPING DISPATCH
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold">
              Assign Room #{cleaningModalRoom.number}
            </h3>

            <form onSubmit={handleDispatchCleaning} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                  Select Room
                </label>
                <select
                  value={cleaningModalRoom.id}
                  onChange={(e) => {
                    const rm = rooms.find((r) => r.id === e.target.value);
                    if (rm) setCleaningModalRoom(rm);
                  }}
                  className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                >
                  {rooms.map((rm) => (
                    <option key={rm.id} value={rm.id}>
                      Room #{rm.number} — {rm.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                  Housekeeping Worker
                </label>
                <select
                  value={cleaningForm.staffId}
                  onChange={(e) =>
                    setCleaningForm((p) => ({ ...p, staffId: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                >
                  {housekeepingWorkers.map((w) => {
                    const count = housekeepingTasks.filter(
                      (t) => t.assignedToId === w.id && t.status !== "Completed"
                    ).length;
                    return (
                      <option key={w.id} value={w.id}>
                        {w.name} ({count} active tasks • {w.status})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Priority
                  </label>
                  <select
                    value={cleaningForm.priority}
                    onChange={(e) =>
                      setCleaningForm((p) => ({
                        ...p,
                        priority: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  >
                    <option>Urgent</option>
                    <option>Standard</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Due Time
                  </label>
                  <input
                    type="text"
                    value={cleaningForm.dueTime}
                    onChange={(e) =>
                      setCleaningForm((p) => ({
                        ...p,
                        dueTime: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                  Instructions
                </label>
                <textarea
                  rows="2"
                  value={cleaningForm.notes}
                  onChange={(e) =>
                    setCleaningForm((p) => ({ ...p, notes: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] py-3 text-sm font-medium text-white shadow-md hover:brightness-110"
              >
                Send to Housekeeping To-Do →
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Dispatch Laundry Task Modal */}
      {laundryModal && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Send Laundry Task"
        >
          <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#d6a64c]/40 bg-[#faf7f2] p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setLaundryModal(false)}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#e3d2b4] text-sm hover:bg-[#b88635] hover:text-white"
            >
              ✕
            </button>
            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a87516]">
              LAUNDRY DISPATCH
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold">
              Send Daily Laundry Task
            </h3>

            <form onSubmit={handleDispatchLaundry} className="mt-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Room #
                  </label>
                  <select
                    value={laundryForm.roomNumber}
                    onChange={(e) =>
                      setLaundryForm((p) => ({
                        ...p,
                        roomNumber: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  >
                    {rooms.map((rm) => (
                      <option key={rm.id} value={rm.number}>
                        Room #{rm.number}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Assign Laundry Staff
                  </label>
                  <select
                    value={laundryForm.assignedToId}
                    onChange={(e) =>
                      setLaundryForm((p) => ({
                        ...p,
                        assignedToId: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  >
                    {laundryWorkers.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.name} ({w.status})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                  Items / Garments
                </label>
                <input
                  type="text"
                  required
                  value={laundryForm.items}
                  onChange={(e) =>
                    setLaundryForm((p) => ({ ...p, items: e.target.value }))
                  }
                  placeholder="e.g. 2 Suits Dry Clean, 4 Towels"
                  className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Service Type
                  </label>
                  <select
                    value={laundryForm.serviceType}
                    onChange={(e) =>
                      setLaundryForm((p) => ({
                        ...p,
                        serviceType: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  >
                    <option>Express (2 Hours)</option>
                    <option>Same-Day Wash &amp; Press</option>
                    <option>Dry Clean Delicate</option>
                    <option>Suite Linen Refresh</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Priority
                  </label>
                  <select
                    value={laundryForm.priority}
                    onChange={(e) =>
                      setLaundryForm((p) => ({
                        ...p,
                        priority: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  >
                    <option>Urgent</option>
                    <option>Standard</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] py-3 text-sm font-medium text-white shadow-md hover:brightness-110"
              >
                Send to Laundry To-Do →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
