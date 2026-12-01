import { ArrowRight, Play } from "lucide-react";
import { HERO_DATA } from "@/content/site-data";
import StoreXRaySlot from "@/components/hero/StoreXRaySlot";
import CountUp from "@/components/hero/CountUp";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="bg-[#090909] text-white border-b border-[#1b1b1b]"
    >
      <div className="rigby-container border-x border-[#1b1b1b]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-center px-6 md:px-10 py-14 md:py-20 lg:py-24">
          <div>
            <p className="text-sm font-light text-white/65 mb-5">
              {HERO_DATA.eyebrow}
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[48px] leading-[1.18] uppercase text-white mb-6">
              {HERO_DATA.title}
            </h1>
            <p className="text-base md:text-[17px] leading-[1.6] font-light text-white/80 max-w-xl mb-9">
              {HERO_DATA.lead}
            </p>
            <div className="flex flex-wrap items-center gap-5 md:gap-7">
              <a href="#symulacja" className="btn-rigby-light">
                <span>{HERO_DATA.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#film"
                className="inline-flex items-center gap-2.5 text-sm font-light text-white border-b border-white/40 hover:border-[#ffd64c] hover:text-[#ffd64c] pb-1.5 transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>{HERO_DATA.secondaryCta}</span>
              </a>
            </div>
          </div>

          <div className="w-full">
            <StoreXRaySlot />
          </div>
        </div>

        {/* CV Facts Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#1b1b1b]">
          {HERO_DATA.facts.map((fact, idx) => (
            <div
              key={fact.value}
              className={`px-6 md:px-7 py-5 md:py-6 border-[#1b1b1b] ${
                idx < HERO_DATA.facts.length - 1 ? "border-b lg:border-b-0 lg:border-r" : ""
              } ${idx === 0 || idx === 2 ? "sm:border-r" : ""}`}
            >
              <div className="font-heading text-lg md:text-xl text-[#3bed8f] mb-1">
                <CountUp text={fact.value} />
              </div>
              <div className="text-xs md:text-[13px] font-light text-white/60">
                {fact.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
