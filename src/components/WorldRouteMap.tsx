"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plane, MapPin, ArrowUpRight } from "lucide-react";
import { locations, Location } from "@/data/countries";
import worldMapData from "@/data/worldMapData.json";

const mapPoints = worldMapData.points as Record<string, number[]>;
const hub = worldMapData.hub as number[];

// Carefully staggered label offsets so ZERO labels overlap on Europe / Asia
const labelOffsets: Record<string, { dx: number; dy: number; anchor: "start" | "end" | "middle"; label?: string }> = {
  london: { dx: -9, dy: -8, anchor: "end", label: "London" },
  paris: { dx: -10, dy: 14, anchor: "end", label: "Paris" },
  switzerland: { dx: 9, dy: -6, anchor: "start", label: "Zurich" },
  dubai: { dx: -10, dy: 4, anchor: "end", label: "Dubai" },
  maldives: { dx: -10, dy: 10, anchor: "end", label: "Maldives" },
  singapore: { dx: 9, dy: -2, anchor: "start", label: "Singapore" },
  bali: { dx: 9, dy: 12, anchor: "start", label: "Bali" },
  tokyo: { dx: 9, dy: 4, anchor: "start", label: "Tokyo" },
  newyork: { dx: 10, dy: 4, anchor: "start", label: "New York" },
  sydney: { dx: 10, dy: 4, anchor: "start", label: "Sydney" },
};

export default function WorldRouteMap() {
  const [active, setActive] = useState<Location>(locations[0]);

  return (
    <section className="relative overflow-hidden bg-[#041232] px-5 py-24 text-white sm:px-8 lg:px-12 border-t border-white/10">
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#1E9B12]/15 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-[#1550C4]/25 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end mb-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.26em] text-[#7CE34F] mb-3">
              <span className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#6DA4FF] to-[#46B81A]" />
              Global Flight Network
            </p>
            <h2 className="display-heading text-4xl sm:text-5xl lg:text-6xl text-white">
              From India to <span className="italic font-normal text-[#7CE34F]">every horizon.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-sans text-sm sm:text-base text-white/70 leading-relaxed">
              Select any destination pin on our Natural Earth flight map to preview highlights and start crafting your itinerary.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          {/* Accurate Natural Earth SVG Route Map */}
          <div className="lg:col-span-8 rounded-3xl border border-white/10 bg-[#071A42]/90 p-4 sm:p-6 shadow-2xl backdrop-blur-md">
            <div className="relative aspect-[1000/480] w-full overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_62%_48%,rgba(21,80,196,0.32),rgba(4,18,50,0.96))]">
              <svg viewBox="0 0 1000 480" className="h-full w-full">
                <defs>
                  <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1E9B12" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#9CF278" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="landGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#1B4696" stopOpacity="0.72" />
                    <stop offset="100%" stopColor="#0E285E" stopOpacity="0.88" />
                  </linearGradient>
                </defs>

                {/* Subtle graticule lines */}
                {[96, 192, 288, 384].map((y) => (
                  <line
                    key={`h-${y}`}
                    x1="0"
                    y1={y}
                    x2="1000"
                    y2={y}
                    stroke="rgba(255,255,255,0.05)"
                    strokeDasharray="4 6"
                  />
                ))}
                {[166, 333, 500, 666, 833].map((x) => (
                  <line
                    key={`v-${x}`}
                    x1={x}
                    y1="0"
                    x2={x}
                    y2="480"
                    stroke="rgba(255,255,255,0.05)"
                    strokeDasharray="4 6"
                  />
                ))}

                {/* Real Natural Earth landmasses */}
                <path
                  d={worldMapData.land}
                  fill="url(#landGrad)"
                  stroke="rgba(124, 179, 255, 0.35)"
                  strokeWidth="0.85"
                />

                {/* Flight arcs from India hub */}
                {locations.map((loc) => {
                  const pt = mapPoints[loc.id];
                  if (!pt) return null;
                  const [px, py] = pt;
                  const mx = (hub[0] + px) / 2;
                  const my = Math.min(hub[1], py) - Math.max(28, Math.abs(px - hub[0]) * 0.22);
                  const isActive = active.id === loc.id;
                  return (
                    <path
                      key={`arc-${loc.id}`}
                      d={`M ${hub[0]} ${hub[1]} Q ${mx} ${my} ${px} ${py}`}
                      fill="none"
                      stroke={isActive ? "url(#routeGrad)" : "rgba(124, 179, 255, 0.32)"}
                      strokeWidth={isActive ? 2.8 : 1.15}
                      strokeDasharray={isActive ? "none" : "4 5"}
                    />
                  );
                })}

                {/* Hub marker (India) */}
                <g transform={`translate(${hub[0]}, ${hub[1]})`}>
                  <circle r="13" fill="rgba(70, 184, 26, 0.24)" />
                  <circle r="5.5" fill="#46B81A" stroke="#FFFFFF" strokeWidth="2" />
                  <text
                    x="9"
                    y="15"
                    fill="#9CF278"
                    fontSize="9.5"
                    fontWeight="700"
                    letterSpacing="0.06em"
                    className="font-sans select-none"
                  >
                    INDIA HUB
                  </text>
                </g>

                {/* Destination pins with zero-overlap labels */}
                {locations.map((loc) => {
                  const pt = mapPoints[loc.id];
                  if (!pt) return null;
                  const [px, py] = pt;
                  const isActive = active.id === loc.id;
                  const cfg = labelOffsets[loc.id] || { dx: 9, dy: 4, anchor: "start" as const, label: loc.city };
                  return (
                    <g
                      key={loc.id}
                      transform={`translate(${px}, ${py})`}
                      onClick={() => setActive(loc)}
                      className="cursor-pointer"
                    >
                      {isActive && <circle r="13" fill="rgba(124, 227, 79, 0.28)" />}
                      <circle
                        r={isActive ? 6.5 : 4.2}
                        fill={isActive ? "#7CE34F" : "#7CB3FF"}
                        stroke="#041232"
                        strokeWidth="1.8"
                      />
                      <text
                        x={cfg.dx}
                        y={cfg.dy}
                        textAnchor={cfg.anchor}
                        fill={isActive ? "#9CF278" : "rgba(255,255,255,0.82)"}
                        fontSize={isActive ? "11.5" : "9.5"}
                        fontWeight={isActive ? "700" : "600"}
                        className="font-sans select-none"
                        style={{ paintOrder: "stroke", stroke: "rgba(4,18,50,0.92)", strokeWidth: 3 }}
                      >
                        {cfg.label || loc.city}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Quick destination switcher pills */}
            <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {locations.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setActive(loc)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold transition-all ${
                    active.id === loc.id
                      ? "bg-[#46B81A] text-[#041232]"
                      : "bg-white/10 text-white/80 hover:bg-white/20"
                  }`}
                >
                  {loc.city}
                </button>
              ))}
            </div>
          </div>

          {/* Active Waypoint Info Card */}
          <div className="lg:col-span-4 rounded-3xl border border-white/15 bg-white/[0.06] p-7 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
              <span className="inline-flex items-center gap-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#7CE34F]">
                <MapPin size={12} />
                {active.country}
              </span>
              <Plane size={16} className="text-[#7CB3FF] rotate-45" />
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl font-medium text-white">
              {active.title}
            </h3>
            <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#7CB3FF]">
              {active.subtitle}
            </p>
            <p className="mt-4 font-sans text-sm leading-relaxed text-white/75">
              {active.description}
            </p>

            <div className="mt-6 space-y-2">
              {active.highlights.map((h) => (
                <div key={h} className="flex items-center gap-2.5 font-sans text-xs text-white/90">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#46B81A]" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <Link
              href={`/plan?destination=${encodeURIComponent(active.city)}`}
              className="btn-green mt-7 w-full"
            >
              <span>Plan {active.city} Trip</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
