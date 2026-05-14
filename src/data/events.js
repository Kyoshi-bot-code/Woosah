export const events = [
  {
    id: 1,
    title: "Neon Frequencies",
    type: "Music",
    date: "2025-08-15",
    time: "8:00 PM",
    location: "Lagos Arena, Victoria Island",
    price: 15000,
    totalSeats: 200,
    bookedSeats: 143,
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&auto=format&fit=crop",
    description: "An electrifying night of electronic music featuring top DJs from across Africa and beyond. Expect pulsating beats, immersive light shows, and an unforgettable crowd.",
    tags: ["Electronic", "DJ", "Nightlife"],
    merch: [
      { id: "m1", name: "Neon Frequencies Tee", price: 5000, sizes: ["S", "M", "L", "XL"] },
      { id: "m2", name: "Glow Wristband Set", price: 2000, sizes: ["One Size"] },
    ]
  },
  {
    id: 2,
    title: "Lagos Food Fest 2025",
    type: "Food",
    date: "2025-09-03",
    time: "12:00 PM",
    location: "Eko Atlantic, Lagos",
    price: 8000,
    totalSeats: 500,
    bookedSeats: 210,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop",
    description: "Celebrate the rich culinary heritage of Lagos and beyond. Over 50 food vendors, live cooking demos, and a chili cook-off competition. Family friendly!",
    tags: ["Food", "Culture", "Family"],
    merch: [
      { id: "m3", name: "Lagos Food Fest Apron", price: 4500, sizes: ["One Size"] },
      { id: "m4", name: "Reusable Tote Bag", price: 2500, sizes: ["One Size"] },
    ]
  },
  {
    id: 3,
    title: "ArtWave Exhibition",
    type: "Art",
    date: "2025-09-20",
    time: "10:00 AM",
    location: "Terra Kulture, Lagos",
    price: 5000,
    totalSeats: 150,
    bookedSeats: 149,
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800&auto=format&fit=crop",
    description: "A contemporary art exhibition showcasing emerging African artists working across painting, sculpture, digital art, and mixed media. Curated by a panel of renowned critics.",
    tags: ["Art", "Contemporary", "Exhibition"],
    merch: [
      { id: "m5", name: "ArtWave Catalogue", price: 3500, sizes: ["One Size"] },
      { id: "m6", name: "Artist Print Set (3)", price: 9000, sizes: ["One Size"] },
    ]
  },
  {
    id: 4,
    title: "Afrobeats Super Concert",
    type: "Music",
    date: "2025-10-10",
    time: "7:00 PM",
    location: "Tafawa Balewa Square, Lagos",
    price: 25000,
    totalSeats: 1000,
    bookedSeats: 430,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&auto=format&fit=crop",
    description: "The biggest Afrobeats concert of the year. Multiple headline acts, surprise guests, pyrotechnics, and a celebration of African music that will go down in history.",
    tags: ["Afrobeats", "Concert", "Live Music"],
    merch: [
      { id: "m7", name: "Super Concert Jersey", price: 8000, sizes: ["S", "M", "L", "XL", "XXL"] },
      { id: "m8", name: "Commemorative Poster", price: 3000, sizes: ["One Size"] },
    ]
  },
  {
    id: 5,
    title: "Lagos Tech Summit",
    type: "Tech",
    date: "2025-10-25",
    time: "9:00 AM",
    location: "Landmark Centre, Lagos",
    price: 20000,
    totalSeats: 300,
    bookedSeats: 175,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop",
    description: "Two days of keynotes, workshops, and networking with Africa's brightest minds in tech. Topics include AI, fintech, and building the next generation of African startups.",
    tags: ["Tech", "Networking", "Startup"],
    merch: [
      { id: "m9", name: "Summit Hoodie", price: 12000, sizes: ["S", "M", "L", "XL"] },
      { id: "m10", name: "Tech Pack (Notebook + Pen)", price: 4000, sizes: ["One Size"] },
    ]
  },
  {
    id: 6,
    title: "Lagos Marathon 2025",
    type: "Sports",
    date: "2025-11-08",
    time: "6:00 AM",
    location: "National Stadium, Surulere",
    price: 10000,
    totalSeats: 800,
    bookedSeats: 612,
    image: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800&auto=format&fit=crop",
    description: "Join thousands of runners in Lagos's premier road race. Routes for 5K, 10K, half marathon, and full marathon. All fitness levels welcome.",
    tags: ["Sports", "Running", "Fitness"],
    merch: [
      { id: "m11", name: "Marathon Running Vest", price: 6000, sizes: ["S", "M", "L", "XL"] },
      { id: "m12", name: "Finisher Medal (pre-order)", price: 3500, sizes: ["One Size"] },
    ]
  },
];

export const eventTypes = ["All", "Music", "Food", "Art", "Tech", "Sports"];
