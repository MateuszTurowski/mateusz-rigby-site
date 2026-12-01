"use client";

import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { SHOWROOM_CASE_STUDY } from "@/content/site-data";

interface AbstractPoint {
  id: string;
  label: string;
  x: number;
  y: number;
  distanceLabel: string;
}

const SHOWROOM_POINTS: AbstractPoint[] = [
  { id: "p1", label: "Punkt A · Centrum", x: 24, y: 34, distanceLabel: "najbliższy punkt: 12 min" },
  { id: "p2", label: "Punkt B · Południe", x: 66, y: 28, distanceLabel: "alternatywny punkt: 28 min" },
  { id: "p3", label: "Punkt C · Zachód", x: 74, y: 72, distanceLabel: "alternatywny punkt: 35 min" },
  { id: "p4", label: "Punkt D · Północ", x: 32, y: 76, distanceLabel: "alternatywny punkt: 41 min" },
];

export default function ShowroomCaseStudySection() {
  const [selectedPointId, setSelectedPointId] = useState<string | null>(null);
  const selectedPoint = SHOWROOM_POINTS.find((p) => p.id === selectedPointId);

  const handleFindNearest = () => {
    setSelectedPointId("p1");
  };

  return (
    <section
      id="case-study"
      className="bg-[#f7f7f7] text-[#090909] border-b border-[#e2e2e2] py-16 md:py-20"
    >
      <div className="rigby-container">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#0e6d3c] mb-2">
            Realne wdrożenie z CV
          </p>
          <h2 className="font-heading text-3xl md:text-[40px] leading-[1.2] text-[#090909]">
            {SHOWROOM_CASE_STUDY.title}
          </h2>
          <p className="mt-2 text-sm md:text-base font-light text-[#525252]">
            {SHOWROOM_CASE_STUDY.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] border border-[#e2e2e2] bg-white">
          {/* Left: 1:1 CV Case Study */}
          <div className="divide-y divide-[#eeeeee] border-b lg:border-b-0 lg:border-r border-[#e2e2e2]">
            {SHOWROOM_CASE_STUDY.items.map((item) => (
              <div
                key={item.label}
                className="p-5 md:p-6 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-2 sm:gap-4"
              >
                <div className="font-mono text-xs uppercase tracking-wider text-[#0e6d3c] pt-1">
                  {item.label}
                </div>
                <p className="text-sm md:text-base text-[#090909] leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* Right: Interactive abstract geolocation principle widget */}
          <div className="p-6 md:p-8 flex flex-col justify-between bg-[#090909] text-white">
            <div className="flex items-center justify-between border-b border-[#1b1b1b] pb-3 mb-5">
              <span className="font-mono text-xs uppercase tracking-wider text-[#ffd64c]">
                Ilustracja zasady działania
              </span>
              <span className="font-mono text-[11px] text-white/55">
                SHOPIFY MVP · BEZ WTYCZKI SAAS
              </span>
            </div>

            <div
              className="relative w-full h-64 border border-[#1b1b1b] bg-[#161616] overflow-hidden mb-5"
              aria-label="Abstrakcyjna mapa ilustrująca działanie lokalizatora showroomów"
            >
              {/* Grid lines */}
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #262626 1px, transparent 1px), linear-gradient(to bottom, #262626 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />

              {/* User position */}
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                style={{ left: "44%", top: "52%" }}
              >
                <span className="w-4 h-4 bg-[#ffd64c] border-2 border-[#090909] block" />
                <span className="mt-1 bg-[#090909] border border-[#262626] px-1.5 py-0.5 font-mono text-[10px] text-white">
                  Klient
                </span>
              </div>

              {/* Line to nearest when activated */}
              {selectedPointId === "p1" && (
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  <line
                    x1="44"
                    y1="52"
                    x2="24"
                    y2="34"
                    stroke="#3bed8f"
                    strokeWidth="0.9"
                    strokeDasharray="2 2"
                  />
                </svg>
              )}

              {/* Showroom points */}
              {SHOWROOM_POINTS.map((point) => {
                const isSelected = selectedPointId === point.id;
                return (
                  <button
                    key={point.id}
                    type="button"
                    onClick={() => setSelectedPointId(point.id)}
                    style={{ left: `${point.x}%`, top: `${point.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2 py-1 border text-xs transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#09b062] border-[#3bed8f] text-white scale-105 z-10"
                        : "bg-[#090909] border-[#262626] text-white/80 hover:border-[#ffd64c]"
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[11px] whitespace-nowrap">
                      {point.label.split("·")[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              <div
                aria-live="polite"
                className="min-h-[44px] border border-[#1b1b1b] bg-[#161616] px-4 py-2.5 text-xs text-white/85 flex items-center justify-between"
              >
                {selectedPoint ? (
                  <span>
                    <strong className="text-[#3bed8f] font-medium">
                      {selectedPoint.label}
                    </strong>{" "}
                    ({selectedPoint.distanceLabel})
                  </span>
                ) : (
                  <span className="text-white/60">
                    Kliknij przycisk poniżej, aby zasymulować dopasowanie najbliższego punktu.
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={handleFindNearest}
                className="btn-rigby-light w-full justify-center"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Najbliższy showroom</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
