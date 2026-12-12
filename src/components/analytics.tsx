"use client";
// Google Analytics for shakshi.si (GA4 property "shakshi.si", measurement ID G-QPBML47K4S, on
// admin.fynolabs@gmail.com, made 12 Dec 2026).
// - Runs only on shakshi.si, never on localhost or *.vercel.app previews.
// - Nothing from Google loads until the visitor taps "Allow". The choice is kept in the `sp_consent`
//   cookie for a year.
// - A page view is sent on the first page and on every route change.
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-QPBML47K4S";
const LIVE_HOSTS = ["shakshi.si", "www.shakshi.si"];

type Choice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function readChoice(): Choice | null {
  const m = document.cookie.match(/(?:^|;\s*)sp_consent=(granted|denied)/);
  return m ? (m[1] as Choice) : null;
}

let loaded = false;
function loadGtag() {
  if (loaded) return;
  loaded = true;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js reads `arguments` objects, not arrays.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { send_page_view: false });
}

export function Analytics() {
  const pathname = usePathname();
  const [live, setLive] = useState(false);
  const [choice, setChoice] = useState<Choice | null | undefined>(undefined);

  useEffect(() => {
    setLive(LIVE_HOSTS.includes(window.location.hostname));
    setChoice(readChoice());
  }, []);

  useEffect(() => {
    if (!live || choice !== "granted") return;
    loadGtag();
    window.gtag?.("event", "page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [live, choice, pathname]);

  if (!live || choice !== null) return null;

  const decide = (c: Choice) => {
    document.cookie = `sp_consent=${c}; path=/; max-age=${365 * 86400}; SameSite=Lax; Secure`;
    setChoice(c);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookies"
      className="fixed inset-x-4 bottom-4 z-50 ml-auto flex max-w-[34rem] flex-wrap items-center gap-x-5 gap-y-3 rounded-xl border border-black/10 bg-white px-5 py-4 text-[15px] text-muted shadow-lg"
    >
      <p className="min-w-[15rem] flex-1">May I count this visit with Google Analytics? It sets a few cookies.</p>
      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={() => decide("denied")}
          className="rounded-full border border-black/15 px-4 py-2 text-sm text-ink hover:bg-black/5"
        >
          No thanks
        </button>
        <button
          type="button"
          onClick={() => decide("granted")}
          className="rounded-full bg-ink px-4 py-2 text-sm text-white hover:opacity-90"
        >
          Allow
        </button>
      </div>
    </div>
  );
}
