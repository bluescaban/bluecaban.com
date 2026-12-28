import { SeverityNumber, type Logger } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import {
  BatchLogRecordProcessor,
  LoggerProvider,
} from "@opentelemetry/sdk-logs";

// Dedicated PostHog log exporter. Only lines emitted through `postHogLog`
// leave the app; the app's existing console/other logging is untouched.

type LogAttributes = Record<string, string | number | boolean>;

let provider: LoggerProvider | null = null;
let logger: Logger | null = null;
let initialized = false;

function init() {
  if (initialized) return;
  initialized = true;

  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;
  const missing = !key
    ? "NEXT_PUBLIC_POSTHOG_KEY"
    : !host
      ? "NEXT_PUBLIC_POSTHOG_HOST"
      : null;

  if (missing) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
      );
    }
    return;
  }

  try {
    provider = new LoggerProvider({
      resource: resourceFromAttributes({ "service.name": "bluecaban-web" }),
      processors: [
        new BatchLogRecordProcessor({
          exporter: new OTLPLogExporter({
            url: `${host!.replace(/\/$/, "")}/i/v1/logs`,
            headers: {
              Authorization: `Bearer ${key}`,
              "Content-Type": "application/json",
            },
          }),
        }),
      ],
    });
    // Take the logger from the provider we built, not the global `logs` API.
    logger = provider.getLogger("bluecaban-web");

    // Flush only at shutdown, with a bounded wait.
    const shutdown = () => {
      void Promise.race([
        provider?.shutdown(),
        new Promise((resolve) => setTimeout(resolve, 3000)),
      ]).catch(() => {});
    };
    process.once("SIGTERM", shutdown);
  } catch {
    provider = null;
    logger = null;
  }
}

/** Emit a log line to PostHog Logs. Never throws and never waits on delivery. */
export function postHogLog(
  severity: "info" | "warn" | "error",
  body: string,
  attributes?: LogAttributes,
) {
  try {
    init();
    logger?.emit({
      body,
      severityNumber:
        severity === "error"
          ? SeverityNumber.ERROR
          : severity === "warn"
            ? SeverityNumber.WARN
            : SeverityNumber.INFO,
      severityText: severity.toUpperCase(),
      attributes,
    });
  } catch {
    // Logging must never affect the app.
  }
}

/** Flush buffered lines; safe to call from `after()` in short-lived handlers. */
export async function flushPostHogLogs() {
  try {
    await Promise.race([
      provider?.forceFlush(),
      new Promise((resolve) => setTimeout(resolve, 2000)),
    ]);
  } catch {
    // Ignore delivery failures.
  }
}
