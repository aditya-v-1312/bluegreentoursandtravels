"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Star,
  Calendar,
  MapPin,
  CheckCircle2,
  X,
  ArrowUpRight,
  Hotel,
  Sparkles,
  Zap,
} from "lucide-react";
import { travelPackages, TravelPackage } from "@/data/packages";
import { destinationHotels, HotelOption } from "@/data/hotels";
import { useInquiry } from "@/context/InquiryContext";

type StarTier = 3 | 4 | 5;

export default function PackagesAndHotelsShowcase() {
  const { openPackageInquiry, openLastMinuteHotelDesk } = useInquiry();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("All");
  const [selectedStar, setSelectedStar] = useState<StarTier>(4);
  const [showAll, setShowAll] = useState(false);
  const [activePackage, setActivePackage] = useState<TravelPackage | null>(null);

  const types = ["All", "Explorer", "Honeymoon", "Family", "Luxury"];

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return travelPackages.filter((pkg) => {
      const matchesType = selectedType === "All" || pkg.type === selectedType;
      const matchesQuery =
        !q ||
        pkg.destinationName.toLowerCase().includes(q) ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.tagline.toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [searchQuery, selectedType]);

  const visiblePackages = showAll ? filteredPackages : filteredPackages.slice(0, 6);

  const getHotelsForDestination = (destinationId: string, tier: StarTier): HotelOption[] => {
    const entry = destinationHotels.find((d) => d.destinationId === destinationId);
    if (!entry) return [];
    if (tier === 5) return entry.hotels.star5 || [];
    if (tier === 4) return entry.hotels.star4 || [];
    return entry.hotels.star3 || [];
  };

  return (
    <section
      id="packages"
      className="relative bg-[#F5F8FC] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 border-t border-[#DDE6F2]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end mb-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-3">Packages & Curated Stays</p>
            <h2 className="display-heading text-4xl sm:text-5xl lg:text-6xl text-[#0B1F44]">
              Handpicked tours &{" "}
              <span className="italic text-[#0A328C]">3★ to 5★ stays.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-sans text-sm sm:text-base leading-relaxed text-[#4A5A75]">
              Explore ready-to-customize itineraries across {travelPackages.length}+ destinations. Switch your preferred hotel star tier below to preview stays and enquire instantly.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mb-10 flex flex-col gap-4 rounded-3xl border border-[#DDE6F2] bg-white p-4 sm:p-5 shadow-card lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative flex-1 lg:max-w-sm">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0A328C]/60" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowAll(true);
              }}
              placeholder="Search Dubai, Kashmir, Europe, Bali..."
              className="w-full rounded-full border border-[#DDE6F2] bg-[#F5F8FC] py-2.5 pl-10 pr-4 font-sans text-sm text-[#0B1F44] outline-none focus:border-[#0A328C] focus:bg-white transition-colors"
            />
          </div>

          {/* Type filter pills */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {types.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedType(t)}
                className={`shrink-0 rounded-full px-4 py-2 font-sans text-xs font-bold transition-all ${
                  selectedType === t
                    ? "bg-[#0A328C] text-white shadow-sm"
                    : "bg-[#F5F8FC] text-[#4A5A75] hover:bg-[#EAF7E6] hover:text-[#147A0C]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Hotel Star Switcher */}
          <div className="flex items-center gap-1.5 rounded-full bg-[#EEF4FA] p-1 shrink-0">
            {([3, 4, 5] as StarTier[]).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setSelectedStar(tier)}
                className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 font-sans text-xs font-bold transition-all ${
                  selectedStar === tier
                    ? "bg-gradient-to-r from-[#147A0C] to-[#46B81A] text-white shadow-sm"
                    : "text-[#0A328C] hover:bg-white/70"
                }`}
              >
                <Star size={12} className="fill-current" />
                <span>{tier}★</span>
              </button>
            ))}
          </div>
        </div>

        {/* Packages Grid */}
        {visiblePackages.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#DDE6F2] bg-white px-6 py-16 text-center">
            <p className="font-serif text-2xl text-[#0B1F44]">No matching packages found</p>
            <p className="mt-2 font-sans text-sm text-[#4A5A75]">
              We can craft a custom itinerary for anywhere in the world.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedType("All");
              }}
              className="btn-outline mt-5"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visiblePackages.map((pkg) => {
              const previewHotels = getHotelsForDestination(pkg.destinationId, selectedStar);
              const firstHotel = previewHotels[0];
              return (
                <article
                  key={pkg.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#DDE6F2] bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial"
                >
                  {/* Cover image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#061A45]">
                    <Image
                      src={
                        pkg.coverImage ||
                        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
                      }
                      alt={pkg.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061A45]/75 via-transparent to-transparent" />

                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="rounded-full bg-white/95 px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-[#0A328C] backdrop-blur-sm">
                        {pkg.type}
                      </span>
                      {pkg.popular && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#1E9B12] px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                          <Sparkles size={10} />
                          Popular
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                      <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold">
                        <MapPin size={13} className="text-[#75E848]" />
                        {pkg.destinationName}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-0.5 font-sans text-[11px] font-medium backdrop-blur-sm">
                        <Calendar size={11} />
                        {pkg.duration}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-2xl font-medium text-[#0B1F44] leading-snug group-hover:text-[#0A328C] transition-colors">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-[#4A5A75] line-clamp-2">
                      {pkg.tagline}
                    </p>

                    {/* Preview stay for selected star tier */}
                    {firstHotel && (
                      <div className="mt-4 rounded-2xl border border-[#DDE6F2] bg-[#F5F8FC] p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="inline-flex items-center gap-1 font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#147A0C]">
                            <Hotel size={12} />
                            {selectedStar}★ Suggested Stay
                          </span>
                          <span className="font-sans text-[10px] font-semibold text-[#0A328C]">
                            {firstHotel.location}
                          </span>
                        </div>
                        <p className="font-sans text-xs font-bold text-[#0B1F44] line-clamp-1">
                          {firstHotel.name}
                        </p>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="mt-auto pt-5 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActivePackage(pkg)}
                        className="flex-1 rounded-full border border-[#0A328C]/20 bg-white px-4 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A328C] hover:border-[#0A328C] hover:bg-[#EEF4FA] transition-colors"
                      >
                        View Itinerary
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          openPackageInquiry(pkg.title, pkg.destinationName, selectedStar)
                        }
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0A328C] px-4 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-white hover:bg-[#1E9B12] transition-colors"
                      >
                        <span>Enquire</span>
                        <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Show More / Less */}
        {filteredPackages.length > 6 && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              className="btn-outline"
            >
              {showAll
                ? "Show Fewer Packages"
                : `View All ${filteredPackages.length} Packages`}
            </button>
          </div>
        )}

        {/* Last-Minute Hotel Urgent Desk Banner */}
        <div className="mt-16 overflow-hidden rounded-3xl bg-gradient-to-r from-[#061A45] via-[#0A328C] to-[#147A0C] p-8 sm:p-10 text-white shadow-editorial">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#9CF278] mb-3">
                <Zap size={12} className="fill-current" />
                24–48 Hour Urgent Hotel Desk
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium">
                Need a confirmed stay right away?
              </h3>
              <p className="mt-2 font-sans text-sm text-white/80">
                Our Holidays & Stays desk prioritizes urgent domestic and international hotel bookings across 3★, 4★, and 5★ properties.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openLastMinuteHotelDesk()}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#0A328C] shadow-lg transition-all hover:bg-[#EAF7E6] hover:text-[#147A0C]"
            >
              <Zap size={15} className="fill-current text-[#1E9B12]" />
              <span>Request Urgent Stay</span>
            </button>
          </div>
        </div>
      </div>

      {/* Itinerary Detail Modal */}
      <AnimatePresence>
        {activePackage && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePackage(null)}
              className="absolute inset-0 bg-[#061A45]/65 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl border border-[#DDE6F2]"
            >
              <div className="logo-swoosh-bar h-1.5 w-full shrink-0" />
              <div className="flex items-start justify-between gap-4 border-b border-[#EEF4FA] px-6 py-5 shrink-0">
                <div>
                  <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#147A0C]">
                    {activePackage.destinationName} · {activePackage.duration}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-[#0B1F44]">
                    {activePackage.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePackage(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F8FC] text-[#0A328C] hover:bg-[#EAF7E6] hover:text-[#147A0C]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="overflow-y-auto px-6 py-6 space-y-6 font-sans">
                <p className="text-sm leading-relaxed text-[#4A5A75]">
                  {activePackage.description}
                </p>

                {/* Inclusions */}
                <div className="rounded-2xl border border-[#DDE6F2] bg-[#F5F8FC] p-5">
                  <h4 className="font-serif text-xl font-medium text-[#0B1F44] mb-3">
                    Key Inclusions
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#0B1F44]/85">
                    {activePackage.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-[#1E9B12] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Day-by-Day */}
                <div>
                  <h4 className="font-serif text-xl font-medium text-[#0B1F44] mb-4">
                    Day-by-Day Itinerary
                  </h4>
                  <div className="space-y-4">
                    {activePackage.itinerary.map((day) => (
                      <div
                        key={day.day}
                        className="rounded-2xl border border-[#DDE6F2] bg-white p-4"
                      >
                        <div className="flex items-center gap-3 mb-1.5">
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0A328C] font-sans text-xs font-bold text-white">
                            {day.day}
                          </span>
                          <div>
                            <p className="font-serif text-lg font-medium text-[#0B1F44] leading-tight">
                              {day.title}
                            </p>
                            <p className="text-[11px] font-semibold text-[#147A0C]">
                              {day.location}
                            </p>
                          </div>
                        </div>
                        <p className="pl-10 text-xs leading-relaxed text-[#4A5A75]">
                          {day.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#DDE6F2] bg-[#F5F8FC] px-6 py-4 shrink-0">
                <p className="font-sans text-xs text-[#4A5A75]">
                  {activePackage.priceNote}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const pkg = activePackage;
                    setActivePackage(null);
                    openPackageInquiry(pkg.title, pkg.destinationName, selectedStar);
                  }}
                  className="btn-green w-full sm:w-auto shrink-0"
                >
                  <span>Customize With {selectedStar}★ Stay</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
