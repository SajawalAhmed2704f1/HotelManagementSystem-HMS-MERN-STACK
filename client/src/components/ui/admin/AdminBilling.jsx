import { useState } from "react";
import { useHms } from "../../../features/admin/HmsContext";

const invoiceStatuses = ["All", "Paid", "Partial", "Pending"];

const invoiceBadge = {
  Paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Partial: "bg-amber-50 text-[#a87516] border-[#d6a64c]/40",
  Pending: "bg-rose-50 text-rose-700 border-rose-200",
};

export const AdminBilling = () => {
  const { invoices, updateInvoiceStatus } = useHms();
  const [filter, setFilter] = useState("All");

  const filteredInvoices =
    filter === "All"
      ? invoices
      : invoices.filter((inv) => inv.status === filter);

  const collectedTotal = invoices
    .filter((i) => i.status === "Paid")
    .reduce((sum, i) => sum + i.total, 0);
  const outstandingTotal = invoices
    .filter((i) => i.status !== "Paid")
    .reduce((sum, i) => sum + i.total, 0);

  return (
    <div className="space-y-6">
      {/* Billing Summary Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-[2px] text-[#a87516]">
            COLLECTED REVENUE
          </span>
          <p className="mt-3 font-serif text-3xl font-semibold text-[#171717]">
            ${collectedTotal.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-emerald-700">Settled folios</p>
        </div>

        <div className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-[2px] text-[#a87516]">
            OUTSTANDING BALANCE
          </span>
          <p className="mt-3 font-serif text-3xl font-semibold text-[#171717]">
            ${outstandingTotal.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-[#77727f]">Pending / partial folios</p>
        </div>

        <div className="rounded-3xl border border-[#d6a64c]/30 bg-[#080d16] p-6 text-white shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-[2px] text-[#e5b45b]">
            TOTAL INVOICES
          </span>
          <p className="mt-3 font-serif text-3xl font-semibold text-white">
            {invoices.length}
          </p>
          <p className="mt-1 text-xs text-white/70">Active billing cycle</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 rounded-3xl border border-[#b88635]/15 bg-white p-5 shadow-sm">
        {invoiceStatuses.map((st) => (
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

      {/* Invoices Table */}
      <div className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#f0e5d3] text-xs font-semibold uppercase tracking-wider text-[#77727f]">
                <th className="pb-3 pr-4">Invoice</th>
                <th className="pb-3 pr-4">Guest &amp; Booking</th>
                <th className="pb-3 pr-4">Room</th>
                <th className="pb-3 pr-4">Dining</th>
                <th className="pb-3 pr-4">Tax</th>
                <th className="pb-3 pr-4">Total</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 text-right">Settlement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f5ece0]">
              {filteredInvoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#faf7f2]/60">
                  <td className="py-4 pr-4 font-semibold text-[#171717]">
                    {inv.id}
                    <p className="text-xs font-normal text-[#77727f]">
                      {inv.date}
                    </p>
                  </td>
                  <td className="py-4 pr-4">
                    <p className="font-medium text-[#171717]">
                      {inv.guestName}
                    </p>
                    <p className="text-xs text-[#77727f]">
                      {inv.bookingId} • {inv.category}
                    </p>
                  </td>
                  <td className="py-4 pr-4 text-[#5c5763]">
                    ${inv.roomCharges}
                  </td>
                  <td className="py-4 pr-4 text-[#5c5763]">
                    ${inv.diningCharges}
                  </td>
                  <td className="py-4 pr-4 text-[#5c5763]">${inv.tax}</td>
                  <td className="py-4 pr-4 font-semibold text-[#171717]">
                    ${inv.total}
                  </td>
                  <td className="py-4 pr-4">
                    <span
                      className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${
                        invoiceBadge[inv.status] || invoiceBadge.Pending
                      }`}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    {inv.status !== "Paid" ? (
                      <button
                        type="button"
                        onClick={() => updateInvoiceStatus(inv.id, "Paid")}
                        className="rounded-full bg-[#b88635] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#95671f]"
                      >
                        Mark Paid
                      </button>
                    ) : (
                      <span className="text-xs font-semibold text-emerald-700">
                        ✓ Settled
                      </span>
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
