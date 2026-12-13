import { useState } from "react";

export const AuthModal = ({ mode, onClose, onSwitchMode }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const isSignup = mode === "signup";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormData({ name: "", email: "", password: "" });
    onClose();
  };

  const handleTabSwitch = (nextMode) => {
    setSubmitted(false);
    onSwitchMode(nextMode);
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={isSignup ? "Create an Account" : "Guest Login"}
    >
      <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#d6a64c]/40 bg-[#faf7f2] p-6 text-[#171717] shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close authentication modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#e3d2b4] text-sm text-[#171717] transition-colors hover:bg-[#b88635] hover:text-white"
        >
          ✕
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#b88635]/15 text-2xl text-[#b88635]">
              ✓
            </div>
            <h3 className="font-serif text-2xl font-semibold">
              {isSignup ? "Account Created" : "Welcome Back"}
            </h3>
            <p className="mt-2 text-sm text-[#77727f]">
              {isSignup
                ? `Welcome to Luxury Star Hotel, ${formData.name || "Guest"}. Your account is ready.`
                : `You are signed in as ${formData.email}.`}
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-7 py-2.5 text-sm font-medium text-white shadow-md transition-all hover:brightness-110"
            >
              Continue
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 pr-8">
              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a87516]">
                LUXURY STAR HOTEL
              </span>
              <h3 className="mt-1 font-serif text-2xl font-semibold md:text-3xl">
                {isSignup ? "Create Account" : "Welcome Back"}
              </h3>
            </div>

            <div className="mb-5 grid grid-cols-2 gap-2 rounded-full border border-[#e3d2b4] bg-white p-1">
              <button
                type="button"
                onClick={() => handleTabSwitch("login")}
                className={`rounded-full py-2 text-xs font-semibold transition-all sm:text-sm ${
                  !isSignup
                    ? "bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-sm"
                    : "text-[#77727f] hover:text-[#171717]"
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => handleTabSwitch("signup")}
                className={`rounded-full py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isSignup
                    ? "bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-sm"
                    : "text-[#77727f] hover:text-[#171717]"
                }`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignup && (
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] py-3 text-sm font-medium text-white shadow-md transition-all duration-300 hover:brightness-110"
              >
                {isSignup ? "Create Account →" : "Sign In →"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
