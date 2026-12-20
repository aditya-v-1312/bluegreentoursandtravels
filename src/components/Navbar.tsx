"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Compass, Phone, Zap } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useInquiry } from "@/context/InquiryContext";

const navLinks = [
  { label: "Destinations", href: "/destinations" },
  { label: "Packages", href: "/#packages" },
  { label: "Experiences", href: "/experiences" },
  { label: "Visa", href: "/visa" },
  { label: "About", href: "/about" },
  { label: "Plan a Trip", href: "/plan" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openInquiry, openLastMinuteHotelDesk } = useInquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
          scrolled
            ? "border-b border-[#DDE6F2] shadow-[0_8px_30px_-14px_rgba(6,26,69,0.2)] py-2"
            : "border-b border-[#DDE6F2]/80 shadow-[0_2px_12px_-6px_rgba(6,26,69,0.08)] py-2.5"
        }`}
      >
        {/* Top thin brand swoosh accent line */}
        <div className="logo-swoosh-bar absolute top-0 left-0 right-0 h-[3px]" />

        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
          {/* Official Light Logo (white bg blends seamlessly) */}
          <Link
            href="/"
            className="group relative z-10 flex items-center shrink-0 transition-transform duration-300 hover:scale-[1.02]"
            aria-label={`${siteConfig.name} home`}
          >
            <div className="relative h-[50px] w-[166px] sm:h-[60px] sm:w-[200px]">
              <Image
                src="/images/logo-light.jpg"
                alt={siteConfig.name}
                fill
                priority
                sizes="(max-width: 640px) 166px, 200px"
                className="object-contain object-left mix-blend-multiply"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && link.href !== "/#packages" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-2 rounded-full font-sans text-[12px] font-semibold tracking-[0.06em] transition-all duration-200 ${
                    isActive
                      ? "text-[#147A0C] bg-[#EAF7E6]"
                      : "text-[#0B1F44]/80 hover:text-[#0A328C] hover:bg-[#EEF4FA]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-[3px] w-4 rounded-full bg-gradient-to-r from-[#0A328C] to-[#46B81A]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openLastMinuteHotelDesk()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1E9B12]/30 bg-[#EAF7E6] px-3.5 py-2 font-sans text-[11px] font-bold tracking-[0.05em] text-[#147A0C] hover:bg-[#1E9B12] hover:text-white transition-all"
              title="Urgent 24–48 Hour Hotel Desk"
            >
              <Zap size={13} className="fill-current" />
              <span>Urgent Hotels</span>
            </button>

            <button
              type="button"
              onClick={() => openInquiry({ department: "tours" })}
              className="group inline-flex items-center gap-2 rounded-full bg-[#0A328C] px-5 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-sm transition-all duration-300 hover:bg-[#1E9B12] hover:shadow-greenGlow"
            >
              <span>Enquire Now</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DDE6F2] bg-[#F5F8FC] text-[#0A328C] transition-colors hover:bg-[#EAF7E6] hover:text-[#147A0C] lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[60] bg-white text-[#0B1F44] transition-all duration-300 lg:hidden ${
          mobileOpen ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"
        }`}
      >
        <div className="logo-swoosh-bar h-[3px] w-full" />
        <div className="flex h-[74px] items-center justify-between px-5 border-b border-[#DDE6F2]">
          <div className="relative h-[46px] w-[150px]">
            <Image
              src="/images/logo-light.jpg"
              alt={siteConfig.name}
              fill
              sizes="150px"
              className="object-contain object-left mix-blend-multiply"
            />
          </div>
          <button
            type="button"
            onClick={closeMobile}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DDE6F2] bg-[#F5F8FC] text-[#0A328C]"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex h-[calc(100vh-77px)] flex-col justify-between overflow-y-auto px-6 py-8">
          <nav className="flex flex-col">
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.26em] text-[#147A0C] mb-3">
              {siteConfig.tagline}
            </p>
            {navLinks.map((link, idx) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  className={`flex items-center justify-between border-b border-[#EEF4FA] py-4 ${
                    isActive ? "text-[#147A0C]" : "text-[#0B1F44]"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-sans text-[11px] font-bold text-[#0A328C]/50">
                      0{idx + 1}
                    </span>
                    <span className="font-serif text-2xl font-medium">
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight size={18} className="text-[#1E9B12]" />
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 space-y-3 border-t border-[#DDE6F2] pt-6">
            <div className="space-y-2 pb-2">
              {siteConfig.departments.map((dept) => (
                <a
                  key={dept.id}
                  href={`tel:${dept.phone}`}
                  className="flex items-center justify-between rounded-xl bg-[#F5F8FC] px-4 py-2.5 text-xs font-sans"
                >
                  <span className="font-semibold text-[#0B1F44]">{dept.title}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono font-bold text-[#0A328C]">
                    <Phone size={12} className="text-[#1E9B12]" />
                    {dept.phoneDisplay}
                  </span>
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                closeMobile();
                openLastMinuteHotelDesk();
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#1E9B12] bg-[#EAF7E6] py-3.5 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#147A0C]"
            >
              <Zap size={14} className="fill-current" />
              <span>Urgent Hotel Desk</span>
            </button>

            <button
              type="button"
              onClick={() => {
                closeMobile();
                openInquiry({ department: "tours" });
              }}
              className="w-full btn-primary"
            >
              <Compass size={15} />
              <span>Plan With Us</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
