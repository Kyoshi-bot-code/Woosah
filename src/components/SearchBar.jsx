export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar-wrap">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        className="search-bar"
        placeholder="Search events by name, location, or tag..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button className="search-clear" onClick={() => onChange("")}>✕</button>
      )}
    </div>
  );
}
