/**
 * Server startup instrumentation (Next.js `register` hook).
 *
 * Delegates to src/instrumentation-node.ts only in the Node.js runtime so
 * Next.js completely eliminates OpenTelemetry / @posthog/ai from the Edge bundle.
 */

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { registerNodeInstrumentation } = await import(
      "./instrumentation-node"
    );
    await registerNodeInstrumentation();
  }
}
