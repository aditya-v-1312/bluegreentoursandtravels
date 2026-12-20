"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquareText,
  X,
  Send,
  Plane,
  Compass,
  Hotel,
  FileCheck2,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { useInquiry } from "@/context/InquiryContext";
import { getWhatsAppUrl, siteConfig } from "@/data/siteConfig";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
}

const quickOptions = [
  { label: "Holiday Package", dept: "tours" as const, icon: <Compass size={13} />, reply: "Wonderful! Let's plan your holiday. Which destination or vibe are you dreaming of?" },
  { label: "Flights & Tickets", dept: "ticketing" as const, icon: <Plane size={13} />, reply: "Happy to help with flights or rail! Tell me your route and rough travel dates." },
  { label: "Hotel / Last-Minute", dept: "holidays" as const, icon: <Hotel size={13} />, reply: "Need a curated stay or urgent room? Share the city, dates, and preferred star category." },
  { label: "Visa Assistance", dept: "ticketing" as const, icon: <FileCheck2 size={13} />, reply: "Our visa desk handles tourist & business visas. Which country are you planning to visit?" },
];

export default function TravelChatbot() {
  const { openInquiry } = useInquiry();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: `Welcome to ${siteConfig.name}! Where would you like to explore next?`,
    },
  ]);
  const [input, setInput] = useState("");
  const [selectedDept, setSelectedDept] = useState<"tours" | "ticketing" | "holidays">("tours");
  const [sentNote, setSentNote] = useState(false);

  const handleQuickOption = (opt: (typeof quickOptions)[number]) => {
    setSelectedDept(opt.dept);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: opt.label },
      { id: `b-${Date.now() + 1}`, sender: "bot", text: opt.reply },
    ]);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const text = input.trim();
    setInput("");
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text },
      {
        id: `b-${Date.now() + 1}`,
        sender: "bot",
        text: "Got it! Click below to send this directly to our travel desk or open WhatsApp for an instant reply.",
      },
    ]);
    setSentNote(true);
  };

  const userSummary = messages
    .filter((m) => m.sender === "user")
    .map((m) => m.text)
    .join(" | ");

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="mb-3 w-[calc(100vw-2.5rem)] max-w-[360px] overflow-hidden rounded-3xl border border-[#DDE6F2] bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="relative bg-gradient-to-r from-[#061A45] via-[#0A328C] to-[#147A0C] px-5 py-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm">
                    <Sparkles size={17} className="text-[#9CF278]" />
                  </div>
                  <div>
                    <p className="font-serif text-base font-medium leading-none">
                      BlueGreen Concierge
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.18em] text-white/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#46B81A]" />
                      Explore · Plan · Travel
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                  aria-label="Close concierge chat"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="max-h-[260px] space-y-3 overflow-y-auto bg-[#F8FAFD] p-4 font-sans text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      m.sender === "user"
                        ? "bg-[#0A328C] text-white rounded-br-sm"
                        : "bg-white text-[#0B1F44] border border-[#DDE6F2] rounded-bl-sm shadow-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {/* Quick options */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {quickOptions.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handleQuickOption(opt)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0A328C]/20 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#0A328C] hover:border-[#1E9B12] hover:bg-[#EAF7E6] hover:text-[#147A0C] transition-colors"
                  >
                    {opt.icon}
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Conversion actions after chat */}
            {sentNote && (
              <div className="flex items-center gap-2 border-t border-[#EEF4FA] bg-[#EAF7E6]/60 px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openInquiry({
                      department: selectedDept,
                      message: userSummary,
                    });
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0A328C] px-3 py-2 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-white hover:bg-[#1E9B12] transition-colors"
                >
                  <CheckCircle2 size={12} />
                  Send Enquiry Form
                </button>
                <a
                  href={getWhatsAppUrl(`Hello BlueGreen Tours! ${userSummary}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1E9B12] px-3 py-2 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-white hover:brightness-105 transition-all"
                >
                  <MessageCircle size={12} />
                  WhatsApp
                </a>
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 border-t border-[#DDE6F2] bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about destinations, dates, visas..."
                className="flex-1 rounded-full border border-[#DDE6F2] bg-[#F5F8FC] px-4 py-2 font-sans text-xs text-[#0B1F44] outline-none focus:border-[#0A328C] focus:bg-white"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0A328C] text-white hover:bg-[#1E9B12] transition-colors"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open travel concierge chat"
        className="flex items-center gap-2.5 rounded-full bg-[#0A328C] px-4 py-3 text-white shadow-editorial transition-all duration-300 hover:bg-[#1E9B12] hover:shadow-greenGlow hover:scale-105"
      >
        {open ? <X size={18} /> : <MessageSquareText size={18} />}
        <span className="hidden sm:inline font-sans text-xs font-bold uppercase tracking-[0.14em]">
          {open ? "Close" : "Trip Concierge"}
        </span>
      </button>
    </div>
  );
}
