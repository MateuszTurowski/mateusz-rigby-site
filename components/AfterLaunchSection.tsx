"use client";

import { useState } from "react";
import { Check, MessageCircle, Phone } from "lucide-react";
import { AFTER_LAUNCH } from "@/content/site-data";

export default function AfterLaunchSection() {
  const [decision, setDecision] = useState<"accept" | "talk" | null>(null);
  const r = AFTER_LAUNCH.report;

  return (
    <section id="po-wdrozeniu" className="bg-white text-[#090909] border-b border-[#eeeeee] py-16 md:py-20">
      <div className="rigby-container">
        <div className="mb-10 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#0e6d3c] mb-2">
            {AFTER_LAUNCH.eyebrow}
          </p>
          <h2 className="font-heading text-3xl md:text-[40px] leading-[1.2] text-[#090909]">
            {AFTER_LAUNCH.title}
          </h2>
          <p className="mt-3 text-base font-light text-[#525252]">{AFTER_LAUNCH.lead}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] border border-[#e2e2e2]">
          {/* Rhythm */}
          <div className="border-b lg:border-b-0 lg:border-r border-[#e2e2e2]">
            <ol>
              {AFTER_LAUNCH.rhythm.map((row, i) => (
                <li
                  key={row.when}
                  className="group grid grid-cols-1 sm:grid-cols-[170px_1fr] border-b border-[#eeeeee] last:border-b-0 hover:bg-[#f7f7f7] transition-colors"
                >
                  <div className="px-5 md:px-6 pt-5 sm:py-5 flex items-start gap-3">
                    <span
                      className={`mt-1.5 w-2 h-2 shrink-0 ${i < 3 ? "bg-[#09b062]" : "bg-[#ffd64c]"} group-hover:scale-150 transition-transform`}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs uppercase tracking-[0.06em] text-[#525252]">{row.when}</span>
                  </div>
                  <div className="px-5 md:px-6 pb-5 pt-2 sm:py-5">
                    <p className="font-heading text-base md:text-lg text-[#090909]">{row.what}</p>
                    <p className="text-sm font-light text-[#525252] mt-1">{row.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="bg-[#090909] text-white px-5 md:px-6 py-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#ffd64c] mb-3">
                {AFTER_LAUNCH.signals.title}
              </p>
              <ul className="flex flex-wrap gap-2 mb-3">
                {AFTER_LAUNCH.signals.items.map((s) => (
                  <li key={s} className="border border-[#262626] px-2.5 py-1 text-xs text-white/85">
                    {s}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-white flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#3bed8f]" aria-hidden="true" />
                {AFTER_LAUNCH.signals.action}
              </p>
            </div>
          </div>

          {/* Client report mock */}
          <div className="bg-[#f7f7f7] p-5 md:p-8 flex">
            <div className="bg-white border border-[#e2e2e2] w-full flex flex-col">
              <div className="flex items-center justify-between px-5 py-3 border-b border-[#eeeeee]">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#525252]">{r.label}</span>
                <span className="font-heading text-sm">{r.store}</span>
              </div>
              <div className="px-5 py-4 space-y-4 flex-1">
                {r.blocks.map((b, i) => (
                  <div key={b.title}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#0e6d3c] mb-1.5">
                      {i + 1}. {b.title}
                    </p>
                    <ul className="space-y-1">
                      {b.items.map((it) => (
                        <li key={it} className="text-sm text-[#090909] flex gap-2">
                          <span className="text-[#09b062]" aria-hidden="true">
                            {i === 1 ? "↑" : "·"}
                          </span>
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#eeeeee] px-5 py-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#525252] mb-2.5">
                  4. {r.decision}
                </p>
                <div className="flex flex-wrap gap-2" role="group" aria-label={r.decision}>
                  <button
                    type="button"
                    aria-pressed={decision === "accept"}
                    onClick={() => setDecision("accept")}
                    className={`btn-rigby-dark !py-2.5 ${decision === "accept" ? "!bg-[#09b062] !border-[#09b062]" : ""}`}
                  >
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>{r.accept}</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={decision === "talk"}
                    onClick={() => setDecision("talk")}
                    className={`border px-4 py-2.5 text-sm inline-flex items-center gap-2 transition-colors ${
                      decision === "talk" ? "bg-[#ffd64c] border-[#f9a007]" : "border-[#e2e2e2] hover:bg-[#ffd64c]"
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{r.talk}</span>
                  </button>
                </div>
                <p className="mt-3 min-h-[40px] text-sm text-[#090909]" aria-live="polite">
                  {decision && (
                    <span key={decision} className="bubble-in inline-block bg-[#fffbeb] border border-[#ffd64c] px-3 py-1.5">
                      {decision === "accept" ? r.acceptReply : r.talkReply}
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-4 text-sm font-light text-[#525252]">{r.note}</p>
      </div>
    </section>
  );
}
