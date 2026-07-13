"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { COOKIE_CONSENT_STORAGE_KEY as STORAGE_KEY } from "@/lib/consent";

type Consent = "accepted" | "rejected";

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): Consent | null {
  return window.localStorage.getItem(STORAGE_KEY) as Consent | null;
}

function getServerSnapshot(): Consent | null {
  return null;
}

function setConsent(value: Consent) {
  window.localStorage.setItem(STORAGE_KEY, value);
  listeners.forEach((callback) => callback());
}

export function CookieConsent({ analyticsEnabled }: { analyticsEnabled: boolean }) {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const showAnalytics = analyticsEnabled && consent === "accepted";

  return (
    <>
      {showAnalytics ? (
        <>
          <Analytics />
          <SpeedInsights />
        </>
      ) : null}

      {consent === null ? (
        <div
          role="dialog"
          aria-label="Consimțământ cookie-uri"
          className="border-nude-soft bg-pearl/98 fixed inset-x-0 bottom-0 z-50 border-t px-5 py-5 backdrop-blur"
        >
          <div className="container-editorial flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <p className="text-espresso-soft max-w-2xl text-sm">
              Folosim cookie-uri strict necesare pentru funcționarea site-ului și, doar cu acordul
              tău, cookie-uri de analiză pentru a înțelege cum este folosit site-ul. Poți afla mai
              multe în{" "}
              <Link href="/politica-cookies" className="underline underline-offset-2">
                politica de cookies
              </Link>
              .
            </p>
            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => setConsent("rejected")}
                className="border-espresso text-espresso border px-5 py-2.5 text-sm"
              >
                Refuz
              </button>
              <button
                type="button"
                onClick={() => setConsent("accepted")}
                className="bg-espresso text-pearl px-5 py-2.5 text-sm"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
