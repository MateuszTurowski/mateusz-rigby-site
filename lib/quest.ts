"use client";

import { useSyncExternalStore } from "react";

/**
 * „Śledztwo”: lekka gra przez całą stronę. Rekruter zbiera dowody, przechodząc kolejne sekcje.
 * Stan trzymany w pamięci i (jeśli się da) w sessionStorage. Bez zależności.
 */
export type EvidenceId = "xray" | "film" | "sim" | "plan" | "match" | "showroom";

export const EVIDENCE: { id: EvidenceId; label: string; href: string; hint: string }[] = [
  { id: "xray", label: "3 przyczyny pod powierzchnią sklepu", href: "#top", hint: "Przesuń soczewkę w hero" },
  { id: "film", label: "Film: praca z klientem w 75 s", href: "#film", hint: "Włącz film" },
  { id: "sim", label: "Symulacja Lumino ukończona", href: "#symulacja", hint: "Przejdź 5 kroków" },
  { id: "plan", label: "Plan 30 / 60 / 90 dni", href: "#plan-90-dni", hint: "Otwórz wszystkie etapy" },
  { id: "match", label: "Dopasowanie do ogłoszenia", href: "#dopasowanie", hint: "Ostempluj wymagania" },
  { id: "showroom", label: "Case study: Showroom Locator", href: "#case-study", hint: "Przesuń klienta na mapie" },
];

const KEY = "mt-rigby-quest-v1";
type State = { found: EvidenceId[]; startedAt: number; last: EvidenceId | null; seq: number };

let state: State = { found: [], startedAt: Date.now(), last: null, seq: 0 };
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as State;
      if (Array.isArray(parsed.found)) state = { ...parsed, last: null, seq: 0 };
    }
  } catch {
    /* storage niedostępny: działamy w pamięci */
  }
}

function save() {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

export function collectEvidence(id: EvidenceId) {
  load();
  if (state.found.includes(id)) return;
  state = { ...state, found: [...state.found, id], last: id, seq: state.seq + 1 };
  save();
  listeners.forEach((l) => l());
}

export function resetQuest() {
  state = { found: [], startedAt: Date.now(), last: null, seq: state.seq + 1 };
  save();
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  load();
  listeners.add(l);
  return () => listeners.delete(l);
}

const SERVER: State = { found: [], startedAt: 0, last: null, seq: 0 };

export function useQuest(): State {
  return useSyncExternalStore(
    subscribe,
    () => {
      load();
      return state;
    },
    () => SERVER
  );
}
