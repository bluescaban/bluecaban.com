"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import posthog from "posthog-js";
import { ANALYTICS_EVENTS, captureEvent } from "@/lib/analytics";

/**
 * Cookieless PostHog provider (Build Plan §19.4):
 * - persistence: "memory" → no cookies are ever set
 * - autocapture off; pageviews are captured manually per route change
 * - heatmaps enabled; session replay masks all text inputs
 * - clicks on [data-contact-intent] / [data-track-event] elements are
 *   captured via delegation, so server-rendered pages need no client JS
 */
export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const initialized = useRef(false);

  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    if (!key && process.env.NODE_ENV === "development") {
      console.error(
        "NEXT_PUBLIC_POSTHOG_KEY variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_KEY is configured"
      );
    }
    if (!key || initialized.current) return;
    initialized.current = true;

    posthog.init(key, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
      persistence: "memory",
      autocapture: false,
      capture_pageview: false,
      capture_exceptions: true,
      enable_heatmaps: true,
      session_recording: {
        maskAllInputs: true,
      },
    });
  }, []);

  useEffect(() => {
    if (!pathname || !initialized.current) return;
    captureEvent(ANALYTICS_EVENTS.pageview, {
      $current_url: window.location.href,
      path: pathname,
    });
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const intentEl = target.closest<HTMLElement>("[data-contact-intent]");
      if (intentEl?.dataset.contactIntent) {
        captureEvent(ANALYTICS_EVENTS.contactIntentClick, {
          intent: intentEl.dataset.contactIntent,
        });
        return;
      }

      const trackedEl = target.closest<HTMLElement>("[data-track-event]");
      const eventName = trackedEl?.dataset.trackEvent;
      if (trackedEl && eventName) {
        let properties: Record<string, string> = {};
        const raw = trackedEl.dataset.trackProps;
        if (raw) {
          try {
            properties = JSON.parse(raw) as Record<string, string>;
          } catch {
            properties = {};
          }
        }
        captureEvent(eventName, properties);
      }
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return <>{children}</>;
}
