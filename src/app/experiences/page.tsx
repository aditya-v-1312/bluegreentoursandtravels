"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { travelCategories } from "@/data/travelCategories";
import { useInquiry } from "@/context/InquiryContext";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function ExperiencesPage() {
  const { openInquiry } = useInquiry();

  return (
    <main className="min-h-screen bg-white text-[#0B1F44]">
      <Navbar />

      <section className="bg-gradient-to-b from-[#F5F8FC] to-white pt-32 pb-16 px-5 sm:px-8 lg:px-12 border-b border-[#DDE6F2]">
        <div className="mx-auto max-w-[1440px]">
          <p className="eyebrow mb-3">Travel Your Way</p>
          <h1 className="display-heading text-5xl sm:text-6xl text-[#0B1F44]">
            Experiences crafted{" "}
            <span className="italic text-[#1E9B12]">around your style.</span>
          </h1>
          <p className="mt-4 max-w-2xl font-sans text-base text-[#4A5A75]">
            Whether you&apos;re celebrating a honeymoon, planning a multi-generation family trip, or stepping abroad for the first time, we design every journey to match how you want to feel.
          </p>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px] space-y-20">
          {travelCategories.map((cat, idx) => (
            <div
              key={cat.id}
              className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-center"
            >
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-[#DDE6F2] shadow-editorial">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-[#0A328C]">
                    <Sparkles size={11} className="text-[#1E9B12]" />
                    {cat.badge}
                  </span>
                </div>
              </div>

              <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-[#147A0C]">
                  0{idx + 1} · {cat.subtitle}
                </span>
                <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-[#0B1F44]">
                  {cat.title}
                </h2>
                <p className="mt-4 font-sans text-sm sm:text-base leading-relaxed text-[#4A5A75]">
                  {cat.description}
                </p>
                <div className="mt-5 rounded-2xl border border-[#DDE6F2] bg-[#F5F8FC] p-4">
                  <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#0A328C] mb-1">
                    Curated Focus
                  </p>
                  <p className="font-sans text-xs text-[#0B1F44]/85">{cat.curatedFocus}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.suggestedDestinations.map((dest) => (
                    <Link
                      key={dest}
                      href={`/plan?destination=${encodeURIComponent(dest)}`}
                      className="rounded-full border border-[#DDE6F2] bg-white px-3.5 py-1.5 font-sans text-xs font-semibold text-[#0A328C] hover:border-[#1E9B12] hover:bg-[#EAF7E6] hover:text-[#147A0C] transition-colors"
                    >
                      {dest}
                    </Link>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openInquiry({
                        department: "holidays",
                        message: `Interested in ${cat.title} experiences.`,
                      })
                    }
                    className="btn-primary"
                  >
                    <span>Plan This Style</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
