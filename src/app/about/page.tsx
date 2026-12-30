"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteConfig } from "@/data/siteConfig";
import { travelImages } from "@/data/images";
import { useInquiry } from "@/context/InquiryContext";
import { Plane, Compass, Palmtree, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";

export default function AboutPage() {
  const { openInquiry } = useInquiry();
  const icons = [
    <Plane key="t" size={20} />,
    <Compass key="c" size={20} />,
    <Palmtree key="h" size={20} />,
  ];

  return (
    <main className="min-h-screen bg-white text-[#0B1F44]">
      <Navbar />

      <section className="bg-gradient-to-b from-[#F5F8FC] to-white pt-32 pb-20 px-5 sm:px-8 lg:px-12 border-b border-[#DDE6F2]">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-3">About Us</p>
            <h1 className="display-heading text-5xl sm:text-6xl text-[#0B1F44]">
              Meet <span className="text-[#0A328C]">Blue</span>
              <span className="text-[#1E9B12]">Green</span>™ Tours and Travel
            </h1>
            <p className="mt-5 font-sans text-base leading-relaxed text-[#4A5A75]">
              Built around three simple words — <strong>EXPLORE • PLAN • TRAVEL</strong> — we bring together thoughtful itinerary design, global flight & visa support, and handpicked 3★ to 5★ hospitality under one roof.
            </p>
            <p className="mt-4 font-sans text-base leading-relaxed text-[#4A5A75]">
              Our brand colors tell our story: <span className="font-semibold text-[#0A328C]">ocean & sky blue</span> for limitless horizons and trusted guidance, paired with <span className="font-semibold text-[#147A0C]">vivid green</span> for nature, fresh journeys, and memorable escapes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openInquiry({ department: "tours" })}
                className="btn-primary"
              >
                <span>Talk to Our Team</span>
                <ArrowUpRight size={15} />
              </button>
              <Link href="/plan" className="btn-outline">
                Start a Trip Plan
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#DDE6F2] bg-white p-8 shadow-editorial">
              <div className="relative h-[130px] w-full max-w-[380px] mx-auto mb-6">
                <Image
                  src={travelImages.logoLight}
                  alt={siteConfig.name}
                  fill
                  sizes="380px"
                  className="object-contain mix-blend-multiply"
                />
              </div>
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
                <Image
                  src={travelImages.aboutTeam.url}
                  alt={travelImages.aboutTeam.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Desks */}
      <section className="px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="max-w-2xl mb-14">
            <p className="eyebrow mb-3">Dedicated Travel Desks</p>
            <h2 className="display-heading text-4xl sm:text-5xl text-[#0B1F44]">
              Three specialist teams, <span className="italic text-[#1E9B12]">one seamless trip.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {siteConfig.departments.map((dept, i) => (
              <div
                key={dept.id}
                className="flex flex-col rounded-3xl border border-[#DDE6F2] bg-[#F5F8FC] p-7"
              >
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#0A328C] shadow-sm">
                  {icons[i]}
                </span>
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#147A0C]">
                  {dept.badge}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-medium text-[#0B1F44]">
                  {dept.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#4A5A75] flex-1">
                  {dept.description}
                </p>
                <div className="mt-6 space-y-2 border-t border-[#DDE6F2] pt-4 text-xs font-sans">
                  <a href={`tel:${dept.phone}`} className="flex items-center gap-2 font-mono font-bold text-[#0A328C] hover:text-[#1E9B12]">
                    <Phone size={13} />
                    {dept.phoneDisplay}
                  </a>
                  <a href={`mailto:${dept.email}`} className="flex items-center gap-2 text-[#4A5A75] hover:text-[#0A328C]">
                    <Mail size={13} />
                    {dept.email}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Direct Contact Card */}
          <div className="mt-12 rounded-3xl border border-[#DDE6F2] bg-white p-8 shadow-card grid grid-cols-1 gap-6 md:grid-cols-2 items-center">
            <div>
              <p className="eyebrow mb-2">Get in Touch</p>
              <h3 className="font-serif text-3xl font-medium text-[#0B1F44]">Call or write to us</h3>
              <p className="mt-2 font-sans text-sm text-[#4A5A75]">
                Reach our team directly for custom holiday packages, flights, hotel bookings, or visa assistance.
              </p>
            </div>
            <div className="space-y-3 font-sans text-sm text-[#0B1F44]">
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="flex items-center gap-2.5 font-mono font-bold text-[#0A328C] hover:text-[#1E9B12] transition-colors"
              >
                <Phone size={16} className="text-[#1E9B12] shrink-0" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={`tel:${siteConfig.contact.secondaryPhone}`}
                className="flex items-center gap-2.5 font-mono font-bold text-[#0A328C] hover:text-[#1E9B12] transition-colors"
              >
                <Phone size={16} className="text-[#1E9B12] shrink-0" />
                <span>{siteConfig.contact.secondaryPhoneDisplay}</span>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2.5 font-medium text-[#0B1F44] hover:text-[#0A328C] transition-colors break-all"
              >
                <Mail size={16} className="text-[#0A328C] shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <p className="flex items-center gap-2.5 text-[#4A5A75]">
                <Clock size={16} className="text-[#0A328C] shrink-0" />
                <span>{siteConfig.contact.hours}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
