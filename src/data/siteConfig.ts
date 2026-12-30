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
  };
  departments: DepartmentContact[];
  contact: {
    phone: string;
    phoneDisplay: string;
    secondaryPhone: string;
    secondaryPhoneDisplay: string;
    whatsappNumber: string;
    email: string;
    website: string;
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
 */
export const siteConfig: SiteConfig = {
  name: "BlueGreen Tours and Travel",
  shortName: "BlueGreen",
  tagline: "EXPLORE • PLAN • TRAVEL",
  subTagline:
    "Curated domestic and international holidays, flights, hotels, and visa assistance — crafted with care around every traveler.",
  legal: {
    entityName: "BlueGreen™ Tours and Travel",
  },
  departments: [
    {
      id: "ticketing",
      title: "Flights & Visa Desk",
      badge: "Flights · Rail · Visas",
      phone: "+917737187877",
      phoneDisplay: "+91 77371 87877",
      email: "Bluegreentourandtravel@gmail.com",
      description:
        "Domestic & international airfare, rail ticketing, and end-to-end tourist and business visa support.",
    },
    {
      id: "tours",
      title: "Custom Tours Desk",
      badge: "Curated · Tailor-Made",
      phone: "+918005974559",
      phoneDisplay: "+91 80059 74559",
      email: "Bluegreentourandtravel@gmail.com",
      description:
        "Bespoke India and international itineraries crafted around your pace, dates, and travel style.",
    },
    {
      id: "holidays",
      title: "Holidays & Stays Desk",
      badge: "Packages · Hotels · Honeymoons",
      phone: "+917737187877",
      phoneDisplay: "+91 77371 87877",
      email: "Bluegreentourandtravel@gmail.com",
      description:
        "Handpicked 3★ to 5★ hotel stays, family holidays, honeymoon retreats, and urgent booking assistance.",
    },
  ],
  contact: {
    phone: "+917737187877",
    phoneDisplay: "+91 77371 87877",
    secondaryPhone: "+918005974559",
    secondaryPhoneDisplay: "+91 80059 74559",
    whatsappNumber: "917737187877",
    email: "Bluegreentourandtravel@gmail.com",
    website: "www.bluegreentours.example",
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
