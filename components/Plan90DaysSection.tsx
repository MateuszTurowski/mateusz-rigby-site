"use client";

import { useState } from "react";
import { collectEvidence } from "@/lib/quest";
import { Check } from "lucide-react";
import { PLAN_90_DAYS } from "@/content/site-data";

export default function Plan90DaysSection() {
  const [activeId, setActiveIdRaw] = useState<"30" | "60" | "90">("30");
  const [seen, setSeen] = useState<string[]>(["30"]);
  const setActiveId = (id: "30" | "60" | "90") => {
    setActiveIdRaw(id);
    setSeen((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      if (next.length === 3) collectEvidence("plan");
      return next;
    });
  };
  const activePhase =
    PLAN_90_DAYS.find((p) => p.id === activeId) ?? PLAN_90_DAYS[0];

  return (
    <section
      id="plan-90-dni"
      className="bg-[#f7f7f7] text-[#090909] border-b border-[#e2e2e2] py-16 md:py-20"
    >
      <div className="rigby-container">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#0e6d3c] mb-2">
            Wdrożenie w roli
          </p>
          <h2 className="font-heading text-3xl md:text-[40px] leading-[1.2] text-[#090909]">
            Plan na pierwsze 30 / 60 / 90 dni
          </h2>
          <p className="mt-3 text-base font-light text-[#525252]">
            Bez zakładania z góry, jak dziś działają procesy w Rigby. Najpierw poznaję zespół i sklepy klientów, potem porządkuję rytm pracy i dowożę pierwsze efekty.
          </p>
        </div>

        {/* Timeline selector */}
        <div
          role="tablist"
          aria-label="Etapy planu 90 dni"
          className="grid grid-cols-1 sm:grid-cols-3 border border-[#e2e2e2] border-b-0 bg-white"
        >
          {PLAN_90_DAYS.map((phase, idx) => {
            const selected = phase.id === activeId;
            return (
              <button
                key={phase.id}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`plan-panel-${phase.id}`}
                id={`plan-tab-${phase.id}`}
                onClick={() => setActiveId(phase.id)}
                className={`text-left px-6 py-5 border-[#e2e2e2] transition-colors ${
                  idx < 2 ? "border-b sm:border-b-0 sm:border-r" : ""
                } ${
                  selected
                    ? "bg-[#090909] text-white"
                    : "bg-white text-[#090909] hover:bg-[#f7f7f7]"
                }`}
              >
                <div
                  className={`font-mono text-xs uppercase mb-1 ${
                    selected ? "text-[#3bed8f]" : "text-[#525252]"
                  }`}
                >
                  {phase.range}
                </div>
                <div className="font-heading text-xl flex items-center justify-between gap-3">
                  <span>{phase.label}: {phase.subtitle.toLowerCase()}</span>
                  {seen.includes(phase.id) && !selected && (
                    <Check className="w-4 h-4 text-[#09b062] shrink-0" aria-label="Etap obejrzany" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active phase panel */}
        <div
          role="tabpanel"
          id={`plan-panel-${activePhase.id}`}
          aria-labelledby={`plan-tab-${activePhase.id}`}
          className="bg-white border border-[#e2e2e2] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-[0.38fr_0.62fr] gap-8 items-start"
        >
          <div className="border-b lg:border-b-0 lg:border-r border-[#eeeeee] pb-6 lg:pb-0 lg:pr-8">
            <span className="inline-block bg-[#ffd64c] border border-[#f9a007] text-[#090909] font-mono text-xs px-2.5 py-1 mb-4">
              ETAP {activePhase.id} DNI
            </span>
            <h3 className="font-heading text-2xl md:text-3xl text-[#090909] mb-3">
              {activePhase.subtitle}
            </h3>
            <p className="text-sm font-light text-[#525252]">
              {activePhase.id === "30" &&
                "Zrozumienie kontekstu każdego klienta, marżowości oraz aktualnych wąskich gardeł razem z Tech Leadem."}
              {activePhase.id === "60" &&
                "Ujednolicenie backlogu zadań, pierwsze mierzalne wdrożenia i testy A/B w ramach ustalonych budżetów."}
              {activePhase.id === "90" &&
                "Weryfikacja wyników po wdrożeniach, powtarzalny playbook i kwartalne roadmapy rozwoju sklepów."}
            </p>
          </div>

          <ul className="space-y-4" key={activePhase.id}>
            {activePhase.items.map((item, i) => (
              <li
                key={item}
                style={{ animationDelay: `${i * 70}ms` }}
                className="bubble-in flex items-start gap-3.5 p-4 bg-[#f7f7f7] border border-[#eeeeee]"
              >
                <span className="w-6 h-6 bg-[#09b062] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-sm md:text-base text-[#090909]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-sm font-light text-[#525252]" aria-live="polite">
          {seen.length < 3
            ? `Otwórz wszystkie etapy (${seen.length}/3), żeby zobaczyć cały plan.`
            : "Cały plan obejrzany. Na rozmowie chętnie porównam go z tym, jak dziś pracuje Rigby."}
        </p>
      </div>
    </section>
  );
}
