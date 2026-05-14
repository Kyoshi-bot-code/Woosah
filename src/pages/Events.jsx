import { useState, useEffect } from "react";
import { events } from "../data/events";
import EventCard from "../components/EventCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";

export default function Events() {
  const [allEvents, setAllEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  // useEffect to simulate loading event list from an API
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setAllEvents(events);
      setLoading(false);
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  const filtered = allEvents.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.location.toLowerCase().includes(search.toLowerCase()) ||
      event.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()));
    const matchesFilter = filter === "All" || event.type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="page events-page">
      <div className="page-header">
        <h1 className="page-title">All Events</h1>
        <p className="page-sub">Find your next experience</p>
      </div>

      <div className="events-controls">
        <SearchBar value={search} onChange={setSearch} />
        <FilterBar selected={filter} onChange={setFilter} />
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner" />
          <p>Loading events...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <p>😕 No events found for <strong>"{search}"</strong>.</p>
          <button onClick={() => { setSearch(""); setFilter("All"); }} className="btn-ghost">Clear Filters</button>
        </div>
      ) : (
        <>
          <p className="results-count">{filtered.length} event{filtered.length !== 1 ? "s" : ""} found</p>
          <div className="events-grid">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
