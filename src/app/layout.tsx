import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { InquiryProvider } from "@/context/InquiryContext";
import InquiryModal from "@/components/InquiryModal";
import TravelChatbot from "@/components/TravelChatbot";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BlueGreen™ Tours and Travel | Explore • Plan • Travel",
  description:
    "BlueGreen™ Tours and Travel curates domestic and international holidays, flights, 3★ to 5★ hotel stays, and visa assistance tailored around every traveler.",
  keywords: [
    "BlueGreen Tours and Travel",
    "travel agency",
    "custom holiday packages",
    "international tours",
    "visa assistance",
    "flights and hotels",
  ],
  icons: {
    icon: "/images/logo-light.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="antialiased bg-white text-[#0B1F44] selection:bg-[#1E9B12] selection:text-white font-sans">
        <InquiryProvider>
          {children}
          <InquiryModal />
          <TravelChatbot />
        </InquiryProvider>
      </body>
    </html>
  );
}
