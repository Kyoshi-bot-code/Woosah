import { Link } from "react-router-dom";
import { useBooking } from "../context/BookingContext";

export default function Cart() {
  const { cart, removeFromCart } = useBooking();
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="page cart-page">
      <h1 className="page-title">Merch Cart</h1>
      {cart.length === 0 ? (
        <div className="empty-state">
          <p>🛒 Your cart is empty.</p>
          <Link to="/events" className="btn-primary">Shop Merch</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={`${item.id}-${item.size}`} className="cart-item">
                <div className="cart-item-icon">🛍️</div>
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>Size: {item.size} · Qty: {item.qty}</p>
                  <p className="cart-item-event">{item.eventTitle}</p>
                </div>
                <div className="cart-item-right">
                  <span className="cart-item-price">₦{(item.price * item.qty).toLocaleString()}</span>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id, item.size)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="cart-total-row">
              <span>Total</span>
              <strong>₦{total.toLocaleString()}</strong>
            </div>
            <button className="btn-primary" onClick={() => alert("Checkout coming soon!")}>
              Checkout →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
