"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Search } from "lucide-react";
import { EVIDENCE, useQuest } from "@/lib/quest";

/** Licznik dowodów w nagłówku + rozwijana lista. */
export default function QuestHud({ compact = false }: { compact?: boolean }) {
  const { found } = useQuest();
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(false);
  const prev = useRef(found.length);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (found.length > prev.current) {
      setPulse(true);
      const t = window.setTimeout(() => setPulse(false), 900);
      prev.current = found.length;
      return () => window.clearTimeout(t);
    }
    prev.current = found.length;
  }, [found.length]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const done = found.length === EVIDENCE.length;

  return (
    <div ref={wrap} className={`${compact ? "" : "relative"} h-16 flex`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="quest-panel"
        aria-label={`Dowody ${found.length}/${EVIDENCE.length}, pokaż listę`}
        className={`h-16 flex items-center gap-2.5 border-l border-[#1b1b1b] text-white hover:bg-[#161616] transition-colors ${
          compact ? "px-4" : "px-4 xl:px-5"
        }`}
      >
        <Search className="w-4 h-4 text-[#ffd64c]" aria-hidden="true" />
        <span className={`${compact ? "hidden sm:inline" : "hidden xl:inline"} font-mono text-[11px] uppercase tracking-[0.08em] text-white/70`}>
          Dowody
        </span>
        <span className={`${compact ? "hidden" : "hidden xl:flex"} gap-[3px]`} aria-hidden="true">
          {EVIDENCE.map((e) => (
            <span
              key={e.id}
              className={`block w-[7px] h-[7px] border transition-colors duration-300 ${
                found.includes(e.id)
                  ? "bg-[#ffd64c] border-[#ffd64c]"
                  : "bg-transparent border-white/30"
              }`}
            />
          ))}
        </span>
        <span
          className={`font-mono text-xs tabular-nums ${done ? "text-[#3bed8f]" : "text-white"} ${
            pulse ? "quest-pulse" : ""
          }`}
        >
          {found.length}/{EVIDENCE.length}
        </span>
      </button>

      {open && (
        <div
          id="quest-panel"
          className={`absolute top-16 bg-[#090909] border border-[#1b1b1b] text-white z-50 ${
            compact ? "left-0 right-0" : "right-0 w-[360px]"
          }`}
        >
          <div className="px-5 py-4 border-b border-[#1b1b1b]">
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#ffd64c] mb-1">
              Śledztwo · kandydat Mateusz Turowski
            </p>
            <p className="text-sm font-light text-white/75">
              {done
                ? "Komplet. Raport z wizyty czeka na dole strony."
                : "Zbierz 6 dowodów, że nadaję się na tę rolę. Na końcu czeka raport."}
            </p>
          </div>
          <ul>
            {EVIDENCE.map((e) => {
              const ok = found.includes(e.id);
              return (
                <li key={e.id} className="border-b border-[#1b1b1b] last:border-b-0">
                  <a
                    href={e.href}
                    onClick={() => setOpen(false)}
                    className="flex items-start gap-3 px-5 py-3 hover:bg-[#161616]"
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 shrink-0 flex items-center justify-center border ${
                        ok ? "bg-[#ffd64c] border-[#ffd64c] text-[#090909]" : "border-white/30"
                      }`}
                      aria-hidden="true"
                    >
                      {ok && <Check className="w-3 h-3" strokeWidth={3} />}
                    </span>
                    <span className="flex flex-col">
                      <span className={`text-sm ${ok ? "text-white" : "text-white/80"}`}>{e.label}</span>
                      {!ok && <span className="text-xs font-light text-white/55">{e.hint}</span>}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          {done && (
            <a
              href="#kontakt"
              onClick={() => setOpen(false)}
              className="btn-rigby-light w-full"
            >
              <span>Zobacz raport z wizyty →</span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}
