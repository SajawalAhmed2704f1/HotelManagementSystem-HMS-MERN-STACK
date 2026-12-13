import { createContext, useContext, useState } from "react";
import {
  initialBookings,
  initialDiningOrders,
  initialGuests,
  initialInvoices,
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
      Cleaning: "In Progress",
      Maintenance: "Scheduled",
    };
    setRooms((prev) =>
      prev.map((room) =>
        room.id === roomId
          ? {
              ...room,
              status,
              housekeeping: housekeepingMap[status] || room.housekeeping,
            }
          : room
      )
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
  };

  const updateBookingStatus = (bookingId, status) => {
    setBookings((prev) =>
      prev.map((bk) => {
        if (bk.id !== bookingId) return bk;
        if (status === "Checked In") {
          setRooms((rPrev) =>
            rPrev.map((rm) =>
              rm.number === bk.roomNumber
                ? { ...rm, status: "Occupied", housekeeping: "Clean" }
                : rm
            )
          );
        } else if (status === "Checked Out") {
          setRooms((rPrev) =>
            rPrev.map((rm) =>
              rm.number === bk.roomNumber
                ? { ...rm, status: "Cleaning", housekeeping: "In Progress" }
                : rm
            )
          );
        }
        return { ...bk, status };
      })
    );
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
        addRoom,
        updateRoomStatus,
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
