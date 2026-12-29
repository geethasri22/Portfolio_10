"use client";

import { useEffect } from "react";

const VISITOR_KEY = "gss_portfolio_visitor_id";
const SESSION_KEY = "gss_portfolio_session_id";

function generateRandomId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `v-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

export function getAnonymousVisitorId(): string {
  if (typeof window === "undefined") return "";
  let id = window.localStorage.getItem(VISITOR_KEY);
  if (!id) {
    id = generateRandomId();
    window.localStorage.setItem(VISITOR_KEY, id);
  }
  return id;
}

export function getSessionToken(): string {
  if (typeof window === "undefined") return "";
  let token = window.sessionStorage.getItem(SESSION_KEY);
  if (!token) {
    token = generateRandomId();
    window.sessionStorage.setItem(SESSION_KEY, token);
  }
  return token;
}

export function VisitorTracker() {
  useEffect(() => {
    const anonymousId = getAnonymousVisitorId();
    const sessionToken = getSessionToken();
    if (!anonymousId || !sessionToken) return;

    const startedAt = Date.now();
    const referrer = document.referrer || "direct";
    const pagePath = window.location.pathname || "/";

    const sendTrack = (
      section?: string,
      recordPageView = true,
      useBeacon = false
    ) => {
      const durationSeconds = Math.max(
        0,
        Math.round((Date.now() - startedAt) / 1000)
      );

      const payload = JSON.stringify({
        anonymousId,
        sessionToken,
        pagePath,
        section,
        referrer,
        durationSeconds,
        recordPageView,
      });

      if (useBeacon && navigator.sendBeacon) {
        const blob = new Blob([payload], { type: "application/json" });
        navigator.sendBeacon("/api/track", blob);
        return;
      }

      void fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {
        // Silent failure: analytics must never disrupt user browsing
      });
    };

    // Initial visit record
    sendTrack("home", true);

    // Periodic duration heartbeat every 30s while tab is visible
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        sendTrack(undefined, false);
      }
    }, 30000);

    // Track meaningful section views without spamming
    const seenSections = new Set<string>(["home"]);
    const sectionIds = [
      "about",
      "skills",
      "projects",
      "experience",
      "education",
      "certifications",
      "achievements",
      "contact",
    ];
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !seenSections.has(entry.target.id)) {
            seenSections.add(entry.target.id);
            sendTrack(entry.target.id, true);
          }
        }
      },
      { threshold: 0.35 }
    );
    els.forEach((el) => observer.observe(el));

    const handleVisibility = () => {
      if (document.visibilityState === "hidden") {
        sendTrack(undefined, false, true);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.clearInterval(interval);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return null;
}
