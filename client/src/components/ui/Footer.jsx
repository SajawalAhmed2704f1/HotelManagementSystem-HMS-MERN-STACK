import { Link } from 'react-router-dom'
import logo from '../../assets/images/logo.jpg'
const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Rooms & Suites", href: "/rooms" },
  { name: "Dining", href: "/dining" },
  { name: "Offers", href: "/offers" },
  { name: "Facilities", href: "/facilities" },
  { name: "Locations", href: "/locations" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

const supportLinks = [
  { name: "FAQs", href: "/faqs" },
  { name: "Booking Help", href: "/booking-help" },
  { name: "Cancellation Policy", href: "/Cancellation-Policy" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "Help Center", href: "/help" },
  { name: "Feedback", href: "/feedback" },
];

const socialLinks = [
  { name: "Facebook", icon: "f", href: "#" },
  { name: "Instagram", icon: "◎", href: "#" },
  { name: "YouTube", icon: "▶", href: "#" },
  { name: "LinkedIn", icon: "in", href: "#" },
  { name: "X", icon: "𝕏", href: "#" },
];

export const Footer = () => {
  return (
    <>
         <footer id="footer" className="relative overflow-hidden bg-[#080d16] text-white">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center "
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=85')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-[#080d16]/95 via-[#080d16]/90 to-[#080d16]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10 lg:px-16">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-20">

          {/* Brand Column */}
          <div>

            {/* Logo */}
            <Link to="/" className="inline-block overflow-hidden rounded-2xl border border-[#d6a64c]/30">
              <img src={logo} alt="Luxury Star Hotel" className='w-48' />
            </Link>

            {/* Description */}
            <p className="mt-7 max-w-xs text-sm leading-7 text-white/65">
              Experience luxury, comfort and unforgettable
              hospitality at LuxuryStay.
            </p>

            <div className="mt-7 h-px w-32 bg-[#d6a64c]" />

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d6a64c] text-sm font-semibold text-[#d6a64c] transition-all duration-300 hover:bg-[#d6a64c] hover:text-[#080d16]"
                >
                  {social.icon}
                </a>
              ))}
            </div>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-2xl font-semibold">
              Quick Links
            </h3>

            <div className="mt-4 h-0.75 w-20 bg-[#d6a64c]" />

            <ul className="mt-7 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="group flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-[#d6a64c]"
                  >
                    <span className="text-lg text-[#d6a64c] transition-transform group-hover:translate-x-1">
                      ›
                    </span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guest Support */}
          <div>
            <h3 className="font-serif text-2xl font-semibold">
              Guest Support
            </h3>

            <div className="mt-4 h-0.75 w-20 bg-[#d6a64c]" />

            <ul className="mt-7 space-y-4">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="group flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-[#d6a64c]"
                  >
                    <span className="text-lg text-[#d6a64c] transition-transform group-hover:translate-x-1">
                      ›
                    </span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="font-serif text-2xl font-semibold">
              Contact Us
            </h3>

            <div className="mt-4 h-0.75 w-20 bg-[#d6a64c]" />

            {/* Contact Details */}
            <div className="mt-7 space-y-5">

              <div className="flex items-start gap-4">
                <span className="text-xl text-[#d6a64c]">⌖</span>
                <p className="text-sm leading-6 text-white/75">
                  Your Hotel Address
                  <br />
                  City, Pakistan
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xl text-[#d6a64c]">☎</span>
                <a
                  href="tel:+923001234567"
                  className="text-sm text-white/75 transition-colors hover:text-[#d6a64c]"
                >
                  +92 x xxxxxxxxx
                </a>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xl text-[#d6a64c]">✉</span>
                <a
                  href="mailto:info@luxurystay.com"
                  className="break-all text-sm text-white/75 transition-colors hover:text-[#d6a64c]"
                >
                  info@luxurystay.com
                </a>
              </div>

            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="font-serif text-xl font-semibold">
                Newsletter
              </h4>

              <p className="mt-2 text-sm text-white/65">
                Get the latest offers and updates.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Newsletter form is ready to connect with your API.");
                }}
                className="mt-4 flex items-center rounded-full bg-white p-1.5"
              >
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-[#171717] outline-none placeholder:text-gray-400"
                />

                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#d6a64c] text-xl text-white transition-colors hover:bg-[#b88635]"
                >
                  →
                </button>
              </form>
            </div>

          </div>

        </div>

      </div>

      {/* Copyright Bar */}
      <div className="relative z-10 border-t border-[#d6a64c]/70">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 text-center md:flex-row md:px-10 md:text-left lg:px-16">

          <p className="text-sm text-white/65">
            © {new Date().getFullYear()} LuxuryStay Hotel & Resort.
            All rights reserved.
          </p>

          <div className="hidden h-10 w-px bg-[#d6a64c] md:block" />

          <p className="font-serif text-lg italic text-[#d6a64c]">
            Stay Luxurious. Stay Memorable.
          </p>

        </div>

      </div>

      {/* Bottom Gold Accent */}
      <div className="h-1 w-full bg-linear-to-r from-[#8b5e20] via-[#e5b45b] to-[#8b5e20]" />

    </footer>
    </>
  )
}
