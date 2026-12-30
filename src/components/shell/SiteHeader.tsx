"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type MouseEvent } from "react";
import { CommandMenu } from "./CommandMenu";
import { AssistantDrawer } from "@/components/ai/AssistantDrawer";

const PAGES = [
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/notes", label: "Notes" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const isArt = pathname === "/art" || pathname.startsWith("/art/");
  const isWork = pathname === "/" || pathname.startsWith("/work/");
  const finishNavigation = useRef<(() => void) | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-world", isArt ? "art" : "work");
    finishNavigation.current?.();
    finishNavigation.current = null;
  }, [pathname, isArt]);

  function switchWorld(e: MouseEvent<HTMLAnchorElement>, href: string) {
    const changesWorld = (href === "/art") !== isArt;
    const opensElsewhere = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
    if (!changesWorld || opensElsewhere || !document.startViewTransition) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    e.preventDefault();
    const box = e.currentTarget.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty("--iris-x", `${box.left + box.width / 2}px`);
    root.style.setProperty("--iris-y", `${box.top + box.height / 2}px`);
    // Hold the old frame until the new page has rendered, so the iris reveals it.
    document.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          finishNavigation.current = resolve;
          setTimeout(resolve, 1500);
          router.push(href);
        })
    );
  }

  const linkClass = (active: boolean) =>
    `py-1 underline-offset-[6px] hover:underline ${active ? "underline decoration-2" : ""}`;

  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{ borderColor: "var(--ink)", backgroundColor: "var(--bg)" }}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 text-[0.9375rem] sm:gap-x-8 sm:px-8 sm:py-3">
        <Link href="/" onClick={(e) => switchWorld(e, "/")} className="font-display text-2xl">
          Blue Caban
        </Link>
        <nav aria-label="Work and fine art" className="flex gap-4 font-semibold sm:gap-6">
          <Link href="/" onClick={(e) => switchWorld(e, "/")} aria-current={pathname === "/" ? "page" : undefined} className={linkClass(isWork)}>
            Work
          </Link>
          <Link href="/art" onClick={(e) => switchWorld(e, "/art")} aria-current={pathname === "/art" ? "page" : undefined} className={linkClass(isArt)}>
            Fine Art
          </Link>
        </nav>
        <nav aria-label="Pages" className="flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-sm sm:w-auto sm:gap-6 sm:text-[0.9375rem]">
          {PAGES.map((p) => (
            <Link key={p.href} href={p.href} aria-current={pathname === p.href ? "page" : undefined} className={linkClass(pathname === p.href)}>
              {p.label}
            </Link>
          ))}
          <CommandMenu />
          <AssistantDrawer />
        </nav>
      </div>
    </header>
  );
}
