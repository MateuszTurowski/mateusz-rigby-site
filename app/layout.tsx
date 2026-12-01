import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const sora = localFont({
  src: [
    { path: "./fonts/sora-latin-ext-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/sora-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/sora-latin-ext-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/sora-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-sora",
  display: "swap",
  preload: true,
});

const poppins = localFont({
  src: [
    { path: "./fonts/poppins-latin-ext-300-normal.woff2", weight: "300", style: "normal" },
    { path: "./fonts/poppins-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "./fonts/poppins-latin-ext-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-latin-ext-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000")
  ),
  title: "Mateusz Turowski: E-commerce Product Lead dla Rigby",
  description:
    "Interaktywna prezentacja kandydatury Mateusza Turowskiego na stanowisko E-commerce Product Lead w Rigby. Symulacja sklepu, plan 30/60/90 dni i dopasowanie do roli.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    title: "Mateusz Turowski: E-commerce Product Lead dla Rigby",
    description:
      "Od „coś się zmieniło” do decyzji, którą klient rozumie. Sprawdź symulację pracy nad sklepem i plan na pierwsze 90 dni.",
    type: "website",
    locale: "pl_PL",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mateusz Turowski: E-commerce Product Lead dla Rigby",
    description:
      "Interaktywna prezentacja kandydatury Mateusza Turowskiego na stanowisko E-commerce Product Lead w Rigby.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={`${sora.variable} ${poppins.variable}`}>
      <body className="antialiased bg-white text-[#090909]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
