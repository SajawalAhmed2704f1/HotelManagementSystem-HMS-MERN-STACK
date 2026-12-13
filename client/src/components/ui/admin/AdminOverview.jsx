import { Link } from "react-router-dom";
import { useHms } from "../../../features/admin/HmsContext";

const statusBadge = {
  "Checked In": "bg-emerald-50 text-emerald-700 border-emerald-200",
  Confirmed: "bg-amber-50 text-[#a87516] border-[#d6a64c]/40",
  Pending: "bg-stone-100 text-stone-700 border-stone-200",
  "Checked Out": "bg-slate-100 text-slate-600 border-slate-200",
  Cancelled: "bg-rose-50 text-rose-700 border-rose-200",
};

export const AdminOverview = () => {
  const { rooms, bookings, diningOrders, invoices, staff, updateBookingStatus } =
    useHms();

  const occupiedCount = rooms.filter((r) => r.status === "Occupied").length;
  const availableCount = rooms.filter((r) => r.status === "Available").length;
  const cleaningCount = rooms.filter((r) => r.status === "Cleaning").length;
  const maintenanceCount = rooms.filter((r) => r.status === "Maintenance").length;
  const occupancyRate = rooms.length
    ? Math.round((occupiedCount / rooms.length) * 100)
    : 0;

  const activeCheckIns = bookings.filter(
    (b) => b.status === "Checked In"
  ).length;
  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.total, 0);
  const pendingBalance = invoices
    .filter((inv) => inv.status !== "Paid")
    .reduce((sum, inv) => sum + inv.total, 0);

  const kpis = [
    {
      label: "Total Folio Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      note: `$${pendingBalance.toLocaleString()} pending settlement`,
      accent: "from-[#b88635] to-[#d6a64c]",
    },
    {
      label: "Occupancy Rate",
      value: `${occupancyRate}%`,
      note: `${occupiedCount} of ${rooms.length} suites occupied`,
      accent: "from-[#080d16] to-[#1d273b]",
    },
    {
      label: "Active Check-Ins",
      value: String(activeCheckIns),
      note: `${bookings.filter((b) => b.status === "Confirmed").length} arriving today`,
      accent: "from-[#b88635] to-[#d6a64c]",
    },
    {
      label: "Available Suites",
      value: String(availableCount),
      note: `${cleaningCount} cleaning • ${maintenanceCount} maintenance`,
      accent: "from-[#080d16] to-[#1d273b]",
    },
  ];

  const roomStats = [
    { label: "Occupied", count: occupiedCount, color: "bg-[#b88635]" },
    { label: "Available", count: availableCount, color: "bg-emerald-600" },
    { label: "Cleaning", count: cleaningCount, color: "bg-amber-400" },
    { label: "Maintenance", count: maintenanceCount, color: "bg-rose-500" },
  ];

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b88635]/40"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[2px] text-[#a87516]">
                {kpi.label}
              </span>
              <span
                className={`h-2.5 w-8 rounded-full bg-gradient-to-r ${kpi.accent}`}
              />
            </div>
            <p className="mt-4 font-serif text-3xl font-semibold text-[#171717] md:text-4xl">
              {kpi.value}
            </p>
            <p className="mt-2 text-xs text-[#77727f]">{kpi.note}</p>
          </div>
        ))}
      </div>

      {/* Room Status + Quick Operations */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Room Status Breakdown */}
        <div className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a87516]">
                LIVE INVENTORY
              </span>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#171717]">
                Room &amp; Suite Status
              </h2>
            </div>
            <Link
              to="/admin/rooms"
              className="rounded-full border border-[#b88635]/40 px-4 py-2 text-xs font-semibold text-[#a87516] transition-colors hover:bg-[#b88635] hover:text-white"
            >
              Manage Rooms →
            </Link>
          </div>

          <div className="mt-6 space-y-4">
            {roomStats.map((item) => {
              const pct = rooms.length
                ? Math.round((item.count / rooms.length) * 100)
                : 0;
              return (
                <div key={item.label}>
                  <div className="mb-1.5 flex items-center justify-between text-xs font-medium">
                    <span className="text-[#171717]">{item.label}</span>
                    <span className="text-[#77727f]">
                      {item.count} rooms ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#faf7f2]">
                    <div
                      className={`h-full rounded-full ${item.color} transition-all duration-500`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Operations Snapshot */}
        <div className="rounded-3xl border border-[#d6a64c]/30 bg-[#080d16] p-6 text-white shadow-xl">
          <span className="text-xs font-semibold uppercase tracking-[3px] text-[#e5b45b]">
            SHIFT &amp; DINING PULSE
          </span>
          <h2 className="mt-1 font-serif text-2xl font-semibold">
            Daily Operations
          </h2>

          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/70">Staff On Duty</span>
                <span className="font-serif text-xl font-semibold text-[#d6a64c]">
                  {staff.filter((s) => s.status === "On Duty").length} /{" "}
                  {staff.length}
                </span>
              </div>
              <Link
                to="/admin/staff"
                className="mt-2 inline-block text-xs font-medium text-[#f3d28e] hover:underline"
              >
                View Shift Roster →
              </Link>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/70">
                  Active Dining Orders
                </span>
                <span className="font-serif text-xl font-semibold text-[#d6a64c]">
                  {diningOrders.filter((d) => d.status !== "Served").length}
                </span>
              </div>
              <Link
                to="/admin/dining"
                className="mt-2 inline-block text-xs font-medium text-[#f3d28e] hover:underline"
              >
                Open Kitchen Queue →
              </Link>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/70">Unpaid Invoices</span>
                <span className="font-serif text-xl font-semibold text-[#d6a64c]">
                  {invoices.filter((i) => i.status !== "Paid").length}
                </span>
              </div>
              <Link
                to="/admin/billing"
                className="mt-2 inline-block text-xs font-medium text-[#f3d28e] hover:underline"
              >
                Review Billing →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Front Desk Bookings */}
      <div className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a87516]">
              FRONT DESK
            </span>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#171717]">
              Recent Reservations
            </h2>
          </div>
          <Link
            to="/admin/bookings"
            className="rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-110"
          >
            All Reservations →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#f0e5d3] text-xs font-semibold uppercase tracking-wider text-[#77727f]">
                <th className="pb-3 pr-4">Booking ID</th>
                <th className="pb-3 pr-4">Guest</th>
                <th className="pb-3 pr-4">Suite</th>
                <th className="pb-3 pr-4">Stay Dates</th>
                <th className="pb-3 pr-4">Total</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f5ece0]">
              {bookings.slice(0, 5).map((bk) => (
                <tr key={bk.id} className="hover:bg-[#faf7f2]/60">
                  <td className="py-3.5 pr-4 font-semibold text-[#171717]">
                    {bk.id}
                  </td>
                  <td className="py-3.5 pr-4">
                    <p className="font-medium text-[#171717]">{bk.guestName}</p>
                    <p className="text-xs text-[#77727f]">{bk.email}</p>
                  </td>
                  <td className="py-3.5 pr-4 text-[#5c5763]">
                    #{bk.roomNumber} • {bk.roomName}
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-[#77727f]">
                    {bk.checkIn} → {bk.checkOut}
                  </td>
                  <td className="py-3.5 pr-4 font-semibold text-[#171717]">
                    ${bk.total}
                  </td>
                  <td className="py-3.5 pr-4">
                    <span
                      className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${
                        statusBadge[bk.status] || statusBadge.Pending
                      }`}
                    >
                      {bk.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    {bk.status === "Confirmed" || bk.status === "Pending" ? (
                      <button
                        type="button"
                        onClick={() => updateBookingStatus(bk.id, "Checked In")}
                        className="rounded-full bg-[#b88635] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#95671f]"
                      >
                        Check In
                      </button>
                    ) : bk.status === "Checked In" ? (
                      <button
                        type="button"
                        onClick={() =>
                          updateBookingStatus(bk.id, "Checked Out")
                        }
                        className="rounded-full border border-[#b88635] px-3.5 py-1.5 text-xs font-semibold text-[#a87516] transition-colors hover:bg-[#b88635] hover:text-white"
                      >
                        Check Out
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
    </div>
  );
};
