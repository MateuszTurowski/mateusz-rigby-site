import { BookOpen } from "lucide-react";
import { GUIDE_TAKEAWAYS } from "@/content/site-data";

export default function GuideTakeawaysSection() {
  return (
    <section id="przewodnik" className="bg-[#090909] text-white border-b border-[#1b1b1b]">
      <div className="rigby-container border-x border-[#1b1b1b]">
        <div className="px-6 md:px-10 pt-14 md:pt-20 pb-10 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3bed8f] mb-3 flex items-start gap-2">
            <BookOpen className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
            <span>{GUIDE_TAKEAWAYS.eyebrow}</span>
          </p>
          <h2 className="font-heading text-3xl md:text-[40px] leading-[1.2] text-white">
            {GUIDE_TAKEAWAYS.title}
          </h2>
          <p className="mt-3 text-base font-light text-white/70">{GUIDE_TAKEAWAYS.lead}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#1b1b1b]">
          {GUIDE_TAKEAWAYS.items.map((item, i) => (
            <article
              key={item.title}
              className={`group relative p-6 md:p-8 border-[#1b1b1b] hover:bg-[#161616] transition-colors ${
                i < 2 ? "border-b md:border-b-0 md:border-r" : ""
              }`}
            >
              <span className="absolute left-0 top-0 h-[2px] w-0 bg-[#ffd64c] group-hover:w-full transition-all duration-300" aria-hidden="true" />
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/50">
                  {item.tag}
                </span>
                <span className="font-mono text-xs text-[#ffd64c]">0{i + 1}</span>
              </div>
              <h3 className="font-heading text-xl md:text-2xl text-white mb-3">{item.title}</h3>
              <p className="text-sm font-light text-white/70 leading-relaxed">{item.text}</p>
            </article>
          ))}
        </div>

        <p className="px-6 md:px-10 py-6 border-t border-[#1b1b1b] text-sm font-light text-white/60">
          {GUIDE_TAKEAWAYS.footnote}
        </p>
      </div>
    </section>
  );
}
