"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useInquiry } from "@/context/InquiryContext";
import { FileCheck2, CheckCircle2, Clock, ShieldCheck, ArrowUpRight, Globe2 } from "lucide-react";

const visaRegions = [
  {
    country: "Dubai / UAE",
    type: "E-Visa (Tourist)",
    timeline: "3–5 Working Days",
    docs: ["Passport copy (6+ months validity)", "Recent color photograph", "Confirmed return flight", "Hotel booking details"],
  },
  {
    country: "Schengen (Europe)",
    type: "Sticker Visa",
    timeline: "15–25 Working Days",
    docs: ["Original passport & old passports", "Bank statements (6 months)", "ITR (3 years) & employment proof", "Travel insurance & itinerary"],
  },
  {
    country: "Singapore",
    type: "E-Visa",
    timeline: "5–7 Working Days",
    docs: ["Passport scan & form 14A", "Matte white-background photo", "Covering letter", "Flight & hotel itinerary"],
  },
  {
    country: "Thailand",
    type: "E-Visa / On Arrival",
    timeline: "3–5 Working Days",
    docs: ["Passport validity (6+ months)", "Photograph & return ticket", "Proof of accommodation", "Sufficient funds proof"],
  },
  {
    country: "United Kingdom",
    type: "Standard Visitor",
    timeline: "15–30 Working Days",
    docs: ["Biometrics appointment", "Financial proof & bank statements", "Employment / business documents", "Cover letter & trip plan"],
  },
  {
    country: "United States",
    type: "B1 / B2 Visitor",
    timeline: "Appointment Based",
    docs: ["DS-160 application filing", "Interview slot guidance", "Strong ties & financial proof", "Mock interview preparation"],
  },
  {
    country: "Japan",
    type: "Tourist Visa",
    timeline: "7–12 Working Days",
    docs: ["Passport & application form", "Day-wise travel schedule", "Bank statement & ITR", "Flight & hotel confirmations"],
  },
  {
    country: "Australia",
    type: "Subclass 600 E-Visa",
    timeline: "15–25 Working Days",
    docs: ["Digital passport scan", "Financial capacity records", "Employment / leave letter", "Travel history summary"],
  },
  {
    country: "Bali (Indonesia)",
    type: "E-VoA / Visa on Arrival",
    timeline: "1–3 Working Days",
    docs: ["Passport (6+ months validity)", "Return flight ticket", "Hotel reservation", "Arrival card / E-VoA"],
  },
];

export default function VisaPage() {
  const { openInquiry } = useInquiry();

  return (
    <main className="min-h-screen bg-white text-[#0B1F44]">
      <Navbar />

      <section className="bg-gradient-to-b from-[#F5F8FC] to-white pt-32 pb-16 px-5 sm:px-8 lg:px-12 border-b border-[#DDE6F2]">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-3">Flights & Visa Desk</p>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="display-heading text-5xl sm:text-6xl text-[#0B1F44]">
                Stress-free <span className="italic text-[#0A328C]">Visa Assistance</span>
              </h1>
              <p className="mt-4 max-w-2xl font-sans text-base text-[#4A5A75]">
                From document checklists and cover letters to appointment scheduling and travel insurance, our Visa Desk helps you cross borders with complete confidence.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button
                type="button"
                onClick={() =>
                  openInquiry({
                    department: "ticketing",
                    serviceType: "ticketing",
                    message: "Visa assistance enquiry",
                  })
                }
                className="btn-green"
              >
                <FileCheck2 size={15} />
                <span>Request Visa Checklist</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Process bar */}
      <section className="bg-[#061A45] text-white px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            { step: "01", title: "Consultation & Checklist", desc: "Receive an updated, destination-specific document list." },
            { step: "02", title: "Review & Application", desc: "We verify paperwork, draft cover letters, and file accurately." },
            { step: "03", title: "Tracking & Departure", desc: "Stay informed through approval, flights, and travel insurance." },
          ].map((p) => (
            <div key={p.step} className="flex items-start gap-4">
              <span className="font-serif text-3xl font-medium text-[#75E848]">{p.step}</span>
              <div>
                <h2 className="font-serif text-xl font-medium">{p.title}</h2>
                <p className="mt-1 font-sans text-xs text-white/75">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Visa cards */}
      <section className="px-5 py-20 sm:px-8 lg:px-12 bg-[#F5F8FC]">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visaRegions.map((v) => (
            <div
              key={v.country}
              className="flex flex-col rounded-3xl border border-[#DDE6F2] bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-editorial"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <span className="inline-flex items-center gap-1 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-[#147A0C]">
                    <Globe2 size={11} />
                    {v.type}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-[#0B1F44]">
                    {v.country}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FA] px-2.5 py-1 font-sans text-[10px] font-bold text-[#0A328C] shrink-0">
                  <Clock size={11} />
                  {v.timeline}
                </span>
              </div>

              <ul className="mt-2 space-y-2 flex-1">
                {v.docs.map((doc) => (
                  <li key={doc} className="flex items-start gap-2 font-sans text-xs text-[#4A5A75]">
                    <CheckCircle2 size={14} className="text-[#1E9B12] shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() =>
                  openInquiry({
                    department: "ticketing",
                    destination: v.country,
                    message: `Visa assistance required for ${v.country} (${v.type}).`,
                  })
                }
                className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#0A328C]/20 bg-white py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A328C] hover:border-[#1E9B12] hover:bg-[#EAF7E6] hover:text-[#147A0C] transition-colors"
              >
                <span>Enquire for {v.country}</span>
                <ArrowUpRight size={13} />
              </button>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-2 text-center font-sans text-xs text-[#4A5A75]">
          <ShieldCheck size={15} className="text-[#1E9B12] shrink-0" />
          <span>Processing times and document rules vary by embassy and nationality. Always confirm latest requirements with our Visa Desk before booking.</span>
        </p>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
