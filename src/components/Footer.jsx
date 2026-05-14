import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-w">W</span>oosah<span className="brand-exclaim">!</span>
          <p>Your gateway to unforgettable experiences.</p>
        </div>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/events">Events</Link>
          <Link to="/bookings">My Bookings</Link>
          <Link to="/cart">Cart</Link>
        </div>
        <p className="footer-copy">© 2025 Woosah! All rights reserved.</p>
      </div>
    </footer>
  );
}
