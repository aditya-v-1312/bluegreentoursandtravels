export interface Location {
  id: string;
  city: string;
  country: string;
  title: string;
  subtitle: string;
  lat: number;
  lng: number;
  color?: string;
  description: string;
  highlights: string[];
  department?: "tours" | "ticketing" | "holidays";
}

export const originLocation: Location = {
  id: "hub",
  city: "India Hub",
  country: "India",
  title: "BlueGreen™ Travel Hub",
  subtitle: "Departure & Planning Center",
  lat: 20.5937,
  lng: 78.9629,
  color: "#46B81A",
  description:
    "Our central planning hub connecting travelers from India to curated domestic retreats and global horizons.",
  highlights: ["Custom Tour Planning", "Flights & Visa Desk", "24/7 Trip Coordination"],
  department: "tours",
};

export const locations: Location[] = [
  {
    id: "dubai",
    city: "Dubai",
    country: "United Arab Emirates",
    title: "Dubai & Emirates",
    subtitle: "Skylines & Golden Desert Horizons",
    lat: 25.2048,
    lng: 55.2708,
    color: "#46B81A",
    description:
      "Futuristic architecture, private desert sunset dunes, waterfront stays, and marina yacht cruises.",
    highlights: ["Burj Khalifa VIP", "Desert Safari", "Palm Jumeirah Stays"],
    department: "tours",
  },
  {
    id: "switzerland",
    city: "Zurich & Alps",
    country: "Switzerland",
    title: "Swiss Alpine Wonders",
    subtitle: "Glacier Trains & Emerald Lakes",
    lat: 47.3769,
    lng: 8.5417,
    color: "#46B81A",
    description:
      "Panoramic Glacier Express rides, crystal-clear Lake Lucerne, snowy peaks of Zermatt, and boutique chalets.",
    highlights: ["Glacier Express", "Matterhorn Views", "Lucerne Cruises"],
    department: "tours",
  },
  {
    id: "paris",
    city: "Paris",
    country: "France",
    title: "Paris & Romance",
    subtitle: "Art, Culture & Seine Lights",
    lat: 48.8566,
    lng: 2.3522,
    color: "#46B81A",
    description:
      "Iconic boulevards, Louvre visits, Seine river cruises, and countryside escapes.",
    highlights: ["Museum Passes", "Seine River Cruise", "Boutique Stays"],
    department: "tours",
  },
  {
    id: "london",
    city: "London",
    country: "United Kingdom",
    title: "London & UK",
    subtitle: "Royal Heritage & Modern Energy",
    lat: 51.5074,
    lng: -0.1278,
    color: "#46B81A",
    description:
      "Historic landmarks, West End theatre, scenic Cotswolds day trips, and visa-guided UK itineraries.",
    highlights: ["West End Shows", "The Cotswolds", "UK Visa Support"],
    department: "ticketing",
  },
  {
    id: "maldives",
    city: "Malé Atolls",
    country: "Maldives",
    title: "Maldivian Atolls",
    subtitle: "Turquoise Lagoon Sanctuaries",
    lat: 3.2028,
    lng: 73.2207,
    color: "#46B81A",
    description:
      "Private overwater villas, vibrant coral reefs, sandbank dining, and effortless island transfers.",
    highlights: ["Overwater Villas", "Reef Snorkeling", "Island Dinners"],
    department: "holidays",
  },
  {
    id: "bali",
    city: "Bali",
    country: "Indonesia",
    title: "Bali Island Retreat",
    subtitle: "Ubud Jungles & Ocean Cliffs",
    lat: -8.4095,
    lng: 115.1889,
    color: "#46B81A",
    description:
      "Emerald rice terraces, sacred temples, private pool villas, and warm sunset coastlines.",
    highlights: ["Ubud Pool Villas", "Uluwatu Cliffs", "Water Temples"],
    department: "holidays",
  },
  {
    id: "singapore",
    city: "Singapore",
    country: "Singapore",
    title: "Singapore Garden City",
    subtitle: "Futuristic Greenery & Family Fun",
    lat: 1.3521,
    lng: 103.8198,
    color: "#46B81A",
    description:
      "Gardens by the Bay, Marina Bay waterfront views, Universal Studios, and Sentosa Island.",
    highlights: ["Gardens by the Bay", "Marina Bay", "Sentosa Stays"],
    department: "holidays",
  },
  {
    id: "tokyo",
    city: "Tokyo",
    country: "Japan",
    title: "Tokyo & Kyoto",
    subtitle: "Shrines, Bamboo Groves & Neon",
    lat: 35.6762,
    lng: 139.6503,
    color: "#46B81A",
    description:
      "Shinkansen bullet trains, serene Kyoto gardens, Mount Fuji viewpoints, and cherry blossom seasons.",
    highlights: ["Kyoto Temples", "JR Rail Passes", "Mount Fuji Tours"],
    department: "tours",
  },
  {
    id: "newyork",
    city: "New York",
    country: "United States",
    title: "New York & Americas",
    subtitle: "Iconic Skylines & City Energy",
    lat: 40.7128,
    lng: -74.006,
    color: "#46B81A",
    description:
      "Broadway evenings, Central Park walks, skyline observatories, and US visa planning assistance.",
    highlights: ["Broadway Shows", "Skyline Decks", "US Visa Guidance"],
    department: "ticketing",
  },
  {
    id: "sydney",
    city: "Sydney",
    country: "Australia",
    title: "Sydney & Great Barrier Reef",
    subtitle: "Harbour Views & Ocean Wonders",
    lat: -33.8688,
    lng: 151.2093,
    color: "#46B81A",
    description:
      "Sydney Opera House harbour cruises, Great Barrier Reef adventures, and Blue Mountains lookouts.",
    highlights: ["Harbour Cruises", "Barrier Reef", "Blue Mountains"],
    department: "tours",
  },
];
