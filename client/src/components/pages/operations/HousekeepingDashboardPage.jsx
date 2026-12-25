import { useHms } from "../../../features/admin/HmsContext";
import { PortalLayout } from "../../ui/portals/PortalLayout";
import { HousekeepingTodoBoard } from "../../ui/operations/HousekeepingTodoBoard";

export const HousekeepingDashboardPage = () => {
  const { housekeepingTasks, laundryTasks } = useHms();

  const hkOpen = housekeepingTasks.filter(
    (t) => t.status !== "Completed"
  ).length;
  const ldOpen = laundryTasks.filter((t) => t.status !== "Delivered").length;

  const navItems = [
    { label: "Daily Cleaning To-Do", to: "/housekeeping", badge: hkOpen },
    { label: "Laundry Daily To-Do", to: "/laundry", badge: ldOpen },
  ];

  return (
    <PortalLayout
      portalLabel="Housekeeping Portal"
      title="Housekeeping Daily To-Do"
      subtitle="Receive room cleaning tasks from Reception & Admin and mark suites ready"
      roleName="Nadia Farooq"
      roleTitle="Housekeeping Team"
      navItems={navItems}
    >
      <HousekeepingTodoBoard />
    </PortalLayout>
  );
};
