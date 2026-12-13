import { useState } from "react";
import { useHms } from "../../../features/admin/HmsContext";

const statuses = ["All", "Available", "Occupied", "Cleaning", "Maintenance"];

const statusStyles = {
  Available: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Occupied: "bg-amber-50 text-[#a87516] border-[#d6a64c]/40",
  Cleaning: "bg-sky-50 text-sky-700 border-sky-200",
  Maintenance: "bg-rose-50 text-rose-700 border-rose-200",
};

export const AdminRooms = () => {
  const { rooms, addRoom, updateRoomStatus } = useHms();
  const [filterStatus, setFilterStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    number: "",
    name: "",
    category: "Deluxe Rooms",
    floor: "1st Floor",
    price: "280",
    capacity: "2",
    status: "Available",
  });

  const filteredRooms = rooms.filter((room) => {
    const matchesStatus =
      filterStatus === "All" || room.status === filterStatus;
    const matchesSearch =
      room.number.toLowerCase().includes(search.toLowerCase()) ||
      room.name.toLowerCase().includes(search.toLowerCase()) ||
      room.category.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addRoom(form);
    setForm({
      number: "",
      name: "",
      category: "Deluxe Rooms",
      floor: "1st Floor",
      price: "280",
      capacity: "2",
      status: "Available",
    });
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 rounded-3xl border border-[#b88635]/15 bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {statuses.map((st) => (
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
            placeholder="Search room # or suite..."
            className="rounded-full border border-[#e2d2b7] bg-[#faf7f2] px-4 py-2 text-xs text-[#171717] outline-none focus:border-[#b88635] sm:w-56"
          />
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-110"
          >
            + Add Room
          </button>
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredRooms.map((room) => (
          <div
            key={room.id}
            className="flex flex-col justify-between rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition-all hover:border-[#b88635]/45"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[2px] text-[#a87516]">
                    Room #{room.number} • {room.floor}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#171717]">
                    {room.name}
                  </h3>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                    statusStyles[room.status] || statusStyles.Available
                  }`}
                >
                  {room.status}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-[#faf7f2] p-3 text-center">
                <div>
                  <p className="text-[11px] text-[#77727f]">Rate</p>
                  <p className="font-serif text-base font-semibold text-[#171717]">
                    ${room.price}/nt
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#77727f]">Capacity</p>
                  <p className="font-serif text-base font-semibold text-[#171717]">
                    {room.capacity} Guests
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#77727f]">Housekeeping</p>
                  <p className="text-xs font-semibold text-[#a87516]">
                    {room.housekeeping}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#f0e5d3] pt-4">
              <label className="text-xs font-medium text-[#77727f]">
                Update Status:
              </label>
              <select
                value={room.status}
                onChange={(e) => updateRoomStatus(room.id, e.target.value)}
                className="rounded-xl border border-[#e2d2b7] bg-[#faf7f2] px-3 py-1.5 text-xs font-medium text-[#171717] outline-none focus:border-[#b88635]"
              >
                <option>Available</option>
                <option>Occupied</option>
                <option>Cleaning</option>
                <option>Maintenance</option>
              </select>
            </div>
          </div>
        ))}
      </div>

      {/* Add Room Modal */}
      {showAdd && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Add Room"
        >
          <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#d6a64c]/40 bg-[#faf7f2] p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#e3d2b4] text-sm hover:bg-[#b88635] hover:text-white"
            >
              ✕
            </button>
            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a87516]">
              INVENTORY
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold">
              Add New Room / Suite
            </h3>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Room Number
                  </label>
                  <input
                    type="text"
                    required
                    value={form.number}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, number: e.target.value }))
                    }
                    placeholder="e.g. 305"
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Floor
                  </label>
                  <input
                    type="text"
                    required
                    value={form.floor}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, floor: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                  Suite Title
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="e.g. Executive Skyline Suite"
                  className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, category: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-2.5 py-2.5 text-xs outline-none focus:border-[#b88635]"
                  >
                    <option>Deluxe Rooms</option>
                    <option>Executive Suites</option>
                    <option>Presidential</option>
                    <option>Family Villas</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Rate ($)
                  </label>
                  <input
                    type="number"
                    min="50"
                    required
                    value={form.price}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, price: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Guests
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    required
                    value={form.capacity}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, capacity: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] py-3 text-sm font-medium text-white shadow-md transition-all hover:brightness-110"
              >
                Save Room →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
