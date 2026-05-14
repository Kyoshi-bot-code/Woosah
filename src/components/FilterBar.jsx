import { eventTypes } from "../data/events";

export default function FilterBar({ selected, onChange }) {
  return (
    <div className="filter-bar">
      {eventTypes.map((type) => (
        <button
          key={type}
          className={`filter-btn ${selected === type ? "active" : ""} filter-${type.toLowerCase()}`}
          onClick={() => onChange(type)}
        >
          {type}
        </button>
      ))}
    </div>
  );
}
