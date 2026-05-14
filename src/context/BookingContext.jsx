import { createContext, useContext, useState } from "react";

const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [bookedTickets, setBookedTickets] = useState([]);
  const [cart, setCart] = useState([]);
  const [seatData, setSeatData] = useState({});

  const bookTicket = (eventId, quantity, eventTitle) => {
    setBookedTickets((prev) => [...prev, { eventId, quantity, eventTitle, id: Date.now() }]);
    setSeatData((prev) => ({
      ...prev,
      [eventId]: (prev[eventId] || 0) + quantity,
    }));
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id && c.size === item.size);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id && c.size === item.size ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id, size) => {
    setCart((prev) => prev.filter((c) => !(c.id === id && c.size === size)));
  };

  const getExtraBookedSeats = (eventId) => seatData[eventId] || 0;

  return (
    <BookingContext.Provider value={{ bookedTickets, bookTicket, cart, addToCart, removeFromCart, getExtraBookedSeats }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  return useContext(BookingContext);
}
