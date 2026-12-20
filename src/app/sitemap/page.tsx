import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { destinations } from "@/data/destinations";
import { siteConfig } from "@/data/siteConfig";
import { ArrowUpRight } from "lucide-react";

export default function SitemapPage() {
  const mainLinks = [
    { label: "Home", href: "/" },
    { label: "Destinations", href: "/destinations" },
    { label: "Packages & Hotels", href: "/#packages" },
    { label: "Experiences", href: "/experiences" },
    { label: "Visa Services", href: "/visa" },
    { label: "About Us", href: "/about" },
    { label: "Plan a Trip", href: "/plan" },
  ];

  return (
    <main className="min-h-screen bg-white text-[#0B1F44]">
      <Navbar />
      <section className="mx-auto max-w-5xl px-5 pt-32 pb-24 sm:px-8">
        <p className="eyebrow mb-3">Site Directory</p>
        <h1 className="display-heading text-5xl text-[#0B1F44] mb-4">
          {siteConfig.shortName} <span className="italic text-[#0A328C]">Sitemap</span>
        </h1>
        <p className="font-sans text-sm text-[#4A5A75] mb-12">
          Quick links to every page and destination planner across BlueGreen™ Tours and Travel.
        </p>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-[#DDE6F2] bg-[#F5F8FC] p-7">
            <h2 className="font-serif text-2xl font-medium text-[#0B1F44] mb-4">Main Pages</h2>
            <ul className="space-y-3 font-sans text-sm">
              {mainLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex items-center gap-1.5 font-semibold text-[#0A328C] hover:text-[#1E9B12]">
                    <span>{l.label}</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#DDE6F2] bg-[#F5F8FC] p-7">
            <h2 className="font-serif text-2xl font-medium text-[#0B1F44] mb-4">Destination Planners</h2>
            <ul className="grid grid-cols-2 gap-3 font-sans text-sm">
              {destinations.map((d) => (
                <li key={d.id}>
                  <Link
                    href={`/plan?destination=${encodeURIComponent(d.name)}`}
                    className="text-[#0A328C] hover:text-[#1E9B12] font-medium"
                  >
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
