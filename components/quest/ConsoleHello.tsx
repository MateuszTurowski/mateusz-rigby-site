"use client";

import { useEffect } from "react";

/** Easter egg dla zespołu technicznego: powitanie w konsoli przeglądarki. */
export default function ConsoleHello() {
  useEffect(() => {
    const w = window as unknown as { __mtHello?: boolean };
    if (w.__mtHello) return;
    w.__mtHello = true;
    const big = "font: 600 15px Sora, Arial; color:#090909; background:#ffd64c; padding:6px 10px;";
    const txt = "font: 13px Poppins, Arial; color:#3bed8f;";
    console.log("%cCześć, Tech Leadzie 👋", big);
    console.log(
      "%cSkoro tu zaglądasz, to pewnie sprawdzasz, czy kandydat rozumie, co się dzieje pod maską.\n" +
        "Next.js (App Router), Canvas 2D bez bibliotek w hero, zero cookies śledzących, noindex.\n" +
        "Priorytety układam w formacie: co · po co · jak zmierzymy · koszt w punktach.\n" +
        "Porozmawiajmy: mateuszturowski@icloud.com",
      txt
    );
  }, []);
  return null;
}
