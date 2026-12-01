"use client";

import Image from "next/image";
import { Mail, Phone, Download, ArrowRight } from "lucide-react";
import { CONTACT_DATA, SITE_CONFIG } from "@/content/site-data";
import { trackSiteEvent } from "@/lib/analytics";

export default function ContactSection() {
  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    SITE_CONFIG.emailSubject
  )}`;

  return (
    <section
      id="kontakt"
      className="bg-[#09b062] text-[#090909] border-b border-[#0a8b48] py-16 md:py-20"
    >
      <div className="rigby-container">
        <div className="bg-[#2b2d6e] text-white border border-[#1f2154] p-7 md:p-12 grid grid-cols-1 lg:grid-cols-[0.34fr_0.66fr] gap-8 md:gap-12 items-center">
          {/* Portrait */}
          <div className="flex flex-col items-start lg:items-center">
            <div className="relative w-44 h-44 md:w-56 md:h-56 border-2 border-[#8fdcbb] overflow-hidden bg-[#1e2054]">
              <Image
                src={SITE_CONFIG.portraitPath}
                alt="Portret Mateusza Turowskiego"
                fill
                sizes="(max-width: 768px) 176px, 224px"
                className="object-cover"
              />
            </div>
            <div className="mt-4 bg-[#00744a] text-white border border-[#8fdcbb]/50 font-mono text-xs px-3 py-1.5">
              {SITE_CONFIG.candidateName} · {SITE_CONFIG.roleTitle}
            </div>
          </div>

          {/* CTA Content */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#8fdcbb] mb-3">
              Kontakt i aplikacja
            </p>
            <h2 className="font-heading text-3xl md:text-[40px] leading-[1.2] text-white mb-4">
              {CONTACT_DATA.title}
            </h2>
            <p className="text-base md:text-lg font-light text-white/90 max-w-2xl mb-6">
              {CONTACT_DATA.text}
            </p>

            <div className="flex flex-wrap gap-3.5 mb-7">
              <a
                href={mailtoHref}
                onClick={() => trackSiteEvent("email_click")}
                className="bg-[#8fdcbb] hover:bg-[#ffd64c] text-[#090909] px-5 py-3.5 text-sm font-medium inline-flex items-center gap-2.5 transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{CONTACT_DATA.emailLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.phoneHref}
                onClick={() => trackSiteEvent("phone_click")}
                className="bg-white hover:bg-[#ffd64c] text-[#090909] px-5 py-3.5 text-sm font-medium inline-flex items-center gap-2.5 transition-colors"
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
                className="bg-[#00744a] hover:bg-[#09b062] text-white border border-[#8fdcbb]/40 px-5 py-3.5 text-sm font-normal inline-flex items-center gap-2.5 transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{CONTACT_DATA.cvLabel}</span>
              </a>
            </div>

            <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs md:text-sm text-white/75 font-light">
              <span>{CONTACT_DATA.locationNote}</span>
              <span className="font-mono text-[#8fdcbb]">{SITE_CONFIG.email}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
