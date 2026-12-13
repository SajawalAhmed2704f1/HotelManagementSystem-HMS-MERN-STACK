import { AdminLayout } from "../../ui/admin/AdminLayout";
import { AdminDiningOrders } from "../../ui/admin/AdminDiningOrders";

export const AdminDiningPage = () => {
  return (
    <AdminLayout
      title="Dining & Room Service"
      subtitle="Track in-room orders, restaurant tables, and kitchen fulfillment"
    >
      <AdminDiningOrders />
    </AdminLayout>
  );
};
