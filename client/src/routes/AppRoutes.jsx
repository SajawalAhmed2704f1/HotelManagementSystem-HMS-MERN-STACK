import { useEffect } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { Home } from "../components/pages/Home";
import { Dining } from "../components/pages/Dining";
import { Offer } from "../components/pages/Offer";
import { Rooms } from "../components/pages/Rooms";
import { AdminDashboardPage } from "../components/pages/admin/AdminDashboardPage";
import { AdminRoomsPage } from "../components/pages/admin/AdminRoomsPage";
import { AdminBookingsPage } from "../components/pages/admin/AdminBookingsPage";
import { AdminStaffPage } from "../components/pages/admin/AdminStaffPage";
import { AdminDiningPage } from "../components/pages/admin/AdminDiningPage";
import { AdminBillingPage } from "../components/pages/admin/AdminBillingPage";
import { ReceptionistDashboardPage } from "../components/pages/receptionist/ReceptionistDashboardPage";
import { HousekeepingDashboardPage } from "../components/pages/operations/HousekeepingDashboardPage";
import { LaundryDashboardPage } from "../components/pages/operations/LaundryDashboardPage";
import { HmsProvider } from "../features/admin/HmsContext";
import { FAQs } from "../components/pages/FAQs";
import { BookingHelp } from "../components/pages/BookingHelp";
import { CancellationPolicy } from "../components/pages/CancellationPolicy";
import { PrivacyPolicy} from "../components/pages/PrivacyPolicy";
import { Terms } from "../components/pages/Terms";
import { HelpCenter } from "../components/pages/HelpCenter";
import { AboutPage } from "../components/pages/AboutPage";
import { ContactPage } from "../components/pages/ContactPage";
import { FeedbackPage } from "../components/pages/FeedbackPage";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
};

const AdminRoutesShell = () => <Outlet />;

export const AppRoutes = () => {
  return (
    <HmsProvider>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/rooms-suites" element={<Navigate to="/rooms" replace />} />
        <Route path="/dining" element={<Dining />} />
        <Route path="/offers" element={<Offer />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/feedback" element={<FeedbackPage />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/cancellation-policy" element={<CancellationPolicy />} />
        <Route path="/Cancellation-Policy" element={<CancellationPolicy />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/Privacy-Policy" element={<PrivacyPolicy />} />
        <Route path="/offer" element={<Navigate to="/offers" replace />} />
        <Route path="/booking-help" element = {<BookingHelp />} />
        <Route path="/terms" element = {<Terms />} />
        <Route path="/help" element = {<HelpCenter />} />

        <Route path="/admin" element={<AdminRoutesShell />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="rooms" element={<AdminRoomsPage />} />
          <Route path="bookings" element={<AdminBookingsPage />} />
          <Route path="guests" element={<Navigate to="/admin" replace />} />
          <Route path="staff" element={<AdminStaffPage />} />
          <Route path="dining" element={<AdminDiningPage />} />
          <Route path="billing" element={<AdminBillingPage />} />
        </Route>

        <Route path="/receptionist" element={<ReceptionistDashboardPage />} />
        <Route path="/housekeeping" element={<HousekeepingDashboardPage />} />
        <Route path="/laundry" element={<LaundryDashboardPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HmsProvider>
  );
};
