"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Drawer } from "vaul";
import { getSourceById } from "@/lib/assistant-corpus";
import { ANALYTICS_EVENTS } from "@/lib/analytics-shared";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "What is Blue's design experience?",
  "Tell me about the Trellis Partner Hub project",
  "What results did Guided Tours deliver?",
  "Is Blue open to remote product roles?",
];

function renderWithCitations(text: string): ReactNode {
  const parts = text.split(/(\[\d+\])/g);
  return parts.map((part, index) => {
    const match = part.match(/^\[(\d+)\]$/);
    if (!match) {
      return <span key={index}>{part}</span>;
    }
    const source = getSourceById(Number(match[1]));
    if (!source) {
      return <span key={index}>{part}</span>;
    }
    return (
      <a
        key={index}
        href={source.url}
        className="font-mono text-[0.8em] font-semibold text-[var(--accent)] underline decoration-1 underline-offset-2 hover:opacity-75"
        aria-label={`Source: ${source.title}`}
      >
        {part}
      </a>
    );
  });
}

export function AssistantDrawer() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [announced, setAnnounced] = useState("");
  const sessionIdRef = useRef<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  // ⌘K command menu dispatches this event to open the assistant.
  useEffect(() => {
    function onOpenAssistant() {
      setOpen(true);
    }
    window.addEventListener("bc:open-assistant", onOpenAssistant);
    return () => window.removeEventListener("bc:open-assistant", onOpenAssistant);
  }, []);

  // Buffered aria-live announcements: stream chunks update `announced`
  // on a slow timer instead of every token (noisy for screen readers).
  useEffect(() => {
    const timer = setInterval(() => {
      setAnnounced((prev) => {
        const latest =
          [...messages].reverse().find((m) => m.role === "assistant")
            ?.content ?? "";
        return latest === prev ? prev : latest;
      });
    }, 900);
    return () => clearInterval(timer);
  }, [messages]);

  async function send(question: string) {
    const trimmed = question.trim();
    if (!trimmed || busy) {
      return;
    }
    if (!sessionIdRef.current) {
      sessionIdRef.current = crypto.randomUUID();
    }
    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages([
      ...nextMessages,
      { role: "assistant", content: "Thinking…" },
    ]);
    setInput("");
    setBusy(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-chat-session": sessionIdRef.current,
        },
        body: JSON.stringify({ messages: nextMessages }),
      });

      if (!response.ok || !response.body) {
        let fallback =
          "The AI assistant is unavailable right now. Blue's resume and contact page have everything it would say: /resume and /contact.";
        try {
          const data: unknown = await response.json();
          if (
            data &&
            typeof data === "object" &&
            "error" in data &&
            typeof data.error === "string"
          ) {
            fallback = data.error;
          }
        } catch {
          // keep default fallback copy
        }
        setMessages((prev) => [
          ...prev.slice(0, -1),
          { role: "assistant", content: fallback },
        ]);
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";
      let firstChunk = true;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        accumulated += decoder.decode(value, { stream: true });
        if (firstChunk) {
          accumulated = accumulated.replace(/^Thinking…/, "");
          firstChunk = false;
        }
        const snapshot = accumulated;
        setMessages((prev) => [
          ...prev.slice(0, -1),
          { role: "assistant", content: snapshot },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev.slice(0, -1),
        {
          role: "assistant",
          content:
            "Network error reaching the assistant. Try /resume or /contact instead.",
        },
      ]);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input);
  }

  return (
    <Drawer.Root open={open} onOpenChange={setOpen} direction="right">
      <Drawer.Trigger asChild>
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-full border border-[var(--border)] bg-transparent px-3 font-display text-xs font-medium tracking-[0.12em] text-[var(--ink)] uppercase transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none sm:h-10 sm:px-4 sm:text-[13px] sm:tracking-[0.14em]"
          data-track-event={ANALYTICS_EVENTS.assistantOpened}
        >
          Ask AI
        </button>
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/50" />
        <Drawer.Content
          aria-describedby="assistant-description"
          className="fixed top-0 right-0 flex h-dvh w-full max-w-md flex-col border-l border-[var(--border)] bg-[var(--bg)] p-5 shadow-2xl outline-none"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <Drawer.Title className="font-display text-2xl font-semibold tracking-[0.06em] uppercase">
                Ask about Blue&rsquo;s work
              </Drawer.Title>
              <Drawer.Description
                id="assistant-description"
                className="mt-1 text-sm text-[var(--muted)]"
              >
                Grounded answers with citations from this site. Confidential
                client details are never shared.
              </Drawer.Description>
            </div>
            <Drawer.Close asChild>
              <button
                type="button"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-xl leading-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
                aria-label="Close assistant"
              >
                ×
              </button>
            </Drawer.Close>
          </div>

          <div className="sr-only" aria-live="polite" aria-atomic="false">
            {announced}
          </div>

          <div className="mt-5 flex-1 space-y-4 overflow-y-auto pr-1">
            {messages.length === 0 ? (
              <div>
                <p className="text-sm text-[var(--muted)]">
                  Try one of these, or ask anything about Blue&rsquo;s projects,
                  experience, or availability:
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void send(suggestion)}
                      className="rounded-full border border-[var(--border)] px-3 py-2 text-left text-sm transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message, index) =>
                message.role === "user" ? (
                  <div key={index} className="flex justify-end">
                    <p className="max-w-[85%] rounded-2xl bg-[var(--ink)] px-4 py-3 text-sm whitespace-pre-wrap text-[var(--bg)]">
                      {message.content}
                    </p>
                  </div>
                ) : (
                  <div key={index} className="flex justify-start">
                    <p className="max-w-[90%] rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm whitespace-pre-wrap text-[var(--ink)]">
                      {renderWithCitations(message.content)}
                    </p>
                  </div>
                )
              )
            )}
          </div>

          <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
            <label htmlFor="assistant-input" className="sr-only">
              Ask a question about Blue&rsquo;s work
            </label>
            <input
              id="assistant-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Blue's work…"
              maxLength={2000}
              disabled={busy}
              className="min-w-0 flex-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={busy || input.trim().length === 0}
              className="inline-flex h-11 shrink-0 items-center rounded-full bg-[var(--accent)] px-5 font-display text-[13px] font-medium tracking-[0.14em] text-white uppercase transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none disabled:opacity-50"
            >
              {busy ? "…" : "Ask"}
            </button>
          </form>
          <p className="mt-3 text-xs text-[var(--muted)]">
            Answers cite site sources like [6]. For anything else, email{" "}
            <a
              href="mailto:bluecaban@gmail.com"
              className="underline underline-offset-2"
            >
              bluecaban@gmail.com
            </a>
            .
          </p>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
