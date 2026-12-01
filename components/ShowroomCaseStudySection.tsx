"use client";

import { useRef, useState } from "react";
import { collectEvidence } from "@/lib/quest";
import { MapPin, Navigation } from "lucide-react";
import { SHOWROOM_CASE_STUDY } from "@/content/site-data";

interface AbstractPoint {
  id: string;
  label: string;
  x: number;
  y: number;
}

const SHOWROOM_POINTS: AbstractPoint[] = [
  { id: "p1", label: "Punkt A", x: 24, y: 30 },
  { id: "p2", label: "Punkt B", x: 70, y: 24 },
  { id: "p3", label: "Punkt C", x: 76, y: 74 },
  { id: "p4", label: "Punkt D", x: 28, y: 78 },
];

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export default function ShowroomCaseStudySection() {
  const [client, setClient] = useState({ x: 48, y: 52 });
  const [active, setActive] = useState(false);
  const [dragging, setDragging] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);

  const ranked = SHOWROOM_POINTS.map((p) => ({
    ...p,
    d: Math.hypot(p.x - client.x, (p.y - client.y) * 0.62),
  })).sort((a, b) => a.d - b.d);
  const nearest = ranked[0];
  const minutes = (d: number) => Math.max(3, Math.round(d * 0.9));

  const activate = () => {
    if (!active) setActive(true);
    collectEvidence("showroom");
  };

  const moveTo = (clientX: number, clientY: number) => {
    const el = mapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setClient({
      x: clamp(((clientX - r.left) / r.width) * 100, 6, 94),
      y: clamp(((clientY - r.top) / r.height) * 100, 8, 92),
    });
    activate();
  };

  const handleFindNearest = () => activate();

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 4;
    const map: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const delta = map[e.key];
    if (!delta) return;
    e.preventDefault();
    setClient((c) => ({ x: clamp(c.x + delta[0], 6, 94), y: clamp(c.y + delta[1], 8, 92) }));
    activate();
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
              ref={mapRef}
              className={`relative w-full h-64 border border-[#1b1b1b] bg-[#161616] overflow-hidden mb-5 select-none ${
                dragging ? "cursor-grabbing" : "cursor-crosshair"
              }`}
              aria-label="Abstrakcyjna mapa: przesuń klienta, a lokalizator wskaże najbliższy showroom"
              onPointerDown={(e) => {
                if ((e.target as HTMLElement).closest("[data-pin]")) return;
                moveTo(e.clientX, e.clientY);
              }}
            >
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #262626 1px, transparent 1px), linear-gradient(to bottom, #262626 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />

              {active && (
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  {ranked.slice(1).map((p) => (
                    <line key={p.id} x1={client.x} y1={client.y} x2={p.x} y2={p.y} stroke="#262626" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
                  ))}
                  <line
                    x1={client.x}
                    y1={client.y}
                    x2={nearest.x}
                    y2={nearest.y}
                    stroke="#3bed8f"
                    strokeWidth="2"
                    strokeDasharray="6 5"
                    vectorEffect="non-scaling-stroke"
                    className="showroom-dash"
                  />
                </svg>
              )}

              {SHOWROOM_POINTS.map((point) => {
                const isNearest = active && nearest.id === point.id;
                return (
                  <div
                    key={point.id}
                    style={{ left: `${point.x}%`, top: `${point.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2 py-1 border text-xs transition-colors duration-200 pointer-events-none ${
                      isNearest
                        ? "bg-[#09b062] border-[#3bed8f] text-white z-10"
                        : "bg-[#090909] border-[#262626] text-white/70"
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[11px] whitespace-nowrap">{point.label}</span>
                  </div>
                );
              })}

              <button
                type="button"
                data-pin
                aria-label="Klient. Przeciągnij albo użyj strzałek, żeby zmienić położenie"
                onKeyDown={onKey}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setDragging(true);
                }}
                onPointerMove={(e) => dragging && moveTo(e.clientX, e.clientY)}
                onPointerUp={() => setDragging(false)}
                onPointerCancel={() => setDragging(false)}
                style={{ left: `${client.x}%`, top: `${client.y}%`, touchAction: "none" }}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-grab active:cursor-grabbing p-2"
              >
                <span className={`w-4 h-4 bg-[#ffd64c] border-2 border-[#090909] block ${active ? "" : "showroom-ping"}`} />
                <span className="mt-1 bg-[#090909] border border-[#262626] px-1.5 py-0.5 font-mono text-[10px] text-white">
                  Klient
                </span>
              </button>
            </div>

            <div className="space-y-4">
              <div
                aria-live="polite"
                className="min-h-[44px] border border-[#1b1b1b] bg-[#161616] px-4 py-2.5 text-xs text-white/85 flex items-center justify-between"
              >
                {active ? (
                  <span>
                    Najbliżej:{" "}
                    <strong className="text-[#3bed8f] font-medium">{nearest.label}</strong>{" "}
                    <span className="text-white/60">(ok. {minutes(nearest.d)} min, kolejny {minutes(ranked[1].d)} min)</span>
                  </span>
                ) : (
                  <span className="text-white/60">
                    Przeciągnij klienta po mapie albo kliknij w dowolne miejsce.
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={handleFindNearest}
                className="btn-rigby-light w-full justify-center"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>{active ? "Lokalizator działa. Przesuń klienta" : "Najbliższy showroom"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
