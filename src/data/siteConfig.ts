export interface DepartmentContact {
  id: "ticketing" | "tours" | "holidays";
  title: string;
  badge: string;
  phone: string;
  phoneDisplay: string;
  email: string;
  description: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  subTagline: string;
  legal: {
    entityName: string;
    registrationNote: string;
  };
  departments: DepartmentContact[];
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsappNumber: string;
    email: string;
    website: string;
    address: {
      line1: string;
      line2: string;
      city: string;
      pincode: string;
      full: string;
    };
    hours: string;
  };
  social: {
    instagram?: string;
    facebook?: string;
    whatsappDefaultMessage: string;
  };
}

/**
 * BlueGreen™ Tours and Travel — Centralized Brand & Contact Configuration
 * Replace the placeholder phone numbers, emails, and address below with your live details.
 */
export const siteConfig: SiteConfig = {
  name: "BlueGreen Tours and Travel",
  shortName: "BlueGreen",
  tagline: "EXPLORE • PLAN • TRAVEL",
  subTagline:
    "Curated domestic and international holidays, flights, hotels, and visa assistance — crafted with care around every traveler.",
  legal: {
    entityName: "BlueGreen™ Tours and Travel",
    registrationNote: "Update with your registration / GST details in src/data/siteConfig.ts",
  },
  departments: [
    {
      id: "ticketing",
      title: "Flights & Visa Desk",
      badge: "Flights · Rail · Visas",
      phone: "+910000000001",
      phoneDisplay: "+91 00000 00001",
      email: "flights@bluegreentours.example",
      description:
        "Domestic & international airfare, rail ticketing, and end-to-end tourist and business visa support.",
    },
    {
      id: "tours",
      title: "Custom Tours Desk",
      badge: "Curated · Tailor-Made",
      phone: "+910000000002",
      phoneDisplay: "+91 00000 00002",
      email: "tours@bluegreentours.example",
      description:
        "Bespoke India and international itineraries crafted around your pace, dates, and travel style.",
    },
    {
      id: "holidays",
      title: "Holidays & Stays Desk",
      badge: "Packages · Hotels · Honeymoons",
      phone: "+910000000003",
      phoneDisplay: "+91 00000 00003",
      email: "holidays@bluegreentours.example",
      description:
        "Handpicked 3★ to 5★ hotel stays, family holidays, honeymoon retreats, and urgent booking assistance.",
    },
  ],
  contact: {
    phone: "+910000000000",
    phoneDisplay: "+91 00000 00000",
    whatsappNumber: "910000000000",
    email: "hello@bluegreentours.example",
    website: "www.bluegreentours.example",
    address: {
      line1: "Your Office Suite & Building",
      line2: "Street / Main Road",
      city: "Your City, State",
      pincode: "000000",
      full: "Your Office Suite & Building, Street / Main Road, Your City, State 000000",
    },
    hours: "Mon – Sat · 10:00 AM – 7:00 PM IST",
  },
  social: {
    instagram: "#",
    facebook: "#",
    whatsappDefaultMessage:
      "Hello BlueGreen Tours and Travel! I would like to enquire about planning a trip.",
  },
};

export function getWhatsAppUrl(
  message = siteConfig.social.whatsappDefaultMessage
): string {
  const phone = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
