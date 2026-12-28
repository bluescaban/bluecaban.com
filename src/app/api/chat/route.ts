import { anthropic } from "@ai-sdk/anthropic";
import { after } from "next/server";
import { streamText } from "ai";
import { NextResponse } from "next/server";
import { z } from "zod";
import { flushPosthogAiTelemetry } from "@/instrumentation-node";
import {
  buildAssistantSystemPrompt,
} from "@/lib/assistant-corpus";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ChatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(2000),
      })
    )
    .min(1)
    .max(12),
});

// Best-effort in-memory rate limiting: 10 requests / minute / IP.
// (Vercel Firewall/BotID remain the platform-level defense; this caps spend.)
const RATE_LIMIT = 10;
const WINDOW_MS = 60_000;
const hits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > RATE_LIMIT;
}

function hashString(input: string): string {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) | 0;
  }
  return Math.abs(hash).toString(36);
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Rate limit reached. Please try again in a minute." },
      { status: 429 }
    );
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      {
        error:
          "AI assistant is not configured yet. You can reach Blue via the contact page.",
        contactUrl: "/contact",
        resumeUrl: "/resume",
      },
      { status: 503 }
    );
  }

  let parsed: z.infer<typeof ChatRequestSchema>;
  try {
    parsed = ChatRequestSchema.parse(await request.json());
  } catch {
    return NextResponse.json(
      { error: "Invalid chat request." },
      { status: 400 }
    );
  }

  const distinctId =
    request.headers.get("x-distinct-id") ?? `visitor-${hashString(ip)}`;
  const sessionId =
    request.headers.get("x-chat-session") ?? crypto.randomUUID();

  const modelId = process.env.ANTHROPIC_MODEL ?? "claude-sonnet-5-6";

  const result = streamText({
    model: anthropic(modelId),
    system: buildAssistantSystemPrompt(),
    messages: parsed.messages,
    maxOutputTokens: 600,
    runtimeContext: {
      distinctId,
      sessionId,
      traceName: "portfolio-assistant",
      properties: { environment: process.env.NODE_ENV ?? "production" },
    },
    telemetry: {
      functionId: "portfolio-assistant",
      includeRuntimeContext: {
        distinctId: true,
        sessionId: true,
        traceName: true,
        properties: true,
      },
    },
  });

  // Request-scoped runtime: flush AI spans before the lifecycle ends.
  after(() => flushPosthogAiTelemetry());

  return new Response(result.textStream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
