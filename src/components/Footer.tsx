"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import { Phone, Mail, Clock, RotateCcw, ArrowUpRight, MessageCircle } from "lucide-react";
import { useInquiry } from "@/context/InquiryContext";

interface FooterProps {
  onReplayIntro?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  const { openInquiry } = useInquiry();

  return (
    <footer id="contact" className="bg-[#000000] text-white relative overflow-hidden">
      {/* Top vivid blue-to-green accent bar */}
      <div className="logo-swoosh-bar h-[4px] w-full" />

      {/* Subtle ambient glows matching logo */}
      <div className="pointer-events-none absolute -top-32 left-10 h-72 w-72 rounded-full bg-[#0A328C]/25 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-10 h-72 w-72 rounded-full bg-[#1E9B12]/15 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-16 pb-10 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 pb-14 border-b border-white/10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column (light logo in crisp white badge so "Blue" & "Tours and Travel" stay vivid) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link href="/" className="inline-block mb-5 rounded-2xl bg-white px-4 py-2.5 shadow-lg transition-transform hover:scale-[1.02]">
              <div className="relative h-[58px] w-[178px] sm:h-[66px] sm:w-[205px]">
                <Image
                  src="/images/logo-light.jpg"
                  alt={siteConfig.name}
                  fill
                  sizes="205px"
                  className="object-contain object-left mix-blend-multiply"
                />
              </div>
            </Link>

            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-[#46B81A] mb-3">
              {siteConfig.tagline}
            </p>

            <p className="max-w-sm font-sans text-sm leading-relaxed text-white/70 mb-6">
              {siteConfig.subTagline}
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openInquiry({ department: "tours" })}
                className="btn-green !py-3 !px-6"
              >
                <span>Start Planning</span>
                <ArrowUpRight size={14} />
              </button>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-white hover:border-[#46B81A] hover:text-[#46B81A] transition-all"
              >
                <MessageCircle size={14} />
                <span>WhatsApp</span>
              </a>
            </div>

            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="mt-5 inline-flex items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45 hover:text-[#46B81A] transition-colors"
              >
                <RotateCcw size={13} />
                <span>Replay Intro</span>
              </button>
            )}
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h4 className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-[#46B81A] mb-5">
              Explore
            </h4>
            <nav className="flex flex-col gap-3 font-sans text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Destinations", href: "/destinations" },
                { label: "Packages & Stays", href: "/#packages" },
                { label: "Experiences", href: "/experiences" },
                { label: "Visa Services", href: "/visa" },
                { label: "About Us", href: "/about" },
                { label: "Plan a Trip", href: "/plan" },
                { label: "Sitemap", href: "/sitemap" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit text-white/75 hover:text-[#46B81A] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Dedicated Travel Desks */}
          <div className="lg:col-span-3">
            <h4 className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-[#46B81A] mb-5">
              Dedicated Desks
            </h4>
            <div className="space-y-4 font-sans text-sm">
              {siteConfig.departments.map((dept) => (
                <div
                  key={dept.id}
                  className="border-l-2 border-[#0A328C] hover:border-[#46B81A] pl-3.5 transition-colors"
                >
                  <p className="font-semibold text-white">{dept.title}</p>
                  <p className="text-[11px] text-white/45 mb-1">{dept.badge}</p>
                  <a
                    href={`tel:${dept.phone}`}
                    className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#6DA4FF] hover:text-[#46B81A] transition-colors"
                  >
                    <Phone size={11} />
                    {dept.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${dept.email}`}
                    className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white mt-0.5 transition-colors"
                  >
                    <Mail size={11} />
                    {dept.email}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-[#46B81A] mb-5">
              Contact Us
            </h4>
            <div className="space-y-4 font-sans text-sm text-white/75">
              <div className="space-y-2">
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="flex items-center gap-2.5 font-mono font-semibold text-white hover:text-[#46B81A] transition-colors"
                >
                  <Phone size={15} className="text-[#46B81A] shrink-0" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href={`tel:${siteConfig.contact.secondaryPhone}`}
                  className="flex items-center gap-2.5 font-mono font-semibold text-white hover:text-[#46B81A] transition-colors"
                >
                  <Phone size={15} className="text-[#46B81A] shrink-0" />
                  <span>{siteConfig.contact.secondaryPhoneDisplay}</span>
                </a>
              </div>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2.5 text-white/80 hover:text-[#46B81A] transition-colors break-all"
              >
                <Mail size={15} className="text-[#46B81A] shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <div className="flex items-center gap-2.5">
                <Clock size={16} className="text-[#46B81A] shrink-0" />
                <p>{siteConfig.contact.hours}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-white/50">
          <p>© {new Date().getFullYear()} {siteConfig.legal.entityName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/sitemap" className="hover:text-[#46B81A] transition-colors">
              Sitemap
            </Link>
            <span className="text-white/20">·</span>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-[#46B81A] transition-colors">
              XML Sitemap
            </a>
            <span className="text-white/20">·</span>
            <span>{siteConfig.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
