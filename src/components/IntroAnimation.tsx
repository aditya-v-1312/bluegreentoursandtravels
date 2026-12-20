"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plane, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

interface IntroAnimationProps {
  onComplete: () => void;
}

export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen =
      typeof window !== "undefined" && sessionStorage.getItem("bluegreen_intro_seen");

    if (prefersReduced || seen) {
      onComplete();
      return;
    }

    setVisible(true);
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem("bluegreen_intro_seen", "true");
      } catch {
        // ignore
      }
      setVisible(false);
      setTimeout(onComplete, 450);
    }, 2400);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem("bluegreen_intro_seen", "true");
    } catch {
      // ignore
    }
    setVisible(false);
    setTimeout(onComplete, 250);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white overflow-hidden"
        >
          {/* Ambient blue & green soft halos */}
          <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#0A328C]/10 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#46B81A]/10 blur-[100px]" />

          {/* Sweeping orbital flight path SVG */}
          <svg
            viewBox="0 0 800 320"
            className="pointer-events-none absolute w-[110vw] max-w-[1100px] opacity-80"
            fill="none"
          >
            <defs>
              <linearGradient id="bgArc" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0A328C" stopOpacity="0.15" />
                <stop offset="50%" stopColor="#1E9B12" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#46B81A" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <motion.path
              d="M 40 260 Q 390 10 760 110"
              stroke="url(#bgArc)"
              strokeWidth="4"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1 1"
              initial={{ strokeDashoffset: 1 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          {/* Logo reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center px-6 text-center"
          >
            <div className="relative h-[105px] w-[290px] sm:h-[135px] sm:w-[375px]">
              <Image
                src="/images/logo-light.jpg"
                alt={siteConfig.name}
                fill
                priority
                sizes="(max-width: 640px) 290px, 375px"
                className="object-contain mix-blend-multiply"
              />
            </div>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 160 }}
              transition={{ delay: 0.45, duration: 0.8, ease: "easeOut" }}
              className="logo-swoosh-bar mt-4 h-[3px] rounded-full"
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              className="mt-4 inline-flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.3em] text-[#0A328C]"
            >
              <Plane size={13} className="text-[#1E9B12] rotate-45" />
              <span>Taking You Around The World</span>
            </motion.p>
          </motion.div>

          {/* Skip button */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-8 right-8 inline-flex items-center gap-1.5 rounded-full border border-[#DDE6F2] bg-[#F5F8FC] px-4 py-2 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#0A328C] hover:border-[#1E9B12] hover:text-[#147A0C] transition-colors"
          >
            <span>Skip Intro</span>
            <ArrowRight size={12} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
