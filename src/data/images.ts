/**
 * BlueGreen™ Tours and Travel — Centralized Photography & Brand Assets
 */

export interface TravelImageItem {
  url: string;
  alt: string;
  credit?: {
    photographer: string;
    source: string;
  };
}

export const travelImages = {
  // Brand Assets (from uploaded BlueGreen™ logos)
  logoLight: "/images/logo-light.jpg",
  logoDark: "/images/logo-dark.jpg",

  // Hero: Lush emerald coastline meeting deep royal blue ocean
  hero: {
    url: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1800&q=85",
    alt: "Deep blue ocean waters and sunlit tropical coastline",
  },

  // Key Destinations
  dubai: {
    url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=85",
    alt: "Dubai skyline glowing at dusk",
  },
  kashmir: {
    url: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1600&q=85",
    alt: "Dal Lake in Kashmir reflecting Himalayan peaks at dawn",
  },
  maldives: {
    url: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=85",
    alt: "Overwater wooden villas above turquoise lagoon waters in the Maldives",
  },
  switzerland: {
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=85",
    alt: "Alpine peaks and emerald pine valleys reflected in a crystal lake",
  },
  bali: {
    url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=85",
    alt: "Emerald rice terraces and palm trees in Bali",
  },
  kerala: {
    url: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=85",
    alt: "Traditional houseboat drifting through lush green Kerala backwaters",
  },
  rajasthan: {
    url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=85",
    alt: "Historic palace overlooking blue waters in Udaipur, Rajasthan",
  },
  singapore: {
    url: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1600&q=85",
    alt: "Marina Bay waterfront illuminated at twilight in Singapore",
  },
  thailand: {
    url: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1600&q=85",
    alt: "Limestone islands and emerald sea in Thailand",
  },
  goa: {
    url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&q=85",
    alt: "Sunlit palm-lined beach in Goa",
  },
  andaman: {
    url: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1600&q=85",
    alt: "Pristine white beach and sapphire sea in the Andaman Islands",
  },
  puri: {
    url: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=85",
    alt: "Historic temple heritage and coastal shores in Puri, Odisha",
  },

  categories: {
    beach: {
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
      alt: "Crystal blue waves meeting golden shore",
    },
    honeymoon: {
      url: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=85",
      alt: "Romantic sunset over quiet coastal cliffs",
    },
    family: {
      url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=85",
      alt: "Scenic boat gliding across a mountain lake",
    },
    adventure: {
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
      alt: "Dramatic green valley and alpine ridge under clear blue sky",
    },
    international: {
      url: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=85",
      alt: "European skyline along the river in warm afternoon light",
    },
    india: {
      url: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=85",
      alt: "Iconic Indian architectural monument in soft morning light",
    },
  },

  aboutTeam: {
    url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=85",
    alt: "Traveler looking out over an expansive valley at sunrise",
    caption: "BlueGreen™ Tours and Travel — Explore · Plan · Travel",
  },

  ctaBackground: {
    url: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1800&q=85",
    alt: "World map, compass, and travel notebook",
  },
};
