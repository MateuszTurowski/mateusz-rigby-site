export interface RequirementRow {
  id: string;
  requirement: string;
  proof: string;
  detail: string;
}

export interface WorkStep {
  number: string;
  title: string;
  shortDesc: string;
  details: string[];
}

export interface PlanPhase {
  id: "30" | "60" | "90";
  label: string;
  range: string;
  subtitle: string;
  items: string[];
}

export interface ToolGroup {
  category: string;
  items: string[];
}

export interface LuminoTask {
  id: "search" | "margin" | "allegro" | "redesign" | "ar";
  title: string;
  purpose: string;
  metric: string;
  cost: number;
  clientLabel: string;
  mateuszColumn: "teraz" | "nie_teraz";
  mateuszReason: string;
}

export const SITE_CONFIG = {
  candidateName: "Mateusz Turowski",
  roleTitle: "E-commerce Product Lead",
  preparedForNotice: "Przygotowane przez Mateusza Turowskiego dla zespołu Rigby",
  email: "mateuszturowski@icloud.com",
  emailSubject: "Rigby: E-commerce Product Lead",
  phoneDisplay: "+48 725 307 666",
  phoneHref: "tel:+48725307666",
  cvPath: "/cv/Mateusz_Turowski_CV_E-commerce_Product_Lead.pdf",
  cvDownloadName: "Mateusz_Turowski_CV_E-commerce_Product_Lead.pdf",
  portraitPath: "/media/mateusz-portrait.jpg",
  year: 2026,
};

export const NAV_LINKS = [
  { label: "Film", href: "#film" },
  { label: "Symulacja", href: "#symulacja" },
  { label: "Plan 90 dni", href: "#plan-90-dni" },
  { label: "Dopasowanie", href: "#dopasowanie" },
  { label: "Kontakt", href: "#kontakt" },
];

export const HERO_DATA = {
  eyebrow: "E-commerce Product Lead · kandydatura dla Rigby",
  title: "Od „coś się zmieniło” do decyzji, którą klient rozumie.",
  lead: "Od lat rozwijam sklepy internetowe na rynkach Polski, UE, Wielkiej Brytanii i USA. Diagnozuję, co blokuje sprzedaż, zamieniam wnioski w priorytety wdrożeniowe dla zespołu developerów i sprawdzam w danych, czy przyniosły efekt, tak żeby klient widział zwrot i chciał rozwijać sklep dalej.",
  primaryCta: "Zagraj w symulację (2 min)",
  secondaryCta: "Obejrzyj film (75 s)",
  facts: [
    { value: "29 krajów", note: "sklepy i kampanie międzynarodowe" },
    { value: "kilka mln zł budżetu rocznie", note: "alokacja pod ROI i rentowność" },
    { value: "3 platformy e-commerce", note: "Shopify, Shoper, WooCommerce" },
    { value: "5 kanałów reklamowych", note: "Google, Meta, LinkedIn, TikTok, AI" },
  ],
};

export const FILM_DATA = {
  title: "Jak pracowałbym z Waszymi klientami, w 75 sekund",
  footnote: "Sklep, klienci i historia w filmie są fikcyjne. Sposób pracy jest prawdziwy.",
  desktopSrc: "/media/film-16x9.mp4",
  mobileSrc: "/media/film-9x16.mp4",
  desktopPoster: "/media/poster-16x9.jpg",
  mobilePoster: "/media/poster-9x16.jpg",
  vttSrc: "/media/film-pl.vtt",
};

export const LUMINO_TASKS: LuminoTask[] = [
  {
    id: "search",
    title: "Synonimy i filtry w wyszukiwarce",
    purpose: "klient znajduje to, czego szuka",
    metric: "test A/B: konwersja z wyszukiwarki",
    cost: 3,
    clientLabel: "Klienci znajdą to, czego szukają",
    mateuszColumn: "teraz",
    mateuszReason:
      "Frazy z zerowymi wynikami przy produktach obecnych w ofercie to bezpośrednia strata popytu, który już jest w sklepie.",
  },
  {
    id: "margin",
    title: "Minimalny próg marży w regułach promocji",
    purpose: "promocje przestają generować straty",
    metric: "marża na zamówieniu",
    cost: 2,
    clientLabel: "Promocje przestaną zjadać marżę",
    mateuszColumn: "teraz",
    mateuszReason:
      "Najtańsza i najszybsza poprawa zysku. Zatrzymuje dopłacanie do zamówień przy koszcie zaledwie 2 pkt.",
  },
  {
    id: "allegro",
    title: "Feed produktowy do Allegro",
    purpose: "nowy kanał sprzedaży",
    metric: "sprzedaż i marża z kanału",
    cost: 3,
    clientLabel: "Uruchamiamy gotową sprzedaż na Allegro",
    mateuszColumn: "teraz",
    mateuszReason:
      "Feed produktowy jest już gotowy, więc przy koszcie 3 pkt otwieramy dodatkowy kanał z kontrolą marży.",
  },
  {
    id: "redesign",
    title: "Przebudowa całej strony głównej",
    purpose: "„będzie ładniej”",
    metric: "brak jasnej metryki",
    cost: 6,
    clientLabel: "Odświeżamy wygląd strony głównej",
    mateuszColumn: "nie_teraz",
    mateuszReason:
      "Przebudowę strony głównej odkładam, bo pochłania 6 z 10 pkt budżetu i nie ma uzasadnienia w danych diagnozy.",
  },
  {
    id: "ar",
    title: "Aplikacja AR do całego katalogu",
    purpose: "efekt „wow”",
    metric: "brak danych, że to problem",
    cost: 8,
    clientLabel: "Dodajemy podgląd AR produktów",
    mateuszColumn: "nie_teraz",
    mateuszReason:
      "Aplikację AR odkładam, bo nic w danych nie wskazuje, że to blokuje sprzedaż. Wrócę do niej, gdy podstawy będą działać.",
  },
];

export const HOW_I_WORK_STEPS: WorkStep[] = [
  {
    number: "01",
    title: "Przegląd sklepów",
    shortDesc: "Regularny rytm przeglądu wszystkich sklepów pod opieką, wychwycenie tego, który wymaga uwagi.",
    details: [
      "Stały przegląd przychodów, marży, konwersji i kanałów dla każdego sklepu klienta.",
      "Szybkie wyłapywanie odchyleń, zanim staną się problemem na koniec miesiąca.",
    ],
  },
  {
    number: "02",
    title: "Diagnoza",
    shortDesc: "Dane (GA4, SQL, nagrania sesji) i AI do szybkiej analizy, szukanie przyczyny, nie objawu.",
    details: [
      "Łączenie analityki ilościowej (GA4, sGTM, SQL) z obserwacją zachowań (Microsoft Clarity).",
      "Wykorzystanie AI do szybszego researchu, analizy zapytań i porządkowania hipotez.",
    ],
  },
  {
    number: "03",
    title: "Priorytety z Tech Leadem",
    shortDesc: "Każde zadanie z celem, sposobem pomiaru i kosztem, odrzucanie pomysłów bez uzasadnienia w danych.",
    details: [
      "Opis zadań w formacie: Co, Po co, Jak zmierzymy, Koszt wdrożenia.",
      "Wspólne dopasowanie zakresu do budżetu sprintu i odwaga do powiedzenia „nie teraz”.",
    ],
  },
  {
    number: "04",
    title: "Decyzja z klientem",
    shortDesc: "Plan prostym językiem, co robimy, w jakiej kolejności i dlaczego.",
    details: [
      "Przekładanie wniosków technicznych i analitycznych na język korzyści biznesowych.",
      "Jasne uzgodnienie kolejnych kroków, bez zasypywania klienta surowymi raportami.",
    ],
  },
  {
    number: "05",
    title: "Weryfikacja i kolejny krok",
    shortDesc: "Testy A/B, sprawdzenie efektu w danych, plan na kolejny kwartał.",
    details: [
      "Pomiar efektu po wdrożeniu (testy A/B, marża na zamówieniu, ścieżka zakupowa).",
      "Budowanie roadmapy na kolejny kwartał, żeby klient widział zwrot i rozwijał sklep z zespołem.",
    ],
  },
];

export const PLAN_90_DAYS: PlanPhase[] = [
  {
    id: "30",
    label: "Pierwsze 30 dni",
    range: "Dni 1 do 30",
    subtitle: "Poznać",
    items: [
      "Poznać zespół, Tech Leada i sposób pracy Rigby",
      "Poznać każdego klienta, jego cele i ograniczenia budżetowe",
      "Przegląd każdego sklepu: analityka, ścieżka zakupowa, marża, kanały sprzedaży",
      "Ustalić rytm i format rekomendacji dla klientów",
      "Wskazać pierwsze szybkie usprawnienia",
    ],
  },
  {
    id: "60",
    label: "Dni 31 do 60",
    range: "Dni 31 do 60",
    subtitle: "Uporządkować",
    items: [
      "Dla każdego sklepu lista priorytetów w formacie: co, po co, jak zmierzymy, koszt",
      "Pierwsze wdrożenia z Tech Leadem i pierwsze testy A/B",
      "Wspólny szablon rekomendacji i raportu dla wszystkich klientów",
    ],
  },
  {
    id: "90",
    label: "Dni 61 do 90",
    range: "Dni 61 do 90",
    subtitle: "Udowodnić",
    items: [
      "Pierwsze efekty sprawdzone w danych i omówione z klientami",
      "Plany kwartalne uzgodnione z klientami",
      "Powtarzalny proces (playbook) dla kolejnych sklepów",
      "Propozycje rozwoju sklepów, które dają zespołowi kolejne, dobrze opisane zadania",
    ],
  },
];

export const REQUIREMENTS_MATCH: RequirementRow[] = [
  {
    id: "multi-store",
    requirement: "Kilka sklepów pod opieką",
    proof: "Freelance od 2023: równolegle kilka sklepów klientów (Shopify, WooCommerce, Shoper)",
    detail:
      "Prowadzę jednocześnie rozwój i audyty kilku sklepów, ustalając priorytety wdrożeniowe bezpośrednio z właścicielami firm.",
  },
  {
    id: "profitability",
    requirement: "Rentowność: od ruchu po dostawę i zwroty",
    proof: "Claveclub: analiza rentowności sklepu i opłacalności promocji dla marży",
    detail:
      "Oceniam wpływ ruchu, oferty, ścieżki zakupowej, kosztów dostawy i zwrotów na marżę, zamiast optymalizować wyłącznie przychód.",
  },
  {
    id: "analytics",
    requirement: "Analityka: od „coś się zmieniło” do decyzji",
    proof: "GA4, server-side GTM, Looker Studio, Microsoft Clarity, SQL",
    detail:
      "Wdrażam pomiar server-side (sGTM, Meta CAPI), standaryzuję atrybucję oraz łączę dane ilościowe z nagraniami sesji i heatmapami.",
  },
  {
    id: "devs",
    requirement: "Praca z developerami",
    proof: "MindPal: kierowanie zespołem developerów, UX/UI i grafików, od priorytetyzacji po odbiór",
    detail:
      "Koordynuję pracę developerów, projektantów i agencji, pilnując zakresu od zdefiniowania priorytetów po odbiór i weryfikację w danych.",
  },
  {
    id: "business-talks",
    requirement: "Rozmowy biznesowe z klientem",
    proof: "MindPal i Petformed: bezpośrednia współpraca z CEO i zarządem",
    detail:
      "Doradzam bezpośrednio zarządom i właścicielom firm w Polsce i w USA, przekładając dane oraz technologię na jasne decyzje sprzedażowe.",
  },
  {
    id: "marketplace",
    requirement: "Marketplace",
    proof: "Petformed: sprzedaż w kanale Allegro; feedy produktowe i Merchant Center",
    detail:
      "Optymalizuję oferty na Allegro pod widoczność i konwersję oraz zarządzam feedami produktowymi w Google Merchant Center i katalogach Meta.",
  },
  {
    id: "cro",
    requirement: "CRO, testy A/B, UX/UI",
    proof: "Testy A/B landing page'y i kart produktowych, lejki webinarowe",
    detail:
      "Przeprowadzam testy A/B kreacji, formularzy, landing page'y i kart produktowych w oparciu o analizę ścieżki użytkownika.",
  },
  {
    id: "ai",
    requirement: "AI",
    proof: "Agenty i chatboty AI, Claude Code, prototypowanie zmian w sklepach",
    detail:
      "Wykorzystuję Claude Code, Codex i Gemini (MCP, RAG, agenty) do prototypowania zmian w sklepach, automatyzacji analiz oraz budowy asystentów AI.",
  },
  {
    id: "headless",
    requirement: "Headless / Medusa",
    proof: "Znajomość headless commerce, gotowość do szybkiego opanowania Medusa.js",
    detail:
      "Rozumiem architekturę headless commerce, wdrożenia na Vercel, Cloudflare i Railway oraz jestem gotowy do szybkiej pracy w środowisku Medusa.js.",
  },
];

export const SHOWROOM_CASE_STUDY = {
  title: "Case study: Showroom Locator na Shopify",
  subtitle: "Claveclub (dystrybutor sterylizatorów Enbio · Polska, UE, Wielka Brytania, USA)",
  items: [
    {
      label: "Problem",
      text: "Klienci z kilku krajów, rozważający zakup drogiego urządzenia, nie mieli w sklepie łatwego sposobu, żeby sprawdzić, gdzie mogą zobaczyć je na żywo.",
    },
    {
      label: "Diagnoza",
      text: "Gotowe aplikacje Shopify były kosztowne, obciążały sklep i dawały zbyt małe możliwości dopasowania do potrzeb.",
    },
    {
      label: "Decyzja",
      text: "Zamiast kupować kolejne narzędzie, zbudowałem własne MVP, czyli sekcję z geolokalizacją wskazującą najbliższy showroom.",
    },
    {
      label: "Wdrożenie",
      text: "Dalszy rozwój koordynowałem z developerami i działem sprzedaży.",
    },
    {
      label: "Efekt",
      text: "Klienci sami znajdują najbliższy showroom, bez stałych kosztów za aplikacje.",
    },
    {
      label: "Wniosek",
      text: "Często lepiej usunąć konkretne tarcie w ścieżce zakupowej prostym, własnym rozwiązaniem niż dokładać kolejne płatne narzędzie.",
    },
  ],
};

export const TOOL_GROUPS: ToolGroup[] = [
  {
    category: "Analityka",
    items: ["GA4", "GTM", "sGTM", "Looker Studio", "Microsoft Clarity", "SQL"],
  },
  {
    category: "Platformy",
    items: [
      "Shopify",
      "WooCommerce",
      "Shoper",
      "Headless commerce",
      "Medusa.js: gotowość do szybkiego opanowania",
    ],
  },
  {
    category: "Reklama i kanały",
    items: [
      "Google Ads",
      "Meta Ads",
      "LinkedIn Ads",
      "TikTok Ads",
      "ChatGPT Ads",
      "Allegro",
      "Google Merchant Center",
    ],
  },
  {
    category: "AI",
    items: ["Claude Code", "Codex", "Gemini", "Agenty AI", "RAG"],
  },
  {
    category: "Automatyzacja",
    items: ["Make", "n8n", "Zapier", "Klaviyo", "Omnisend"],
  },
];

export const CONTACT_DATA = {
  title: "Porozmawiajmy o Waszych klientach",
  text: "Chętnie przejdę Wasze ćwiczenie case'owe i porównam ten plan z Waszym podejściem.",
  emailLabel: "Napisz e-mail",
  phoneLabel: "Zadzwoń",
  cvLabel: "Pobierz CV (PDF)",
  locationNote: "Mieszkam na Śląsku, pracuję zdalnie i jestem gotowy do relokacji. Rozmowę mogę prowadzić po polsku lub po angielsku.",
};

export const GUIDE_TAKEAWAYS = {
  eyebrow: "Odrobiona lekcja · Wasz przewodnik „Multi-Tenant Architecture in eCommerce” (2026)",
  title: "Co z Waszego przewodnika biorę do roli Product Leada",
  lead: "Przeczytałem Wasz e-book o architekturze multi-tenant. Nie jestem architektem, ale kilka wniosków bezpośrednio zmienia to, jak prowadziłbym kilka sklepów naraz.",
  items: [
    {
      tag: "Wspólny fundament",
      title: "Jedna poprawka, wiele sklepów",
      text: "Sklepy na wspólnej platformie dzielą fundament, a różnią się regułami i frontem. Każdą rekomendację oznaczam więc jako lokalną (jeden sklep) albo platformową (moduł dla wszystkich). Synonimy w wyszukiwarce z symulacji Lumino to typowy kandydat na moduł.",
    },
    {
      tag: "Osobne reguły",
      title: "Wspólne dane, osobne decyzje",
      text: "Każdy sklep ma własne ceny, promocje i analitykę. Dlatego próg marży w promocjach ustawiam osobno dla każdego sklepu, a raport porównuje sklepy na tych samych metrykach, żeby klient widział, gdzie jest najwięcej do odzyskania.",
    },
    {
      tag: "Cykl życia",
      title: "Start nowego sklepu jako produkt",
      text: "Przewodnik traktuje onboarding nowego tenanta jako osobny proces. Playbook z mojego planu 90 dni to właśnie taka checklista startowa: pomiar, feed, wyszukiwarka, marża i kanały, zanim zaczniemy dokładać funkcje.",
    },
  ],
  footnote: "„Nie teraz” z symulacji to ten sam odruch co w Waszym Canso: prostota przez usuwanie tego, co zbędne.",
};

export const AFTER_LAUNCH = {
  eyebrow: "Po wdrożeniu · relacja z klientem",
  title: "Jak dbam o to, żeby klient został i chciał rozwijać sklep dalej",
  lead: "Klient zostaje, gdy regularnie widzi trzy rzeczy: co zrobiliśmy, co to dało w jego liczbach i co proponuję dalej. Większy budżet jest wtedy skutkiem wyników, a nie sprzedaży godzin.",
  rhythm: [
    {
      when: "Co tydzień",
      what: "Krótki status",
      text: "Co wdrożone, co blokuje i jaka decyzja jest potrzebna od klienta. Na rozmowie albo pisemnie, jak klient woli.",
    },
    {
      when: "Co miesiąc",
      what: "Przegląd wyników",
      text: "Efekty w metrykach klienta, takich jak marża, konwersja i sprzedaż z kanałów, a nie lista zamkniętych zadań.",
    },
    {
      when: "Co kwartał",
      what: "Plan na kolejny etap",
      text: "Roadmapa uzgodniona z klientem i Tech Leadem, z celem, sposobem pomiaru i kosztem każdego zadania.",
    },
    {
      when: "Gdy coś nie działa",
      what: "Zła wiadomość od razu",
      text: "Przekazuję ją razem z planem naprawy. Klient nie powinien dowiadywać się o problemie z raportu na koniec miesiąca.",
    },
    {
      when: "Gdy pomysł nie ma sensu",
      what: "Mówię to wprost",
      text: "I proponuję tańszą drogę do tego samego celu. Zaufanie zbudowane na odradzeniu wydatku jest warte więcej niż jedno zlecenie.",
    },
  ],
  signals: {
    title: "Sygnały, na które reaguję od razu",
    items: [
      "klient przestaje odpowiadać na podsumowania",
      "zlecane są już tylko drobne poprawki",
      "pytania o koszty bez pytań o efekty",
    ],
    action: "Wtedy dzwonię, zamiast pisać kolejny raport.",
  },
  report: {
    label: "Przykład · podsumowanie miesiąca dla klienta",
    store: "Lumino",
    blocks: [
      {
        title: "Co zrobiliśmy",
        items: ["Synonimy i filtry w wyszukiwarce", "Minimalny próg marży w regułach promocji"],
      },
      {
        title: "Co to dało",
        items: [
          "Test A/B wyszukiwarki: wygrywa nowy wariant",
          "Promocje nie schodzą już poniżej progu marży",
        ],
      },
      {
        title: "Co proponuję dalej",
        items: ["Start na Allegro od bestsellerów, z kontrolą marży kanału"],
      },
    ],
    decision: "Decyzja dla Ciebie",
    accept: "Akceptuję",
    talk: "Porozmawiajmy",
    acceptReply: "Ola: „Akceptuję. Wchodzi do kolejnego sprintu.”",
    talkReply: "Ola: „Zadzwoń jutro, chcę dopytać o marżę na Allegro.” Umawiam rozmowę.",
    note: "Sklep i dane są fikcyjne. Tak wyglądałoby moje podsumowanie dla klienta Rigby.",
  },
};
