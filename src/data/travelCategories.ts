import { travelImages } from "./images";

export interface TravelCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  badge: string;
  curatedFocus: string;
  suggestedDestinations: string[];
}

export const travelCategories: TravelCategory[] = [
  {
    id: "beach-escapes",
    title: "Beach Escapes",
    subtitle: "Ocean Blues, Warm Breezes & Island Calm",
    description:
      "Unwind beside crystalline lagoons, overwater villas, and tranquil coastal retreats tailored for pure relaxation.",
    image: travelImages.categories.beach.url,
    badge: "Coastal Calm",
    curatedFocus: "Beachfront resorts, sunset cruises & island hopping",
    suggestedDestinations: ["Maldives", "Bali", "Goa", "Andaman", "Phuket"],
  },
  {
    id: "honeymoon-journeys",
    title: "Honeymoon Journeys",
    subtitle: "Unforgettable Escapes Crafted For Two",
    description:
      "Secluded suites, private transfers, candlelit dining, and picture-perfect horizons for your first chapter together.",
    image: travelImages.categories.honeymoon.url,
    badge: "For Couples",
    curatedFocus: "Private villas, scenic hideaways & celebration touches",
    suggestedDestinations: ["Switzerland", "Maldives", "Kashmir", "Bali", "Kerala"],
  },
  {
    id: "family-holidays",
    title: "Family Holidays",
    subtitle: "Smooth, Comfortable Travel For Every Age",
    description:
      "Balanced itineraries with spacious connected stays, reliable private vehicles, and joyful moments for kids and grandparents alike.",
    image: travelImages.categories.family.url,
    badge: "All Generations",
    curatedFocus: "Comfortable pacing, theme parks & private transfers",
    suggestedDestinations: ["Dubai", "Singapore", "Kerala", "Europe", "Rajasthan"],
  },
  {
    id: "adventure-discovery",
    title: "Adventure & Nature",
    subtitle: "Alpine Passes, Green Valleys & Open Skies",
    description:
      "From Himalayan trails and Swiss glaciers to desert safaris, embrace the thrill of discovery with dependable support.",
    image: travelImages.categories.adventure.url,
    badge: "Explore More",
    curatedFocus: "Glacier peaks, desert safaris & scenic rail routes",
    suggestedDestinations: ["Kashmir", "Switzerland", "Dubai", "Ladakh"],
  },
  {
    id: "international-travel",
    title: "International Tours",
    subtitle: "Seamless Borders, Visas & Global Flights",
    description:
      "Worldwide holidays simplified with flight coordination, visa documentation guidance, travel insurance, and handpicked hotels.",
    image: travelImages.categories.international.url,
    badge: "Global Reach",
    curatedFocus: "Visa advisory, smart flight routings & verified stays",
    suggestedDestinations: ["Europe", "Dubai", "Singapore", "Thailand", "Bali"],
  },
  {
    id: "incredible-india",
    title: "Incredible India",
    subtitle: "Heritage Palaces, Mountains & Backwaters",
    description:
      "Discover India's extraordinary diversity — from snow valleys and emerald tea gardens to royal forts and sacred coastlines.",
    image: travelImages.categories.india.url,
    badge: "Domestic Icons",
    curatedFocus: "Heritage stays, houseboats & guided cultural tours",
    suggestedDestinations: ["Rajasthan", "Kashmir", "Kerala", "Andaman", "Goa"],
  },
];
