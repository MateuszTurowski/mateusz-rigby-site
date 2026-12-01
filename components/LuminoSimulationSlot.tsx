"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const LuminoSimulation = dynamic(
  () => import("@/components/LuminoSimulation"),
  {
    ssr: false,
    loading: () => (
      <div className="border border-[#e2e2e2] bg-white p-8">
        <span className="inline-block bg-[#ffd64c] border border-[#f9a007] px-2.5 py-1 text-xs font-mono mb-3">
          Fikcyjny sklep · dane przykładowe
        </span>
        <h2 className="font-heading text-3xl text-[#090909]">
          Symulacja „Sklep Lumino”
        </h2>
        <p className="mt-2 text-sm text-[#525252]">
          Ładowanie interaktywnej symulacji…
        </p>
      </div>
    ),
  }
);

export default function LuminoSimulationSlot() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash === "#symulacja") {
      const timer = window.setTimeout(() => setShouldLoad(true), 0);
      return () => window.clearTimeout(timer);
    }
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setShouldLoad(true), 1500);
      return () => window.clearTimeout(timer);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (shouldLoad) {
    return <LuminoSimulation />;
  }

  return (
    <section
      id="symulacja"
      ref={hostRef}
      className="bg-[#f7f7f7] text-[#090909] border-b border-[#e2e2e2] py-16 md:py-20"
    >
      <div className="rigby-container">
        <div className="border border-[#e2e2e2] bg-white p-8 md:p-10">
          <span className="inline-block bg-[#ffd64c] border border-[#f9a007] px-2.5 py-1 text-xs font-mono mb-3">
            Fikcyjny sklep · dane przykładowe
          </span>
          <h2 className="font-heading text-3xl md:text-[40px] text-[#090909] mb-2">
            Symulacja „Sklep Lumino”
          </h2>
          <p className="text-sm text-[#525252] mb-6">
            Miniatura ćwiczenia case&apos;owego: znajdź przyczynę spadku zysku i ułóż sprint w budżecie 10 punktów.
          </p>
          <button
            type="button"
            onClick={() => setShouldLoad(true)}
            className="btn-rigby-dark"
          >
            Załaduj symulację
          </button>
        </div>
      </div>
    </section>
  );
}
