# Woosah! — Presentation Guide
### How to Present Your React Project

---

## 1. The Problem Your Project Solves

**The Problem:**
In Lagos and across Africa, discovering and booking tickets for events — concerts, festivals, exhibitions, sports — is fragmented. People hear about events through word-of-mouth, Instagram stories, or WhatsApp groups. There's no single, clean place to browse what's happening, check availability, buy a ticket, and grab official merch — all in one experience.

**What Woosah! solves:**
Woosah! is a centralised event booking platform where users can:
- Discover events across music, art, food, sports, and tech
- See real-time seat availability before booking
- Book tickets in seconds with form validation
- Browse and add official event merchandise to a cart
- Track all their confirmed bookings in one place

The name "Woosah!" reflects the feeling of relief and satisfaction — finding your next great experience without the stress.

---

## 2. The Pages You Created

| Page | URL | What It Does |
|------|-----|--------------|
| **Home** | `/` | Landing page with hero, stats, featured events, and CTA |
| **Events** | `/events` | Browse all events with search and filter |
| **Event Details** | `/events/:id` | Full event info, seat tracker, merch shop |
| **Booking** | `/book/:id` | Ticket booking form with validation and confirmation |
| **My Bookings** | `/bookings` | Personal dashboard of confirmed tickets |
| **Cart** | `/cart` | Merch cart with order summary |

**6 pages total.**

---

## 3. The Components You Used

| Component | Location | What It Does |
|-----------|----------|--------------|
| `Navbar` | Every page | Sticky nav with brand, links, cart badge |
| `Footer` | Every page | Bottom links and copyright |
| `EventCard` | Home, Events | Reusable card showing event preview |
| `SearchBar` | Events page | Controlled search input |
| `FilterBar` | Events page | Category filter buttons |
| `SeatIndicator` | EventDetails, Booking | Visual seat availability progress bar |

**6 reusable components** plus 6 page components.

---

## 4. Where You Used Props

Props are how parent components pass data down to child components.

**EventCard** receives an `event` prop:
```jsx
// In Home.jsx and Events.jsx:
<EventCard event={event} />

// EventCard uses it:
export default function EventCard({ event }) {
  return <h3>{event.title}</h3>
}
```

**SearchBar** receives `value` and `onChange` props:
```jsx
// In Events.jsx:
<SearchBar value={search} onChange={setSearch} />

// SearchBar uses them:
export default function SearchBar({ value, onChange }) {
  return <input value={value} onChange={(e) => onChange(e.target.value)} />
}
```

**FilterBar** receives `selected` and `onChange` props:
```jsx
<FilterBar selected={filter} onChange={setFilter} />
```

**SeatIndicator** receives `total` and `booked` props:
```jsx
<SeatIndicator total={event.totalSeats} booked={bookedSeats} />
```

Props make components **reusable and flexible** — `EventCard` works for any event object you pass it.

---

## 5. Where You Used useState

`useState` stores values that can change over time and trigger re-renders.

**Events.jsx** — search text, active filter, loading state:
```jsx
const [allEvents, setAllEvents] = useState([]);
const [search, setSearch] = useState("");
const [filter, setFilter] = useState("All");
const [loading, setLoading] = useState(true);
```

**Booking.jsx** — form fields, errors, and success state:
```jsx
const [quantity, setQuantity] = useState(1);
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [submitted, setSubmitted] = useState(false);
const [errors, setErrors] = useState({});
```

**BookingContext.jsx** — global shared state:
```jsx
const [bookedTickets, setBookedTickets] = useState([]);
const [cart, setCart] = useState([]);
const [seatData, setSeatData] = useState({});
```

Every time state changes, React automatically re-renders the affected components — this is what makes the seat count go down live after a booking, or the search results update as you type.

---

## 6. Where You Used useEffect

`useEffect` runs side effects — code that happens *after* a render, like fetching data.

**Events.jsx** — simulates loading events from an API:
```jsx
useEffect(() => {
  setLoading(true);
  const timer = setTimeout(() => {
    setAllEvents(events);
    setLoading(false);
  }, 700);
  return () => clearTimeout(timer); // cleanup
}, []); // [] means: run once when component mounts
```

**What this demonstrates:**
- The empty `[]` dependency array means it runs once when the Events page loads
- It shows a loading spinner while "fetching" data
- The `return () => clearTimeout(timer)` is a **cleanup function** — it prevents memory leaks if the component unmounts before the timer fires
- In a real app, you'd replace `setTimeout` with a `fetch()` call to a real API

---

## 7. How Routing Works in Your Project

Woosah! uses **React Router v6** for client-side navigation — the page changes without a full browser reload.

**Setup in App.jsx:**
```jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/events" element={<Events />} />
    <Route path="/events/:id" element={<EventDetails />} />
    <Route path="/book/:id" element={<Booking />} />
    <Route path="/bookings" element={<MyBookings />} />
    <Route path="/cart" element={<Cart />} />
  </Routes>
</BrowserRouter>
```

**Key concepts used:**

`<Link to="/events">` — navigates without page reload (like `<a>` but for React Router)

`useParams()` — reads the `:id` from the URL:
```jsx
// URL: /events/3
const { id } = useParams(); // id = "3"
const event = events.find(e => e.id === Number(id));
```

`useNavigate()` — programmatic navigation (used after form submission)

`useLocation()` — reads the current URL path (used in Navbar to highlight the active link)

**Dynamic routes** like `/events/:id` let one component handle all event detail pages — it just reads a different `id` each time.

---

## 8. The Hardest Part of the Project

**Managing shared state across pages — especially live seat counts.**

The challenge: when a user books tickets on the Booking page, the Event Card on the Events page and the Seat Indicator on the Event Details page all need to update instantly to reflect the new seat count.

The solution was **React Context** (`BookingContext.jsx`). Instead of passing seat data as props through many layers (prop drilling), Context makes state available globally to any component that needs it.

The tricky part was tracking *additional* booked seats separately from the original `bookedSeats` in the data file (since the data file is static). `seatData` in context stores a running total of *new* bookings, and `getExtraBookedSeats(eventId)` returns that count so components can add it to the base count:

```jsx
const bookedSeats = event.bookedSeats + getExtraBookedSeats(event.id);
```

This pattern — combining static data with live state — is a very common real-world technique.

---

## 9. What You Learned

**Technical skills:**
- How to structure a multi-page React app with reusable components
- How React Router maps URLs to components and how dynamic routes with params work
- The difference between local state (`useState`) and global shared state (Context API)
- How `useEffect` is used to fetch data and why the cleanup function matters
- How controlled components work — inputs whose value is always driven by state
- How to validate a form in React without any external library
- How CSS custom properties (variables) make theming consistent and easy to change

**Concepts:**
- **Props vs State** — props flow down (parent to child), state lives inside a component and can change
- **Component reusability** — `EventCard` and `SeatIndicator` are written once but used everywhere
- **Lifting state up** — when multiple components need the same data, the state lives in their common parent (or context)
- **Separation of concerns** — data lives in `data/events.js`, global state in `context/`, UI in `components/`, pages in `pages/`

**Workflow:**
- How to create and clone a GitHub repository
- How to commit and push code regularly
- How to deploy a React app to Netlify with automatic redeployment on every push

---

*Presented by: [Your Name]*
*Project: Woosah! Event Booking App*
*Stack: React 18 · React Router 6 · Vite · Pure CSS*
