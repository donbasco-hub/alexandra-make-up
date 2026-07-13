import { track } from "@vercel/analytics";

export const COOKIE_CONSENT_STORAGE_KEY = "amu-cookie-consent";

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY) === "accepted";
}

/** Fires a Vercel Analytics custom event, but only once the visitor has accepted cookies. */
export function trackWithConsent(event: string, data?: Record<string, string | number | boolean>) {
  if (!hasAnalyticsConsent()) return;
  track(event, data);
}
