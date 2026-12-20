"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  X,
  Plane,
  Compass,
  Palmtree,
  Zap,
  CheckCircle2,
  Loader2,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { useInquiry, DepartmentType } from "@/context/InquiryContext";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";

const deptMeta: Record<
  DepartmentType,
  { label: string; sub: string; icon: React.ReactNode }
> = {
  ticketing: {
    label: "Flights & Visas",
    sub: "Tickets · Rail · Visa Care",
    icon: <Plane size={15} />,
  },
  tours: {
    label: "Custom Tours",
    sub: "Itineraries · Groups",
    icon: <Compass size={15} />,
  },
  holidays: {
    label: "Holidays & Stays",
    sub: "Hotels · Honeymoons",
    icon: <Palmtree size={15} />,
  },
};

export default function InquiryModal() {
  const { isOpen, initialData, closeInquiry } = useInquiry();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState<DepartmentType>("tours");
  const [destination, setDestination] = useState("");
  const [travelMonth, setTravelMonth] = useState("");
  const [travelersCount, setTravelersCount] = useState("2");
  const [starRating, setStarRating] = useState<"3" | "4" | "5">("4");
  const [message, setMessage] = useState("");
  const [urgent, setUrgent] = useState(false);
  const [honey, setHoney] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successRef, setSuccessRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setDepartment(initialData.department || "tours");
      setDestination(initialData.destination || "");
      setTravelMonth(initialData.travelMonth || "");
      setTravelersCount(String(initialData.travelersCount || "2"));
      setStarRating(String(initialData.starRating || "4") as "3" | "4" | "5");
      setMessage(
        initialData.message ||
          (initialData.packageTitle ? `Enquiry for: ${initialData.packageTitle}` : "")
      );
      setUrgent(!!initialData.urgentLastMinute);
      setError("");
      setSuccessRef(null);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone / WhatsApp number.");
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
          department,
          serviceType: urgent ? "last_minute_hotel" : initialData.serviceType || "holiday",
          destination,
          packageTitle: initialData.packageTitle || "",
          hotelRating: `${starRating} Star`,
          hotelName: initialData.hotelName || "",
          travelMonth,
          travelersCount,
          urgentLastMinute: urgent,
          message,
          sourceUrl: typeof window !== "undefined" ? window.location.href : "",
          _honey: honey,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit your enquiry. Please try again.");
      } else {
        setSuccessRef(data.referenceId || "BG-CONFIRMED");
        confetti({
          particleCount: 55,
          spread: 60,
          origin: { y: 0.65 },
          colors: ["#0A328C", "#1E9B12", "#46B81A", "#FFFFFF"],
        });
      }
    } catch {
      setError("Network error. Please try again or reach us directly on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummary = `Hello BlueGreen Tours and Travel!\nName: ${name || "Guest"}\nPhone: ${phone || "-"}\nDestination: ${destination || "Open to suggestions"}\n${initialData.packageTitle ? `Package: ${initialData.packageTitle}\n` : ""}Travelers: ${travelersCount}\nHotel Tier: ${starRating}★\nWhen: ${travelMonth || "Flexible"}\n${urgent ? "PRIORITY: Urgent 24–48h Hotel Request\n" : ""}${message ? `Notes: ${message}` : ""}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeInquiry}
            className="absolute inset-0 bg-[#061A45]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-[#DDE6F2]"
          >
            {/* Top accent bar */}
            <div className="logo-swoosh-bar h-1.5 w-full" />

            {/* Header */}
            <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-[#EEF4FA]">
              <div>
                <div className="inline-flex items-center gap-2 mb-1.5">
                  {urgent ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF7E6] border border-[#1E9B12]/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#147A0C]">
                      <Zap size={11} className="fill-current" />
                      Urgent 24–48h Hotel Desk
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#147A0C]">
                      {siteConfig.shortName} Concierge
                    </span>
                  )}
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#0B1F44]">
                  {urgent ? "Priority Hotel Assistance" : "Plan Your Journey"}
                </h2>
                <p className="mt-1 font-sans text-xs text-[#4A5A75]">
                  {initialData.packageTitle
                    ? `Package: ${initialData.packageTitle}`
                    : "Share a few quick details and our team will reply with tailored options."}
                </p>
              </div>
              <button
                type="button"
                onClick={closeInquiry}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F8FC] text-[#0A328C] hover:bg-[#EAF7E6] hover:text-[#147A0C] transition-colors"
                aria-label="Close enquiry modal"
              >
                <X size={18} />
              </button>
            </div>

            {successRef ? (
              <div className="px-6 py-10 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF7E6] text-[#1E9B12]">
                  <CheckCircle2 size={36} />
                </div>
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#147A0C]">
                  Reference ID: {successRef}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-medium text-[#0B1F44]">
                  We&apos;ve got your request!
                </h3>
                <p className="mx-auto mt-3 max-w-sm font-sans text-sm leading-relaxed text-[#4A5A75]">
                  Thank you, <strong className="text-[#0B1F44]">{name}</strong>. Our{" "}
                  {deptMeta[department].label} team will reach out with personalized options.
                </p>
                <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={getWhatsAppUrl(whatsappSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-green w-full sm:w-auto"
                  >
                    <MessageCircle size={15} />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={closeInquiry}
                    className="btn-outline w-full sm:w-auto"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="px-6 py-6 space-y-4 font-sans">
                {/* Honeypot */}
                <input
                  type="text"
                  name="_honey"
                  value={honey}
                  onChange={(e) => setHoney(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                {/* Department Selector */}
                <div className="grid grid-cols-3 gap-2">
                  {(["tours", "holidays", "ticketing"] as DepartmentType[]).map((dept) => {
                    const active = department === dept;
                    return (
                      <button
                        key={dept}
                        type="button"
                        onClick={() => setDepartment(dept)}
                        className={`flex flex-col items-start rounded-2xl border p-3 text-left transition-all ${
                          active
                            ? "border-[#0A328C] bg-[#EEF4FA] text-[#0A328C]"
                            : "border-[#DDE6F2] bg-white text-[#4A5A75] hover:border-[#1E9B12]/50"
                        }`}
                      >
                        <span className={`mb-1 ${active ? "text-[#1E9B12]" : "text-[#0A328C]/60"}`}>
                          {deptMeta[dept].icon}
                        </span>
                        <span className="text-[11px] font-bold leading-tight">
                          {deptMeta[dept].label}
                        </span>
                        <span className="text-[9px] opacity-70 mt-0.5 hidden sm:block">
                          {deptMeta[dept].sub}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Urgent toggle */}
                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-[#1E9B12]/25 bg-[#EAF7E6]/60 px-4 py-2.5">
                  <span className="flex items-center gap-2 text-xs font-semibold text-[#147A0C]">
                    <Zap size={14} className="fill-current" />
                    Urgent 24–48 hour hotel check-in?
                  </span>
                  <input
                    type="checkbox"
                    checked={urgent}
                    onChange={(e) => setUrgent(e.target.checked)}
                    className="h-4 w-4 accent-[#1E9B12]"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B1F44] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#DDE6F2] bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#0B1F44] outline-none focus:border-[#0A328C] focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B1F44] mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-[#DDE6F2] bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#0B1F44] outline-none focus:border-[#0A328C] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B1F44] mb-1.5">
                      Destination / City
                    </label>
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="e.g. Dubai, Kashmir, Bali"
                      className="w-full rounded-xl border border-[#DDE6F2] bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#0B1F44] outline-none focus:border-[#0A328C] focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B1F44] mb-1.5">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#DDE6F2] bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#0B1F44] outline-none focus:border-[#0A328C] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B1F44] mb-1.5">
                      Travel Month
                    </label>
                    <input
                      type="text"
                      value={travelMonth}
                      onChange={(e) => setTravelMonth(e.target.value)}
                      placeholder="e.g. May"
                      className="w-full rounded-xl border border-[#DDE6F2] bg-[#F8FAFD] px-3 py-2.5 text-sm text-[#0B1F44] outline-none focus:border-[#0A328C] focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B1F44] mb-1.5">
                      Travelers
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={travelersCount}
                      onChange={(e) => setTravelersCount(e.target.value)}
                      className="w-full rounded-xl border border-[#DDE6F2] bg-[#F8FAFD] px-3 py-2.5 text-sm text-[#0B1F44] outline-none focus:border-[#0A328C] focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B1F44] mb-1.5">
                      Hotel Tier
                    </label>
                    <select
                      value={starRating}
                      onChange={(e) => setStarRating(e.target.value as "3" | "4" | "5")}
                      className="w-full rounded-xl border border-[#DDE6F2] bg-[#F8FAFD] px-3 py-2.5 text-sm text-[#0B1F44] outline-none focus:border-[#0A328C] focus:bg-white transition-colors"
                    >
                      <option value="3">3★ Comfort</option>
                      <option value="4">4★ Boutique</option>
                      <option value="5">5★ Luxury</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B1F44] mb-1.5">
                    Notes or Preferences
                  </label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Dates, special occasions, budget range, flight preferences..."
                    className="w-full rounded-xl border border-[#DDE6F2] bg-[#F8FAFD] px-3.5 py-2.5 text-sm text-[#0B1F44] outline-none focus:border-[#0A328C] focus:bg-white transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary flex-1 disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Enquiry</span>
                        <ArrowRight size={15} />
                      </>
                    )}
                  </button>
                  <a
                    href={getWhatsAppUrl(whatsappSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-green sm:w-auto"
                  >
                    <MessageCircle size={15} />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#4A5A75]/80 pt-1">
                  <ShieldCheck size={13} className="text-[#1E9B12]" />
                  <span>Direct human response · No spam, ever</span>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
