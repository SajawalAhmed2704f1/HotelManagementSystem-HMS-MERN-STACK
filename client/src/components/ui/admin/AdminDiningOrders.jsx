import { useState } from "react";
import { useHms } from "../../../features/admin/HmsContext";

const orderStatuses = ["All", "Preparing", "Confirmed", "Served"];

const orderStyles = {
  Preparing: "bg-amber-50 text-[#a87516] border-[#d6a64c]/40",
  Confirmed: "bg-sky-50 text-sky-700 border-sky-200",
  Served: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export const AdminDiningOrders = () => {
  const { diningOrders, addDiningOrder, updateDiningOrderStatus } = useHms();
  const [filter, setFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    guestName: "",
    roomOrTable: "Room 101 (In-Room)",
    items: "",
    amount: "75",
  });

  const filteredOrders =
    filter === "All"
      ? diningOrders
      : diningOrders.filter((order) => order.status === filter);

  const handleSubmit = (e) => {
    e.preventDefault();
    addDiningOrder(form);
    setShowAdd(false);
    setForm({
      guestName: "",
      roomOrTable: "Room 101 (In-Room)",
      items: "",
      amount: "75",
    });
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 rounded-3xl border border-[#b88635]/15 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {orderStatuses.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                filter === st
                  ? "border-[#b88635] bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-sm"
                  : "border-[#b88635]/20 bg-[#faf7f2] text-[#5c5763] hover:border-[#b88635]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowAdd(true)}
          className="w-fit rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-110"
        >
          + New Dining Order
        </button>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredOrders.map((order) => (
          <div
            key={order.id}
            className="flex flex-col justify-between rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)]"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#a87516]">
                    {order.id} • {order.time}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#171717]">
                    {order.guestName}
                  </h3>
                  <p className="text-xs font-medium text-[#77727f]">
                    {order.roomOrTable}
                  </p>
                </div>

                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                    orderStyles[order.status] || orderStyles.Preparing
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="mt-4 rounded-2xl bg-[#faf7f2] p-4 text-xs leading-6 text-[#5c5763]">
                {order.items}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#f0e5d3] pt-4">
              <span className="font-serif text-lg font-semibold text-[#171717]">
                ${order.amount}
              </span>

              <div className="flex gap-2">
                {order.status !== "Served" ? (
                  <button
                    type="button"
                    onClick={() => updateDiningOrderStatus(order.id, "Served")}
                    className="rounded-full bg-[#b88635] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#95671f]"
                  >
                    Mark Served
                  </button>
                ) : (
                  <span className="text-xs font-medium text-emerald-700">
                    ✓ Delivered
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Order Modal */}
      {showAdd && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="New Dining Order"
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
              DINING &amp; ROOM SERVICE
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold">
              Log Kitchen Order
            </h3>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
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
                  placeholder="Guest full name"
                  className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Room / Table
                  </label>
                  <input
                    type="text"
                    required
                    value={form.roomOrTable}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, roomOrTable: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Amount ($)
                  </label>
                  <input
                    type="number"
                    min="5"
                    required
                    value={form.amount}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, amount: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                  Order Items
                </label>
                <textarea
                  rows="3"
                  required
                  value={form.items}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, items: e.target.value }))
                  }
                  placeholder="e.g. Grilled Salmon, Truffle Soup, Espresso"
                  className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] py-3 text-sm font-medium text-white shadow-md transition-all hover:brightness-110"
              >
                Send to Kitchen →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
