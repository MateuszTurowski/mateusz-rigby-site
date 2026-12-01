"use client";

import { useEffect, useRef, useState } from "react";
import { createStoreXRay } from "./store-xray";
import { collectEvidence } from "@/lib/quest";

/**
 * Hero visual "Store X-Ray": a diagnostic lens reveals the data layer of the fictional store Lumino.
 * Canvas 2D, zero dependencies, pauses off-screen. Replaces the React Three Fiber scene.
 */
export default function StoreXRay() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [found, setFound] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const destroy = createStoreXRay(ref.current, {
      colors: {
        bg: getCss("--rigby-bg-dark", "#090909"),
        card: getCss("--rigby-bg-dark-elevated", "#161616"),
        cardLine: getCss("--rigby-border-dark", "#1b1b1b"),
        text: getCss("--rigby-text-inverse", "#ffffff"),
        accent: getCss("--rigby-bg-brand-yellow", "#ffd64c"),
        good: getCss("--rigby-positive-on-dark", "#3bed8f"),
        bad: getCss("--rigby-negative-on-dark", "#ef5b5b"),
        warn: getCss("--rigby-warning-on-dark", "#f9a007"),
      },
      onDiscover: (count: number) => {
        setFound(count);
        if (count >= 3) collectEvidence("xray");
      },
    });
    return destroy;
  }, []);

  return (
    <div className="w-full">
      <div className="relative aspect-[4/5] min-[481px]:aspect-[5/4] border border-[#1b1b1b] bg-[#090909] overflow-hidden">
        <canvas
          ref={ref}
          className="w-full h-full block font-sans cursor-none touch-pan-y"
          role="img"
          aria-label="Interaktywna wizualizacja: soczewka odsłania dane fikcyjnego sklepu Lumino, takie jak promocje zjadające marżę i produkty niewidoczne w wyszukiwarce"
        />
      </div>
      <div
        className="mt-3 min-h-[44px] flex items-center text-[13px]"
        aria-live="polite"
      >
        {found >= 3 ? (
          <a href="#symulacja" className="btn-rigby-light">
            <span>Znalazłeś 3 przyczyny. Zagraj w symulację →</span>
          </a>
        ) : (
          <span className="text-white/65">
            Znajdź 3 przyczyny pod powierzchnią sklepu ({found}/3)
          </span>
        )}
      </div>
    </div>
  );
}

function getCss(name: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  return v || fallback;
}
