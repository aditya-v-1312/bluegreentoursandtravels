import { travelImages } from "./images";

export interface FeaturedJourney {
  id: string;
  tag: string;
  title: string;
  headline: string;
  subheadline: string;
  narrative: string[];
  daysSuggested: string;
  image: string;
  imageAlt: string;
  curatedExperiences: string[];
  slug: string;
}

export const featuredJourneys: FeaturedJourney[] = [
  {
    id: "journey-dubai",
    tag: "SIGNATURE CITY & DESERT",
    title: "Dubai",
    headline: "A skyline framed by timeless dunes.",
    subheadline: "From serene desert sunsets to futuristic icons and waterfront living.",
    narrative: [
      "Mornings across heritage souks, afternoons discovering iconic towers and waterfront promenades, and evenings beneath clear desert skies.",
      "Every Dubai plan is shaped around your dates, hotel tier, and preferred pace — from family thrills to private yacht charters.",
    ],
    daysSuggested: "5 – 7 Days Curated Itinerary",
    image: travelImages.dubai.url,
    imageAlt: "Dubai skyline glowing at twilight",
    curatedExperiences: [
      "Private 4x4 desert safari with sunset dinner",
      "Burj Khalifa observation lounge tickets",
      "Dubai Marina & Palm Jumeirah yacht cruise",
      "Seamless airport transfers and visa assistance",
    ],
    slug: "dubai",
  },
  {
    id: "journey-kashmir",
    tag: "HIMALAYAN SANCTUARY",
    title: "Kashmir",
    headline: "Still waters, crisp peaks, and pine-scented air.",
    subheadline: "Wake to mirror-like lakes and effortless mountain hospitality.",
    narrative: [
      "Experience cedar-wood houseboats on Dal Lake, sweeping gondola ascents in Gulmarg, and gentle walks through Pahalgam's emerald valleys.",
      "Coordinated end-to-end with verified stays, private vehicles, and trusted local guides.",
    ],
    daysSuggested: "6 – 8 Days Curated Itinerary",
    image: travelImages.kashmir.url,
    imageAlt: "Shikara drifting across Dal Lake in Kashmir",
    curatedExperiences: [
      "Heritage houseboat stay on Nigeen / Dal Lake",
      "Gulmarg high-altitude Gondola ride",
      "Private excursion to Betaab & Aru Valleys",
      "Authentic Kashmiri dining & saffron kahwa",
    ],
    slug: "kashmir",
  },
  {
    id: "journey-switzerland",
    tag: "ALPINE MAJESTY",
    title: "Switzerland",
    headline: "Panoramic trains through green valleys and glaciers.",
    subheadline: "Lakeside towns, soaring peaks, and effortless European rail travel.",
    narrative: [
      "Ride glass-roofed panoramic rail coaches past sapphire lakes, alpine meadows, and snow-crowned peaks from Lucerne to Zermatt.",
      "We coordinate Swiss Travel Passes, Schengen visa documentation, and centrally located boutique hotels.",
    ],
    daysSuggested: "7 – 10 Days Curated Itinerary",
    image: travelImages.switzerland.url,
    imageAlt: "Swiss alpine lake surrounded by dramatic snow peaks",
    curatedExperiences: [
      "Glacier Express / GoldenPass scenic rail",
      "Jungfraujoch & Mt. Titlis mountain excursions",
      "Lake Lucerne scenic boat cruise",
      "Boutique lakeside and alpine chalet stays",
    ],
    slug: "switzerland",
  },
  {
    id: "journey-kerala",
    tag: "EMERALD BACKWATERS",
    title: "Kerala",
    headline: "Whispering canals and mist-veiled tea gardens.",
    subheadline: "A restorative escape through lush green hills and calm coastlines.",
    narrative: [
      "Drift along palm-fringed backwaters aboard a private kettuvallam before ascending into Munnar's rolling emerald tea estates.",
      "Finish in historic Fort Kochi with spice trails, art cafes, and sunset harbor views.",
    ],
    daysSuggested: "6 – 8 Days Curated Itinerary",
    image: travelImages.kerala.url,
    imageAlt: "Traditional Kerala houseboat sailing on calm green backwaters",
    curatedExperiences: [
      "Private houseboat cruise with onboard chef",
      "Munnar tea plantation retreat & tasting",
      "Authentic Ayurvedic wellness sessions",
      "Fort Kochi heritage & spice walk",
    ],
    slug: "kerala",
  },
];
