"use client";

import { useReducer, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  RotateCcw,
  Share2,
  Volume2,
  VolumeX,
  Video,
} from "lucide-react";
import { LUMINO_TASKS, LuminoTask } from "@/content/site-data";
import { trackSiteEvent } from "@/lib/analytics";
import { collectEvidence } from "@/lib/quest";
import SquareConfetti from "@/components/quest/SquareConfetti";

type TaskId = LuminoTask["id"];
const CAUSE_TASKS: TaskId[] = ["search", "margin", "allegro"];
const NO_METRIC_TASKS: TaskId[] = ["redesign", "ar"];

const TL_LINES: Record<TaskId, Partial<Record<"teraz" | "pozniej" | "nie_teraz", string>>> = {
  search: {
    teraz: "Synonimy i filtry: 3 punkty i jasna metryka. Biorę.",
    nie_teraz: "Hm, zero wyników przy produktach w ofercie to przyczyna z diagnozy. Na pewno nie teraz?",
  },
  margin: {
    teraz: "Próg marży w promocjach za 2 punkty. Najlepszy stosunek zysku do pracy w tym sprincie.",
    nie_teraz: "Promocje dalej będą zjadać marżę. Świadoma decyzja?",
  },
  allegro: {
    teraz: "Feed jest gotowy, więc podpinamy kanał. Pilnujmy tylko marży na Allegro.",
    nie_teraz: "Gotowy feed i nowy kanał sprzedaży, a my go odkładamy? Ciekawe.",
  },
  redesign: {
    teraz: "Cała strona główna za 6 punktów i bez metryki? Po czym poznamy, że się udało?",
    nie_teraz: "Zgoda. Najpierw dane, potem nowy wygląd.",
  },
  ar: {
    teraz: "AR do całego katalogu w jednym sprincie? To ja od razu biorę urlop.",
    nie_teraz: "Uff. AR poczeka, aż podstawy zaczną działać.",
  },
};


type Step = 1 | 2 | 3 | 4 | 5;
type ColumnId = "teraz" | "pozniej" | "nie_teraz";
type CardId = "search" | "margin" | "channels" | "traffic_trap";

interface GameState {
  step: Step;
  revealedCards: Record<CardId, boolean>;
  assignments: Record<LuminoTask["id"], ColumnId>;
  clientAccepted: boolean;
  feedbackEnabled: boolean;
  liveAnnouncement: string;
}

type Action =
  | { type: "START_DIAGNOSIS" }
  | { type: "GO_TO_STEP"; step: Step }
  | { type: "REVEAL_CARD"; cardId: CardId; label: string }
  | { type: "MOVE_TASK"; taskId: LuminoTask["id"]; target: ColumnId }
  | { type: "ACCEPT_CLIENT_PLAN" }
  | { type: "TOGGLE_FEEDBACK" }
  | { type: "RESET" };

const INITIAL_ASSIGNMENTS: Record<LuminoTask["id"], ColumnId> = {
  search: "pozniej",
  margin: "pozniej",
  allegro: "pozniej",
  redesign: "pozniej",
  ar: "pozniej",
};

const INITIAL_STATE: GameState = {
  step: 1,
  revealedCards: {
    search: false,
    margin: false,
    channels: false,
    traffic_trap: false,
  },
  assignments: INITIAL_ASSIGNMENTS,
  clientAccepted: false,
  feedbackEnabled: false,
  liveAnnouncement: "",
};

const COLUMN_NAMES: Record<ColumnId, string> = {
  teraz: "Teraz",
  pozniej: "Później",
  nie_teraz: "Nie teraz",
};

function computeSprintPoints(assignments: Record<LuminoTask["id"], ColumnId>): number {
  return LUMINO_TASKS.reduce((sum, task) => {
    return assignments[task.id] === "teraz" ? sum + task.cost : sum;
  }, 0);
}

function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "START_DIAGNOSIS":
      return {
        ...state,
        step: 2,
        liveAnnouncement: "Krok 2: Diagnoza. Odkryj trzy przyczyny spadku zysku.",
      };
    case "GO_TO_STEP":
      return {
        ...state,
        step: action.step,
        liveAnnouncement: `Przejście do kroku ${action.step} z 5.`,
      };
    case "REVEAL_CARD": {
      if (state.revealedCards[action.cardId]) return state;
      const nextRevealed = { ...state.revealedCards, [action.cardId]: true };
      const realFound =
        Number(nextRevealed.search) +
        Number(nextRevealed.margin) +
        Number(nextRevealed.channels);
      const isTrap = action.cardId === "traffic_trap";
      return {
        ...state,
        revealedCards: nextRevealed,
        liveAnnouncement: isTrap
          ? "Odkryto kartę pułapkę: ruch z reklam rośnie, to nie jest przyczyna problemu."
          : `Odkryto przyczynę: ${action.label}. Odkryte przyczyny: ${realFound} z 3.`,
      };
    }
    case "MOVE_TASK": {
      const nextAssignments = {
        ...state.assignments,
        [action.taskId]: action.target,
      };
      const nextPoints = computeSprintPoints(nextAssignments);
      const task = LUMINO_TASKS.find((t) => t.id === action.taskId);
      const overBudgetMsg =
        nextPoints > 10
          ? " Uwaga Tech Leada: przekroczono budżet 10 punktów."
          : "";
      return {
        ...state,
        assignments: nextAssignments,
        liveAnnouncement: `Przeniesiono „${task?.title ?? ""}” do kolumny ${COLUMN_NAMES[action.target]}. Aktualny budżet sprintu: ${nextPoints} z 10 punktów.${overBudgetMsg}`,
      };
    }
    case "ACCEPT_CLIENT_PLAN":
      return {
        ...state,
        clientAccepted: true,
        step: 5,
        liveAnnouncement: "Klientka zaakceptowała plan. Wyświetlono porównanie planów i wynik po wdrożeniu.",
      };
    case "TOGGLE_FEEDBACK":
      return {
        ...state,
        feedbackEnabled: !state.feedbackEnabled,
      };
    case "RESET":
      return {
        ...INITIAL_STATE,
        feedbackEnabled: state.feedbackEnabled,
        liveAnnouncement: "Symulacja została zresetowana do kroku 1.",
      };
    default:
      return state;
  }
}

function playFeedbackCue(enabled: boolean, kind: "tap" | "warn" | "success") {
  if (!enabled || typeof window === "undefined") return;
  try {
    if (navigator.vibrate) {
      navigator.vibrate(kind === "warn" ? [20, 30, 20] : 12);
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = kind === "warn" ? 240 : kind === "success" ? 580 : 420;
    gain.gain.value = 0.03;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.07);
  } catch {
    // Ignore audio context block
  }
}

const STEP_LABELS: { step: Step; label: string }[] = [
  { step: 1, label: "1. Objaw" },
  { step: 2, label: "2. Diagnoza" },
  { step: 3, label: "3. Priorytety i budżet" },
  { step: 4, label: "4. Klient" },
  { step: 5, label: "5. Wynik" },
];

export default function LuminoSimulation() {
  const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE);
  const [draggedTaskId, setDraggedTaskId] = useState<LuminoTask["id"] | null>(null);
  const [shareCopied, setShareCopied] = useState(false);
  const [tlLine, setTlLine] = useState<{ key: number; text: string; tone: "ok" | "warn" | "neutral" }>({
    key: 0,
    text: "Mamy 10 punktów na sprint. Pokaż, co robimy najpierw, a ja powiem, czy zespół to dowiezie.",
    tone: "neutral",
  });
  const [shakeKey, setShakeKey] = useState(0);
  const [confetti, setConfetti] = useState(0);

  const realCausesCount =
    Number(state.revealedCards.search) +
    Number(state.revealedCards.margin) +
    Number(state.revealedCards.channels);
  const allCausesFound = realCausesCount === 3;

  const sprintPoints = computeSprintPoints(state.assignments);
  const overBudget = sprintPoints > 10;
  const terazTasks = LUMINO_TASKS.filter((t) => state.assignments[t.id] === "teraz");

  const isExactMatchWithMateusz =
    state.assignments.search === "teraz" &&
    state.assignments.margin === "teraz" &&
    state.assignments.allegro === "teraz" &&
    state.assignments.redesign !== "teraz" &&
    state.assignments.ar !== "teraz";

  const differences = LUMINO_TASKS.filter((task) => {
    const userInTeraz = state.assignments[task.id] === "teraz";
    const mateuszInTeraz = task.mateuszColumn === "teraz";
    return userInTeraz !== mateuszInTeraz;
  });

  const causesInSprint = CAUSE_TASKS.filter((id) => state.assignments[id] === "teraz").length;
  const noMetricPoints = LUMINO_TASKS.filter(
    (t) => NO_METRIC_TASKS.includes(t.id) && state.assignments[t.id] === "teraz"
  ).reduce((sum, t) => sum + t.cost, 0);

  const handleMove = (taskId: LuminoTask["id"], target: ColumnId) => {
    if (state.assignments[taskId] === target) return;
    const nextAssignments = { ...state.assignments, [taskId]: target };
    const nextPoints = computeSprintPoints(nextAssignments);
    playFeedbackCue(state.feedbackEnabled, nextPoints > 10 ? "warn" : "tap");
    dispatch({ type: "MOVE_TASK", taskId, target });
    if (nextPoints > 10) {
      setShakeKey((k) => k + 1);
      setTlLine({
        key: tlLine.key + 1,
        text: `Stop. ${nextPoints} z 10 punktów. Zespół tego nie dowiezie w jednym sprincie, coś musi wypaść.`,
        tone: "warn",
      });
      return;
    }
    const line =
      TL_LINES[taskId][target === "pozniej" ? "pozniej" : target] ??
      "Odkładam do backlogu. Wrócimy do tego przy kolejnym sprincie.";
    const tone =
      (CAUSE_TASKS.includes(taskId) && target === "teraz") ||
      (NO_METRIC_TASKS.includes(taskId) && target === "nie_teraz")
        ? "ok"
        : (NO_METRIC_TASKS.includes(taskId) && target === "teraz") ||
            (CAUSE_TASKS.includes(taskId) && target === "nie_teraz")
          ? "warn"
          : "neutral";
    setTlLine({ key: tlLine.key + 1, text: line, tone });
  };


  const scoreTitle =
    causesInSprint === 3 && noMetricPoints === 0
      ? "Poziom: gotowy na Rigby"
      : causesInSprint >= 2 && noMetricPoints === 0
        ? "Poziom: solidny Product Lead"
        : noMetricPoints > 0
          ? "Poziom: wizjoner (z budżetem do obrony)"
          : "Poziom: ostrożny strateg";

  const olaLine =
    noMetricPoints > 0
      ? "Ładnie brzmi, ale po czym poznamy, że ta przebudowa się opłaciła?"
      : causesInSprint === 3
        ? "Brzmi konkretnie i mieści się w budżecie. O to mi chodziło."
        : !terazTasks.some((t) => t.id === "margin")
          ? "A co z promocjami, które zjadają mi marżę?"
          : "Dobrze, ale czy to rozwiąże wszystkie przyczyny spadku zysku?";

  const handleShare = async () => {
    const baseUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}${window.location.pathname}${window.location.search}#symulacja`
        : "#symulacja";
    try {
      await navigator.clipboard.writeText(baseUrl);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 3000);
    } catch {
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 3000);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <section
      id="symulacja"
      className="bg-[#f7f7f7] text-[#090909] border-b border-[#e2e2e2] py-16 md:py-20"
    >
      <div className="rigby-container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block bg-[#ffd64c] border border-[#f9a007] text-[#090909] font-mono text-xs px-2.5 py-1 mb-3">
              Fikcyjny sklep · dane przykładowe
            </span>
            <h2 className="font-heading text-3xl md:text-[40px] leading-[1.2] text-[#090909]">
              Symulacja „Sklep Lumino”
            </h2>
            <p className="mt-2 text-sm md:text-base font-light text-[#525252] max-w-2xl">
              Miniatura ćwiczenia case&apos;owego: znajdź przyczynę spadku zysku, ułóż sprint w budżecie 10 punktów i porównaj swój plan z moim.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={() => dispatch({ type: "TOGGLE_FEEDBACK" })}
              aria-pressed={state.feedbackEnabled}
              className="border border-[#e2e2e2] bg-white hover:bg-[#eeeeee] px-3 py-2 text-xs text-[#525252] inline-flex items-center gap-1.5 cursor-pointer"
              title="Opcjonalny dźwięk i wibracja przy interakcjach"
            >
              {state.feedbackEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#0e6d3c]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>Dźwięk: {state.feedbackEnabled ? "wł." : "wył."}</span>
            </button>
            <span className="text-xs font-mono text-[#525252]">
              CZAS: OK. 2 MIN
            </span>
          </div>
        </div>

        {/* Accessible live region */}
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {state.liveAnnouncement}
        </div>

        {/* Progress Stepper */}
        <div
          className="grid grid-cols-2 sm:grid-cols-5 border border-[#e2e2e2] border-b-0 bg-white"
          aria-label="Postęp symulacji"
        >
          {STEP_LABELS.map((item, idx) => {
            const active = state.step === item.step;
            const done = state.step > item.step;
            return (
              <div
                key={item.step}
                className={`px-4 py-3 text-xs md:text-[13px] border-[#e2e2e2] ${
                  idx < 4 ? "border-b sm:border-b-0 sm:border-r" : ""
                } ${
                  active
                    ? "bg-[#090909] text-white font-medium"
                    : done
                    ? "bg-[#effef5] text-[#0e6d3c]"
                    : "bg-white text-[#525252]"
                }`}
              >
                {done ? "✓ " : ""}
                {item.label}
              </div>
            );
          })}
        </div>

        {/* Main Workspace Card */}
        <motion.div
          key={state.step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-white border border-[#e2e2e2] p-5 sm:p-7 md:p-9"
        >
          {/* STEP 1: SYMPTOM */}
          {state.step === 1 && (
            <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 items-center">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#0e6d3c] mb-2">
                  Krok 1 · Objaw
                </p>
                <h3 className="font-heading text-2xl md:text-3xl text-[#090909] mb-4">
                  Sklep z lampami „Lumino”
                </h3>
                <blockquote className="border-l-4 border-[#ffd64c] bg-[#fffbeb] p-5 mb-6">
                  <p className="text-base md:text-lg text-[#090909] italic leading-relaxed">
                    „Sprzedaż rośnie, a na koncie zostaje coraz mniej. Coś się zmieniło… tylko co?”
                  </p>
                  <footer className="mt-2 text-xs font-mono uppercase text-[#525252]">
                    Ola, właścicielka sklepu Lumino
                  </footer>
                </blockquote>
                <p className="text-sm text-[#525252] mb-6">
                  Zanim zmienisz cokolwiek w budżecie reklamowym albo zlecisz kosztowne prace developerskie, sprawdź dane sklepu.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    playFeedbackCue(state.feedbackEnabled, "tap");
                    trackSiteEvent("game_start");
                    dispatch({ type: "START_DIAGNOSIS" });
                  }}
                  className="btn-rigby-dark"
                >
                  <span>Zacznij diagnozę</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* 8-week revenue up / profit down chart */}
              <div className="border border-[#e2e2e2] bg-[#f7f7f7] p-5 md:p-6">
                <div className="flex items-center justify-between border-b border-[#e2e2e2] pb-3 mb-4">
                  <span className="font-heading text-base text-[#090909]">
                    Ostatnie 8 tygodni
                  </span>
                  <div className="flex items-center gap-4 text-xs font-mono">
                    <span className="text-[#17803d]">● Przychód ↑</span>
                    <span className="text-[#bb251a]">● Zysk ↓</span>
                  </div>
                </div>
                <svg
                  viewBox="0 0 480 210"
                  className="w-full h-auto bg-white border border-[#eeeeee] p-2"
                  role="img"
                  aria-label="Wykres ostatnich 8 tygodni sklepu Lumino: linia przychodu konsekwentnie rośnie z lewej do prawej, podczas gdy linia zysku wyraźnie spada."
                >
                  {[40, 85, 130, 175].map((y) => (
                    <line
                      key={y}
                      x1="20"
                      y1={y}
                      x2="460"
                      y2={y}
                      stroke="#eeeeee"
                      strokeWidth="1"
                    />
                  ))}
                  {/* Revenue line rising */}
                  <polyline
                    fill="none"
                    stroke="#17803d"
                    strokeWidth="3.5"
                    points="30,155 90,136 150,118 210,104 270,86 330,68 390,48 445,32"
                  />
                  {/* Profit line falling */}
                  <polyline
                    fill="none"
                    stroke="#bb251a"
                    strokeWidth="3.5"
                    points="30,66 90,74 150,96 210,110 270,124 330,142 390,162 445,176"
                  />
                  <circle cx="445" cy="32" r="5" fill="#17803d" />
                  <circle cx="445" cy="176" r="5" fill="#bb251a" />
                </svg>
                <p className="mt-3 text-xs text-[#525252]">
                  Opis wykresu: w trakcie 8 tygodni przychód rośnie tydzień po tygodniu, natomiast zysk netto spada w dół.
                </p>
              </div>
            </div>
          )}

          {/* STEP 2: DIAGNOSIS */}
          {state.step === 2 && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#0e6d3c] mb-1">
                    Krok 2 · Diagnoza w danych
                  </p>
                  <h3 className="font-heading text-2xl text-[#090909]">
                    Odkryj karty, aby znaleźć przyczyny spadku zysku
                  </h3>
                </div>
                <div className="bg-[#090909] text-[#3bed8f] font-mono text-xs px-4 py-2.5 self-start">
                  Odkryte przyczyny: {realCausesCount}/3
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 border border-[#e2e2e2]">
                {/* Card 1: Search SQL */}
                <div className="p-5 md:p-6 border-b md:border-r border-[#e2e2e2] bg-[#090909] text-white flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-heading text-lg text-white">
                        1. Wyszukiwarka sklepu
                      </h4>
                      {state.revealedCards.search && (
                        <span className="font-mono text-[11px] bg-[#014223] text-[#3bed8f] border border-[#0a8b48] px-2 py-0.5">
                          PRZYCZYNA 1
                        </span>
                      )}
                    </div>

                    {state.revealedCards.search ? (
                      <div className="space-y-3">
                        <pre className="font-mono text-[11px] sm:text-xs bg-[#161616] border border-[#1b1b1b] p-3 text-[#ffd64c] overflow-x-auto leading-relaxed">
{`SELECT query, searches, results_count
FROM site_search_logs
WHERE results_count = 0
ORDER BY searches DESC LIMIT 3;`}
                        </pre>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-white/90">
                          <li className="flex justify-between border-b border-[#1b1b1b] pb-1">
                            <span>„lampa sufitowa czarna”</span>
                            <span className="font-mono text-[#ffd64c]">0 wyników</span>
                          </li>
                          <li className="flex justify-between border-b border-[#1b1b1b] pb-1">
                            <span>„kinkiet łazienkowy”</span>
                            <span className="font-mono text-[#ffd64c]">0 wyników</span>
                          </li>
                          <li className="flex justify-between">
                            <span>„lampa nad stół”</span>
                            <span className="font-mono text-[#ffd64c]">0 wyników</span>
                          </li>
                        </ul>
                        <p className="text-xs text-[#3bed8f]">
                          Adnotacja: 0 wyników, produkt jest w ofercie (brak synonimów i filtrów).
                        </p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm text-white/65 font-light mb-5">
                          Sprawdź logi zapytań wpisywanych przez użytkowników w wyszukiwarce sklepu.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            playFeedbackCue(state.feedbackEnabled, "tap");
                            dispatch({
                              type: "REVEAL_CARD",
                              cardId: "search",
                              label: "Wyszukiwarka",
                            });
                          }}
                          className="btn-rigby-light"
                        >
                          <span>Sprawdź wyszukiwarkę</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card 2: Promotions & Margin */}
                <div className="p-5 md:p-6 border-b border-[#e2e2e2] bg-white flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-heading text-lg text-[#090909]">
                        2. Promocje i marża
                      </h4>
                      {state.revealedCards.margin && (
                        <span className="font-mono text-[11px] bg-[#effef5] text-[#0e6d3c] border border-[#0a8b48] px-2 py-0.5">
                          PRZYCZYNA 2
                        </span>
                      )}
                    </div>

                    {state.revealedCards.margin ? (
                      <div className="space-y-3">
                        <div
                          className="flex items-end gap-2 h-28 bg-[#f7f7f7] border border-[#e2e2e2] p-3"
                          role="img"
                          aria-label="Wykres marży tygodniowej: tygodnie z promocją T3, T5 i T7 mają wyraźnie niższą marżę niż pozostałe."
                        >
                          {[
                            { t: "T1", h: 78, promo: false },
                            { t: "T2", h: 75, promo: false },
                            { t: "T3", h: 32, promo: true },
                            { t: "T4", h: 74, promo: false },
                            { t: "T5", h: 26, promo: true },
                            { t: "T6", h: 76, promo: false },
                            { t: "T7", h: 30, promo: true },
                            { t: "T8", h: 72, promo: false },
                          ].map((bar) => (
                            <div
                              key={bar.t}
                              className="flex-1 h-full flex flex-col justify-end items-center gap-1"
                            >
                              <div
                                className={`w-full ${
                                  bar.promo ? "bg-[#bb251a]" : "bg-[#09b062]"
                                }`}
                                style={{ height: `${bar.h}%` }}
                              />
                              <span className="font-mono text-[10px] text-[#525252]">
                                {bar.t}
                              </span>
                            </div>
                          ))}
                        </div>
                        <p className="text-xs sm:text-sm text-[#090909]">
                          Tygodnie z promocją (T3, T5, T7, czerwone słupki) mają wyraźnie niższą marżę. Rabaty obejmują też produkty o niskim narzucie.
                        </p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm text-[#525252] font-light mb-5">
                          Porównaj marżę tygodniową w okresach z akcjami rabatowymi i bez promocji.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            playFeedbackCue(state.feedbackEnabled, "tap");
                            dispatch({
                              type: "REVEAL_CARD",
                              cardId: "margin",
                              label: "Promocje",
                            });
                          }}
                          className="btn-rigby-dark"
                        >
                          <span>Sprawdź marżę promocji</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card 3: Channels / Allegro */}
                <div className="p-5 md:p-6 border-b md:border-b-0 md:border-r border-[#e2e2e2] bg-white flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-heading text-lg text-[#090909]">
                        3. Kanały sprzedaży
                      </h4>
                      {state.revealedCards.channels && (
                        <span className="font-mono text-[11px] bg-[#effef5] text-[#0e6d3c] border border-[#0a8b48] px-2 py-0.5">
                          PRZYCZYNA 3
                        </span>
                      )}
                    </div>

                    {state.revealedCards.channels ? (
                      <div className="space-y-2.5 bg-[#effef5] border border-[#0a8b48] p-4">
                        <p className="text-sm font-medium text-[#014223]">
                          Feed produktowy gotowy, Allegro nieużywane.
                        </p>
                        <p className="text-xs sm:text-sm text-[#090909]">
                          Sklep posiada już poprawnie skonfigurowany feed produktowy, ale nie sprzedaje na Allegro, mimo wysokiego popytu na oświetlenie w tym kanale.
                        </p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm text-[#525252] font-light mb-5">
                          Sprawdź stan feedów produktowych oraz aktywne kanały marketplace.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            playFeedbackCue(state.feedbackEnabled, "tap");
                            dispatch({
                              type: "REVEAL_CARD",
                              cardId: "channels",
                              label: "Kanały sprzedaży",
                            });
                          }}
                          className="btn-rigby-dark"
                        >
                          <span>Sprawdź kanały</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card 4: Trap Card */}
                <div
                  className={`p-5 md:p-6 flex flex-col justify-between ${
                    state.revealedCards.traffic_trap
                      ? "bg-[#fffbeb] border border-[#f9a007]"
                      : "bg-[#f7f7f7]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-heading text-lg text-[#090909]">
                        4. Ruch z reklam spadł?
                      </h4>
                      {state.revealedCards.traffic_trap && (
                        <span className="font-mono text-[11px] bg-[#ffd64c] text-[#090909] border border-[#f9a007] px-2 py-0.5">
                          PUŁAPKA
                        </span>
                      )}
                    </div>

                    {state.revealedCards.traffic_trap ? (
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-[#090909]">
                          Nie. Ruch rośnie, więc zwiększanie budżetu reklamowego nie rozwiąże problemu.
                        </p>
                        <p className="text-xs text-[#525252]">
                          Dokładanie budżetu na Ads przy nieszczelnym sklepie i stratnych promocjach tylko powiększy problem.
                        </p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm text-[#525252] font-light mb-5">
                          Sprawdź, czy problemem jest spadek ruchu z płatnych kampanii.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            playFeedbackCue(state.feedbackEnabled, "warn");
                            dispatch({
                              type: "REVEAL_CARD",
                              cardId: "traffic_trap",
                              label: "Pułapka",
                            });
                          }}
                          className="border border-[#090909] bg-white hover:bg-[#ffd64c] text-[#090909] px-4 py-2.5 text-sm inline-flex items-center gap-2 cursor-pointer transition-colors"
                        >
                          <span>Sprawdź ruch z reklam</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => dispatch({ type: "GO_TO_STEP", step: 1 })}
                  className="text-sm text-[#525252] hover:text-[#090909] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Wróć</span>
                </button>

                <button
                  type="button"
                  disabled={!allCausesFound}
                  onClick={() => {
                    playFeedbackCue(state.feedbackEnabled, "success");
                    dispatch({ type: "GO_TO_STEP", step: 3 });
                  }}
                  className={`px-6 py-3.5 text-sm inline-flex items-center gap-2 transition-colors ${
                    allCausesFound
                      ? "btn-rigby-dark cursor-pointer"
                      : "bg-[#eeeeee] text-[#a3a3a3] border border-[#e2e2e2] cursor-not-allowed"
                  }`}
                >
                  <span>
                    {allCausesFound
                      ? "Ustal priorytety"
                      : `Odkryj wszystkie 3 przyczyny (${realCausesCount}/3)`}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PRIORITIES WITH 10-PT BUDGET */}
          {state.step === 3 && (
            <div>
              <div className="mb-6">
                <p className="font-mono text-xs uppercase tracking-wider text-[#0e6d3c] mb-1">
                  Krok 3 · Priorytety z budżetem
                </p>
                <h3 className="font-heading text-2xl text-[#090909]">
                  Wybierz zadania do sprintu (maksymalnie 10 punktów)
                </h3>
                <p className="text-sm font-light text-[#525252] mt-1">
                  Na desktopie możesz przeciągać karty między kolumnami albo użyć przycisków na każdej karcie (pełna obsługa klawiatury i dotyku).
                </p>
              </div>

              {/* Budget meter */}
              <div className="border border-[#e2e2e2] bg-[#f7f7f7] p-4 md:p-5 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="font-heading text-base md:text-lg text-[#090909]">
                    Budżet zespołu developerów:{" "}
                    <span
                      className={
                        overBudget ? "text-[#bb251a] font-medium" : "text-[#0e6d3c] font-medium"
                      }
                    >
                      {sprintPoints} / 10 pkt
                    </span>
                  </div>
                  <div className="text-xs text-[#525252]">
                    {overBudget
                      ? "Tech Lead: to nie zmieści się w budżecie sprintu"
                      : terazTasks.length === 0
                      ? "Dodaj przynajmniej jedno zadanie do kolumny „Teraz”."
                      : `Pozostało ${10 - sprintPoints} pkt zapasu w sprincie.`}
                  </div>
                </div>

                <div className="w-full md:w-80">
                  <div className="h-3 bg-[#e2e2e2] w-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-200 ${
                        overBudget ? "bg-[#bb251a]" : "bg-[#09b062]"
                      }`}
                      style={{ width: `${Math.min(100, (sprintPoints / 10) * 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between font-mono text-[11px] text-[#525252] mt-1">
                    <span>0 PKT</span>
                    <span>WYBRANO: {sprintPoints} PKT</span>
                    <span>LIMIT: 10 PKT</span>
                  </div>
                </div>
              </div>


              {/* Tech Lead reactions + impact on profit */}
              <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr] gap-0 border border-[#e2e2e2] border-b-0">
                <div className="flex items-start gap-3 p-4 bg-[#090909] text-white">
                  <span
                    className="w-9 h-9 shrink-0 bg-[#161616] border border-[#262626] flex items-center justify-center font-mono text-xs text-[#ffd64c]"
                    aria-hidden="true"
                  >
                    TL
                  </span>
                  <div key={tlLine.key} className="bubble-in" aria-live="polite">
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/50 mb-0.5">
                      Tech Lead
                    </p>
                    <p
                      className={`text-sm ${
                        tlLine.tone === "warn"
                          ? "text-[#ef5b5b]"
                          : tlLine.tone === "ok"
                            ? "text-[#3bed8f]"
                            : "text-white/90"
                      }`}
                    >
                      {tlLine.text}
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-white border-t lg:border-t-0 lg:border-l border-[#e2e2e2]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#525252] mb-2">
                    Przyczyny spadku zysku w sprincie
                  </p>
                  <div className="flex gap-1 mb-1.5" aria-hidden="true">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className={`h-2.5 flex-1 transition-colors duration-300 ${
                          i < causesInSprint ? "bg-[#09b062]" : "bg-[#eeeeee]"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[#090909] tabular-nums">
                    {causesInSprint}/3 usuwane
                    {noMetricPoints > 0 && (
                      <span className="text-[#bb251a]"> · {noMetricPoints} pkt bez metryki</span>
                    )}
                  </p>
                </div>
              </div>

              {/* 3 Columns Board */}
              <div
                key={shakeKey}
                className={`grid grid-cols-1 lg:grid-cols-3 border border-[#e2e2e2] ${shakeKey ? "shake-x" : ""}`}
              >
                {(["teraz", "pozniej", "nie_teraz"] as ColumnId[]).map((colId, colIdx) => {
                  const colTasks = LUMINO_TASKS.filter(
                    (t) => state.assignments[t.id] === colId
                  );
                  const colPoints = colTasks.reduce((s, t) => s + t.cost, 0);
                  const isTeraz = colId === "teraz";

                  return (
                    <div
                      key={colId}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (draggedTaskId) {
                          handleMove(draggedTaskId, colId);
                          setDraggedTaskId(null);
                        }
                      }}
                      className={`p-4 md:p-5 min-h-[260px] border-[#e2e2e2] ${
                        colIdx < 2 ? "border-b lg:border-b-0 lg:border-r" : ""
                      } ${
                        isTeraz
                          ? overBudget
                            ? "bg-[#fef3f2]"
                            : "bg-[#effef5]"
                          : "bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between border-b border-[#e2e2e2] pb-3 mb-4">
                        <h4 className="font-heading text-base text-[#090909]">
                          {COLUMN_NAMES[colId]}
                          {isTeraz ? " (sprint)" : ""}
                        </h4>
                        <span
                          className={`font-mono text-xs px-2 py-0.5 ${
                            isTeraz
                              ? overBudget
                                ? "bg-[#bb251a] text-white"
                                : "bg-[#09b062] text-white"
                              : "bg-[#eeeeee] text-[#090909]"
                          }`}
                        >
                          {colPoints} PKT
                        </span>
                      </div>

                      <div className="space-y-3">
                        {colTasks.length === 0 ? (
                          <div className="border border-dashed border-[#c6c6c6] p-5 text-center text-xs text-[#525252]">
                            Brak zadań w kolumnie „{COLUMN_NAMES[colId]}”.
                          </div>
                        ) : (
                          colTasks.map((task) => (
                            <article
                              key={task.id}
                              draggable
                              onDragStart={() => setDraggedTaskId(task.id)}
                              onDragEnd={() => setDraggedTaskId(null)}
                              className="bg-white border border-[#e2e2e2] p-4 shadow-none cursor-grab active:cursor-grabbing"
                            >
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <h5 className="font-heading text-sm md:text-[15px] text-[#090909]">
                                  {task.title}
                                </h5>
                                <span className="font-mono text-xs bg-[#090909] text-white px-2 py-0.5 shrink-0">
                                  {task.cost} pkt
                                </span>
                              </div>
                              <dl className="text-xs text-[#525252] space-y-1 mb-3">
                                <div>
                                  <dt className="inline font-medium text-[#090909]">
                                    Po co:{" "}
                                  </dt>
                                  <dd className="inline">{task.purpose}</dd>
                                </div>
                                <div>
                                  <dt className="inline font-medium text-[#090909]">
                                    Jak zmierzymy:{" "}
                                  </dt>
                                  <dd className="inline">{task.metric}</dd>
                                </div>
                              </dl>

                              {/* Keyboard & Tap column buttons */}
                              <div
                                className="grid grid-cols-3 border border-[#e2e2e2]"
                                role="group"
                                aria-label={`Przypisz zadanie ${task.title}`}
                              >
                                {(["teraz", "pozniej", "nie_teraz"] as ColumnId[]).map(
                                  (targetCol, bIdx) => {
                                    const activeCol = state.assignments[task.id] === targetCol;
                                    return (
                                      <button
                                        key={targetCol}
                                        type="button"
                                        onClick={() => handleMove(task.id, targetCol)}
                                        aria-pressed={activeCol}
                                        className={`py-1.5 px-1 text-[11px] font-medium transition-colors cursor-pointer ${
                                          bIdx < 2 ? "border-r border-[#e2e2e2]" : ""
                                        } ${
                                          activeCol
                                            ? "bg-[#090909] text-white"
                                            : "bg-[#f7f7f7] text-[#525252] hover:bg-[#ffd64c] hover:text-[#090909]"
                                        }`}
                                      >
                                        {COLUMN_NAMES[targetCol]}
                                      </button>
                                    );
                                  }
                                )}
                              </div>
                            </article>
                          ))
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => dispatch({ type: "GO_TO_STEP", step: 2 })}
                  className="text-sm text-[#525252] hover:text-[#090909] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Wróć do diagnozy</span>
                </button>

                <button
                  type="button"
                  disabled={overBudget || terazTasks.length === 0}
                  onClick={() => {
                    playFeedbackCue(state.feedbackEnabled, "success");
                    dispatch({ type: "GO_TO_STEP", step: 4 });
                  }}
                  className={`px-6 py-3.5 text-sm inline-flex items-center gap-2 transition-colors ${
                    !overBudget && terazTasks.length > 0
                      ? "btn-rigby-dark cursor-pointer"
                      : "bg-[#eeeeee] text-[#a3a3a3] border border-[#e2e2e2] cursor-not-allowed"
                  }`}
                >
                  <span>Pokaż plan klientowi</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: CLIENT VIDEO CALL */}
          {state.step === 4 && (
            <div>
              <div className="mb-6">
                <p className="font-mono text-xs uppercase tracking-wider text-[#0e6d3c] mb-1">
                  Krok 4 · Rozmowa z klientem
                </p>
                <h3 className="font-heading text-2xl text-[#090909]">
                  Decyzje prostym językiem, nie surowe raporty
                </h3>
              </div>

              <div className="bg-[#090909] text-white border border-[#1b1b1b] p-5 md:p-8 grid grid-cols-1 lg:grid-cols-[0.42fr_0.58fr] gap-6 items-stretch">
                {/* Video call participant tiles */}
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                  <div className="bg-[#161616] border border-[#1b1b1b] p-4 flex items-center justify-between">
                    <div>
                      <div className="font-heading text-base text-white">
                        Ola (Właścicielka Lumino)
                      </div>
                      <div className="text-xs text-[#3bed8f] font-mono">
                        SŁUCHA PLANU
                      </div>
                    </div>
                    <Video className="w-5 h-5 text-white/50" aria-hidden="true" />
                  </div>
                  <div className="bg-[#161616] border border-[#1b1b1b] p-4 flex items-center justify-between">
                    <div>
                      <div className="font-heading text-base text-white">
                        Ty jako Product Lead
                      </div>
                      <div className="text-xs text-[#ffd64c] font-mono">
                        PREZENTACJA ({sprintPoints} / 10 PKT)
                      </div>
                    </div>
                    <span className="w-2.5 h-2.5 bg-[#09b062]" />
                  </div>
                </div>

                {/* Plain-language plan for client */}
                <div className="bg-white text-[#090909] p-6 flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-xs uppercase text-[#0e6d3c] mb-2">
                      Plan na najbliższy sprint
                    </div>
                    <h4 className="font-heading text-xl mb-4">
                      „Oto co robimy w pierwszej kolejności i dlaczego:”
                    </h4>
                    <ol className="space-y-3 mb-6">
                      {terazTasks.map((task, idx) => (
                        <li
                          key={task.id}
                          className="p-3.5 bg-[#f7f7f7] border border-[#e2e2e2] text-sm md:text-base"
                        >
                          <strong className="font-medium">
                            {idx + 1}. {task.clientLabel}
                          </strong>
                          <span className="block text-xs text-[#525252] mt-0.5">
                            Pomiar po wdrożeniu: {task.metric}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#eeeeee]">
                    <span className="bubble-in text-sm text-[#090909] bg-[#fffbeb] border border-[#ffd64c] px-3 py-2 max-w-md">
                      <strong className="font-medium">Ola:</strong> „{olaLine}”
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        playFeedbackCue(state.feedbackEnabled, "success");
                        trackSiteEvent("game_complete", {
                          points: sprintPoints,
                          exactMatch: isExactMatchWithMateusz,
                        });
                        dispatch({ type: "ACCEPT_CLIENT_PLAN" });
                        collectEvidence("sim");
                        if (causesInSprint === 3 && noMetricPoints === 0) setConfetti((c) => c + 1);
                      }}
                      className="btn-rigby-dark"
                    >
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Akceptuję</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => dispatch({ type: "GO_TO_STEP", step: 3 })}
                  className="text-sm text-[#525252] hover:text-[#090909] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Wróć do priorytetów</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: COMPARISON + POST-DEPLOYMENT OUTCOME */}
          {state.step === 5 && (
            <div>
              <SquareConfetti fire={confetti} />
              <div className="bg-[#090909] text-white border border-[#1b1b1b] mb-6 grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr]">
                <div className="p-5 md:p-7 border-b md:border-b-0 md:border-r border-[#1b1b1b]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#ffd64c] mb-2">
                    Twój wynik · sklep Lumino
                  </p>
                  <p className="pop-in inline-block font-heading text-2xl md:text-[34px] leading-tight uppercase text-white">
                    {scoreTitle}
                  </p>
                  <p className="mt-2 text-sm font-light text-white/65 max-w-lg">
                    {causesInSprint === 3 && noMetricPoints === 0
                      ? "Wszystkie trzy przyczyny w sprincie, zero punktów na pomysły bez metryki. Tak pracowałbym z Waszymi klientami."
                      : "Wynik zależy od tego, ile przyczyn z diagnozy trafiło do sprintu i ile punktów poszło na pomysły bez metryki."}
                  </p>
                </div>
                <dl className="grid grid-cols-3 md:grid-cols-1 divide-x md:divide-x-0 md:divide-y divide-[#1b1b1b]">
                  <div className="p-4 md:px-6">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/50">Przyczyny</dt>
                    <dd className={`font-heading text-xl tabular-nums ${causesInSprint === 3 ? "text-[#3bed8f]" : "text-white"}`}>
                      {causesInSprint}/3
                    </dd>
                  </div>
                  <div className="p-4 md:px-6">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/50">Bez metryki</dt>
                    <dd className={`font-heading text-xl tabular-nums ${noMetricPoints === 0 ? "text-[#3bed8f]" : "text-[#ef5b5b]"}`}>
                      {noMetricPoints} pkt
                    </dd>
                  </div>
                  <div className="p-4 md:px-6">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/50">Budżet</dt>
                    <dd className="font-heading text-xl tabular-nums text-white">{sprintPoints}/10</dd>
                  </div>
                </dl>
              </div>
              <div className="bg-[#09b062] text-[#090909] border border-[#0a8b48] p-5 md:p-6 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="inline-block bg-[#090909] text-[#3bed8f] font-mono text-xs px-2.5 py-1 mb-2">
                    Krok 5 · Twój plan vs plan Mateusza
                  </span>
                  <h3 className="font-heading text-2xl md:text-3xl text-[#090909]">
                    {isExactMatchWithMateusz
                      ? "Mamy podobne priorytety."
                      : "Wybrałeś inaczej, chętnie usłyszę dlaczego."}
                  </h3>
                  <p className="text-sm text-[#090909]/85 mt-1">
                    {isExactMatchWithMateusz
                      ? "Chętnie porównam je na żywo podczas Waszego ćwiczenia case'owego."
                      : "Porównaj poniżej uzasadnienia dla każdego zadania i przejdźmy przez to na żywo podczas ćwiczenia case'owego."}
                  </p>
                </div>
                <div className="bg-white border border-[#0a8b48] px-4 py-2.5 font-mono text-xs shrink-0">
                  Twój sprint: {sprintPoints}/10 pkt · Plan Mateusza: 8/10 pkt
                </div>
              </div>

              {/* 2-column comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 border border-[#e2e2e2] mb-6">
                <div className="p-5 md:p-6 border-b md:border-b-0 md:border-r border-[#e2e2e2]">
                  <h4 className="font-heading text-lg mb-4">
                    Twój wybór na ten sprint ({sprintPoints} pkt)
                  </h4>
                  <ul className="space-y-2.5">
                    {terazTasks.map((t) => (
                      <li
                        key={t.id}
                        className={`p-3 border text-sm flex items-center justify-between ${
                          t.mateuszColumn === "teraz"
                            ? "bg-[#effef5] border-[#0a8b48]"
                            : "bg-[#fffbeb] border-[#f9a007]"
                        }`}
                      >
                        <span>✓ {t.title}</span>
                        <span className="font-mono text-xs">{t.cost} pkt</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 md:p-6 bg-[#f7f7f7]">
                  <h4 className="font-heading text-lg mb-4">
                    Plan Mateusza (8 pkt)
                  </h4>
                  <ul className="space-y-2.5 mb-4">
                    {LUMINO_TASKS.filter((t) => t.mateuszColumn === "teraz").map(
                      (t) => (
                        <li
                          key={t.id}
                          className="p-3 bg-white border border-[#0a8b48] text-sm flex items-center justify-between"
                        >
                          <span>
                            <strong>Teraz:</strong> {t.title}
                          </span>
                          <span className="font-mono text-xs">{t.cost} pkt</span>
                        </li>
                      )
                    )}
                  </ul>
                  <div className="p-3.5 bg-white border border-[#e2e2e2] text-xs text-[#525252] space-y-1">
                    <div>
                      <strong className="text-[#090909]">Nie teraz:</strong>{" "}
                      Przebudowa całej strony głównej (6 pkt) oraz aplikacja AR do całego katalogu (8 pkt).
                    </div>
                  </div>
                </div>
              </div>

              {/* Reasons for any differences (or key rationales) */}
              <div className="border border-[#e2e2e2] p-5 md:p-6 mb-6 bg-white">
                <h4 className="font-heading text-base md:text-lg mb-3">
                  {differences.length > 0
                    ? "Różnice między planami i moje uzasadnienie"
                    : "Dlaczego właśnie taki zestaw zadań"}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(differences.length > 0
                    ? differences
                    : LUMINO_TASKS.filter((t) => t.mateuszColumn === "nie_teraz")
                  ).map((item) => (
                    <div
                      key={item.id}
                      className="p-4 bg-[#f7f7f7] border border-[#eeeeee] text-xs md:text-sm"
                    >
                      <div className="font-medium text-[#090909] mb-1">
                        {item.title} ({item.cost} pkt)
                      </div>
                      <p className="text-[#525252]">{item.mateuszReason}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Post-deployment screen */}
              <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] border border-[#e2e2e2] mb-6">
                <div className="p-5 md:p-6 border-b lg:border-b-0 lg:border-r border-[#e2e2e2] bg-[#f7f7f7]">
                  <div className="font-mono text-xs uppercase text-[#0e6d3c] mb-2">
                    Po wdrożeniu · weryfikacja w danych
                  </div>
                  <h4 className="font-heading text-lg mb-4">
                    Test A/B wyszukiwarki i zysk po wdrożeniu
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* A/B bar comparison without fake numbers */}
                    <div className="bg-white border border-[#e2e2e2] p-4">
                      <div className="text-xs font-medium mb-3">
                        Test A/B: konwersja z wyszukiwarki
                      </div>
                      <div className="flex items-end gap-4 h-24 pt-2">
                        <div className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                          <div className="w-full h-1/2 bg-[#c6c6c6]" />
                          <span className="font-mono text-[11px]">Wariant A</span>
                        </div>
                        <div className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                          <div className="w-full h-full bg-[#09b062]" />
                          <span className="font-mono text-[11px] font-bold text-[#0e6d3c]">
                            Wariant B (wygrywa)
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Profit trending up */}
                    <div className="bg-white border border-[#e2e2e2] p-4">
                      <div className="text-xs font-medium mb-2">
                        Zysk tygodniowy po zmianach
                      </div>
                      <svg
                        viewBox="0 0 220 90"
                        className="w-full h-20"
                        role="img"
                        aria-label="Wykres po wdrożeniu: zysk sklepu odbija i konsekwentnie rośnie."
                      >
                        <polyline
                          fill="none"
                          stroke="#bb251a"
                          strokeWidth="2.5"
                          strokeDasharray="4 3"
                          points="10,25 55,48 100,66"
                        />
                        <polyline
                          fill="none"
                          stroke="#09b062"
                          strokeWidth="3.5"
                          points="100,66 140,46 175,30 210,16"
                        />
                        <circle cx="210" cy="16" r="4" fill="#09b062" />
                      </svg>
                      <div className="text-[11px] text-[#0e6d3c] font-mono">
                        Zysk odbija w górę ↑
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-[#ffd64c] flex flex-col justify-center">
                  <div className="font-mono text-xs uppercase text-[#090909] mb-2">
                    Następny krok
                  </div>
                  <div className="font-heading text-xl text-[#090909] mb-2">
                    Plan na kolejny kwartał z zespołem
                  </div>
                  <p className="text-xs text-[#090909]/80">
                    Gdy fundamenty działają i marża jest bezpieczna, planujemy kolejne wdrożenia, które klient rozwija dalej z zespołem Rigby.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShakeKey(0);
                      dispatch({ type: "RESET" });
                    }}
                    className="border border-[#e2e2e2] bg-white hover:bg-[#f7f7f7] px-4 py-3 text-sm inline-flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Zagraj jeszcze raz</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      trackSiteEvent("share_simulation");
                      handleShare();
                    }}
                    className="border border-[#090909] bg-white hover:bg-[#ffd64c] px-4 py-3 text-sm inline-flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <Share2 className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {shareCopied
                        ? "Skopiowano link (#symulacja)"
                        : "Udostępnij wynik zespołowi"}
                    </span>
                  </button>
                </div>

                <a href="#kontakt" className="btn-rigby-dark">
                  <span>Porozmawiajmy</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
    </MotionConfig>
  );
}
