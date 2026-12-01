import { SITE_CONFIG } from "@/content/site-data";

export default function SiteFooter() {
  return (
    <footer className="bg-[#090909] text-white/75 py-10 pb-24 lg:pb-10 border-t border-[#1b1b1b]">
      <div className="rigby-container flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs md:text-sm font-light">
        <p>
          Strona przygotowana przez Mateusza Turowskiego wyłącznie na potrzeby rekrutacji w Rigby. Sklep „Lumino” i dane w symulacji są fikcyjne.
        </p>
        <div className="font-mono text-xs text-white/50 shrink-0">
          {SITE_CONFIG.candidateName} · {SITE_CONFIG.year}
        </div>
      </div>
    </footer>
  );
}
