import { useState } from "react";
import { useHms } from "../../../features/admin/HmsContext";

const laundryStatuses = [
  "All",
  "Pickup Pending",
  "Washing / Pressing",
  "Ready for Delivery",
  "Delivered",
];

const laundryStyles = {
  "Pickup Pending": "bg-amber-50 text-[#a87516] border-[#d6a64c]/40",
  "Washing / Pressing": "bg-sky-50 text-sky-700 border-sky-200",
  "Ready for Delivery": "bg-purple-50 text-purple-700 border-purple-200",
  Delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const nextStepMap = {
  "Pickup Pending": {
    next: "Washing / Pressing",
    label: "Pick Up & Wash →",
  },
  "Washing / Pressing": {
    next: "Ready for Delivery",
    label: "Mark Ready →",
  },
  "Ready for Delivery": {
    next: "Delivered",
    label: "Mark Delivered ✓",
  },
};

export const LaundryTodoBoard = () => {
  const { laundryTasks, staff, updateLaundryTaskStatus } = useHms();
  const [statusFilter, setStatusFilter] = useState("All");
  const [workerFilter, setWorkerFilter] = useState("All");

  const laundryWorkers = staff.filter((s) => s.department === "Laundry");

  const visibleTasks = laundryTasks.filter((task) => {
    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;
    const matchesWorker =
      workerFilter === "All" || task.assignedToId === workerFilter;
    return matchesStatus && matchesWorker;
  });

  const pickupCount = laundryTasks.filter(
    (t) => t.status === "Pickup Pending"
  ).length;
  const washingCount = laundryTasks.filter(
    (t) => t.status === "Washing / Pressing"
  ).length;
  const readyCount = laundryTasks.filter(
    (t) => t.status === "Ready for Delivery"
  ).length;
  const deliveredCount = laundryTasks.filter(
    (t) => t.status === "Delivered"
  ).length;

  return (
    <div className="space-y-6">
      {/* Summary KPIs */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-3xl border border-[#b88635]/15 bg-white p-5 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-[2px] text-[#a87516]">
            PICKUP PENDING
          </span>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#171717]">
            {pickupCount}
          </p>
        </div>

        <div className="rounded-3xl border border-[#b88635]/15 bg-white p-5 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-[2px] text-sky-700">
            WASHING / PRESSING
          </span>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#171717]">
            {washingCount}
          </p>
        </div>

        <div className="rounded-3xl border border-[#b88635]/15 bg-white p-5 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-[2px] text-purple-700">
            READY FOR DELIVERY
          </span>
          <p className="mt-2 font-serif text-3xl font-semibold text-[#171717]">
            {readyCount}
          </p>
        </div>

        <div className="rounded-3xl border border-[#d6a64c]/30 bg-[#080d16] p-5 text-white shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-[2px] text-[#e5b45b]">
            DELIVERED TODAY
          </span>
          <p className="mt-2 font-serif text-3xl font-semibold text-white">
            {deliveredCount}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 rounded-3xl border border-[#b88635]/15 bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {laundryStatuses.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                statusFilter === st
                  ? "border-[#b88635] bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-sm"
                  : "border-[#b88635]/20 bg-[#faf7f2] text-[#5c5763] hover:border-[#b88635]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="ld-worker-filter"
            className="text-xs font-medium text-[#77727f]"
          >
            Attendant:
          </label>
          <select
            id="ld-worker-filter"
            value={workerFilter}
            onChange={(e) => setWorkerFilter(e.target.value)}
            className="rounded-full border border-[#e2d2b7] bg-[#faf7f2] px-4 py-2 text-xs font-medium text-[#171717] outline-none focus:border-[#b88635]"
          >
            <option value="All">All Laundry Staff</option>
            {laundryWorkers.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name} ({w.role})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Laundry Daily To-Do Cards */}
      {visibleTasks.length === 0 ? (
        <div className="rounded-3xl border border-[#b88635]/15 bg-white p-10 text-center">
          <h3 className="font-serif text-2xl font-semibold text-[#171717]">
            No Pending Laundry Tasks
          </h3>
          <p className="mt-2 text-sm text-[#77727f]">
            New garment and suite linen tasks from Receptionist or Housekeeping
            will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleTasks.map((task) => {
            const action = nextStepMap[task.status];
            return (
              <article
                key={task.id}
                className="flex flex-col justify-between rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[2px] text-[#a87516]">
                        {task.id} • Room #{task.roomNumber}
                      </span>
                      <h3 className="mt-1 font-serif text-xl font-semibold text-[#171717]">
                        {task.serviceType}
                      </h3>
                      <p className="text-xs font-medium text-[#77727f]">
                        {task.source}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold ${
                        laundryStyles[task.status] ||
                        laundryStyles["Pickup Pending"]
                      }`}
                    >
                      {task.status}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span
                      className={`rounded-full border px-3 py-0.5 text-[11px] font-semibold ${
                        task.priority === "Urgent"
                          ? "border-rose-200 bg-rose-50 text-rose-700"
                          : "border-[#b88635]/20 bg-[#faf7f2] text-[#5c5763]"
                      }`}
                    >
                      {task.priority}
                    </span>
                    <span className="rounded-full bg-[#faf7f2] px-3 py-0.5 text-[11px] font-medium text-[#5c5763]">
                      Due: {task.dueTime}
                    </span>
                  </div>

                  <div className="mt-4 rounded-2xl bg-[#faf7f2] p-3.5 text-xs leading-6 text-[#5c5763]">
                    <strong className="text-[#171717]">Garments / Items:</strong>{" "}
                    {task.items}
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-t border-[#f0e5d3] pt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#77727f]">
                      Assigned:{" "}
                      <strong className="text-[#171717]">
                        {task.assignedToName}
                      </strong>
                    </span>
                    <span className="text-[#a87516]">By {task.assignedBy}</span>
                  </div>

                  {action ? (
                    <button
                      type="button"
                      onClick={() =>
                        updateLaundryTaskStatus(task.id, action.next)
                      }
                      className="w-full rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] py-2.5 text-xs font-semibold text-white shadow-sm hover:brightness-110"
                    >
                      {action.label}
                    </button>
                  ) : (
                    <div className="rounded-full bg-emerald-50 py-2 text-center text-xs font-semibold text-emerald-700">
                      ✓ Delivered to Room #{task.roomNumber}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
