import { Link, useLocation } from "react-router-dom";
import { useBooking } from "../context/BookingContext";

export default function Navbar() {
  const location = useLocation();
  const { cart } = useBooking();
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/events", label: "Events" },
    { path: "/bookings", label: "My Bookings" },
  ];

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="brand-w">W</span>oosah<span className="brand-exclaim">!</span>
      </Link>
      <div className="navbar-links">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`nav-link ${location.pathname === link.path ? "active" : ""}`}
          >
            {link.label}
          </Link>
        ))}
        <Link to="/cart" className="cart-btn">
          🛒 {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
}
