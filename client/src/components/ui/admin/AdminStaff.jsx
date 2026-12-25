import { useState } from "react";
import { useHms } from "../../../features/admin/HmsContext";

const departments = [
  "All",
  "Front Desk",
  "Housekeeping",
  "Dining",
  "Concierge",
  "Security",
];

const dutyStyles = {
  "On Duty": "bg-emerald-50 text-emerald-700 border-emerald-200",
  Break: "bg-amber-50 text-[#a87516] border-[#d6a64c]/40",
  "Off Duty": "bg-stone-100 text-stone-600 border-stone-200",
};

export const AdminStaff = () => {
  const { staff, rooms, addStaffMember, updateStaffStatus } = useHms();
  const [deptFilter, setDeptFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    name: "",
    role: "",
    department: "Front Desk",
    shift: "Morning (07:00 - 15:00)",
    phone: "",
  });

  const filteredStaff =
    deptFilter === "All"
      ? staff
      : staff.filter((member) => member.department === deptFilter);

  const handleSubmit = (e) => {
    e.preventDefault();
    addStaffMember(form);
    setShowAdd(false);
    setForm({
      name: "",
      role: "",
      department: "Front Desk",
      shift: "Morning (07:00 - 15:00)",
      phone: "",
    });
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 rounded-3xl border border-[#b88635]/15 bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {departments.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setDeptFilter(dept)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                deptFilter === dept
                  ? "border-[#b88635] bg-gradient-to-r from-[#b88635] to-[#d6a64c] text-white shadow-sm"
                  : "border-[#b88635]/20 bg-[#faf7f2] text-[#5c5763] hover:border-[#b88635]"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowAdd(true)}
          className="w-fit rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-110"
        >
          + Add Staff Member
        </button>
      </div>

      {/* Staff Roster Table */}
      <div className="rounded-3xl border border-[#b88635]/15 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#f0e5d3] text-xs font-semibold uppercase tracking-wider text-[#77727f]">
                <th className="pb-3 pr-4">Staff ID</th>
                <th className="pb-3 pr-4">Name &amp; Role</th>
                <th className="pb-3 pr-4">Department</th>
                <th className="pb-3 pr-4">Shift Schedule</th>
                <th className="pb-3 pr-4">Assigned Tasks</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 text-right">Change Shift Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f5ece0]">
              {filteredStaff.map((member) => {
                const assignedCount = rooms.filter(
                  (rm) =>
                    rm.status === "Cleaning" &&
                    rm.assignedCleanerId === member.id
                ).length;
                return (
                  <tr key={member.id} className="hover:bg-[#faf7f2]/60">
                    <td className="py-4 pr-4 font-semibold text-[#a87516]">
                      {member.id}
                    </td>
                    <td className="py-4 pr-4">
                      <p className="font-medium text-[#171717]">
                        {member.name}
                      </p>
                      <p className="text-xs text-[#77727f]">{member.role}</p>
                    </td>
                    <td className="py-4 pr-4 text-[#5c5763]">
                      {member.department}
                    </td>
                    <td className="py-4 pr-4 text-xs text-[#77727f]">
                      <p>{member.shift}</p>
                      <p>{member.phone}</p>
                    </td>
                    <td className="py-4 pr-4">
                      <span className="inline-block rounded-full bg-[#faf7f2] px-3 py-1 text-xs font-semibold text-[#a87516] ring-1 ring-[#b88635]/20">
                        {assignedCount}{" "}
                        {assignedCount === 1 ? "Task" : "Tasks"}
                      </span>
                    </td>
                    <td className="py-4 pr-4">
                      <span
                        className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${
                          dutyStyles[member.status] || dutyStyles["Off Duty"]
                        }`}
                      >
                        {member.status}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <select
                        value={member.status}
                        onChange={(e) =>
                          updateStaffStatus(member.id, e.target.value)
                        }
                        className="rounded-xl border border-[#e2d2b7] bg-[#faf7f2] px-3 py-1.5 text-xs font-medium text-[#171717] outline-none focus:border-[#b88635]"
                      >
                        <option>On Duty</option>
                        <option>Break</option>
                        <option>Off Duty</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Staff Modal */}
      {showAdd && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Add Staff Member"
        >
          <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#d6a64c]/40 bg-[#faf7f2] p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#e3d2b4] text-sm hover:bg-[#b88635] hover:text-white"
            >
              ✕
            </button>
            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#a87516]">
              STAFF ROSTER
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold">
              Add Team Member
            </h3>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="Staff full name"
                  className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Role / Title
                  </label>
                  <input
                    type="text"
                    required
                    value={form.role}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, role: e.target.value }))
                    }
                    placeholder="e.g. Receptionist"
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Department
                  </label>
                  <select
                    value={form.department}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, department: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  >
                    <option>Front Desk</option>
                    <option>Housekeeping</option>
                    <option>Dining</option>
                    <option>Concierge</option>
                    <option>Security</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Shift
                  </label>
                  <select
                    value={form.shift}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, shift: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#b88635]"
                  >
                    <option>Morning (07:00 - 15:00)</option>
                    <option>Evening (15:00 - 23:00)</option>
                    <option>Night (23:00 - 07:00)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5c5763]">
                    Phone
                  </label>
                  <input
                    type="text"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="+92 300 ..."
                    className="w-full rounded-xl border border-[#e2d2b7] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#b88635]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#b88635] to-[#d6a64c] py-3 text-sm font-medium text-white shadow-md transition-all hover:brightness-110"
              >
                Add to Roster →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
