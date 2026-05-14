# Woosah! — Full Project Guideline
### From GitHub Repo Creation to Netlify Deployment

---

## 1. Create Your GitHub Repository

1. Go to [github.com](https://github.com) and sign in (or create a free account).
2. Click the **"+"** icon in the top right → **"New repository"**.
3. Set:
   - **Repository name:** `woosah`
   - **Description:** `Event booking app — Woosah!`
   - **Visibility:** Public
   - Check **"Add a README file"**
4. Click **"Create repository"**.
5. Copy the repository URL (e.g. `https://github.com/YOUR_USERNAME/woosah.git`).

---

## 2. Set Up Your Local Environment

### Prerequisites
Make sure you have the following installed:
- **Node.js** (v18 or higher) — download from [nodejs.org](https://nodejs.org)
- **npm** (comes with Node.js)
- **Git** — download from [git-scm.com](https://git-scm.com)
- A code editor like **VS Code** — [code.visualstudio.com](https://code.visualstudio.com)

Check your versions:
```bash
node -v
npm -v
git --version
```

---

## 3. Clone the Repo & Add Project Files

```bash
# Clone your GitHub repo to your machine
git clone https://github.com/YOUR_USERNAME/woosah.git

# Enter the project folder
cd woosah
```

Now copy all the project files you received into this folder. The structure should look like this:

```
woosah/
├── public/
│   ├── favicon.svg
│   └── woosah-logo.svg
├── src/
│   ├── context/
│   │   └── BookingContext.jsx
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── EventCard.jsx
│   │   ├── SearchBar.jsx
│   │   ├── FilterBar.jsx
│   │   └── SeatIndicator.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Events.jsx
│   │   ├── EventDetails.jsx
│   │   ├── Booking.jsx
│   │   ├── MyBookings.jsx
│   │   └── Cart.jsx
│   ├── data/
│   │   └── events.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

---

## 4. Install Dependencies

```bash
npm install
```

This reads `package.json` and installs:
- `react` — the core UI library
- `react-dom` — renders React into the browser
- `react-router-dom` — handles page navigation (routing)
- `vite` — the fast build tool and dev server
- `@vitejs/plugin-react` — lets Vite understand React/JSX

---

## 5. Run the App Locally

```bash
npm run dev
```

Open your browser to `http://localhost:5173` — you should see the Woosah! home page.

---

## 6. File-by-File Explanation

### `index.html`
The single HTML page that loads the entire app. It contains one `<div id="root">` where React mounts everything. The `<script>` tag loads `main.jsx` as a module.

### `src/main.jsx`
The JavaScript entry point. It finds the `#root` div and renders the `<App />` component into it using `createRoot`. `StrictMode` helps catch bugs during development.

### `src/App.jsx`
The root component. It wraps everything in:
- `<BookingProvider>` — gives all pages access to booking/cart state
- `<BrowserRouter>` — enables URL-based navigation
- `<Routes>` / `<Route>` — maps URLs to page components

| URL | Component |
|-----|-----------|
| `/` | Home |
| `/events` | Events |
| `/events/:id` | EventDetails |
| `/book/:id` | Booking |
| `/bookings` | MyBookings |
| `/cart` | Cart |

### `src/index.css`
All styles for the entire app. Uses CSS custom properties (variables) for the dark theme colours, Syne for display fonts, and DM Sans for body text. Mobile responsive via media queries.

---

### `src/data/events.js`
A JavaScript array of 6 sample event objects. Each event has: id, title, type, date, time, location, price, totalSeats, bookedSeats, image, description, tags, and a merch array. Also exports `eventTypes` for the filter bar.

---

### `src/context/BookingContext.jsx`
A React Context that stores global state shared across pages:
- `bookedTickets` — list of confirmed bookings
- `cart` — merch items added to cart
- `seatData` — tracks how many extra seats have been booked per event
- `bookTicket()` — adds a booking and updates seat count
- `addToCart()` / `removeFromCart()` — manage merch cart
- `getExtraBookedSeats()` — returns live seat reduction for an event

---

### `src/components/Navbar.jsx`
The sticky top navigation bar. Shows the Woosah! brand logo and navigation links. Uses `useLocation()` to highlight the active link. Displays a cart icon with a live badge count from `useBooking()`.

**Props received:** none (reads from context and router)

### `src/components/Footer.jsx`
Simple bottom footer with brand name and navigation links.

### `src/components/EventCard.jsx`
A card component displayed in grids on the Home and Events pages.

**Props received:**
- `event` — a single event object from `events.js`

Reads live seat data from `useBooking()` to show real-time availability. Shows a "Sold Out" overlay when seats are full, an "Only X left!" warning when fewer than 10 remain.

### `src/components/SearchBar.jsx`
A controlled input for searching events.

**Props received:**
- `value` — current search string
- `onChange` — callback to update the string in parent state

### `src/components/FilterBar.jsx`
A row of filter buttons for event types (All, Music, Food, Art, Tech, Sports).

**Props received:**
- `selected` — currently active filter
- `onChange` — callback to update the filter in parent state

### `src/components/SeatIndicator.jsx`
A visual progress bar showing seat availability.

**Props received:**
- `total` — total seats for the event
- `booked` — number already booked

Changes colour: green (plenty of seats) → amber (filling up) → red (almost gone).

---

### `src/pages/Home.jsx`
The landing page. Contains:
- Hero section with animated headline
- Stats bar (50+ events, 12K+ attendees, etc.)
- Featured Events section (first 3 events)
- CTA banner linking to all events

### `src/pages/Events.jsx`
Displays all events with search and filter controls. Uses `useEffect` to simulate loading events from an API (with a 700ms loading spinner). Filters events live based on search text and selected type.

### `src/pages/EventDetails.jsx`
Shows full details for a single event. Gets the event `id` from the URL using `useParams()`. Displays the event image, description, tags, live seat indicator, ticket price, and the official merch section where users can add items to the cart by size.

### `src/pages/Booking.jsx`
The ticket booking form. Uses `useState` for form fields (name, email, quantity) and validation errors. On successful submission, calls `bookTicket()` from context and shows a confirmation screen. Prevents over-booking by capping quantity at available seats.

### `src/pages/MyBookings.jsx`
Displays all confirmed bookings from `BookingContext`. Shows event image, title, date, location, and ticket count with a green "Confirmed ✓" badge.

### `src/pages/Cart.jsx`
Shows all merch items added to the cart. Displays item name, size, quantity, price, and a remove button. Shows the order total and a Checkout button.

---

## 7. Push to GitHub

```bash
# Stage all your files
git add .

# Commit with a message
git commit -m "Initial commit — Woosah! event booking app"

# Push to GitHub
git push origin main
```

If prompted, log in with your GitHub credentials.

---

## 8. Deploy to Netlify

### Option A — Deploy via Netlify UI (easiest)

1. Go to [netlify.com](https://netlify.com) and sign up / log in (you can use your GitHub account).
2. From your Netlify dashboard, click **"Add new site"** → **"Import an existing project"**.
3. Click **"GitHub"** and authorise Netlify.
4. Select your **woosah** repository.
5. Set build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Click **"Deploy site"**.

Netlify will build and deploy your app. You'll get a live URL like `https://woosah-abc123.netlify.app`.

### Fix client-side routing on Netlify
React Router uses browser history, so refreshing on a page like `/events/3` will return a 404 on Netlify unless you add a redirect rule.

Create a file at `public/_redirects` with this content:
```
/*    /index.html   200
```

Then commit and push it — Netlify will redeploy automatically.

### Option B — Netlify CLI

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

---

## 9. Making Future Updates

```bash
# Make your code changes, then:
git add .
git commit -m "Your update message"
git push origin main
```

Netlify detects the push and automatically redeploys. Your live site updates in ~30 seconds.

---

## 10. Recommended VS Code Extensions

- **ES7+ React/Redux/React-Native snippets** — fast component boilerplate
- **Prettier** — auto-formats your code
- **GitLens** — see git history inline
- **vscode-styled-components** — CSS syntax highlighting

---

*Built with React 18, React Router 6, and Vite. Styled with pure CSS. No UI library dependencies.*
