"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Stamp } from "lucide-react";
import { REQUIREMENTS_MATCH } from "@/content/site-data";
import { collectEvidence } from "@/lib/quest";

export default function RequirementsMatchSection() {
  const [expandedId, setExpandedId] = useState<string>("");
  const [stamped, setStamped] = useState<string[]>([]);
  const timers = useRef<number[]>([]);
  const total = REQUIREMENTS_MATCH.length;
  const complete = stamped.length === total;

  useEffect(() => {
    if (complete) collectEvidence("match");
  }, [complete]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const stamp = (id: string) =>
    setStamped((prev) => (prev.includes(id) ? prev : [...prev, id]));

  const stampAll = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rest = REQUIREMENTS_MATCH.filter((r) => !stamped.includes(r.id));
    rest.forEach((r, i) => {
      timers.current.push(window.setTimeout(() => stamp(r.id), reduce ? 0 : i * 160));
    });
  };

  return (
    <section
      id="dopasowanie"
      className="bg-white text-[#090909] border-b border-[#eeeeee] py-16 md:py-20"
    >
      <div className="rigby-container">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#0e6d3c] mb-2">
            Dopasowanie do ogłoszenia
          </p>
          <h2 className="font-heading text-3xl md:text-[40px] leading-[1.2] text-[#090909]">
            Wymaganie z oferty → dowód z mojego CV
          </h2>
          <p className="mt-3 text-base font-light text-[#525252]">
            Wyłącznie fakty z dotychczasowych współprac. Kliknij wiersz, żeby zobaczyć kontekst i ostemplować wymaganie.
          </p>
        </div>

        <div className="mb-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <div className="flex-1" aria-live="polite">
            <div className="flex items-baseline justify-between mb-2">
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#525252]">
                Bingo z ogłoszenia
              </span>
              <span className="font-mono text-sm tabular-nums text-[#090909]">
                {stamped.length}/{total}
              </span>
            </div>
            <div className="grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${total}, 1fr)` }} aria-hidden="true">
              {REQUIREMENTS_MATCH.map((r) => (
                <span
                  key={r.id}
                  className={`h-2 transition-colors duration-300 ${
                    stamped.includes(r.id) ? (complete ? "bg-[#09b062]" : "bg-[#ffd64c]") : "bg-[#eeeeee]"
                  }`}
                />
              ))}
            </div>
          </div>
          {!complete ? (
            <button type="button" onClick={stampAll} className="btn-rigby-dark shrink-0 self-start sm:self-auto">
              <Stamp className="w-4 h-4" aria-hidden="true" />
              <span>Ostempluj wszystkie</span>
            </button>
          ) : (
            <span className="stamp-in self-start sm:self-auto shrink-0 inline-flex items-center gap-2 border-2 border-[#09b062] text-[#0a8b48] font-mono text-sm uppercase tracking-[0.08em] px-4 py-2">
              <Stamp className="w-4 h-4" aria-hidden="true" />
              Dopasowanie {total}/{total}
            </span>
          )}
        </div>

        {/* Column headers on desktop */}
        <div className="hidden md:grid md:grid-cols-[0.42fr_0.58fr] bg-[#090909] text-white border border-[#090909]">
          <div className="px-6 py-3.5 text-xs font-mono uppercase tracking-wider border-r border-[#1b1b1b]">
            Wymaganie z ogłoszenia
          </div>
          <div className="px-6 py-3.5 text-xs font-mono uppercase tracking-wider">
            Dowód z doświadczenia
          </div>
        </div>

        <div className="border border-[#e2e2e2] md:border-t-0 divide-y divide-[#e2e2e2]">
          {REQUIREMENTS_MATCH.map((row) => {
            const isOpen = expandedId === row.id;
            const isStamped = stamped.includes(row.id);
            return (
              <div
                key={row.id}
                className={isOpen ? "bg-[#f7f7f7]" : "bg-white"}
              >
                <button
                  type="button"
                  onClick={() => {
                    setExpandedId(isOpen ? "" : row.id);
                    stamp(row.id);
                  }}
                  aria-expanded={isOpen}
                  className="w-full text-left grid grid-cols-1 md:grid-cols-[0.42fr_0.58fr] hover:bg-[#f7f7f7] transition-colors"
                >
                  <div className="px-6 py-5 md:border-r border-[#e2e2e2] flex items-center justify-between md:justify-start gap-3">
                    <span className="font-heading text-base md:text-lg text-[#090909]">
                      {row.requirement}
                    </span>
                    <ChevronDown
                      className={`md:hidden w-4 h-4 shrink-0 text-[#525252] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="relative px-6 pb-5 pt-0 md:py-5 flex items-center gap-4">
                    <span className="text-sm md:text-base text-[#090909] font-normal">
                      {row.proof}
                    </span>
                    {isStamped && (
                      <span
                        className="stamp-in ml-auto pointer-events-none shrink-0 border-2 border-[#09b062] text-[#0a8b48] font-mono text-[10px] uppercase tracking-[0.08em] px-1.5 py-0.5 bg-white/80"
                        aria-label="Wymaganie potwierdzone"
                      >
                        Potwierdzone
                      </span>
                    )}
                    <ChevronDown
                      className={`hidden md:block ${isStamped ? "" : "ml-auto"} w-4 h-4 shrink-0 text-[#525252] transition-transform ${
                        isOpen ? "rotate-180 text-[#090909]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 md:pl-[calc(42%+1.5rem)] text-sm font-light text-[#525252] border-t border-[#eeeeee] bg-[#effef5]">
                    <p className="pt-3 text-[#090909]">{row.detail}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
