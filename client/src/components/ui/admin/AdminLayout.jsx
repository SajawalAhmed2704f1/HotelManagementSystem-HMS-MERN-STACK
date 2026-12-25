import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../../../assets/images/horizentalLogo1.png";
import p1 from "../../../assets/images/p1.jpg";

const adminNavItems = [
  { label: "Dashboard", to: "/admin", icon: "overview", end: true },
  { label: "Rooms & Suites", to: "/admin/rooms", icon: "rooms" },
  { label: "Bookings", to: "/admin/bookings", icon: "bookings" },
  { label: "Dining Orders", to: "/admin/dining", icon: "dining" },
  { label: "Staff & Shifts", to: "/admin/staff", icon: "staff" },
  { label: "Billing & Invoices", to: "/admin/billing", icon: "billing" },
];

const NavIcon = ({ type }) => {
  const icons = {
    overview: (
      <>
        <rect x="3" y="3" width="7" height="9" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="16" width="7" height="5" rx="1.5" />
      </>
    ),
    rooms: (
      <>
        <path d="M3 7v11M21 18v-7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v7M3 14h18" />
        <path d="M7 10V8a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2" />
      </>
    ),
    bookings: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    dining: (
      <>
        <path d="M7 3v7a2.5 2.5 0 0 0 5 0V3M9.5 3v18" />
        <path d="M16.5 3v18M16.5 3c2.5 2 2.5 6 0 8" />
      </>
    ),
    staff: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
      </>
    ),
    billing: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20M6 15h4" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      {icons[type]}
    </svg>
  );
};

const navLinkClass = ({ isActive }) =>
  `flex items-center gap-3.5 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
    isActive
      ? "bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-[0_8px_20px_rgba(214,166,76,0.28)]"
      : "text-white/75 hover:bg-white/5 hover:text-[#d6a64c]"
  }`;

const SidebarContent = ({ onClose }) => (
  <div className="flex h-full flex-col justify-between bg-[#080d16] px-5 py-6 text-white">
    <div>
      {/* Brand */}
      <div className="mb-8 flex items-center justify-between gap-2">
        <Link
          to="/"
          className="flex items-center rounded-2xl border border-[#d6a64c]/40 bg-[#faf7f2] px-3.5 py-2 shadow-md"
        >
          <img
            src={Logo}
            alt="Luxury Star Hotel"
            className="h-8 w-auto object-contain"
          />
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sidebar"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d6a64c]/30 text-white/80 hover:text-[#d6a64c] lg:hidden"
        >
          ✕
        </button>
      </div>

      <p className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-[3px] text-[#e5b45b]">
        HMS Control Panel
      </p>

      {/* Nav Links */}
      <nav className="space-y-1.5">
        {adminNavItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onClose}
            className={navLinkClass}
          >
            <NavIcon type={item.icon} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <p className="mb-3 mt-6 px-2 text-[11px] font-semibold uppercase tracking-[3px] text-white/45">
        Staff Portals
      </p>
      <nav className="space-y-1.5">
        <Link
          to="/receptionist"
          onClick={onClose}
          className="block rounded-xl px-4 py-2.5 text-xs font-medium text-white/75 transition-colors hover:bg-white/5 hover:text-[#d6a64c]"
        >
          Receptionist Desk →
        </Link>
        <Link
          to="/housekeeping"
          onClick={onClose}
          className="block rounded-xl px-4 py-2.5 text-xs font-medium text-white/75 transition-colors hover:bg-white/5 hover:text-[#d6a64c]"
        >
          Housekeeping To-Do →
        </Link>
        <Link
          to="/laundry"
          onClick={onClose}
          className="block rounded-xl px-4 py-2.5 text-xs font-medium text-white/75 transition-colors hover:bg-white/5 hover:text-[#d6a64c]"
        >
          Laundry To-Do →
        </Link>
      </nav>
    </div>

    {/* Bottom Footer Link */}
    <div className="mt-8 border-t border-white/10 pt-5">
      <Link
        to="/"
        className="flex items-center justify-between rounded-2xl border border-[#d6a64c]/35 bg-[#101729] px-4 py-3 text-xs font-medium text-[#f3d28e] transition-colors hover:bg-[#d6a64c] hover:text-[#080d16]"
      >
        <span>Back to Hotel Website</span>
        <span>↗</span>
      </Link>
    </div>
  </div>
);

export const AdminLayout = ({ title, subtitle, children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#faf7f2] text-[#171717]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-72 shrink-0 border-r border-[#d6a64c]/20 lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          <SidebarContent onClose={() => setSidebarOpen(false)} />
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-[100] flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] overflow-y-auto border-r border-[#d6a64c]/30 shadow-2xl">
            <SidebarContent onClose={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-[#b88635]/15 bg-white/90 px-4 py-4 backdrop-blur-md sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open admin menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#b88635]/30 bg-[#faf7f2] text-[#171717] transition-colors hover:border-[#b88635] hover:text-[#b88635] lg:hidden"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <div>
                <h1 className="font-serif text-2xl font-semibold text-[#171717] sm:text-3xl">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs text-[#77727f] sm:text-sm">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/admin/bookings"
                className="hidden rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-110 sm:inline-flex"
              >
                + New Reservation
              </Link>

              <div className="flex items-center gap-2.5 rounded-full border border-[#b88635]/20 bg-[#faf7f2] py-1 pl-1.5 pr-3">
                <img
                  src={p1}
                  alt="Admin"
                  className="h-8 w-8 rounded-full border border-[#d6a64c] object-cover"
                />
                <div className="hidden text-left sm:block">
                  <p className="text-xs font-semibold text-[#171717]">
                    Hotel Manager
                  </p>
                  <p className="text-[10px] text-[#a87516]">Admin Console</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
};
