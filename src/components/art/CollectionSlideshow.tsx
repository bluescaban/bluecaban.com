"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface GalleryItem {
  slug: string;
  title: string;
  src: string;
}

export interface SlideshowItem extends GalleryItem {
  mediumLabel: string;
  href: string;
}

const INTERVAL_MS = 4500;

/** Shuffles everything after the first item, which is already on screen. */
function shuffledOrder(length: number): number[] {
  const rest = Array.from({ length: length - 1 }, (_, i) => i + 1);
  for (let i = rest.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return [0, ...rest];
}

/** Moves through every piece in random order, with no repeats until all have shown. */
export function CollectionSlideshow({
  items,
}: {
  items: SlideshowItem[];
}) {
  const [order, setOrder] = useState<number[]>([0]);
  const [position, setPosition] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Shuffle after hydration so the server and client render the same first image.
  useEffect(() => {
    setOrder(shuffledOrder(items.length));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, [items.length]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView || order.length < 2) return;
    const timer = setInterval(() => {
      if (!document.hidden) setPosition((p) => (p + 1) % order.length);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused, inView, order.length]);

  const current = items[order[position]];
  // Previous stays mounted to fade out; next is mounted early so it is loaded in time.
  const mounted = [...new Set([position - 1, position, position + 1])]
    .map((p) => order[(p + order.length) % order.length])
    .filter((index, i, all) => all.indexOf(index) === i);

  return (
    <div ref={rootRef}>
      <Link
        href={current.href}
        aria-label={`Open the ${current.mediumLabel} gallery`}
        className="relative block h-[52vh] min-h-72 max-h-[640px] overflow-hidden sm:h-[62vh]"
        style={{ backgroundColor: "var(--surface-subtle)" }}
      >
        {mounted.map((index) => {
          const item = items[index];
          const active = item.src === current.src;
          return (
            <Image
              key={item.src}
              src={item.src}
              alt=""
              fill
              priority={index === 0}
              loading={index === 0 ? undefined : inView ? "eager" : "lazy"}
              sizes="100vw"
              data-active={active}
              className="object-contain p-3 transition-opacity duration-700 motion-reduce:transition-none sm:p-6"
              style={{ opacity: active ? 1 : 0 }}
            />
          );
        })}
      </Link>
      <div className="mt-2 flex min-h-11 items-center justify-between gap-4 text-sm" style={{ color: "var(--muted)" }}>
        <p className="min-w-0 truncate">{current.title}, {current.mediumLabel}</p>
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="min-h-11 shrink-0 px-2 underline-offset-4 hover:underline"
            style={{ color: "var(--ink)" }}
          >
            {paused ? "Play" : "Pause"}
            <span className="sr-only"> fine art slideshow</span>
          </button>
        )}
      </div>
    </div>
  );
}
