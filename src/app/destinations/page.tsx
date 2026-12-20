"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { destinations } from "@/data/destinations";
import { useInquiry } from "@/context/InquiryContext";
import { ArrowUpRight, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export default function DestinationsPage() {
  const [region, setRegion] = useState<"all" | "india" | "international">("all");
  const { openInquiry } = useInquiry();

  const filtered =
    region === "all" ? destinations : destinations.filter((d) => d.region === region);

  return (
    <main className="min-h-screen bg-white text-[#0B1F44]">
      <Navbar />

      {/* Page Hero */}
      <section className="bg-gradient-to-b from-[#F5F8FC] to-white pt-32 pb-16 px-5 sm:px-8 lg:px-12 border-b border-[#DDE6F2]">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-3">Global & Domestic</p>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="display-heading text-5xl sm:text-6xl text-[#0B1F44]">
                Curated <span className="italic text-[#0A328C]">Destinations</span>
              </h1>
              <p className="mt-4 max-w-2xl font-sans text-base text-[#4A5A75]">
                From Himalayan lakes and emerald backwaters across India to alpine railways, desert skylines, and turquoise island lagoons around the world.
              </p>
            </div>

            {/* Region Filter */}
            <div className="inline-flex rounded-full border border-[#DDE6F2] bg-white p-1 shadow-sm self-start">
              {[
                { key: "all", label: "All Destinations" },
                { key: "international", label: "International" },
                { key: "india", label: "India" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setRegion(tab.key as "all" | "india" | "international")}
                  className={`rounded-full px-4 py-2 font-sans text-xs font-bold transition-all ${
                    region === tab.key
                      ? "bg-[#0A328C] text-white"
                      : "text-[#4A5A75] hover:text-[#147A0C]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dest) => (
            <article
              key={dest.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#DDE6F2] bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial"
            >
              <div className="relative aspect-[16/11] overflow-hidden bg-[#061A45]">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061A45]/80 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#0A328C]">
                  {dest.region === "india" ? "India" : "International"}
                </span>
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <p className="inline-flex items-center gap-1 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#9CF278]">
                    <MapPin size={11} />
                    {dest.subtitle}
                  </p>
                  <h2 className="font-serif text-3xl font-medium">{dest.name}</h2>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#147A0C] mb-2">
                  {dest.tagline}
                </p>
                <p className="font-sans text-sm leading-relaxed text-[#4A5A75]">
                  {dest.description}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {dest.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 font-sans text-xs text-[#0B1F44]/85">
                      <CheckCircle2 size={13} className="text-[#1E9B12] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6 flex items-center justify-between border-t border-[#EEF4FA] mt-6">
                  <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold text-[#4A5A75]">
                    <Calendar size={13} className="text-[#0A328C]" />
                    {dest.bestTimeToVisit}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        openInquiry({
                          destination: dest.name,
                          department: "tours",
                        })
                      }
                      className="rounded-full bg-[#0A328C] px-4 py-2 font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-white hover:bg-[#1E9B12] transition-colors"
                    >
                      Enquire
                    </button>
                    <Link
                      href={`/plan?destination=${encodeURIComponent(dest.name)}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DDE6F2] text-[#0A328C] hover:border-[#1E9B12] hover:text-[#147A0C]"
                      aria-label={`Plan ${dest.name}`}
                    >
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
