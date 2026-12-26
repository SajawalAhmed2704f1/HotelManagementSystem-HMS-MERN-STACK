import { useState } from "react";
import { PortalLayout } from "../../ui/portals/PortalLayout";
import { ReceptionistDashboard } from "../../ui/receptionist/ReceptionistDashboard";

export const ReceptionistDashboardPage = () => {
  const [activeTab, setActiveTab] = useState("front-desk");

  const navItems = [
    {
      label: "Front Desk Console",
      active: activeTab === "front-desk",
      onClick: () => setActiveTab("front-desk"),
    },
    {
      label: "Rooms & Task Dispatch",
      active: activeTab === "rooms",
      onClick: () => setActiveTab("rooms"),
    },
  ];

  return (
    <PortalLayout
      portalLabel="Receptionist Desk"
      title="Front Desk Operations"
      subtitle="Manage guest check-ins, walk-ins, and dispatch tasks to Housekeeping & Laundry"
      roleName="Hassan Javed"
      roleTitle="Front Desk Reception"
      navItems={navItems}
    >
      <ReceptionistDashboard activeTab={activeTab} />
    </PortalLayout>
  );
};
