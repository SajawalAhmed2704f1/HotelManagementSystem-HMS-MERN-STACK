import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import p1 from "../../assets/images/p1.jpg";
import p2 from "../../assets/images/p2.jpg";
import p3 from "../../assets/images/p3.jpeg";
import Logo from "../../assets/images/horizentalLogo1.png";
import { AuthModal } from "../ui/AuthModal";

const navItems = [
  { label: "Rooms & Suites", to: "/rooms" },
  { label: "Dining", to: "/dining" },
  { label: "Offers", to: "/offers" },
];

const hamburgerItems = [
  { label: "Home", to: "/" },
  { label: "Locations", hash: "#locations" },
  { label: "Rooms & Suites", to: "/rooms" },
  { label: "About Us", to: "/about" },
  { label: "Dining", to: "/dining" },
  { label: "Offers", to: "/offers" },
  { label: "Admin Dashboard", to: "/admin" },
  { label: "Receptionist Desk", to: "/receptionist" },
  { label: "Housekeeping To-Do", to: "/housekeeping" },
  { label: "Laundry To-Do", to: "/laundry" },
  { label: "Feedback", to: "/feedback" },
  { label: "Contact", to: "/contact" },
];

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [authMode, setAuthMode] = useState(null);
  const navRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
        setUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleHashNavigation = (hash) => {
    setMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const openAuthModal = (mode) => {
    setUserMenuOpen(false);
    setMenuOpen(false);
    setAuthMode(mode);
  };

  const pillClass = ({ isActive }) =>
    `whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium backdrop-blur-sm transition-all duration-300 xl:px-5 xl:py-2.5 xl:text-sm ${
      isActive
        ? "border-[#d6a64c] bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-[0_6px_20px_rgba(214,166,76,0.3)]"
        : "border-[#d6a64c]/45 bg-[#d6a64c]/5 text-[#f3d28e] hover:border-[#d6a64c] hover:bg-[#d6a64c]/20 hover:text-white"
    }`;

  return (
    <>
      <header
        ref={navRef}
        className="fixed left-0 top-0 z-50 w-full border-b border-[#d6a64c]/20 bg-[#080d16]/75 backdrop-blur-[5px]"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 md:px-10 lg:px-12">
          {/* Left: Hamburger Menu + Main Nav Pills */}
          <div className="relative flex items-center gap-2.5 xl:gap-3">
            <div
              className="relative"
              onMouseEnter={() => setMenuOpen(true)}
              onMouseLeave={() => setMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => {
                  setMenuOpen((prev) => !prev);
                  setUserMenuOpen(false);
                }}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d6a64c]/45 bg-[#101729]/80 text-[#d6a64c] transition-all duration-300 hover:bg-[#d6a64c] hover:text-[#080d16] sm:h-11 sm:w-11"
              >
                <i className="fa-solid fa-bars"></i>
              </button>

              <div
                className={`absolute left-0 top-full w-56 origin-top-left pt-2 transition-all duration-300 ${
                  menuOpen
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-2 opacity-0"
                }`}
              >
                <div className="overflow-hidden rounded-2xl border border-[#d6a64c]/30 bg-[#0d1320]/95 p-2 shadow-2xl backdrop-blur-xl">
                  {hamburgerItems.map((item) =>
                    item.to ? (
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-xl px-4 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-[#d6a64c]/15 hover:text-[#d6a64c]"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleHashNavigation(item.hash)}
                        className="block w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium text-white/85 transition-colors hover:bg-[#d6a64c]/15 hover:text-[#d6a64c]"
                      >
                        {item.label}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>

            <nav className="hidden items-center gap-2 lg:flex xl:gap-2.5">
              {navItems.map((item) =>
                item.to ? (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    end={item.to === "/"}
                    className={pillClass}
                  >
                    {item.label}
                  </NavLink>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleHashNavigation(item.hash)}
                    className="whitespace-nowrap rounded-full border border-[#d6a64c]/45 bg-[#d6a64c]/5 px-4 py-2 text-xs font-medium text-[#f3d28e] backdrop-blur-sm transition-all duration-300 hover:border-[#d6a64c] hover:bg-[#d6a64c]/20 hover:text-white xl:px-5 xl:py-2.5 xl:text-sm"
                  >
                    {item.label}
                  </button>
                )
              )}
            </nav>
          </div>

          {/* Center: Brand Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center rounded-2xl border border-[#d6a64c]/40 bg-[#faf7f2]/95 px-3 py-1.5 shadow-md transition-transform duration-300 hover:scale-[1.02] sm:px-4"
          >
            <img
              src={Logo}
              alt="Luxury Star Hotel"
              className="h-8 w-auto object-contain sm:h-10"
            />
          </Link>

          {/* Right: Satisfied Guests Pill + User Dropdown */}
          <div className="relative flex items-center gap-2 rounded-full border border-[#d6a64c]/30 bg-[#101729]/75 p-1 text-[#f3d28e] md:py-1.5 md:pl-2.5 md:pr-1.5">
            <div className="hidden items-center gap-2.5 md:flex">
              <div className="flex -space-x-3">
                <img
                  src={p1}
                  alt="Guest"
                  className="h-9 w-9 rounded-full border-2 border-[#d6a64c]/80 object-cover xl:h-10 xl:w-10"
                />
                <img
                  src={p2}
                  alt="Guest"
                  className="h-9 w-9 rounded-full border-2 border-[#d6a64c]/80 object-cover xl:h-10 xl:w-10"
                />
                <img
                  src={p3}
                  alt="Guest"
                  className="h-9 w-9 rounded-full border-2 border-[#d6a64c]/80 object-cover xl:h-10 xl:w-10"
                />
              </div>
              <p className="hidden whitespace-nowrap px-1.5 text-xs font-medium tracking-wide text-white/90 xl:block xl:text-sm">
                150+ Satisfied Guests
              </p>
            </div>

            <div
              className="relative"
              onMouseEnter={() => setUserMenuOpen(true)}
              onMouseLeave={() => setUserMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => {
                  setUserMenuOpen((prev) => !prev);
                  setMenuOpen(false);
                }}
                aria-label="Account menu"
                aria-expanded={userMenuOpen}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-md transition-transform duration-300 hover:scale-105 sm:h-10 sm:w-10"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </button>

              <div
                className={`absolute right-0 top-full w-48 origin-top-right pt-2 transition-all duration-300 ${
                  userMenuOpen
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-2 opacity-0"
                }`}
              >
                <div className="overflow-hidden rounded-2xl border border-[#d6a64c]/30 bg-[#0d1320]/95 p-2 shadow-2xl backdrop-blur-xl">
                  <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[2px] text-[#e5b45b]">
                    Guest Account
                  </p>
                  <button
                    type="button"
                    onClick={() => openAuthModal("login")}
                    className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-white/90 transition-colors hover:bg-[#d6a64c]/15 hover:text-[#d6a64c]"
                  >
                    <span>Login</span>
                    <span className="text-xs text-[#d6a64c]">→</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openAuthModal("signup")}
                    className="mt-1 flex w-full items-center justify-between rounded-xl bg-gradient-to-r from-[#b88635]/90 to-[#d6a64c]/90 px-3.5 py-2.5 text-left text-sm font-medium text-white transition-all hover:brightness-110"
                  >
                    <span>Sign Up</span>
                    <span className="text-xs">→</span>
                  </button>
                  <div className="my-2 h-px bg-[#d6a64c]/20" />
                  <Link
                    to="/admin"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex w-full items-center justify-between rounded-xl px-3.5 py-2 text-left text-xs font-semibold uppercase tracking-wider text-[#e5b45b] transition-colors hover:bg-[#d6a64c]/15"
                  >
                    <span>HMS Admin</span>
                    <span>→</span>
                  </Link>
                  <Link
                    to="/receptionist"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex w-full items-center justify-between rounded-xl px-3.5 py-1.5 text-left text-xs font-medium text-white/80 transition-colors hover:bg-[#d6a64c]/15 hover:text-[#d6a64c]"
                  >
                    <span>Receptionist Desk</span>
                    <span>→</span>
                  </Link>
                  <Link
                    to="/housekeeping"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex w-full items-center justify-between rounded-xl px-3.5 py-1.5 text-left text-xs font-medium text-white/80 transition-colors hover:bg-[#d6a64c]/15 hover:text-[#d6a64c]"
                  >
                    <span>Housekeeping To-Do</span>
                    <span>→</span>
                  </Link>
                  <Link
                    to="/laundry"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex w-full items-center justify-between rounded-xl px-3.5 py-1.5 text-left text-xs font-medium text-white/80 transition-colors hover:bg-[#d6a64c]/15 hover:text-[#d6a64c]"
                  >
                    <span>Laundry To-Do</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitchMode={setAuthMode}
      />
    </>
  );
};
