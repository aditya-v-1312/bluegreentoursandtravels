"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import confetti from "canvas-confetti";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { destinations } from "@/data/destinations";
import { getWhatsAppUrl } from "@/data/siteConfig";
import {
  MapPin,
  Calendar,
  Users,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  Loader2,
  Star,
} from "lucide-react";

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
  "Flexible Dates",
];

const styles = ["Honeymoon / Couple", "Family Holiday", "Friends / Group", "Solo Escape", "Luxury Retreat"];

function TripPlannerInner() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);

  const [destination, setDestination] = useState("");
  const [travelMonth, setTravelMonth] = useState("Flexible Dates");
  const [travelStyle, setTravelStyle] = useState("Family Holiday");
  const [travelers, setTravelers] = useState("2");
  const [starRating, setStarRating] = useState<"3" | "4" | "5">("4");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [refId, setRefId] = useState<string | null>(null);

  useEffect(() => {
    const d = searchParams.get("destination");
    if (d) setDestination(d);
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !phone.trim()) {
      setError("Please share your name and phone / WhatsApp number.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          department: "tours",
          serviceType: "holiday",
          destination: destination || "Open to suggestions",
          hotelRating: `${starRating} Star`,
          travelMonth,
          travelersCount: travelers,
          message: `Style: ${travelStyle}. ${notes}`,
          sourceUrl: typeof window !== "undefined" ? window.location.href : "",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit. Please try again.");
      } else {
        setRefId(data.referenceId || "BG-PLAN");
        confetti({
          particleCount: 70,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#0A328C", "#1E9B12", "#46B81A", "#FFFFFF"],
        });
      }
    } catch {
      setError("Network error. Please try WhatsApp instead.");
    } finally {
      setSubmitting(false);
    }
  };

  const waMessage = `Hello BlueGreen Tours and Travel!\nI used the Trip Planner:\nDestination: ${destination || "Open to suggestions"}\nMonth: ${travelMonth}\nStyle: ${travelStyle}\nTravelers: ${travelers}\nHotel Tier: ${starRating}★\nName: ${name || "-"}\nPhone: ${phone || "-"}\nNotes: ${notes || "-"}`;

  const stepMeta = [
    { num: 1, label: "Where?", icon: <MapPin size={14} /> },
    { num: 2, label: "When?", icon: <Calendar size={14} /> },
    { num: 3, label: "Who & Stay", icon: <Users size={14} /> },
    { num: 4, label: "Your Details", icon: <CheckCircle2 size={14} /> },
  ];

  return (
    <section className="bg-gradient-to-b from-[#F5F8FC] to-white pt-32 pb-24 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-10">
          <p className="eyebrow justify-center mb-3">Interactive Trip Builder</p>
          <h1 className="display-heading text-4xl sm:text-5xl lg:text-6xl text-[#0B1F44]">
            Plan your <span className="italic text-[#0A328C]">Blue</span>
            <span className="italic text-[#1E9B12]">Green</span> journey
          </h1>
          <p className="mt-3 font-sans text-sm sm:text-base text-[#4A5A75]">
            Four quick steps to a personalized day-by-day itinerary proposal.
          </p>
        </div>

        {/* Step progress bar */}
        <div className="mb-8 grid grid-cols-4 gap-2 sm:gap-3">
          {stepMeta.map((s) => {
            const active = step === s.num;
            const done = step > s.num || !!refId;
            return (
              <button
                key={s.num}
                type="button"
                disabled={!!refId}
                onClick={() => setStep(s.num)}
                className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 rounded-2xl border px-2 py-3 font-sans text-[11px] font-bold transition-all ${
                  active
                    ? "border-[#0A328C] bg-[#0A328C] text-white shadow-sm"
                    : done
                    ? "border-[#1E9B12]/40 bg-[#EAF7E6] text-[#147A0C]"
                    : "border-[#DDE6F2] bg-white text-[#4A5A75]"
                }`}
              >
                {s.icon}
                <span className="hidden sm:inline">{s.label}</span>
                <span className="sm:hidden">0{s.num}</span>
              </button>
            );
          })}
        </div>

        {/* Main Card */}
        <div className="overflow-hidden rounded-3xl border border-[#DDE6F2] bg-white shadow-editorial">
          <div className="logo-swoosh-bar h-1.5 w-full" />

          {refId ? (
            <div className="px-6 py-14 text-center sm:px-12">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF7E6] text-[#1E9B12]">
                <CheckCircle2 size={38} />
              </div>
              <p className="font-sans text-xs font-bold uppercase tracking-[0.24em] text-[#147A0C]">
                Reference ID: {refId}
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#0B1F44]">
                Your custom trip brief is in!
              </h2>
              <p className="mx-auto mt-3 max-w-md font-sans text-sm text-[#4A5A75] leading-relaxed">
                Our team will review your brief for{" "}
                <strong className="text-[#0B1F44]">{destination || "your dream escape"}</strong>{" "}
                ({travelMonth}, {travelers} traveler{Number(travelers) === 1 ? "" : "s"}, {starRating}★ stays) and connect with tailored options.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href={getWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-green"
                >
                  <MessageCircle size={16} />
                  <span>Send on WhatsApp Too</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setRefId(null);
                    setStep(1);
                  }}
                  className="btn-outline"
                >
                  Plan Another Trip
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 sm:p-10 font-sans">
              {step === 1 && (
                <div>
                  <h2 className="font-serif text-3xl font-medium text-[#0B1F44] mb-2">
                    Where would you like to go?
                  </h2>
                  <p className="text-sm text-[#4A5A75] mb-6">
                    Pick a favorite destination or type anywhere in the world.
                  </p>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Type a destination (e.g. Dubai, Europe, Kashmir, Japan...)"
                    className="w-full rounded-2xl border border-[#DDE6F2] bg-[#F5F8FC] px-5 py-3.5 text-sm text-[#0B1F44] outline-none focus:border-[#0A328C] focus:bg-white mb-6"
                  />
                  <div className="flex flex-wrap gap-2.5">
                    {destinations.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setDestination(d.name)}
                        className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                          destination === d.name
                            ? "bg-[#0A328C] text-white"
                            : "bg-[#F5F8FC] text-[#0B1F44] border border-[#DDE6F2] hover:border-[#1E9B12] hover:bg-[#EAF7E6] hover:text-[#147A0C]"
                        }`}
                      >
                        {d.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="font-serif text-3xl font-medium text-[#0B1F44] mb-2">
                    When are you planning to travel?
                  </h2>
                  <p className="text-sm text-[#4A5A75] mb-6">
                    Select an ideal month or keep it flexible for the best weather & fares.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {months.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setTravelMonth(m)}
                        className={`rounded-2xl border px-4 py-3 text-xs font-bold transition-all ${
                          travelMonth === m
                            ? "border-[#1E9B12] bg-[#EAF7E6] text-[#147A0C]"
                            : "border-[#DDE6F2] bg-white text-[#4A5A75] hover:border-[#0A328C]"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-serif text-3xl font-medium text-[#0B1F44] mb-2">
                      Who&apos;s traveling & stay preference?
                    </h2>
                    <p className="text-sm text-[#4A5A75]">
                      Help us match the pace and hotel comfort level.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {styles.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setTravelStyle(st)}
                        className={`rounded-full border px-4 py-2.5 text-xs font-bold transition-all ${
                          travelStyle === st
                            ? "border-[#0A328C] bg-[#0A328C] text-white"
                            : "border-[#DDE6F2] bg-[#F5F8FC] text-[#0B1F44] hover:border-[#1E9B12]"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B1F44] mb-2">
                        Number of Travelers
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="60"
                        value={travelers}
                        onChange={(e) => setTravelers(e.target.value)}
                        className="w-full rounded-2xl border border-[#DDE6F2] bg-[#F5F8FC] px-4 py-3 text-sm text-[#0B1F44] outline-none focus:border-[#0A328C] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B1F44] mb-2">
                        Preferred Hotel Tier
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {(["3", "4", "5"] as const).map((tier) => (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setStarRating(tier)}
                            className={`inline-flex items-center justify-center gap-1 rounded-2xl border py-3 text-xs font-bold transition-all ${
                              starRating === tier
                                ? "border-[#1E9B12] bg-gradient-to-r from-[#147A0C] to-[#46B81A] text-white"
                                : "border-[#DDE6F2] bg-[#F5F8FC] text-[#0B1F44]"
                            }`}
                          >
                            <Star size={12} className="fill-current" />
                            {tier}★
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <h2 className="font-serif text-3xl font-medium text-[#0B1F44] mb-1">
                    Where should we send your proposal?
                  </h2>
                  <p className="text-sm text-[#4A5A75] mb-4">
                    Trip summary:{" "}
                    <strong className="text-[#0A328C]">{destination || "Custom"}</strong> ·{" "}
                    {travelMonth} · {travelers} guests · {starRating}★ stays
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full rounded-2xl border border-[#DDE6F2] bg-[#F5F8FC] px-4 py-3 text-sm outline-none focus:border-[#0A328C] focus:bg-white"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone / WhatsApp Number *"
                      className="w-full rounded-2xl border border-[#DDE6F2] bg-[#F5F8FC] px-4 py-3 text-sm outline-none focus:border-[#0A328C] focus:bg-white"
                    />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address (Optional)"
                    className="w-full rounded-2xl border border-[#DDE6F2] bg-[#F5F8FC] px-4 py-3 text-sm outline-none focus:border-[#0A328C] focus:bg-white"
                  />
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any must-see spots, departure city, budget range, or special celebrations?"
                    className="w-full rounded-2xl border border-[#DDE6F2] bg-[#F5F8FC] px-4 py-3 text-sm outline-none focus:border-[#0A328C] focus:bg-white resize-none"
                  />

                  {error && (
                    <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                      {error}
                    </p>
                  )}
                </div>
              )}

              {/* Navigation buttons */}
              <div className="mt-8 flex items-center justify-between border-t border-[#EEF4FA] pt-6">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  disabled={step === 1}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DDE6F2] px-5 py-2.5 text-xs font-bold text-[#0A328C] disabled:opacity-40 hover:bg-[#F5F8FC]"
                >
                  <ArrowLeft size={14} />
                  <span>Back</span>
                </button>

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.min(4, s + 1))}
                    className="btn-primary !py-3 !px-7"
                  >
                    <span>Next Step</span>
                    <ArrowRight size={14} />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-green !py-3 !px-8 disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Trip Plan</span>
                        <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default function PlanPage() {
  return (
    <main className="min-h-screen bg-white text-[#0B1F44]">
      <Navbar />
      <Suspense fallback={<div className="min-h-[60vh] pt-36 text-center text-sm text-[#4A5A75]">Loading trip planner...</div>}>
        <TripPlannerInner />
      </Suspense>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
