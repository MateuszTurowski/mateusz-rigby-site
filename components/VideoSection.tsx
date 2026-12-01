"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { FILM_DATA } from "@/content/site-data";
import { trackSiteEvent } from "@/lib/analytics";
import { collectEvidence } from "@/lib/quest";

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPortraitMobile, setIsPortraitMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(orientation: portrait) and (max-width: 768px)");
    const update = () => setIsPortraitMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const activeSrc = isPortraitMobile ? FILM_DATA.mobileSrc : FILM_DATA.desktopSrc;
  const activePoster = isPortraitMobile
    ? FILM_DATA.mobilePoster
    : FILM_DATA.desktopPoster;

  const handlePlay = () => {
    setHasStarted(true);
    trackSiteEvent("film_play", {
      orientation: isPortraitMobile ? "portrait_mobile" : "landscape_desktop",
    });
    const el = videoRef.current;
    if (el) {
      if (el.currentSrc && !el.currentSrc.endsWith(activeSrc)) {
        el.load();
      }
      el.play().catch(() => {});
    }
  };

  return (
    <section
      id="film"
      className="bg-white text-[#090909] border-b border-[#eeeeee] py-16 md:py-20"
    >
      <div className="rigby-container">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#0e6d3c] mb-2">
            Wideo prezentacja · 75 sekund
          </p>
          <h2 className="font-heading text-3xl md:text-[40px] leading-[1.2] text-[#090909]">
            {FILM_DATA.title}
          </h2>
        </div>

        <div
          className={`border border-[#e2e2e2] bg-[#090909] relative overflow-hidden mx-auto ${
            isPortraitMobile ? "max-w-sm" : "w-full"
          }`}
        >
          <div
            className={`relative w-full ${
              isPortraitMobile ? "aspect-[9/16]" : "aspect-video"
            }`}
          >
            <video
              key={activeSrc}
              ref={videoRef}
              controls={hasStarted}
              preload="none"
              playsInline
              poster={activePoster}
              onPlay={() => {
                if (!hasStarted) {
                  setHasStarted(true);
                  trackSiteEvent("film_play", {
                    orientation: isPortraitMobile
                      ? "portrait_mobile"
                      : "landscape_desktop",
                  });
                }
              }}
              onTimeUpdate={(e) => {
                if (e.currentTarget.currentTime > 8) collectEvidence("film");
              }}
              onEnded={() => collectEvidence("film")}
              className="w-full h-full object-cover block"
            >
              <source
                src={FILM_DATA.mobileSrc}
                type="video/mp4"
                media="(orientation: portrait) and (max-width: 768px)"
              />
              <source src={FILM_DATA.desktopSrc} type="video/mp4" />
              <track
                kind="subtitles"
                src={FILM_DATA.vttSrc}
                srcLang="pl"
                label="Polski"
                default
              />
              Twoja przeglądarka nie obsługuje odtwarzacza wideo.
            </video>

            {!hasStarted && (
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-[#090909]/15 to-transparent flex flex-col items-center justify-end pb-10 md:pb-14 px-6 text-center">
                <button
                  type="button"
                  onClick={handlePlay}
                  aria-label="Odtwórz film (75 sekund)"
                  className="group w-20 h-20 bg-[#ffd64c] hover:bg-white text-[#090909] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Play
                    className="w-8 h-8 fill-current ml-1"
                    aria-hidden="true"
                  />
                </button>
                <span className="mt-3 bg-[#090909] border border-[#1b1b1b] text-white font-mono text-[11px] uppercase tracking-[0.08em] px-3 py-1.5">
                  ODTWÓRZ FILM (75 S) · NAPISY PL
                </span>
              </div>
            )}
          </div>
        </div>

        <p className="mt-4 text-sm font-light text-[#525252]">
          {FILM_DATA.footnote}
        </p>
      </div>
    </section>
  );
}
