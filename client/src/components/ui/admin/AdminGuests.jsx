import { useState } from "react";
import { useHms } from "../../../features/admin/HmsContext";

const tiers = ["All", "VIP Gold", "Corporate", "Member"];

const tierStyles = {
  "VIP Gold": "bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white",
  Corporate: "bg-[#080d16] text-[#d6a64c]",
  Member: "bg-[#f5e8d4] text-[#a87516]",
};

export const AdminGuests = () => {
  const { guests, addGuest } = useHms();
  const [tierFilter, setTierFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "Karachi",
    tier: "Member",
    preferences: "",
  });

  const filteredGuests = guests.filter((g) => {
    const matchesTier = tierFilter === "All" || g.tier === tierFilter;
    const matchesSearch =
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.email.toLowerCase().includes(search.toLowerCase()) ||
      g.city.toLowerCase().includes(search.toLowerCase());
    return matchesTier && matchesSearch;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addGuest(form);
    setShowAdd(false);
    setForm({
      name: "",
      email: "",
      phone: "",
      city: "Karachi",
      tier: "Member",
      preferences: "",
    });
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 rounded-3xl border border-[#b88635]/15 bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {tiers.map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setTierFilter(tier)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                tierFilter === tier
                  ? "border-[#b88635] bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-sm"
                  : "border-[#b88635]/20 bg-[#faf7f2] text-[#5c5763] hover:border-[#b88635]"
              }`}
            >
              {tier}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search guest or city..."
            className="rounded-full border border-[#e2d2b7] bg-[#faf7f2] px-4 py-2 text-xs text-[#171717] outline-none focus:border-[#b88635] sm:w-56"
          />
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-110"
          >
            + Add Guest Profile
          </button>
        </div>
      </div>

      {/* Guest Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filteredGuests.map((guest) => (
          <div
            key={guest.id}
            className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition-all hover:border-[#b88635]/45"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold tracking-wider text-[#a87516]">
                  {guest.id} • {guest.city}
                </span>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#171717]">
                  {guest.name}
                </h3>
                <p className="mt-1 text-xs text-[#77727f]">
                  {guest.email} • {guest.phone}
                </p>
              </div>
              <span
                className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                  tierStyles[guest.tier] || tierStyles.Member
                }`}
              >
                {guest.tier}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-[#faf7f2] p-3.5">
              <div>
                <p className="text-[11px] text-[#77727f]">Total Stays</p>
                <p className="font-serif text-lg font-semibold text-[#171717]">
                  {guest.stays} Visits
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#77727f]">Lifetime Spend</p>
                <p className="font-serif text-lg font-semibold text-[#b88635]">
                  ${guest.totalSpent.toLocaleString()}
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs text-[#5c5763]">
              <strong className="text-[#171717]">Preferences:</strong>{" "}
              {guest.preferences || "Standard suite setup"}
            </p>
          </div>
        ))}
      </div>

      {/* Add Guest Modal */}
      {showAdd && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Add Guest Profile"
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
              GUEST CRM
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold">
              Register New Guest
            </h3>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="Guest full name"
                  className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Phone
                  </label>
                  <input
                    type="text"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="+92 300 ..."
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, city: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Tier
                  </label>
                  <select
                    value={form.tier}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, tier: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  >
                    <option>Member</option>
                    <option>Corporate</option>
                    <option>VIP Gold</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                  Preferences
                </label>
                <input
                  type="text"
                  value={form.preferences}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, preferences: e.target.value }))
                  }
                  placeholder="e.g. Ocean view, extra pillows"
                  className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] py-3 text-sm font-medium text-white shadow-md transition-all hover:brightness-110"
              >
                Save Guest →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
