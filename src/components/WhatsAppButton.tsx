"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/siteConfig";

export default function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 left-5 z-40 group flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#147A0C] to-[#46B81A] px-4 py-3 text-white shadow-greenGlow transition-all duration-300 hover:scale-105 hover:brightness-105"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
      </span>
      <MessageCircle size={18} />
      <span className="hidden sm:inline font-sans text-xs font-bold uppercase tracking-[0.14em]">
        WhatsApp
      </span>
    </a>
  );
}
