import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { events } from "../data/events";
import { useBooking } from "../context/BookingContext";
import SeatIndicator from "../components/SeatIndicator";

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find((e) => e.id === Number(id));
  const { bookTicket, getExtraBookedSeats } = useBooking();

  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  if (!event) {
    return (
      <div className="page not-found">
        <h2>Event not found.</h2>
        <Link to="/events" className="btn-primary">Back to Events</Link>
      </div>
    );
  }

  const extraBooked = getExtraBookedSeats(event.id);
  const bookedSeats = event.bookedSeats + extraBooked;
  const availableSeats = event.totalSeats - bookedSeats;

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errs.email = "Valid email is required";
    if (quantity < 1 || quantity > Math.min(availableSeats, 10)) errs.quantity = `Choose 1–${Math.min(availableSeats, 10)} tickets`;
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    bookTicket(event.id, quantity, event.title);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="page booking-page">
        <div className="booking-success">
          <div className="success-icon">🎉</div>
          <h2>You're In!</h2>
          <p>Booking confirmed for <strong>{event.title}</strong></p>
          <p>{quantity} ticket{quantity > 1 ? "s" : ""} for <strong>{name}</strong></p>
          <p className="success-email">Confirmation sent to {email}</p>
          <div className="success-actions">
            <Link to="/bookings" className="btn-primary">View My Bookings</Link>
            <Link to="/events" className="btn-ghost">Browse More Events</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page booking-page">
      <Link to={`/events/${event.id}`} className="back-link">← Back to Event</Link>
      <h1 className="page-title">Book Tickets</h1>

      <div className="booking-layout">
        {/* Event Summary */}
        <div className="booking-summary">
          <img src={event.image} alt={event.title} className="booking-event-img" />
          <h3>{event.title}</h3>
          <p>📅 {new Date(event.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p>
          <p>🕐 {event.time}</p>
          <p>📍 {event.location}</p>
          <SeatIndicator total={event.totalSeats} booked={bookedSeats} />
          <div className="booking-price-summary">
            <span>₦{event.price.toLocaleString()} × {quantity}</span>
            <strong>₦{(event.price * quantity).toLocaleString()}</strong>
          </div>
        </div>

        {/* Booking Form */}
        <div className="booking-form">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label>Number of Tickets</label>
            <div className="qty-control">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => Math.min(Math.min(availableSeats, 10), q + 1))}>+</button>
            </div>
            {errors.quantity && <span className="error-msg">{errors.quantity}</span>}
            <p className="seats-hint">{availableSeats} seats remaining</p>
          </div>

          <button className="btn-primary booking-submit" onClick={handleSubmit}>
            Confirm Booking — ₦{(event.price * quantity).toLocaleString()}
          </button>
        </div>
      </div>
    </div>
  );
}
