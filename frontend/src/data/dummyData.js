export const movies = [
  {
    id: "m1",
    title: "Dune: Part Two",
    poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2JGqqO9y0.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/8rpDcsfLJypbO6vtec0v8q1qHk8.jpg",
    rating: 4.8,
    duration: "2h 46m",
    genre: ["Sci-Fi", "Adventure", "Action"],
    language: "English",
    description: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he endeavors to prevent a terrible future only he can foresee.",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Javier Bardem", "Austin Butler"],
    reviews: [
      { user: "AlexD", comment: "A visual masterpiece. Completely blew me away.", stars: 5 },
      { user: "SciFiFan99", comment: "Better than the first one! The sound design is incredible.", stars: 4.5 }
    ]
  },
  {
    id: "m2",
    title: "Deadpool & Wolverine",
    poster: "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/yDHYTfA3R0jFYba16ZBRWUP1jnY.jpg",
    rating: 4.5,
    duration: "2h 7m",
    genre: ["Action", "Comedy", "Sci-Fi"],
    language: "English",
    description: "A listless Wade Wilson toils away in civilian life with his days as the morally flexible mercenary, Deadpool, behind him. But when his homeworld faces an existential threat, Wade must reluctantly suit-up again with an even more reluctant Wolverine.",
    cast: ["Ryan Reynolds", "Hugh Jackman", "Emma Corrin", "Matthew Macfadyen"],
    reviews: [
      { user: "MarvelGeek", comment: "The duo we have been waiting for! Hilarious and action-packed.", stars: 5 }
    ]
  },
  {
    id: "m3",
    title: "Kalki 2898 AD",
    poster: "https://image.tmdb.org/t/p/w500/b3OqK8hJgWlXnbXnFInGzO0RzN3.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/3O2f2R4M1l80o3jA24vW7Bmbw1j.jpg",
    rating: 4.2,
    duration: "3h 1m",
    genre: ["Sci-Fi", "Action", "Drama"],
    language: "Telugu, Hindi",
    description: "A modern-day avatar of Vishnu, a Hindu god, who is believed to have descended to earth to protect the world from evil forces.",
    cast: ["Prabhas", "Amitabh Bachchan", "Kamal Haasan", "Deepika Padukone"],
    reviews: [
      { user: "CinemaLover", comment: "Great visuals, somewhat dragging in the first half but picks up.", stars: 4 },
      { user: "MythologyBuff", comment: "Fascinating blend of mythology and futuristic sci-fi.", stars: 4.5 }
    ]
  },
  {
    id: "m4",
    title: "Inside Out 2",
    poster: "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/xg27NrZaOKK4A264m2yQeDNT9B5.jpg",
    rating: 4.6,
    duration: "1h 36m",
    genre: ["Animation", "Family", "Comedy", "Drama"],
    language: "English",
    description: "Teenager Riley's mind headquarters is undergoing a sudden demolition to make room for something entirely unexpected: new Emotions! Joy, Sadness, Anger, Fear and Disgust, who’ve long been running a successful operation by all accounts, aren’t sure how to feel when Anxiety shows up. And it looks like she’s not alone.",
    cast: ["Amy Poehler", "Maya Hawke", "Kensington Tallman", "Liza Lapira"],
    reviews: [
      { user: "Parenting101", comment: "Such a beautiful sequel. Hit right in the feels.", stars: 5 }
    ]
  },
  {
    id: "m5",
    title: "Pushpa 2: The Rule",
    poster: "https://image.tmdb.org/t/p/w500/1MnnE2UqDqM57GkheY6BqQ1iEqn.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/x2RS3hTcsxeEq2RzNEMBwvtA8c.jpg",
    rating: 4.7,
    duration: "2h 55m",
    genre: ["Action", "Thriller", "Crime"],
    language: "Telugu, Hindi",
    description: "The clash is on as Pushpa and Bhanwar Singh continue their rivalry in this epic conclusion to the two-part action drama.",
    cast: ["Allu Arjun", "Fahadh Faasil", "Rashmika Mandanna"],
    reviews: [
      { user: "MassFan", comment: "Pushpa is back with a bang! Next-level attitude.", stars: 4.5 }
    ]
  }
];

export const theatres = [
  {
    id: "t1",
    name: "PVR: Orion Mall, Rajajinagar",
    location: "Bangalore, Karnataka",
    features: ["AC", "Dolby Atmos", "Food", "Recliner"]
  },
  {
    id: "t2",
    name: "INOX: Garuda Mall",
    location: "Magrath Road, Bangalore",
    features: ["AC", "IMAX", "Food"]
  },
  {
    id: "t3",
    name: "Cinepolis: Meenakshi Mall",
    location: "Bannerghatta Road, Bangalore",
    features: ["AC", "Dolby Atmos", "Recliner"]
  },
  {
    id: "t4",
    name: "Sathyam Cinemas",
    location: "Royapettah, Chennai",
    features: ["AC", "Food", "4K Projection"]
  }
];

export const showDates = [
  { id: "d1", date: "Today", day: "Mon", fullDate: new Date().toISOString() },
  { id: "d2", date: "Tomorrow", day: "Tue", fullDate: new Date(Date.now() + 86400000).toISOString() },
  { id: "d3", date: "15 Apr", day: "Wed", fullDate: new Date(Date.now() + 86400000 * 2).toISOString() }
];

export const showTimes = [
  { id: "st1", time: "09:30 AM", format: "2D", price: 200 },
  { id: "st2", time: "01:15 PM", format: "3D", price: 350 },
  { id: "st3", time: "04:30 PM", format: "IMAX", price: 500 },
  { id: "st4", time: "08:45 PM", format: "3D", price: 350 }
];

// Helper to generate a dummy seat map
export const generateSeats = () => {
  const seats = [];
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const cols = 12;

  rows.forEach(row => {
    for (let c = 1; c <= cols; c++) {
      // randomly assign some seats as booked (about 20%)
      const isBooked = Math.random() < 0.2;
      
      // We will have empty aisle space between col 4-5 and 8-9
      let type = "regular";
      if (row === 'G' || row === 'H') type = "premium";
      
      if (c !== 5 && c !== 9) { // skips space
        seats.push({
          id: `${row}${c}`,
          row: row,
          col: c,
          booked: isBooked,
          type: type
        });
      }
    }
  });
  return seats;
};
