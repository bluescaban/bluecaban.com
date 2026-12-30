"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Thumbnail that only requests its image once it is close to being visible
 * inside its scroll panel. Native lazy loading fetches thousands of pixels
 * ahead, which pulled in well over 100 images on the largest gallery.
 */
export function LazyThumb({ src, eager = false }: { src: string; eager?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [show, setShow] = useState(eager);

  useEffect(() => {
    const el = ref.current;
    if (show || !el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShow(true);
      },
      { root: el.closest("[data-thumb-panel]"), rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [show]);

  return (
    <span ref={ref} className="absolute inset-0">
      {show && <Image src={src} alt="" fill sizes="96px" className="object-contain p-1" />}
    </span>
  );
}
