import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { ADMIN_COOKIE } from "@/lib/analytics-shared";
import { flushPostHogLogs, postHogLog } from "@/lib/posthog-logs";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

async function login(formData: FormData) {
  "use server";

  const secret = process.env.ADMIN_ANALYTICS_SECRET;
  const value = String(formData.get("secret") ?? "");

  if (secret && value === secret) {
    const jar = await cookies();
    jar.set(ADMIN_COOKIE, secret, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8, // 8 hours
    });
    postHogLog("info", "Admin sign-in succeeded");
    after(flushPostHogLogs);
    redirect("/admin/analytics");
  }

  postHogLog("warn", "Admin sign-in failed", {
    reason: secret ? "incorrect_secret" : "secret_not_configured",
  });
  after(flushPostHogLogs);
  redirect("/admin/login?error=1");
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const configured = Boolean(process.env.ADMIN_ANALYTICS_SECRET);

  return (
    <div className="mx-auto max-w-sm px-4 py-20">
      <h1 className="font-display text-3xl" style={{ color: "var(--ink)" }}>
        Admin Sign In
      </h1>
      <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
        {configured
          ? "Enter the ADMIN_ANALYTICS_SECRET to access the analytics dashboard."
          : "ADMIN_ANALYTICS_SECRET is not set. In production the dashboard stays locked (503); locally, /admin is open in development mode."}
      </p>

      {error && (
        <p className="mt-4 text-sm" role="alert" style={{ color: "#b42318" }}>
          Incorrect secret. Try again.
        </p>
      )}

      <form action={login} className="mt-6 space-y-4">
        <div>
          <label htmlFor="secret" className="text-sm font-medium" style={{ color: "var(--ink)" }}>
            Admin secret
          </label>
          <input
            id="secret"
            name="secret"
            type="password"
            required
            autoComplete="current-password"
            className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--ink)",
            }}
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-full px-4 py-2 text-sm font-medium text-white"
          style={{ backgroundColor: "var(--accent)" }}
        >
          Sign in
        </button>
      </form>
    </div>
  );
}
