import { Link } from "react-router-dom";
import { events } from "../data/events";
import EventCard from "../components/EventCard";

export default function Home() {
  const featuredEvents = events.slice(0, 3);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <p className="hero-eyebrow">Lagos & Beyond</p>
          <h1 className="hero-title">
            Experience <br />
            <span className="hero-accent">Something Real.</span>
          </h1>
          <p className="hero-sub">
            Concerts, festivals, exhibitions, marathons — book your next unforgettable moment with Woosah!
          </p>
          <div className="hero-actions">
            <Link to="/events" className="btn-primary">Browse Events</Link>
            <Link to="/bookings" className="btn-ghost">My Bookings</Link>
          </div>
        </div>
        <div className="hero-scroll-hint">scroll ↓</div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar">
        <div className="stat-item"><span className="stat-num">50+</span><span className="stat-label">Events Monthly</span></div>
        <div className="stat-divider" />
        <div className="stat-item"><span className="stat-num">12K+</span><span className="stat-label">Happy Attendees</span></div>
        <div className="stat-divider" />
        <div className="stat-item"><span className="stat-num">6</span><span className="stat-label">Event Categories</span></div>
        <div className="stat-divider" />
        <div className="stat-item"><span className="stat-num">100%</span><span className="stat-label">Secure Booking</span></div>
      </section>

      {/* Featured Events */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Featured Events</h2>
          <Link to="/events" className="see-all">See All →</Link>
        </div>
        <div className="events-grid">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="cta-inner">
          <h2>Don't miss out.</h2>
          <p>Tickets sell fast. Grab yours before they're gone.</p>
          <Link to="/events" className="btn-primary">View All Events</Link>
        </div>
      </section>
    </div>
  );
}
