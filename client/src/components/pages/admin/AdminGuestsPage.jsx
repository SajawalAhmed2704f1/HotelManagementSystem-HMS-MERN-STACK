import { AdminLayout } from "../../ui/admin/AdminLayout";
import { AdminGuests } from "../../ui/admin/AdminGuests";

export const AdminGuestsPage = () => {
  return (
    <AdminLayout
      title="Guest Directory"
      subtitle="VIP profiles, loyalty tiers, and guest stay preferences"
    >
      <AdminGuests />
    </AdminLayout>
  );
};
