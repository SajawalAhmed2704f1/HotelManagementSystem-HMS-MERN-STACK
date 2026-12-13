import { AdminLayout } from "../../ui/admin/AdminLayout";
import { AdminStaff } from "../../ui/admin/AdminStaff";

export const AdminStaffPage = () => {
  return (
    <AdminLayout
      title="Staff & Shift Roster"
      subtitle="Coordinate hotel departments, duty schedules, and personnel"
    >
      <AdminStaff />
    </AdminLayout>
  );
};
