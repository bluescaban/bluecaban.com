/**
 * User-Agent bot classification (Build Plan §19.4).
 *
 * Used by middleware to tag every request as one of four categories and
 * report non-human traffic as `bot_seen` events in PostHog. This complements
 * — never replaces — Vercel Firewall's verified-bot handling: classification
 * here is for observability only and never blocks a request.
 */

export type BotCategory = "human" | "search_bot" | "ai_crawler" | "suspicious_bot";

export const BOT_CATEGORY_INFO: Record<
  BotCategory,
  { label: string; description: string }
> = {
  human: {
    label: "Human",
    description: "Browser user agents (Chrome, Safari, Firefox, Edge, mobile WebKit).",
  },
  search_bot: {
    label: "Good Search Bot",
    description: "Verified search crawlers (Googlebot, Bingbot, Applebot and peers).",
  },
  ai_crawler: {
    label: "Verified AI Crawler",
    description:
      "AI answer/search crawlers (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, ChatGPT-User…).",
  },
  suspicious_bot: {
    label: "Suspicious Bot",
    description:
      "Empty/unknown user agents, scripted HTTP clients, and known aggressive scrapers.",
  },
};

// Order matters: check AI crawlers before search bots (e.g. Applebot-Extended
// contains "applebot"; Claude-User contains "claude").
const AI_CRAWLER_MARKERS = [
  "gptbot",
  "oai-searchbot",
  "chatgpt-user",
  "claudebot",
  "claude-searchbot",
  "claude-user",
  "perplexitybot",
  "perplexity-user",
  "applebot-extended",
  "ccbot",
  "meta-externalagent",
  "cohere-ai",
  "ai2bot",
  "diffbot",
] as const;

const SEARCH_BOT_MARKERS = [
  "googlebot",
  "bingbot",
  "bingpreview",
  "duckduckbot",
  "applebot",
  "yandexbot",
  "ecosia",
  "mojeekbot",
  "baiduspider",
] as const;

const SUSPICIOUS_MARKERS = [
  "curl",
  "wget",
  "python-requests",
  "python-urllib",
  "scrapy",
  "httpclient",
  "go-http-client",
  "java/",
  "libwww-perl",
  "ahrefsbot",
  "semrushbot",
  "mj12bot",
  "dotbot",
  "petalbot",
  "bytespider",
] as const;

const BROWSER_MARKERS = [
  "mozilla",
  "applewebkit",
  "safari",
  "chrome",
  "firefox",
  "edge",
  "opera",
  "samsungbrowser",
] as const;

export function classifyUserAgent(userAgent: string | null | undefined): BotCategory {
  const ua = (userAgent ?? "").trim().toLowerCase();

  if (!ua) return "suspicious_bot";
  if (AI_CRAWLER_MARKERS.some((marker) => ua.includes(marker))) return "ai_crawler";
  if (SEARCH_BOT_MARKERS.some((marker) => ua.includes(marker))) return "search_bot";
  if (SUSPICIOUS_MARKERS.some((marker) => ua.includes(marker))) return "suspicious_bot";
  if (BROWSER_MARKERS.some((marker) => ua.includes(marker))) return "human";

  // A non-empty user agent that matches nothing recognizable is not a browser.
  return "suspicious_bot";
}
