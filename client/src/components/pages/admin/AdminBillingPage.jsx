import { AdminLayout } from "../../ui/admin/AdminLayout";
import { AdminBilling } from "../../ui/admin/AdminBilling";

export const AdminBillingPage = () => {
  return (
    <AdminLayout
      title="Billing & Folios"
      subtitle="Manage guest invoices, taxes, and payment settlements"
    >
      <AdminBilling />
    </AdminLayout>
  );
};
