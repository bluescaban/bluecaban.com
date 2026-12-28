import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { classifyUserAgent, type BotCategory } from "@/lib/bot-classifier";
import {
  ADMIN_COOKIE,
  ANALYTICS_EVENTS,
  BOT_CATEGORY_HEADER,
} from "@/lib/analytics-shared";

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

function reportBotSeen(
  request: NextRequest,
  category: BotCategory,
  event: NextFetchEvent
): void {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key) return;

  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";
  event.waitUntil(
    fetch(`${host}/i/v0/e/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: key,
        event: ANALYTICS_EVENTS.botSeen,
        distinct_id: `bot-${category}-${crypto.randomUUID()}`,
        properties: {
          bot_category: category,
          path: request.nextUrl.pathname,
          user_agent: request.headers.get("user-agent") ?? "",
          $geoip_disable: true,
        },
      }),
    })
      .then(() => undefined)
      .catch(() => undefined)
  );
}

export function middleware(request: NextRequest, event: NextFetchEvent) {
  const { pathname } = request.nextUrl;

  // --- Admin gate: everything under /admin except the login page itself ---
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const secret = process.env.ADMIN_ANALYTICS_SECRET;
    const bearer = request.headers
      .get("authorization")
      ?.replace(/^Bearer\s+/i, "");
    const provided = request.cookies.get(ADMIN_COOKIE)?.value ?? bearer;

    if (!secret && process.env.NODE_ENV !== "development") {
      return new NextResponse(
        "Admin analytics is not configured. Set ADMIN_ANALYTICS_SECRET.",
        { status: 503 }
      );
    }

    const authed =
      !secret || (provided !== undefined && timingSafeEqual(provided, secret));
    if (!authed) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
  }

  // --- Bot classification header (observability only; never blocks) ---
  const category = classifyUserAgent(request.headers.get("user-agent"));

  if (category !== "human" && !pathname.startsWith("/admin")) {
    reportBotSeen(request, category, event);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(BOT_CATEGORY_HEADER, category);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  response.headers.set(BOT_CATEGORY_HEADER, category);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
