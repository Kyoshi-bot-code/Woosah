export default function SeatIndicator({ total, booked }) {
  const percent = Math.min((booked / total) * 100, 100);
  const available = total - booked;

  return (
    <div className="seat-indicator">
      <div className="seat-bar-label">
        <span>{available > 0 ? `${available} seats available` : "Sold Out"}</span>
        <span>{booked}/{total} booked</span>
      </div>
      <div className="seat-bar-track">
        <div
          className={`seat-bar-fill ${percent >= 90 ? "critical" : percent >= 60 ? "warning" : "good"}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
