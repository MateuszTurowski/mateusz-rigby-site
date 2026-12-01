"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowRight, Download } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/content/site-data";
import { trackSiteEvent } from "@/lib/analytics";
import QuestHud from "@/components/quest/QuestHud";
import QuestToast from "@/components/quest/QuestToast";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="bg-[#014223] text-[#3bed8f] text-xs py-1.5 px-4 text-center border-b border-[#0a8b48]">
        {SITE_CONFIG.preparedForNotice} · Rekrutacja: E-commerce Product Lead
      </div>

      <header
        className={`sticky top-0 z-50 border-b border-[#1b1b1b] transition-all duration-200 ${
          scrolled
            ? "bg-[#090909]/90 backdrop-blur-md shadow-[0_8px_24px_rgba(9,9,9,0.35)]"
            : "bg-[#090909]"
        }`}
      >
        <div className="rigby-container flex items-center justify-between h-16 border-x border-[#1b1b1b] pl-5 md:pl-6">
          <a
            href="#top"
            className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2.5 text-white no-underline whitespace-nowrap"
          >
            <span className="font-heading text-base md:text-[17px] font-medium tracking-tight text-white">
              {SITE_CONFIG.candidateName}
            </span>
            <span className="text-[11px] md:text-xs font-light text-white/60 lg:hidden xl:inline">
              dla zespołu Rigby
            </span>
          </a>

          <nav
            aria-label="Nawigacja główna"
            className="hidden lg:flex items-center gap-5 xl:gap-6 ml-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-sm font-light text-white/90 hover:text-white py-5 border-b border-transparent hover:border-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="flex ml-2">
            <QuestHud />
            <a
              href={SITE_CONFIG.cvPath}
              download={SITE_CONFIG.cvDownloadName}
              onClick={() => trackSiteEvent("cv_download", { source: "header" })}
              className="btn-rigby-light h-16 px-5 xl:px-7 font-normal whitespace-nowrap"
            >
              <span>Pobierz CV (PDF)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            </div>
          </nav>

          <div className="lg:hidden flex">
          <QuestHud compact />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Zamknij menu" : "Otwórz menu"}
            className="lg:hidden h-16 px-5 border-l border-[#1b1b1b] text-white flex items-center justify-center hover:bg-[#161616]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Nawigacja mobilna"
            className="lg:hidden bg-[#090909] border-t border-[#1b1b1b]"
          >
            <div className="rigby-container border-x border-[#1b1b1b] flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-5 py-4 text-sm font-light text-white border-b border-[#1b1b1b] hover:bg-[#161616]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={SITE_CONFIG.cvPath}
                download={SITE_CONFIG.cvDownloadName}
                onClick={() => {
                  trackSiteEvent("cv_download", { source: "mobile_menu" });
                  setMobileOpen(false);
                }}
                className="px-5 py-4 bg-white text-[#090909] text-sm font-medium flex items-center justify-between"
              >
                <span>Pobierz CV (PDF)</span>
                <Download className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        )}
      </header>

      <QuestToast />

      {/* Sticky bottom mobile CTA */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#090909]/95 backdrop-blur-md border-t border-[#1b1b1b] px-4 py-2.5 flex items-center justify-between gap-3">
        <a
          href="#symulacja"
          className="flex-1 text-center py-2.5 px-3 border border-[#262626] text-white text-xs font-normal hover:bg-[#161616]"
        >
          Symulacja (2 min)
        </a>
        <a
          href="#kontakt"
          className="flex-1 text-center py-2.5 px-3 bg-[#ffd64c] text-[#090909] text-xs font-medium inline-flex items-center justify-center gap-1.5"
        >
          <span>Porozmawiajmy</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
