import { Link } from "react-router-dom";
import { useBooking } from "../context/BookingContext";

export default function EventCard({ event }) {
  const { getExtraBookedSeats } = useBooking();
  const extraBooked = getExtraBookedSeats(event.id);
  const bookedSeats = event.bookedSeats + extraBooked;
  const availableSeats = event.totalSeats - bookedSeats;
  const isSoldOut = availableSeats <= 0;
  const isAlmostFull = availableSeats <= 10 && !isSoldOut;

  return (
    <div className="event-card">
      <div className="event-card-img-wrap">
        <img src={event.image} alt={event.title} className="event-card-img" />
        <span className={`event-type-badge badge-${event.type.toLowerCase()}`}>{event.type}</span>
        {isSoldOut && <div className="sold-out-overlay">SOLD OUT</div>}
      </div>
      <div className="event-card-body">
        <h3 className="event-card-title">{event.title}</h3>
        <div className="event-card-meta">
          <span>📅 {new Date(event.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
          <span>📍 {event.location.split(",")[0]}</span>
        </div>
        <div className="event-card-footer">
          <span className="event-price">₦{event.price.toLocaleString()}</span>
          <div className="seat-info">
            {isAlmostFull && <span className="almost-full">Only {availableSeats} left!</span>}
            {!isAlmostFull && !isSoldOut && <span className="seats-left">{availableSeats} seats left</span>}
          </div>
        </div>
        <Link to={`/events/${event.id}`} className={`view-btn ${isSoldOut ? "disabled" : ""}`}>
          {isSoldOut ? "Sold Out" : "View Event →"}
        </Link>
      </div>
    </div>
  );
}
