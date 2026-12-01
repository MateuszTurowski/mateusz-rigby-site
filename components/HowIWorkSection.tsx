"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { HOW_I_WORK_STEPS } from "@/content/site-data";

export default function HowIWorkSection() {
  const [openStep, setOpenStep] = useState<string>("01");

  return (
    <section
      id="jak-pracuje"
      className="bg-white text-[#090909] border-b border-[#eeeeee] py-16 md:py-20"
    >
      <div className="rigby-container">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#0e6d3c] mb-2">
            Proces współpracy
          </p>
          <h2 className="font-heading text-3xl md:text-[40px] leading-[1.2] text-[#090909]">
            Jak pracuję ze sklepami klientów
          </h2>
          <p className="mt-3 text-base font-light text-[#525252]">
            Stały cykl od wykrycia problemu w danych po weryfikację wdrożenia i plan na kolejny kwartał. Kliknij dowolny krok, aby rozwinąć szczegóły.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 border border-[#e2e2e2]">
          {HOW_I_WORK_STEPS.map((step, index) => {
            const isOpen = openStep === step.number;
            return (
              <div
                key={step.number}
                className={`flex flex-col border-[#e2e2e2] ${
                  index < HOW_I_WORK_STEPS.length - 1
                    ? "border-b lg:border-b-0 lg:border-r"
                    : ""
                } ${isOpen ? "bg-[#f7f7f7]" : "bg-white"}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenStep(isOpen ? "" : step.number)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-6 md:p-7 flex flex-col justify-between gap-4 hover:bg-[#f7f7f7] transition-colors flex-1"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`font-mono text-xs px-2 py-1 border ${
                          isOpen
                            ? "bg-[#090909] text-[#3bed8f] border-[#090909]"
                            : "bg-white text-[#525252] border-[#e2e2e2]"
                        }`}
                      >
                        KROK {step.number}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#525252] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#090909]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-heading text-lg text-[#090909] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm font-light text-[#525252] leading-relaxed">
                      {step.shortDesc}
                    </p>
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 md:px-7 pb-6 pt-2 border-t border-[#e2e2e2] bg-[#effef5]">
                    <ul className="space-y-2 text-xs md:text-[13px] text-[#090909]">
                      {step.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <span className="text-[#0e6d3c] font-bold mt-0.5">
                            •
                          </span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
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
