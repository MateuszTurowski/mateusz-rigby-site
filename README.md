# Mateusz Turowski × Rigby (E-commerce Product Lead)

Dedykowana, interaktywna strona rekrutacyjna przygotowana przez Mateusza Turowskiego dla zespołu **Rigby** na stanowisko **E-commerce Product Lead**.

## Stos technologiczny

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Stylowanie:** Tailwind CSS v4 z tokenami designu wyodrębnionymi z `rigbyjs.com` (`/design/tokens.json`)
- **Typografia:** `Sora` i `Poppins` hostowane lokalnie przez `next/font/local` (`display: swap`)
- **Wizualizacja w Hero („Store X-Ray”):** autorski moduł Canvas 2D bez zewnętrznych zależności (`components/hero/store-xray.js`), ładowany przez `next/dynamic` (`ssr: false`) z rezerwacją wymiarów (CLS = 0) i pełną obsługą `prefers-reduced-motion` oraz `IntersectionObserver` / `visibilitychange`.
- **Animacje UI:** Framer Motion w leniwie ładowanej symulacji (`MotionConfig reducedMotion="user"`) oraz lekki CSS reveal sekcji.
- **Analityka:** bezcookiesowa Vercel Web Analytics (`@vercel/analytics`), brak pikseli śledzących, aktywne `noindex, nofollow`

## Decyzje projektowe

1. **Spójność ze środowiskiem Rigby:** zachowano paletę (`#090909`, `#09b062`, `#ffd64c`, `#f7f7f7`), ostre kąty (`0px`), siatki `1px` oraz układ oparty na decyzji biznesowej, a nie surowym raporcie. Logo Rigby nie jest używane jako logo strony; identyfikacja wyraźnie wskazuje autora.
2. **Symulacja „Sklep Lumino” (`components/LuminoSimulation.tsx`):** w pełni offline'owa gra w `useReducer` odwzorowująca ćwiczenie case'owe (objaw → diagnoza w danych i SQL → priorytetyzacja w budżecie 10 pkt z blokadą Tech Leada → rozmowa z klientką → porównanie z planem Mateusza i widok po wdrożeniu). Obsługuje drag and drop, dotyk oraz samą klawiaturę.
3. **Wideo adaptacyjne (16:9 i 9:16):** na desktopie odtwarzana jest wersja pozioma (`1920×1080`), a na telefonach w orientacji pionowej dedykowana wersja pionowa (`1080×1920`) z napisami dopasowanymi do dolnej jednej trzeciej ekranu, z podwójnym wyborem źródła (`<source media>` + `matchMedia`) i ścieżką WebVTT.
4. **Wydajność:** cięższe moduły (symulacja) są ładowane leniwie, a wizualizacja Hero działa na lekkim Canvas 2D bez `three.js`, aby utrzymać niski rozmiar JS pierwszego ładowania oraz wysokie wyniki Lighthouse Mobile.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Build produkcyjny:

```bash
npm run build
npm run start
```
