import { AdminLayout } from "../../ui/admin/AdminLayout";
import { AdminRooms } from "../../ui/admin/AdminRooms";

export const AdminRoomsPage = () => {
  return (
    <AdminLayout
      title="Rooms & Suites Inventory"
      subtitle="Manage suite availability, housekeeping status, and room pricing"
    >
      <AdminRooms />
    </AdminLayout>
  );
};
