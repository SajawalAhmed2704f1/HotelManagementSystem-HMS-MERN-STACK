import { useEffect } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { Home } from "../components/pages/Home";
import { Dining } from "../components/pages/Dining";
import { Offer } from "../components/pages/Offer";
import { Rooms } from "../components/pages/Rooms";
import { AdminDashboardPage } from "../components/pages/admin/AdminDashboardPage";
import { AdminRoomsPage } from "../components/pages/admin/AdminRoomsPage";
import { AdminBookingsPage } from "../components/pages/admin/AdminBookingsPage";
import { AdminGuestsPage } from "../components/pages/admin/AdminGuestsPage";
import { AdminStaffPage } from "../components/pages/admin/AdminStaffPage";
import { AdminDiningPage } from "../components/pages/admin/AdminDiningPage";
import { AdminBillingPage } from "../components/pages/admin/AdminBillingPage";
import { HmsProvider } from "../features/admin/HmsContext";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
};

const AdminRoutesShell = () => (
  <HmsProvider>
    <Outlet />
  </HmsProvider>
);

export const AppRoutes = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/rooms-suites" element={<Navigate to="/rooms" replace />} />
        <Route path="/dining" element={<Dining />} />
        <Route path="/offers" element={<Offer />} />
        <Route path="/offer" element={<Navigate to="/offers" replace />} />

        <Route path="/admin" element={<AdminRoutesShell />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="rooms" element={<AdminRoomsPage />} />
          <Route path="bookings" element={<AdminBookingsPage />} />
          <Route path="guests" element={<AdminGuestsPage />} />
          <Route path="staff" element={<AdminStaffPage />} />
          <Route path="dining" element={<AdminDiningPage />} />
          <Route path="billing" element={<AdminBillingPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};
