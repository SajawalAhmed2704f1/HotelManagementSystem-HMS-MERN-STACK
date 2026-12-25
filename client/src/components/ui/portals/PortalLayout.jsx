import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../../../assets/images/horizentalLogo1.png";
import p2 from "../../../assets/images/p2.jpg";

const portalSwitchLinks = [
  { label: "Receptionist Desk", to: "/receptionist" },
  { label: "Housekeeping To-Do", to: "/housekeeping" },
  { label: "Laundry To-Do", to: "/laundry" },
  { label: "Admin Console", to: "/admin" },
];

const linkClass = ({ isActive }) =>
  `flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
    isActive
      ? "bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-[0_8px_20px_rgba(214,166,76,0.28)]"
      : "text-white/75 hover:bg-white/5 hover:text-[#d6a64c]"
  }`;

const PortalSidebar = ({ portalLabel, navItems, onClose }) => (
  <div className="flex h-full flex-col justify-between bg-[#080d16] px-5 py-6 text-white">
    <div>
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
        {portalLabel}
      </p>

      {navItems && navItems.length > 0 && (
        <nav className="mb-6 space-y-1.5">
          {navItems.map((item) =>
            item.to ? (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={linkClass}
              >
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span className="rounded-full bg-black/20 px-2 py-0.5 text-xs">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ) : (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  item.onClick?.();
                  onClose();
                }}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium transition-all duration-200 ${
                  item.active
                    ? "bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-[0_8px_20px_rgba(214,166,76,0.28)]"
                    : "text-white/75 hover:bg-white/5 hover:text-[#d6a64c]"
                }`}
              >
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span className="rounded-full bg-black/20 px-2 py-0.5 text-xs">
                    {item.badge}
                  </span>
                )}
              </button>
            )
          )}
        </nav>
      )}

      <p className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-[3px] text-white/45">
        Switch Staff Portal
      </p>
      <nav className="space-y-1.5">
        {portalSwitchLinks.map((portal) => (
          <NavLink
            key={portal.to}
            to={portal.to}
            onClick={onClose}
            className={({ isActive }) =>
              `block rounded-xl px-4 py-2.5 text-xs font-medium transition-colors ${
                isActive
                  ? "border border-[#d6a64c]/40 bg-[#d6a64c]/15 text-[#f3d28e]"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            {portal.label}
          </NavLink>
        ))}
      </nav>
    </div>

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

export const PortalLayout = ({
  portalLabel,
  title,
  subtitle,
  roleName,
  roleTitle,
  navItems,
  headerActions,
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#faf7f2] text-[#171717]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-72 shrink-0 border-r border-[#d6a64c]/20 lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          <PortalSidebar
            portalLabel={portalLabel}
            navItems={navItems}
            onClose={() => setSidebarOpen(false)}
          />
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
            <PortalSidebar
              portalLabel={portalLabel}
              navItems={navItems}
              onClose={() => setSidebarOpen(false)}
            />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-[#b88635]/15 bg-white/90 px-4 py-4 backdrop-blur-md sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open menu"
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
              {headerActions}

              <div className="flex items-center gap-2.5 rounded-full border border-[#b88635]/20 bg-[#faf7f2] py-1 pl-1.5 pr-3">
                <img
                  src={p2}
                  alt={roleName}
                  className="h-8 w-8 rounded-full border border-[#d6a64c] object-cover"
                />
                <div className="hidden text-left sm:block">
                  <p className="text-xs font-semibold text-[#171717]">
                    {roleName}
                  </p>
                  <p className="text-[10px] text-[#a87516]">{roleTitle}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
};
