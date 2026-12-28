import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="font-mono-tabular text-xs uppercase" style={{ color: "var(--accent)" }}>
        404
      </p>
      <h1 className="font-display mt-2 text-4xl" style={{ color: "var(--ink)" }}>
        Page not found
      </h1>
      <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
        The page you’re looking for doesn’t exist or has moved.
      </p>
      <div className="mt-6 flex justify-center gap-4 text-sm">
        <Link href="/" className="underline" style={{ color: "var(--accent)" }}>
          Product Design Home
        </Link>
        <Link href="/art" className="underline" style={{ color: "var(--accent)" }}>
          Fine Art
        </Link>
      </div>
    </div>
  );
}
