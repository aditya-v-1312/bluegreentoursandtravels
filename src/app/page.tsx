"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import IntroAnimation from "@/components/IntroAnimation";
import WorldRouteMap from "@/components/WorldRouteMap";
import PackagesAndHotelsShowcase from "@/components/PackagesAndHotelsShowcase";
import { siteConfig } from "@/data/siteConfig";
import { travelImages } from "@/data/images";
import { featuredJourneys } from "@/data/featuredJourneys";
import { useInquiry } from "@/context/InquiryContext";
import {
  ArrowDown,
  ArrowUpRight,
  Compass,
  Plane,
  Hotel,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Zap,
  MessageCircle,
  Globe2,
} from "lucide-react";

export default function Home() {
  const { openInquiry, openLastMinuteHotelDesk } = useInquiry();
  const [showIntro, setShowIntro] = useState(true);
  const [introKey, setIntroKey] = useState(0);

  const handleReplayIntro = () => {
    try {
      sessionStorage.removeItem("bluegreen_intro_seen");
    } catch {
      // ignore
    }
    setIntroKey((k) => k + 1);
    setShowIntro(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-white text-[#0B1F44]">
      {showIntro && (
        <IntroAnimation key={introKey} onComplete={() => setShowIntro(false)} />
      )}

      <Navbar />

      {/* =========================================================
          01 — FULL-BLEED CINEMATIC OCEAN-BLUE & EMERALD HERO
      ========================================================= */}
      <section
        id="top"
        className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#061A45] pt-28"
      >
        {/* Full-bleed background photograph */}
        <div className="absolute inset-0">
          <Image
            src={travelImages.hero.url}
            alt={travelImages.hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-[1.02]"
          />
          {/* Deep ocean-blue editorial scrims echoing the BlueGreen globe */}
          <div className="absolute inset-0 bg-[#061A45]/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061A45]/90 via-[#061A45]/60 to-[#061A45]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061A45] via-transparent to-[#061A45]/30" />
          <div className="pointer-events-none absolute -bottom-24 left-12 h-80 w-80 rounded-full bg-[#1E9B12]/20 blur-[120px]" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-20 pt-24 sm:px-8 sm:pb-24 lg:px-12">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            {/* Hero Headline Column */}
            <div className="lg:col-span-8">
              <div className="hero-reveal mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#75E848] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#46B81A]" />
                </span>
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.28em] text-white">
                  {siteConfig.tagline}
                </span>
              </div>

              <h1 className="hero-reveal-delay-1 font-serif text-[clamp(3.1rem,7.2vw,7.4rem)] font-medium leading-[0.92] tracking-[-0.03em] text-white">
                Explore further.
                <br />
                <span className="italic font-normal text-[#7CE34F]">
                  Plan smarter.
                </span>
                <br />
                Travel your world.
              </h1>

              <p className="hero-reveal-delay-2 mt-7 max-w-xl font-sans text-base sm:text-lg font-light leading-relaxed text-white/85">
                {siteConfig.subTagline}
              </p>

              <div className="hero-reveal-delay-3 mt-9 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openInquiry({ department: "tours" })}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-8 py-4 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#0A328C] shadow-xl transition-all duration-300 hover:bg-[#46B81A] hover:text-[#041232]"
                >
                  <Compass size={15} />
                  <span>Plan With Us</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => openLastMinuteHotelDesk()}
                  className="inline-flex items-center gap-2 rounded-full border border-[#75E848]/50 bg-[#147A0C]/85 px-6 py-4 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md transition-all hover:bg-[#1E9B12]"
                >
                  <Zap size={14} className="fill-current" />
                  <span>Urgent Hotel Desk</span>
                </button>
              </div>
            </div>

            {/* Hero Right Frosted Credentials Card */}
            <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
              <div className="w-full max-w-[300px] rounded-3xl border border-white/15 bg-[#041232]/55 p-6 backdrop-blur-xl shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-4">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-[#7CE34F]">
                    Full-Service Desk
                  </span>
                  <Globe2 size={16} className="text-[#7CE34F]" />
                </div>

                <div className="space-y-4">
                  {[
                    {
                      icon: <Compass size={16} />,
                      title: "Custom Itineraries",
                      sub: "Tailored to your dates & pace",
                    },
                    {
                      icon: <Plane size={16} />,
                      title: "Flights & Visa Care",
                      sub: "Airfare, rail & paperwork guidance",
                    },
                    {
                      icon: <Hotel size={16} />,
                      title: "3★ to 5★ Stays",
                      sub: "Verified hotels & urgent bookings",
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#7CE34F]">
                        {item.icon}
                      </span>
                      <div>
                        <p className="font-sans text-xs font-bold text-white">
                          {item.title}
                        </p>
                        <p className="font-sans text-[11px] text-white/65">
                          {item.sub}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Ribbon */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-white/15 px-5 py-4 text-[10px] font-sans font-bold uppercase tracking-[0.24em] text-white/70 sm:px-8 lg:px-12">
          <span>Domestic & International Holidays</span>
          <a
            href="#destinations"
            className="inline-flex items-center gap-2 hover:text-[#7CE34F] transition-colors"
          >
            <span className="hidden sm:inline">Scroll to Explore</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25">
              <ArrowDown size={12} className="text-[#7CE34F]" />
            </span>
          </a>
        </div>
      </section>

      {/* =========================================================
          02 — WHERE COULD YOU GO? (EVENLY ALIGNED EDITORIAL GRID)
      ========================================================= */}
      <section
        id="destinations"
        className="bg-white px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end mb-14">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-4">Curated Escapes</p>
              <h2 className="display-heading text-5xl sm:text-6xl lg:text-[5.2rem] text-[#0B1F44]">
                Where could
                <br />
                <span className="italic font-normal text-[#0A328C]">you go?</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="mb-5 font-sans text-sm sm:text-base leading-relaxed text-[#4A5A75] lg:ml-auto lg:max-w-md">
                From serene pine valleys and crystal island lagoons to iconic skylines — crafted with personal care.
              </p>
              <Link href="/destinations" className="btn-outline">
                <span>Explore All Destinations</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          {/* Perfectly aligned row heights across desktop */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
            {/* Dubai (6 cols) */}
            <Link
              href="/plan?destination=Dubai"
              className="group relative h-[380px] sm:h-[440px] lg:h-[480px] overflow-hidden rounded-3xl bg-[#061A45] lg:col-span-6 shadow-card transition-all duration-500 hover:shadow-editorial"
            >
              <Image
                src={travelImages.dubai.url}
                alt={travelImages.dubai.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061A45]/90 via-[#061A45]/20 to-transparent" />
              <div className="absolute top-5 left-5">
                <span className="rounded-full bg-white/95 px-3.5 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-[#0A328C]">
                  United Arab Emirates
                </span>
              </div>
              <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between text-white">
                <div>
                  <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#7CE34F] mb-1">
                    Skylines & Desert · 5–7 Days
                  </p>
                  <h3 className="font-serif text-4xl sm:text-5xl font-medium">Dubai</h3>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-all group-hover:border-[#46B81A] group-hover:bg-[#46B81A] group-hover:text-[#041232]">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </Link>

            {/* Kashmir (3 cols) */}
            <Link
              href="/plan?destination=Kashmir"
              className="group relative h-[380px] sm:h-[440px] lg:h-[480px] overflow-hidden rounded-3xl bg-[#061A45] lg:col-span-3 shadow-card transition-all duration-500 hover:shadow-editorial"
            >
              <Image
                src={travelImages.kashmir.url}
                alt={travelImages.kashmir.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061A45]/90 via-transparent to-transparent" />
              <div className="absolute top-5 left-5">
                <span className="rounded-full bg-white/95 px-3.5 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-[#147A0C]">
                  India
                </span>
              </div>
              <div className="absolute bottom-7 left-6 right-6 text-white">
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#7CE34F] mb-1">
                  Himalayan Calm
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium">Kashmir</h3>
              </div>
            </Link>

            {/* Switzerland (3 cols) */}
            <Link
              href="/plan?destination=Switzerland"
              className="group relative h-[380px] sm:h-[440px] lg:h-[480px] overflow-hidden rounded-3xl bg-[#061A45] lg:col-span-3 shadow-card transition-all duration-500 hover:shadow-editorial"
            >
              <Image
                src={travelImages.switzerland.url}
                alt={travelImages.switzerland.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061A45]/90 via-transparent to-transparent" />
              <div className="absolute top-5 left-5">
                <span className="rounded-full bg-white/95 px-3.5 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-[#0A328C]">
                  Europe
                </span>
              </div>
              <div className="absolute bottom-7 left-6 right-6 text-white">
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#7CE34F] mb-1">
                  Emerald Alps
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium">Switzerland</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          03 — TRAVEL YOUR WAY (EDITORIAL INDEX)
      ========================================================= */}
      <section className="bg-[#F5F8FC] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 border-t border-[#DDE6F2]">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end mb-14">
            <div className="lg:col-span-6">
              <p className="eyebrow mb-3">Travel Your Way</p>
              <h2 className="display-heading text-4xl sm:text-5xl lg:text-6xl text-[#0B1F44]">
                Every journey{" "}
                <span className="italic font-normal text-[#1E9B12]">is different.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="font-sans text-sm sm:text-base leading-relaxed text-[#4A5A75] mb-5">
                A family holiday, a romantic escape, a trip with friends or something completely your own — we begin with how you want to feel.
              </p>
              <Link href="/experiences" className="btn-outline !py-2.5 !px-5">
                <span>Explore Experiences</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          <div className="border-t border-[#DDE6F2]">
            {[
              { num: "01", title: "Family Holidays", tag: "Comfort Pacing · Private Vehicles · All Ages" },
              { num: "02", title: "Honeymoon & Romance", tag: "Overwater Suites · Private Dinners · Scenic Stays" },
              { num: "03", title: "Group & Corporate Tours", tag: "Coordinated Flights · Hotels · Dedicated Support" },
              { num: "04", title: "International & Visa Guided", tag: "End-to-End Paperwork · Flights · Insurance" },
            ].map((item) => (
              <Link
                key={item.num}
                href="/experiences"
                className="group grid grid-cols-12 items-center border-b border-[#DDE6F2] py-7 sm:py-8 px-2 transition-all hover:bg-white hover:px-5 rounded-xl"
              >
                <span className="col-span-2 sm:col-span-1 font-sans text-xs font-bold text-[#1E9B12]">
                  {item.num}
                </span>
                <div className="col-span-8 sm:col-span-9 flex flex-col md:flex-row md:items-baseline md:gap-8">
                  <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B1F44] group-hover:text-[#0A328C] transition-colors">
                    {item.title}
                  </h3>
                  <span className="hidden md:inline-block font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A5A75]">
                    {item.tag}
                  </span>
                </div>
                <div className="col-span-2 flex justify-end">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DDE6F2] bg-white text-[#0A328C] transition-all group-hover:border-[#1E9B12] group-hover:bg-[#1E9B12] group-hover:text-white">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          04 — FEATURED JOURNEYS (ALTERNATING MAGAZINE SPREADS)
      ========================================================= */}
      <section className="bg-white px-5 py-24 sm:px-8 sm:py-32 lg:px-12 border-t border-[#EEF4FA]">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-16 max-w-2xl">
            <p className="eyebrow mb-3">Signature Itineraries</p>
            <h2 className="display-heading text-4xl sm:text-5xl lg:text-6xl text-[#0B1F44]">
              Featured <span className="italic font-normal text-[#0A328C]">journeys.</span>
            </h2>
          </div>

          <div className="space-y-24">
            {featuredJourneys.slice(0, 3).map((j, idx) => (
              <div
                key={j.id}
                className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-center"
              >
                <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-[#061A45] shadow-editorial">
                    <Image
                      src={j.image}
                      alt={j.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute top-5 left-5 rounded-full bg-white/95 px-3.5 py-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#0A328C]">
                      {j.daysSuggested}
                    </div>
                  </div>
                </div>
                <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <span className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-[#147A0C]">
                    0{idx + 1} · {j.tag}
                  </span>
                  <h3 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-[#0B1F44]">
                    {j.title}
                  </h3>
                  <p className="mt-2 font-serif italic text-xl text-[#0A328C]">
                    {j.headline}
                  </p>
                  <p className="mt-4 font-sans text-sm leading-relaxed text-[#4A5A75]">
                    {j.narrative[0]}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {j.curatedExperiences.slice(0, 3).map((exp) => (
                      <li key={exp} className="flex items-start gap-2 font-sans text-xs text-[#0B1F44]/85">
                        <CheckCircle2 size={14} className="text-[#1E9B12] shrink-0 mt-0.5" />
                        <span>{exp}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => openInquiry({ destination: j.title, department: "tours" })}
                      className="btn-primary"
                    >
                      <span>Plan {j.title}</span>
                      <ArrowUpRight size={14} />
                    </button>
                    <Link href={`/plan?destination=${encodeURIComponent(j.title)}`} className="btn-outline">
                      Trip Builder
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          05 — PACKAGES & 3★–5★ HOTELS SHOWCASE
      ========================================================= */}
      <PackagesAndHotelsShowcase />

      {/* =========================================================
          06 — QUIET EDITORIAL STATEMENT
      ========================================================= */}
      <section className="bg-white px-5 py-24 sm:px-8 sm:py-32 lg:px-12 border-t border-[#EEF4FA]">
        <div className="mx-auto max-w-4xl text-center">
          <div className="logo-swoosh-bar mx-auto mb-8 h-[3px] w-20 rounded-full" />
          <blockquote className="font-serif text-[clamp(2rem,4.6vw,4.2rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#0B1F44]">
            &ldquo;Travel isn&apos;t about how many places you visit.
            <br />
            It&apos;s about the places{" "}
            <span className="italic font-normal text-[#1E9B12]">you remember.</span>&rdquo;
          </blockquote>
          <p className="mt-8 font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-[#0A328C]">
            {siteConfig.name} · {siteConfig.tagline}
          </p>
        </div>
      </section>

      {/* =========================================================
          07 — WHY BLUEGREEN (DEEP NAVY CONTRAST MANIFESTO)
      ========================================================= */}
      <section className="relative overflow-hidden bg-[#061A45] px-5 py-24 text-white sm:px-8 sm:py-32 lg:px-12">
        <div className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-[#1E9B12]/15 blur-[130px]" />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.26em] text-[#7CE34F] mb-4">
                <span className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#6DA4FF] to-[#46B81A]" />
                Why BlueGreen
              </p>
              <h2 className="display-heading text-5xl sm:text-6xl text-white">
                Travel,
                <br />
                <span className="italic font-normal text-[#7CE34F]">thoughtfully planned.</span>
              </h2>
              <p className="mt-6 max-w-md font-sans text-sm sm:text-base leading-relaxed text-white/70">
                Less searching. More travelling. Real specialists coordinating your flights, stays, visas, and experiences end to end.
              </p>
              <div className="mt-9">
                <Link href="/plan" className="btn-green !px-8 !py-4">
                  <span>Start Planning</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="border-t border-white/15">
                {[
                  { num: "01", title: "Tailor-Made", icon: <Compass size={18} />, desc: "Every itinerary is shaped around your dates, pace, and interests — never forced into a rigid template." },
                  { num: "02", title: "Transparent", icon: <ShieldCheck size={18} />, desc: "Clear inclusions, verified 3★ to 5★ hotel partners, and honest guidance at every step." },
                  { num: "03", title: "Seamless", icon: <FileCheck2 size={18} />, desc: "Airfare, rail ticketing, visa paperwork, and transfers coordinated under one dedicated roof." },
                  { num: "04", title: "Memorable", icon: <Sparkles size={18} />, desc: "Human support before departure and throughout your journey so you simply enjoy every moment." },
                ].map((p) => (
                  <div
                    key={p.num}
                    className="grid grid-cols-12 gap-5 border-b border-white/15 py-7 sm:py-9 transition-colors hover:bg-white/[0.03]"
                  >
                    <div className="col-span-2 flex items-start gap-2">
                      <span className="font-sans text-xs font-bold text-[#7CE34F]">{p.num}</span>
                    </div>
                    <div className="col-span-10">
                      <h3 className="font-serif text-3xl sm:text-4xl font-medium text-white flex items-center gap-3">
                        <span>{p.title}</span>
                      </h3>
                      <p className="mt-2 max-w-lg font-sans text-sm leading-relaxed text-white/65">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          08 — INTERACTIVE GLOBAL ROUTE MAP
      ========================================================= */}
      <WorldRouteMap />

      {/* =========================================================
          09 — FINAL CTA BAND
      ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#061A45] via-[#0A328C] to-[#147A0C] px-5 py-24 text-white sm:px-8 lg:px-12 border-t border-white/10">
        <div className="mx-auto max-w-4xl text-center relative z-10">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-[#9CF278] mb-4">
            {siteConfig.tagline}
          </p>
          <h2 className="display-heading text-4xl sm:text-5xl lg:text-6xl">
            Ready to start your next{" "}
            <span className="italic font-normal text-[#9CF278]">adventure?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-sans text-base text-white/80 leading-relaxed">
            Tell us where you want to go, and let BlueGreen™ Tours and Travel take care of the flights, stays, visas, and every detail in between.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link href="/plan" className="btn-green !px-8 !py-4">
              <span>Launch Trip Planner</span>
              <ArrowUpRight size={16} />
            </Link>
            <button
              type="button"
              onClick={() => openInquiry({ department: "tours" })}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-4 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md hover:bg-white hover:text-[#0A328C] transition-all"
            >
              <MessageCircle size={15} />
              <span>Quick Enquiry</span>
            </button>
          </div>
        </div>
      </section>

      <Footer onReplayIntro={handleReplayIntro} />
      <WhatsAppButton />
    </main>
  );
}
