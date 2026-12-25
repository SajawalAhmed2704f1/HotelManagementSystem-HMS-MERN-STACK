import { useHms } from "../../../features/admin/HmsContext";
import { PortalLayout } from "../../ui/portals/PortalLayout";
import { LaundryTodoBoard } from "../../ui/operations/LaundryTodoBoard";

export const LaundryDashboardPage = () => {
  const { housekeepingTasks, laundryTasks } = useHms();

  const hkOpen = housekeepingTasks.filter(
    (t) => t.status !== "Completed"
  ).length;
  const ldOpen = laundryTasks.filter((t) => t.status !== "Delivered").length;

  const navItems = [
    { label: "Laundry Daily To-Do", to: "/laundry", badge: ldOpen },
    { label: "Daily Cleaning To-Do", to: "/housekeeping", badge: hkOpen },
  ];

  return (
    <PortalLayout
      portalLabel="Laundry & Garment Care"
      title="Laundry Daily To-Do"
      subtitle="Track guest express laundry, pressing orders, and suite linen batches"
      roleName="Rizwan Ahmed"
      roleTitle="Laundry Operations"
      navItems={navItems}
    >
      <LaundryTodoBoard />
    </PortalLayout>
  );
};
