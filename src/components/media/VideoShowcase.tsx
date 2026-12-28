"use client";

import { useEffect, useRef, useState } from "react";
import { ANALYTICS_EVENTS, captureEvent } from "@/lib/analytics";

interface VideoShowcaseProps {
  slug: string;
  title: string;
  src: string;
  poster?: string;
  mode?: "loop" | "narrated";
  caption?: string;
}

export function VideoShowcase({
  slug,
  title,
  src,
  poster,
  mode = "narrated",
  caption,
}: VideoShowcaseProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const isAutoLoop = mode === "loop" && !reducedMotion;

  return (
    <figure className="mt-8">
      <div
        className="overflow-hidden border bg-black"
        style={{ borderColor: "var(--border)" }}
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay={isAutoLoop}
          loop={mode === "loop"}
          muted={mode === "loop"}
          playsInline
          controls={mode === "narrated" || reducedMotion}
          preload="metadata"
          onPlay={() =>
            captureEvent(ANALYTICS_EVENTS.videoPlay, { slug, title, mode })
          }
          className="h-auto w-full"
        />
      </div>
      {caption && (
        <figcaption
          className="font-mono-tabular mt-2 text-xs"
          style={{ color: "var(--muted)" }}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
