import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#090909] text-white flex items-center">
      <div className="rigby-container border-x border-[#1b1b1b] py-24 px-6 md:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#f9a007] mb-4">
          Błąd 404 · wyszukiwarka
        </p>
        <h1 className="font-heading text-4xl md:text-[64px] leading-[1.1] uppercase mb-5">
          0 wyników.
        </h1>
        <p className="text-lg font-light text-white/70 max-w-xl mb-8">
          Tu też przydałyby się synonimy i filtry. Ten adres nie istnieje, ale strona główna działa.
        </p>
        <Link href="/" className="btn-rigby-light">
          <span>Wróć do strony głównej →</span>
        </Link>
      </div>
    </main>
  );
}
