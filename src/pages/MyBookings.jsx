import { Link } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import { events } from "../data/events";

export default function MyBookings() {
  const { bookedTickets } = useBooking();

  return (
    <div className="page bookings-page">
      <h1 className="page-title">My Bookings</h1>

      {bookedTickets.length === 0 ? (
        <div className="empty-state">
          <p>🎟️ No bookings yet.</p>
          <Link to="/events" className="btn-primary">Browse Events</Link>
        </div>
      ) : (
        <div className="bookings-list">
          {bookedTickets.map((booking) => {
            const event = events.find((e) => e.id === booking.eventId);
            return (
              <div key={booking.id} className="booking-item">
                <img src={event?.image} alt={booking.eventTitle} className="booking-thumb" />
                <div className="booking-info">
                  <h3>{booking.eventTitle}</h3>
                  {event && (
                    <>
                      <p>📅 {new Date(event.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p>
                      <p>📍 {event.location}</p>
                    </>
                  )}
                  <p className="booking-qty">{booking.quantity} ticket{booking.quantity > 1 ? "s" : ""}</p>
                </div>
                <div className="booking-badge">Confirmed ✓</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
