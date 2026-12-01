"use client";

import dynamic from "next/dynamic";
import { Component, ReactNode, useEffect, useState } from "react";

const LazyHero3DScene = dynamic(() => import("@/components/Hero3DScene"), {
  ssr: false,
});

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function HeroStaticScene() {
  return (
    <div className="relative w-full border border-[#1b1b1b] bg-[#0d0d0d] p-4 md:p-6">
      <div className="flex items-center justify-between border-b border-[#1b1b1b] pb-3 mb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/65">
          DIAGNOZA SKLEPU · WIZUALIZACJA
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#ffd64c]">
          E-COMMERCE FLOW
        </span>
      </div>

      <svg
        viewBox="0 0 520 340"
        className="w-full h-auto block"
        role="img"
        aria-label="Stylizowana izometryczna scena sklepu: półki produktów, lupa analityczna i krzywa wzrostu"
      >
        <defs>
          <pattern
            id="hero-iso-grid"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="#1b1b1b"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="520" height="340" fill="url(#hero-iso-grid)" />

        <polygon
          points="260,36 396,104 260,172 124,104"
          fill="#161616"
          stroke="#f9a007"
          strokeWidth="1.5"
        />
        <polygon
          points="124,104 260,172 260,188 124,120"
          fill="#0f0f0f"
          stroke="#f9a007"
          strokeWidth="1.2"
        />
        <polygon
          points="260,172 396,104 396,120 260,188"
          fill="#121212"
          stroke="#f9a007"
          strokeWidth="1.2"
        />

        <polygon
          points="204,84 236,68 268,84 236,100"
          fill="#ffd64c"
          stroke="#090909"
          strokeWidth="1"
        />
        <polygon
          points="204,84 236,100 236,128 204,112"
          fill="#f9a007"
          stroke="#090909"
          strokeWidth="1"
        />
        <polygon
          points="236,100 268,84 268,112 236,128"
          fill="#dd7802"
          stroke="#090909"
          strokeWidth="1"
        />

        <polygon
          points="286,96 318,80 350,96 318,112"
          fill="#3bed8f"
          stroke="#090909"
          strokeWidth="1"
        />
        <polygon
          points="286,96 318,112 318,138 286,122"
          fill="#09b062"
          stroke="#090909"
          strokeWidth="1"
        />
        <polygon
          points="318,112 350,96 350,122 318,138"
          fill="#0a8b48"
          stroke="#090909"
          strokeWidth="1"
        />

        <polygon
          points="260,158 396,226 260,294 124,226"
          fill="#161616"
          stroke="#f9a007"
          strokeWidth="1.5"
        />
        <polygon
          points="124,226 260,294 260,310 124,242"
          fill="#0f0f0f"
          stroke="#f9a007"
          strokeWidth="1.2"
        />
        <polygon
          points="260,294 396,226 396,242 260,310"
          fill="#121212"
          stroke="#f9a007"
          strokeWidth="1.2"
        />

        <path
          d="M 154,218 C 204,234 234,194 276,204 C 316,214 338,162 374,152"
          fill="none"
          stroke="#3bed8f"
          strokeWidth="3.5"
        />
        <circle
          cx="276"
          cy="204"
          r="5"
          fill="#ffd64c"
          stroke="#090909"
          strokeWidth="1.5"
        />
        <circle
          cx="374"
          cy="152"
          r="6"
          fill="#3bed8f"
          stroke="#090909"
          strokeWidth="1.5"
        />

        <circle
          cx="358"
          cy="74"
          r="32"
          fill="rgba(255,214,76,0.12)"
          stroke="#ffd64c"
          strokeWidth="2.5"
        />
        <line
          x1="380"
          y1="96"
          x2="412"
          y2="128"
          stroke="#ffd64c"
          strokeWidth="5"
        />
      </svg>

      <div className="mt-4 pt-3 border-t border-[#1b1b1b] flex items-center justify-between text-xs text-white/65">
        <span>01. Diagnoza danych</span>
        <span>02. Zadania w budżecie sprintu</span>
      </div>
    </div>
  );
}

export default function HeroVisualSlot() {
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    // Keep mobile viewports on crisp zero-JS SVG fallback for fast LCP & low TBT
    const isDesktopViewport = window.innerWidth >= 768;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (!isDesktopViewport || isCoarsePointer) return;

    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (nav.connection?.saveData) return;

    let hasWebGL = false;
    try {
      const canvas = document.createElement("canvas");
      hasWebGL = Boolean(
        canvas.getContext("webgl2") || canvas.getContext("webgl")
      );
    } catch {
      hasWebGL = false;
    }
    if (!hasWebGL) return;

    const timer = window.setTimeout(() => setEnable3D(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  if (!enable3D) {
    return <HeroStaticScene />;
  }

  return (
    <SceneErrorBoundary fallback={<HeroStaticScene />}>
      <LazyHero3DScene />
    </SceneErrorBoundary>
  );
}
