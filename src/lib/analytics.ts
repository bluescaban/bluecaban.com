/**
 * PostHog event helpers (Build Plan §19.4).
 *
 * Cookieless by configuration: the provider in PostHogProvider initializes
 * posthog-js with memory persistence, so no cookies are set. Every helper is
 * a no-op when NEXT_PUBLIC_POSTHOG_KEY is unset (local dev) or during SSR.
 */

import posthog from "posthog-js";

export { ANALYTICS_EVENTS } from "./analytics-shared";

type EventProperties = Record<string, string | number | boolean | undefined>;

export function captureEvent(
  event: string,
  properties: EventProperties = {}
): void {
  if (typeof window === "undefined") return;
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
  posthog.capture(event, properties);
}
