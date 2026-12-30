"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { GalleryItem } from "./CollectionSlideshow";

/** Large image on the left, carousel beneath it, every thumbnail on the right. */
export function GalleryViewer({
  items,
  label,
  basePath,
}: {
  items: GalleryItem[];
  label: string;
  basePath: string;
}) {
  const [selected, setSelected] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const current = items[selected];

  // Scroll only inside the two thumbnail panels, never the page itself.
  useEffect(() => {
    const strip = stripRef.current;
    const stripItem = strip?.children[selected] as HTMLElement | undefined;
    if (strip && stripItem) {
      strip.scrollLeft = stripItem.offsetLeft - (strip.clientWidth - stripItem.clientWidth) / 2;
    }
    const grid = gridRef.current;
    const gridItem = grid?.children[selected] as HTMLElement | undefined;
    if (grid && gridItem) {
      const top = gridItem.offsetTop;
      const bottom = top + gridItem.offsetHeight;
      if (top < grid.scrollTop) grid.scrollTop = top;
      else if (bottom > grid.scrollTop + grid.clientHeight) grid.scrollTop = bottom - grid.clientHeight;
    }
  }, [selected]);

  function step(delta: number) {
    setSelected((s) => (s + delta + items.length) % items.length);
  }

  function onStripKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = (selected + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
    setSelected(next);
    (stripRef.current?.children[next] as HTMLElement | undefined)?.focus({ preventScroll: true });
  }

  function onThumbClick(e: MouseEvent<HTMLAnchorElement>, index: number) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setSelected(index);
  }

  const outline = (active: boolean) => ({
    outline: active ? "2px solid var(--accent)" : "1px solid var(--border)",
    outlineOffset: "-2px",
    backgroundColor: "var(--surface-subtle)",
  });
  const arrowClass =
    "flex w-11 shrink-0 items-center justify-center text-xl hover:text-[var(--accent)]";

  return (
    <section
      aria-label={`${label} viewer`}
      className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_11rem] lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-6"
    >
      <div className="min-w-0">
        <div
          data-testid="gallery-main"
          className="relative h-[55vh] min-h-72 sm:h-[62vh]"
          style={{ backgroundColor: "var(--surface-subtle)" }}
        >
          <Image
            key={current.slug}
            src={current.src}
            alt={`${current.title}, ${label} by Blue Caban`}
            fill
            priority
            sizes="(min-width: 1024px) 70vw, (min-width: 640px) 75vw, 100vw"
            className="object-contain p-2 sm:p-4"
          />
        </div>

        <div className="mt-3 flex items-baseline justify-between gap-4">
          <p className="min-w-0" aria-live="polite">
            <span className="font-display text-xl">{current.title}</span>{" "}
            <span className="text-sm" style={{ color: "var(--muted)" }}>
              {selected + 1} of {items.length}
            </span>
          </p>
          <Link href={`${basePath}/${current.slug}`} className="shrink-0 text-sm underline underline-offset-4">
            Details
          </Link>
        </div>

        <div className="mt-3 flex" role="group" aria-label={`${label} carousel`}>
          <button type="button" aria-label="Previous image" onClick={() => step(-1)} className={arrowClass}>
            ←
          </button>
          <div
            ref={stripRef}
            data-testid="gallery-carousel"
            onKeyDown={onStripKeyDown}
            className="relative flex min-w-0 flex-1 gap-2 overflow-x-auto pb-2"
          >
            {items.map((item, i) => (
              <button
                key={item.slug}
                type="button"
                tabIndex={i === selected ? 0 : -1}
                aria-label={`Show ${item.title}`}
                aria-current={i === selected ? "true" : undefined}
                onClick={() => setSelected(i)}
                className="relative h-20 w-20 shrink-0"
                style={outline(i === selected)}
              >
                <Image src={item.src} alt="" fill sizes="96px" className="object-contain p-1" />
              </button>
            ))}
          </div>
          <button type="button" aria-label="Next image" onClick={() => step(1)} className={arrowClass}>
            →
          </button>
        </div>
      </div>

      {/* From the sm breakpoint up, this column takes its height from the left one and scrolls. */}
      <div className="relative min-w-0">
        <ul
          ref={gridRef}
          data-testid="gallery-thumbnails"
          aria-label={`All ${label}`}
          className="relative grid max-h-96 auto-rows-max grid-cols-4 gap-2 overflow-y-auto pr-2 sm:absolute sm:inset-0 sm:max-h-none sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((item, i) => (
            <li key={item.slug}>
              <Link
                href={`${basePath}/${item.slug}`}
                prefetch={false}
                aria-label={item.title}
                aria-current={i === selected ? "true" : undefined}
                onClick={(e) => onThumbClick(e, i)}
                className="relative block aspect-square"
                style={outline(i === selected)}
              >
                <Image src={item.src} alt="" fill sizes="96px" className="object-contain p-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
