import { AdminLayout } from "../../ui/admin/AdminLayout";
import { AdminBookings } from "../../ui/admin/AdminBookings";

export const AdminBookingsPage = () => {
  return (
    <AdminLayout
      title="Reservations & Front Desk"
      subtitle="Handle guest check-ins, check-outs, and walk-in bookings"
    >
      <AdminBookings />
    </AdminLayout>
  );
};
