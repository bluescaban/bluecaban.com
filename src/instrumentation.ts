export async function register() {
  // PostHog log export is Node-only; the edge runtime (middleware) is skipped.
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { postHogLog } = await import("./lib/posthog-logs");
    postHogLog("info", "Next.js server started", {
      node_env: process.env.NODE_ENV ?? "unknown",
    });
  }
}
