"use client";

import { useRef, useState } from "react";
import { ANALYTICS_EVENTS, captureEvent } from "@/lib/analytics";

interface ListenPlayerProps {
  slug: string;
  title: string;
  audioSrc?: string;
  captionsSrc?: string;
  transcript: string;
}

const SPEEDS = [1, 1.25, 1.5] as const;

export function ListenPlayer({
  slug,
  title,
  audioSrc,
  captionsSrc,
  transcript,
}: ListenPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);

  const speed = SPEEDS[speedIdx];

  function togglePlay() {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      el.playbackRate = speed;
      void el.play();
      setPlaying(true);
      captureEvent(ANALYTICS_EVENTS.listenPlay, { slug, title, speed });
    }
  }

  function cycleSpeed() {
    const nextIdx = (speedIdx + 1) % SPEEDS.length;
    setSpeedIdx(nextIdx);
    if (audioRef.current) {
      audioRef.current.playbackRate = SPEEDS[nextIdx];
    }
  }

  return (
    <section
      aria-label={`Audio summary for ${title}`}
      className="mt-6 border p-4"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--surface)",
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {audioSrc ? (
            <button
              type="button"
              onClick={togglePlay}
              className="font-mono-tabular px-3 py-1.5 text-xs font-medium text-white transition-transform active:scale-98"
              style={{ backgroundColor: "var(--accent)" }}
            >
              {playing ? "Pause" : "Listen (Summary)"}
            </button>
          ) : (
            <span
              className="font-mono-tabular border px-2.5 py-1 text-xs"
              style={{ borderColor: "var(--border)", color: "var(--muted)" }}
            >
              Listen · Audio summary pending
            </span>
          )}

          {audioSrc && (
            <button
              type="button"
              onClick={cycleSpeed}
              aria-label={`Playback speed ${speed}x`}
              className="font-mono-tabular border px-2 py-1 text-xs"
              style={{ borderColor: "var(--border)", color: "var(--ink)" }}
            >
              {speed}×
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowTranscript((v) => !v)}
          aria-expanded={showTranscript}
          className="font-mono-tabular text-xs underline underline-offset-4"
          style={{ color: "var(--muted)" }}
        >
          {showTranscript ? "Hide transcript" : "Read transcript"}
        </button>
      </div>

      {audioSrc && (
        <audio
          ref={audioRef}
          src={audioSrc}
          preload="none"
          onEnded={() => setPlaying(false)}
        >
          {captionsSrc && (
            <track
              kind="captions"
              src={captionsSrc}
              srcLang="en"
              label="English"
              default
            />
          )}
        </audio>
      )}

      {showTranscript && (
        <p
          className="mt-3 border-t pt-3 text-sm leading-relaxed"
          style={{ borderColor: "var(--border)", color: "var(--muted)" }}
        >
          {transcript}
        </p>
      )}
    </section>
  );
}
