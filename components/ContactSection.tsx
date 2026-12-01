"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Mail, Phone, Download, ArrowRight, Check } from "lucide-react";
import { CONTACT_DATA, SITE_CONFIG } from "@/content/site-data";
import { trackSiteEvent } from "@/lib/analytics";
import { EVIDENCE, useQuest } from "@/lib/quest";

function VisitReport() {
  const { found, startedAt } = useQuest();
  const [minutes, setMinutes] = useState<number | null>(null);
  const done = found.length === EVIDENCE.length;

  useEffect(() => {
    if (!startedAt) return;
    const tick = () => setMinutes(Math.max(1, Math.round((Date.now() - startedAt) / 60000)));
    tick();
    const t = window.setInterval(tick, 30000);
    return () => window.clearInterval(t);
  }, [startedAt]);

  return (
    <div className="relative border border-[#1b1b1b] bg-[#161616] p-6 md:p-7">
      <div className="flex items-baseline justify-between gap-4 border-b border-[#1b1b1b] pb-3 mb-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#ffd64c]">
          Raport z wizyty
        </p>
        <p className="font-mono text-[11px] text-white/50 tabular-nums">
          {minutes !== null && found.length > 0 ? `${minutes} min na stronie` : "śledztwo w toku"}
        </p>
      </div>

      <p className="font-heading text-2xl text-white mb-1 tabular-nums">
        Dowody: {found.length}/{EVIDENCE.length}
      </p>
      <p className="text-sm font-light text-white/65 mb-5">
        {done
          ? "Wszystko sprawdzone. Zostało jedno: rozmowa."
          : found.length === 0
            ? "Jeszcze nic nie zebrane. Każdy dowód to minuta albo dwie."
            : "Dobre tempo. Brakujące dowody są jedno kliknięcie dalej."}
      </p>

      <ul className="space-y-2">
        {EVIDENCE.map((e) => {
          const ok = found.includes(e.id);
          return (
            <li key={e.id} className="flex items-center gap-3 text-sm">
              <span
                className={`w-4 h-4 shrink-0 flex items-center justify-center border ${
                  ok ? "bg-[#ffd64c] border-[#ffd64c] text-[#090909]" : "border-white/25"
                }`}
                aria-hidden="true"
              >
                {ok && <Check className="w-3 h-3" strokeWidth={3} />}
              </span>
              {ok ? (
                <span className="text-white/90">{e.label}</span>
              ) : (
                <a href={e.href} className="text-white/65 hover:text-[#ffd64c] underline-offset-4 hover:underline">
                  {e.label} <span className="text-white/55">· {e.hint.toLowerCase()}</span>
                </a>
              )}
              <span className="sr-only">{ok ? "zebrany" : "brak"}</span>
            </li>
          );
        })}
      </ul>

      {done && (
        <div
          className="stamp-in absolute right-5 top-14 md:right-7 md:top-16 border-2 border-[#3bed8f] text-[#3bed8f] font-mono text-xs uppercase tracking-[0.1em] px-3 py-1.5 bg-[#161616]"
          aria-hidden="true"
        >
          Kandydat sprawdzony
        </div>
      )}
    </div>
  );
}

export default function ContactSection() {
  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    SITE_CONFIG.emailSubject
  )}`;

  return (
    <section id="kontakt" className="bg-[#090909] text-white border-b border-[#1b1b1b]">
      <div className="rigby-container border-x border-[#1b1b1b]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left: CTA */}
          <div className="px-6 md:px-10 py-14 md:py-20 border-b lg:border-b-0 lg:border-r border-[#1b1b1b]">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3bed8f] mb-4">
              Kontakt i aplikacja
            </p>
            <h2 className="font-heading text-3xl md:text-[48px] leading-[1.15] uppercase text-white mb-5">
              {CONTACT_DATA.title}
            </h2>
            <p className="text-base md:text-lg font-light text-white/75 max-w-xl mb-8">
              {CONTACT_DATA.text}
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <a href={mailtoHref} onClick={() => trackSiteEvent("email_click")} className="btn-rigby-light">
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{CONTACT_DATA.emailLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                onClick={() => trackSiteEvent("phone_click")}
                className="btn-rigby-dark !border-[#262626]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>
                  {CONTACT_DATA.phoneLabel}: {SITE_CONFIG.phoneDisplay}
                </span>
              </a>
              <a
                href={SITE_CONFIG.cvPath}
                download={SITE_CONFIG.cvDownloadName}
                onClick={() => trackSiteEvent("cv_download", { source: "contact_card" })}
                className="btn-rigby-dark !border-[#262626]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{CONTACT_DATA.cvLabel}</span>
              </a>
            </div>

            <div className="flex items-center gap-4 pt-6 border-t border-[#1b1b1b]">
              <div className="relative w-16 h-16 md:w-20 md:h-20 shrink-0 border border-[#262626] overflow-hidden bg-[#161616]">
                <Image
                  src={SITE_CONFIG.portraitPath}
                  alt="Portret Mateusza Turowskiego"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="text-sm font-light text-white/70">
                <p className="text-white font-normal">
                  {SITE_CONFIG.candidateName} · {SITE_CONFIG.roleTitle}
                </p>
                <p>{CONTACT_DATA.locationNote}</p>
                <p className="font-mono text-xs text-[#3bed8f] mt-1">{SITE_CONFIG.email}</p>
              </div>
            </div>
          </div>

          {/* Right: visit report */}
          <div className="px-6 md:px-10 py-10 md:py-20">
            <VisitReport />
          </div>
        </div>
      </div>
    </section>
  );
}
