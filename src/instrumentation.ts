/**
 * Server startup instrumentation (Next.js `register` hook).
 *
 * Sets up PostHog AI Observability for the Vercel AI SDK v7 via
 * OpenTelemetry: every future LLM call (e.g. the Portfolio AI Assistant's
 * /api/chat route, built in Phase 1 item 4) is traced with token counts,
 * latency, and cost. Callers pass `runtimeContext` (distinctId, sessionId,
 * traceName) + `telemetry.includeRuntimeContext` and must await
 * `flushPosthogAiTelemetry()` before the request lifecycle ends
 * (request-scoped runtimes), e.g. via `after()` from next/server.
 *
 * SDK imports are dynamic and Node-runtime-only, and the tracer provider
 * comes from @opentelemetry/sdk-trace rather than the full NodeSDK, whose
 * gRPC exporters pull in Node builtins that cannot be bundled for the Edge
 * instrumentation runtime. A missing PostHog key never breaks boot:
 * production no-ops, other environments log a warning.
 */

import type { PostHogSpanProcessor } from "@posthog/ai/otel";

export let posthogSpanProcessor: PostHogSpanProcessor | undefined;

let started = false;

export async function flushPosthogAiTelemetry(): Promise<void> {
  await posthogSpanProcessor?.forceFlush();
}

export async function register() {
  if (started) return;
  started = true;

  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const token = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host =
    process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";

  if (!token) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "NEXT_PUBLIC_POSTHOG_KEY variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_KEY is configured"
      );
    }
    return;
  }

  const [
    { TracerProvider },
    { AsyncLocalStorageContextManager },
    { resourceFromAttributes },
    { PostHogSpanProcessor },
    otelModule,
    aiModule,
    api,
  ] = await Promise.all([
    import("@opentelemetry/sdk-trace"),
    import("@opentelemetry/context-async-hooks"),
    import("@opentelemetry/resources"),
    import("@posthog/ai/otel"),
    import("@ai-sdk/otel"),
    import("ai"),
    import("@opentelemetry/api"),
  ]);

  posthogSpanProcessor = new PostHogSpanProcessor({
    projectToken: token,
    host,
  });

  const provider = new TracerProvider({
    resource: resourceFromAttributes({
      "service.name": "bluecaban-com",
    }),
    spanProcessors: [posthogSpanProcessor],
  });
  const contextManager = new AsyncLocalStorageContextManager();
  contextManager.enable();
  api.context.setGlobalContextManager(contextManager);
  api.trace.setGlobalTracerProvider(provider);

  aiModule.registerTelemetry(
    new otelModule.OpenTelemetry({
      enrichSpan: ({ runtimeContext }) => ({
        environment:
          typeof runtimeContext?.properties === "object" &&
          runtimeContext.properties !== null &&
          "environment" in runtimeContext.properties &&
          typeof runtimeContext.properties.environment === "string"
            ? runtimeContext.properties.environment
            : undefined,
        "posthog.distinct_id":
          typeof runtimeContext?.distinctId === "string"
            ? runtimeContext.distinctId
            : undefined,
        $ai_session_id:
          typeof runtimeContext?.sessionId === "string"
            ? runtimeContext.sessionId
            : undefined,
        $ai_trace_name:
          typeof runtimeContext?.traceName === "string"
            ? runtimeContext.traceName
            : undefined,
        $groups:
          typeof runtimeContext?.groups === "object" &&
          runtimeContext.groups !== null &&
          !Array.isArray(runtimeContext.groups)
            ? JSON.stringify(runtimeContext.groups)
            : undefined,
      }),
    })
  );
}
