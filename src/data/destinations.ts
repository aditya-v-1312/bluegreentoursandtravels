import { travelImages } from "./images";

export interface Destination {
  id: string;
  name: string;
  region: "india" | "international";
  subtitle: string;
  tagline: string;
  description: string;
  highlights: string[];
  bestTimeToVisit: string;
  image: string;
  mapCoords: { x: number; y: number };
  featured?: boolean;
  editorialSize?: "large" | "medium" | "horizontal" | "tall";
}

export const destinations: Destination[] = [
  {
    id: "dubai",
    name: "Dubai",
    region: "international",
    subtitle: "United Arab Emirates",
    tagline: "Luxury • Desert Horizons • Architectural Icons",
    description:
      "Golden desert dunes meet futuristic skylines, waterfront marinas, and effortless world-class hospitality.",
    highlights: ["Burj Khalifa Sky Lounge", "Private Arabian Desert Safari", "Old Dubai Creek & Souks"],
    bestTimeToVisit: "November – April",
    image: travelImages.dubai.url,
    mapCoords: { x: 61, y: 44 },
    featured: true,
    editorialSize: "large",
  },
  {
    id: "kashmir",
    name: "Kashmir",
    region: "india",
    subtitle: "The Crown of India",
    tagline: "Himalayan Vistas • Tranquil Lakes • Alpine Meadows",
    description:
      "Snow-draped pine ridges, quiet shikara cruises on Dal Lake, cedar houseboats, and crisp mountain air.",
    highlights: ["Shikara dawn cruise on Dal Lake", "Gulmarg snow peaks & gondola", "Pahalgam pine valleys"],
    bestTimeToVisit: "March – October",
    image: travelImages.kashmir.url,
    mapCoords: { x: 68, y: 35 },
    featured: true,
    editorialSize: "tall",
  },
  {
    id: "europe",
    name: "Switzerland & Europe",
    region: "international",
    subtitle: "Alpine Heart of Europe",
    tagline: "Glacial Lakes • Scenic Railways • Timeless Villages",
    description:
      "Crisp alpine air, emerald valleys, world-famous panoramic trains, and storybook lakeside towns across Europe.",
    highlights: ["Glacier Express panoramic rail", "Lake Geneva & Lucerne", "Historic cobblestone villages"],
    bestTimeToVisit: "May – October & Dec – Feb",
    image: travelImages.switzerland.url,
    mapCoords: { x: 50, y: 30 },
    featured: true,
    editorialSize: "horizontal",
  },
  {
    id: "maldives",
    name: "Maldives",
    region: "international",
    subtitle: "Indian Ocean Paradise",
    tagline: "Overwater Living • Sapphire Lagoons • Pure Calm",
    description:
      "Crystalline atolls floating across bright blue seas, crafted for unhurried island escapes and honeymoon bliss.",
    highlights: ["Private ocean overwater suites", "Vibrant coral reef snorkeling", "Candlelit sandbank dining"],
    bestTimeToVisit: "November – April",
    image: travelImages.maldives.url,
    mapCoords: { x: 67, y: 60 },
    editorialSize: "medium",
  },
  {
    id: "bali",
    name: "Bali",
    region: "international",
    subtitle: "Island of the Gods",
    tagline: "Emerald Terraces • Sacred Temples • Cliffside Sunsets",
    description:
      "Lush green rice terraces, sacred water temples, artisan villages, and dramatic ocean cliffs.",
    highlights: ["Ubud rainforest villas", "Uluwatu sunset cliffs", "Seminyak coastal dining"],
    bestTimeToVisit: "April – October",
    image: travelImages.bali.url,
    mapCoords: { x: 82, y: 64 },
    editorialSize: "medium",
  },
  {
    id: "kerala",
    name: "Kerala",
    region: "india",
    subtitle: "God's Own Country",
    tagline: "Backwater Rhythms • Emerald Tea Hills • Coastal Heritage",
    description:
      "Drift through lily-lined canals on a private kettuvallam framed by coconut palms and misty spice hills.",
    highlights: ["Alleppey private houseboat cruise", "Munnar rolling tea plantations", "Fort Kochi art & spice trails"],
    bestTimeToVisit: "September – March",
    image: travelImages.kerala.url,
    mapCoords: { x: 69, y: 55 },
    editorialSize: "tall",
  },
  {
    id: "rajasthan",
    name: "Rajasthan",
    region: "india",
    subtitle: "Land of Royalty",
    tagline: "Historic Palaces • Golden Sands • Living Heritage",
    description:
      "Marble courtyards in Udaipur, royal fortresses in Jaipur, and starlit Thar desert camps.",
    highlights: ["Udaipur Lake Palace views", "Jaisalmer Thar desert camps", "Jaipur royal fortresses"],
    bestTimeToVisit: "October – March",
    image: travelImages.rajasthan.url,
    mapCoords: { x: 67, y: 41 },
    editorialSize: "horizontal",
  },
  {
    id: "singapore",
    name: "Singapore",
    region: "international",
    subtitle: "Garden City of the Future",
    tagline: "Verdant Canopy • Waterfront Icons • Family Fun",
    description:
      "A clean, seamless blend of futuristic architecture, lush gardens, global dining, and Sentosa adventures.",
    highlights: ["Gardens by the Bay Supertrees", "Marina Bay waterfront", "Changi Jewel & Sentosa Island"],
    bestTimeToVisit: "Year-Round",
    image: travelImages.singapore.url,
    mapCoords: { x: 78, y: 53 },
    editorialSize: "medium",
  },
  {
    id: "thailand",
    name: "Thailand",
    region: "international",
    subtitle: "Land of Smiles",
    tagline: "Limestone Bays • Golden Temples • Warm Hospitality",
    description:
      "Sail past dramatic limestone islands, explore gilded temples, and unwind on warm tropical shores.",
    highlights: ["Phuket & Krabi island hopping", "Bangkok Grand Palace & river", "Koh Samui luxury wellness"],
    bestTimeToVisit: "November – April",
    image: travelImages.thailand.url,
    mapCoords: { x: 75, y: 46 },
    editorialSize: "medium",
  },
  {
    id: "andaman",
    name: "Andaman Islands",
    region: "india",
    subtitle: "Tropical Archipelago",
    tagline: "Powder Beaches • Coral Reefs • Island Solitude",
    description:
      "Turquoise bays edged by emerald rainforests, Radhanagar sunsets, and peaceful island ferry routes.",
    highlights: ["Radhanagar Beach sunsets", "Havelock scuba & snorkeling", "Neil Island quiet shores"],
    bestTimeToVisit: "October – May",
    image: travelImages.andaman.url,
    mapCoords: { x: 75, y: 51 },
    editorialSize: "medium",
  },
  {
    id: "goa",
    name: "Goa",
    region: "india",
    subtitle: "Sun, Sea & Heritage",
    tagline: "Golden Shores • Latin Quarters • Coastal Ease",
    description:
      "Relax along calm South Goa coves, stroll Fontainhas pastel lanes, and enjoy sunset river cruises.",
    highlights: ["South Goa secluded sands", "Fontainhas heritage walk", "Mandovi River sunset cruises"],
    bestTimeToVisit: "November – February",
    image: travelImages.goa.url,
    mapCoords: { x: 68, y: 49 },
    editorialSize: "medium",
  },
  {
    id: "puri",
    name: "Puri & Odisha",
    region: "india",
    subtitle: "Sacred Coastal Odyssey",
    tagline: "Jagannath Temple • Konark Sun Chariot • Chilika Lagoon",
    description:
      "A harmonious blend of temple devotion, sunlit beaches, Chilika Lake dolphin cruises, and heritage stone craft.",
    highlights: ["Shri Jagannath Temple Darshan", "UNESCO Konark Sun Temple", "Chilika Lake Satapada cruise"],
    bestTimeToVisit: "October – March",
    image: travelImages.puri.url,
    mapCoords: { x: 74, y: 46 },
    editorialSize: "medium",
  },
];
