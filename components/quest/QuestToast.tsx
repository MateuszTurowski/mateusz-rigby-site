"use client";

import { useEffect, useState } from "react";
import { EVIDENCE, useQuest } from "@/lib/quest";

/** Krótki komunikat po zdobyciu dowodu. Prawy dolny róg na desktopie, nad paskiem CTA na mobile. */
export default function QuestToast() {
  const { found, last, seq } = useQuest();
  const [dismissedSeq, setDismissedSeq] = useState(0);
  const ev = last ? EVIDENCE.find((e) => e.id === last) : undefined;
  const shown = ev && seq !== dismissedSeq ? { key: seq, label: ev.label, n: found.length } : null;

  useEffect(() => {
    if (!seq) return;
    const t = window.setTimeout(() => setDismissedSeq(seq), found.length === EVIDENCE.length ? 6000 : 3600);
    return () => window.clearTimeout(t);
  }, [seq, found.length]);

  const done = shown?.n === EVIDENCE.length;

  return (
    <div
      aria-live="polite"
      className="fixed z-[60] right-4 bottom-[76px] lg:bottom-6 lg:right-6 pointer-events-none"
    >
      {shown && (
        <div
          key={shown.key}
          className="quest-toast pointer-events-auto w-[min(88vw,340px)] bg-[#090909] text-white border border-[#1b1b1b]"
        >
          <div className="flex items-stretch">
            <div className={`w-1.5 ${done ? "bg-[#3bed8f]" : "bg-[#ffd64c]"}`} aria-hidden="true" />
            <div className="px-4 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#ffd64c]">
                {done ? "Komplet dowodów" : `Dowód ${shown.n}/${EVIDENCE.length}`}
              </p>
              <p className="text-sm text-white mt-0.5">{shown.label}</p>
              {done && (
                <a href="#kontakt" className="mt-2 inline-block text-xs text-[#3bed8f] underline underline-offset-4">
                  Raport z wizyty czeka na dole strony →
                </a>
              )}
            </div>
          </div>
          <div className="quest-toast-bar h-[2px] bg-[#ffd64c]" style={{ animationDuration: done ? "6s" : "3.6s" }} aria-hidden="true" />
        </div>
      )}
    </div>
  );
}
