"use client";

import { track } from "@vercel/analytics";

export type AnalyticsEvent =
  | "film_play"
  | "game_start"
  | "game_complete"
  | "email_click"
  | "cv_download"
  | "phone_click"
  | "share_simulation";

function getRefSource(): string {
  if (typeof window === "undefined") return "direct";
  const params = new URLSearchParams(window.location.search);
  return params.get("r") || "direct";
}

export function trackSiteEvent(
  event: AnalyticsEvent,
  extra?: Record<string, string | number | boolean>
): void {
  try {
    track(event, {
      ref: getRefSource(),
      ...extra,
    });
  } catch {
    // Non-blocking analytics
  }
}
