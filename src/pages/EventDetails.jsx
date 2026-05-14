import { useParams, Link } from "react-router-dom";
import { events } from "../data/events";
import SeatIndicator from "../components/SeatIndicator";
import { useBooking } from "../context/BookingContext";

export default function EventDetails() {
  const { id } = useParams();
  const event = events.find((e) => e.id === Number(id));
  const { getExtraBookedSeats, addToCart } = useBooking();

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
  const isSoldOut = bookedSeats >= event.totalSeats;

  const handleAddMerch = (item, size) => {
    addToCart({ id: item.id, name: item.name, price: item.price, size, eventTitle: event.title });
    alert(`${item.name} (${size}) added to cart!`);
  };

  return (
    <div className="page event-details-page">
      <Link to="/events" className="back-link">← Back to Events</Link>

      <div className="event-details-hero">
        <img src={event.image} alt={event.title} className="event-details-img" />
        <div className="event-details-overlay">
          <span className={`event-type-badge badge-${event.type.toLowerCase()}`}>{event.type}</span>
          <h1 className="event-details-title">{event.title}</h1>
          <div className="event-details-meta">
            <span>📅 {new Date(event.date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</span>
            <span>🕐 {event.time}</span>
            <span>📍 {event.location}</span>
          </div>
        </div>
      </div>

      <div className="event-details-body">
        <div className="event-details-main">
          <h2>About This Event</h2>
          <p className="event-description">{event.description}</p>

          <div className="event-tags">
            {event.tags.map((tag) => (
              <span key={tag} className="tag">#{tag}</span>
            ))}
          </div>

          <SeatIndicator total={event.totalSeats} booked={bookedSeats} />

          <div className="event-price-block">
            <div>
              <p className="price-label">Ticket Price</p>
              <p className="price-value">₦{event.price.toLocaleString()}</p>
            </div>
            <Link
              to={isSoldOut ? "#" : `/book/${event.id}`}
              className={`btn-primary ${isSoldOut ? "disabled" : ""}`}
            >
              {isSoldOut ? "Sold Out" : "Book Ticket →"}
            </Link>
          </div>
        </div>

        {/* Merch Section */}
        <div className="event-merch-section">
          <h2>Official Merch</h2>
          <div className="merch-grid">
            {event.merch.map((item) => (
              <div key={item.id} className="merch-card">
                <div className="merch-icon">🛍️</div>
                <h4>{item.name}</h4>
                <p className="merch-price">₦{item.price.toLocaleString()}</p>
                <div className="merch-sizes">
                  {item.sizes.map((size) => (
                    <button key={size} className="size-btn" onClick={() => handleAddMerch(item, size)}>
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
