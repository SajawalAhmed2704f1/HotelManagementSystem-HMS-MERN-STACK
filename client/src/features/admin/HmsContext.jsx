import { createContext, useContext, useState } from "react";
import {
  initialBookings,
  initialDiningOrders,
  initialGuests,
  initialHousekeepingTasks,
  initialInvoices,
  initialLaundryTasks,
  initialRooms,
  initialStaff,
} from "./hmsData";

const HmsContext = createContext(null);

export const HmsProvider = ({ children }) => {
  const [rooms, setRooms] = useState(initialRooms);
  const [bookings, setBookings] = useState(initialBookings);
  const [guests, setGuests] = useState(initialGuests);
  const [staff, setStaff] = useState(initialStaff);
  const [diningOrders, setDiningOrders] = useState(initialDiningOrders);
  const [invoices, setInvoices] = useState(initialInvoices);
  const [housekeepingTasks, setHousekeepingTasks] = useState(
    initialHousekeepingTasks
  );
  const [laundryTasks, setLaundryTasks] = useState(initialLaundryTasks);

  const addRoom = (newRoom) => {
    setRooms((prev) => [
      {
        id: `RM-${newRoom.number}`,
        housekeeping: "Clean",
        ...newRoom,
        price: Number(newRoom.price),
        capacity: Number(newRoom.capacity),
      },
      ...prev,
    ]);
  };

  const updateRoomStatus = (roomId, status) => {
    const housekeepingMap = {
      Available: "Clean",
      Occupied: "Clean",
      Cleaning: "Needs Assignment",
      Maintenance: "Scheduled",
    };
    setRooms((prev) =>
      prev.map((room) =>
        room.id === roomId
          ? {
              ...room,
              status,
              housekeeping: housekeepingMap[status] || room.housekeeping,
              assignedCleanerId:
                status === "Cleaning" ? room.assignedCleanerId || null : null,
              assignedCleanerName:
                status === "Cleaning" ? room.assignedCleanerName || null : null,
            }
          : room
      )
    );
  };

  const assignRoomCleaning = (roomId, staffId, options = {}) => {
    const worker = staff.find((s) => s.id === staffId);
    const targetRoom = rooms.find((r) => r.id === roomId);
    if (!worker || !targetRoom) return;

    setRooms((prev) =>
      prev.map((room) =>
        room.id === roomId
          ? {
              ...room,
              status: "Cleaning",
              housekeeping: `Assigned: ${worker.name}`,
              assignedCleanerId: worker.id,
              assignedCleanerName: worker.name,
            }
          : room
      )
    );

    setHousekeepingTasks((prev) => [
      {
        id: `HK-${Math.floor(104 + Math.random() * 800)}`,
        roomId: targetRoom.id,
        roomNumber: targetRoom.number,
        roomName: targetRoom.name,
        taskTitle: options.taskTitle || "Suite Cleaning & Sanitization",
        priority: options.priority || "Standard",
        assignedToId: worker.id,
        assignedToName: worker.name,
        assignedBy: options.assignedBy || "Admin",
        dueTime: options.dueTime || "Today",
        notes: options.notes || "Standard suite turnover checklist.",
        status: "Pending",
      },
      ...prev,
    ]);
  };

  const addHousekeepingTask = (task) => {
    const worker = staff.find((s) => s.id === task.assignedToId);
    const targetRoom = rooms.find((r) => r.number === task.roomNumber);
    setHousekeepingTasks((prev) => [
      {
        id: `HK-${Math.floor(104 + Math.random() * 800)}`,
        roomId: targetRoom?.id || null,
        roomName: targetRoom?.name || `Room ${task.roomNumber}`,
        assignedToName: worker?.name || "Unassigned",
        assignedBy: task.assignedBy || "Receptionist",
        status: "Pending",
        ...task,
      },
      ...prev,
    ]);
  };

  const updateHousekeepingTaskStatus = (taskId, nextStatus) => {
    const task = housekeepingTasks.find((t) => t.id === taskId);
    setHousekeepingTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: nextStatus } : t))
    );

    if (task?.roomId) {
      if (nextStatus === "Completed") {
        updateRoomStatus(task.roomId, "Available");
      } else if (nextStatus === "In Progress") {
        setRooms((prev) =>
          prev.map((r) =>
            r.id === task.roomId
              ? { ...r, status: "Cleaning", housekeeping: `In Progress: ${task.assignedToName}` }
              : r
          )
        );
      }
    }
  };

  const addLaundryTask = (task) => {
    const worker = staff.find((s) => s.id === task.assignedToId);
    setLaundryTasks((prev) => [
      {
        id: `LD-${Math.floor(404 + Math.random() * 500)}`,
        assignedToName: worker?.name || "Laundry Team",
        assignedBy: task.assignedBy || "Receptionist",
        status: "Pickup Pending",
        ...task,
      },
      ...prev,
    ]);
  };

  const updateLaundryTaskStatus = (taskId, nextStatus) => {
    setLaundryTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: nextStatus } : t))
    );
  };

  const addBooking = (booking) => {
    const id = `BK-${Math.floor(8425 + Math.random() * 500)}`;
    const record = {
      id,
      ...booking,
      guests: Number(booking.guests),
      total: Number(booking.total),
      status: booking.status || "Confirmed",
    };
    setBookings((prev) => [record, ...prev]);

    const roomCharges = record.total;
    const tax = Math.round(roomCharges * 0.1);
    setInvoices((prev) => [
      {
        id: `INV-${Math.floor(2092 + Math.random() * 500)}`,
        bookingId: id,
        guestName: record.guestName,
        category: "Room Reservation",
        roomCharges,
        diningCharges: 0,
        tax,
        total: roomCharges + tax,
        date: record.checkIn,
        status: "Pending",
      },
      ...prev,
    ]);

    return record;
  };

  const updateBookingStatus = (bookingId, status) => {
    const targetBooking = bookings.find((b) => b.id === bookingId);
    setBookings((prev) =>
      prev.map((bk) => (bk.id === bookingId ? { ...bk, status } : bk))
    );

    if (!targetBooking) return;

    if (status === "Checked In") {
      setRooms((rPrev) =>
        rPrev.map((rm) =>
          rm.number === targetBooking.roomNumber
            ? { ...rm, status: "Occupied", housekeeping: "Clean" }
            : rm
        )
      );
    } else if (status === "Checked Out") {
      const targetRoom = rooms.find(
        (rm) => rm.number === targetBooking.roomNumber
      );
      const onDutyHousekeeper =
        staff.find(
          (s) => s.department === "Housekeeping" && s.status === "On Duty"
        ) || staff.find((s) => s.department === "Housekeeping");

      setRooms((rPrev) =>
        rPrev.map((rm) =>
          rm.number === targetBooking.roomNumber
            ? {
                ...rm,
                status: "Cleaning",
                housekeeping: onDutyHousekeeper
                  ? `Assigned: ${onDutyHousekeeper.name}`
                  : "Needs Cleaning",
                assignedCleanerId: onDutyHousekeeper?.id || null,
                assignedCleanerName: onDutyHousekeeper?.name || null,
              }
            : rm
        )
      );

      setHousekeepingTasks((prev) => [
        {
          id: `HK-${Math.floor(104 + Math.random() * 800)}`,
          roomId: targetRoom?.id || null,
          roomNumber: targetBooking.roomNumber,
          roomName: targetBooking.roomName,
          taskTitle: "Post-Checkout Room Turnover & Sanitization",
          priority: "Urgent",
          assignedToId: onDutyHousekeeper?.id || null,
          assignedToName: onDutyHousekeeper?.name || "Housekeeping Team",
          assignedBy: "Receptionist (Auto Checkout)",
          dueTime: "Immediate",
          notes: `Guest ${targetBooking.guestName} checked out. Prepare suite for next arrival.`,
          status: "Pending",
        },
        ...prev,
      ]);
    }
  };

  const addGuest = (guest) => {
    setGuests((prev) => [
      {
        id: `GS-${Math.floor(305 + Math.random() * 500)}`,
        stays: 1,
        totalSpent: 0,
        ...guest,
      },
      ...prev,
    ]);
  };

  const addStaffMember = (member) => {
    setStaff((prev) => [
      {
        id: `ST-${String(prev.length + 1).padStart(2, "0")}`,
        status: "On Duty",
        ...member,
      },
      ...prev,
    ]);
  };

  const updateStaffStatus = (staffId, status) => {
    setStaff((prev) =>
      prev.map((item) => (item.id === staffId ? { ...item, status } : item))
    );
  };

  const addDiningOrder = (order) => {
    setDiningOrders((prev) => [
      {
        id: `DN-${Math.floor(515 + Math.random() * 400)}`,
        time: "Just now",
        status: "Preparing",
        ...order,
        amount: Number(order.amount),
      },
      ...prev,
    ]);
  };

  const updateDiningOrderStatus = (orderId, status) => {
    setDiningOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  const updateInvoiceStatus = (invoiceId, status) => {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === invoiceId ? { ...inv, status } : inv))
    );
  };

  return (
    <HmsContext.Provider
      value={{
        rooms,
        bookings,
        guests,
        staff,
        diningOrders,
        invoices,
        housekeepingTasks,
        laundryTasks,
        addRoom,
        updateRoomStatus,
        assignRoomCleaning,
        addHousekeepingTask,
        updateHousekeepingTaskStatus,
        addLaundryTask,
        updateLaundryTaskStatus,
        addBooking,
        updateBookingStatus,
        addGuest,
        addStaffMember,
        updateStaffStatus,
        addDiningOrder,
        updateDiningOrderStatus,
        updateInvoiceStatus,
      }}
    >
      {children}
    </HmsContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useHms = () => {
  const ctx = useContext(HmsContext);
  if (!ctx) {
    throw new Error("useHms must be used inside HmsProvider");
  }
  return ctx;
};
