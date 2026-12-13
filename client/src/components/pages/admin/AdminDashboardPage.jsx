import { AdminLayout } from "../../ui/admin/AdminLayout";
import { AdminOverview } from "../../ui/admin/AdminOverview";

export const AdminDashboardPage = () => {
  return (
    <AdminLayout
      title="Executive Overview"
      subtitle="Live hotel performance, occupancy, and front-desk operations"
    >
      <AdminOverview />
    </AdminLayout>
  );
};
