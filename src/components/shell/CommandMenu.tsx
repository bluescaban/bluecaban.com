"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ART_MEDIUMS } from "@/lib/art-data";
import { CASE_STUDIES } from "@/lib/work-data";

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const router = useRouter();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  function navigate(href: string) {
    setOpen(false);
    router.push(href);
  }

  function openAssistant() {
    setOpen(false);
    // Defer until the command dialog has closed/focus returned.
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent("bc:open-assistant"));
    }, 60);
  }

  function toggleHighContrast() {
    const next = !highContrast;
    setHighContrast(next);
    if (next) {
      document.documentElement.setAttribute("data-contrast", "high");
    } else {
      document.documentElement.removeAttribute("data-contrast");
    }
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="⌘K — Open command menu (Command K)"
        className="font-mono-tabular inline-flex items-center gap-1.5 border px-2 py-0.5 text-xs transition-colors hover:bg-[var(--surface-subtle)]"
        style={{ borderColor: "var(--border)", color: "var(--ink)" }}
      >
        <span>⌘K</span>
      </button>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs" />
          <Dialog.Content
            aria-label="Command menu"
            className="fixed top-[18%] left-1/2 z-50 w-[min(92vw,34rem)] -translate-x-1/2 border shadow-2xl"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--ink)",
              color: "var(--ink)",
            }}
          >
            <Dialog.Title className="sr-only">Command Menu</Dialog.Title>
            <Command label="Site command menu">
              <div
                className="flex items-center border-b px-3"
                style={{ borderColor: "var(--border)" }}
              >
                <Command.Input
                  placeholder="Jump to case study, fine art, resume, or action…"
                  className="w-full bg-transparent py-3 text-sm outline-none"
                  style={{ color: "var(--ink)" }}
                />
                <kbd
                  className="font-mono-tabular text-[11px]"
                  style={{ color: "var(--muted)" }}
                >
                  ESC
                </kbd>
              </div>

              <Command.List className="max-h-80 overflow-y-auto p-2 text-sm">
                <Command.Empty
                  className="py-6 text-center text-xs"
                  style={{ color: "var(--muted)" }}
                >
                  No matching pages or actions.
                </Command.Empty>

                <Command.Group
                  heading="Case Studies"
                  className="px-2 py-1 text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--muted)]"
                >
                  {CASE_STUDIES.map((cs) => (
                    <Command.Item
                      key={cs.slug}
                      value={`${cs.title} ${cs.subtitle}`}
                      onSelect={() => navigate(`/work/${cs.slug}`)}
                      className="flex cursor-pointer items-center justify-between px-2 py-2 text-sm font-sans normal-case tracking-normal text-[var(--ink)] aria-selected:bg-[var(--accent)] aria-selected:text-white"
                    >
                      <span>{cs.title}</span>
                      <span className="font-mono-tabular text-xs opacity-70">
                        {cs.number}
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group
                  heading={`Fine Art (${ART_MEDIUMS.length} Mediums)`}
                  className="mt-2 px-2 py-1 text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--muted)]"
                >
                  <Command.Item
                    value="Fine Art Overview All Work"
                    onSelect={() => navigate("/art")}
                    className="flex cursor-pointer items-center justify-between px-2 py-2 text-sm font-sans normal-case tracking-normal text-[var(--ink)] aria-selected:bg-[var(--accent)] aria-selected:text-white"
                  >
                    <span>Fine Art Overview</span>
                    <span className="font-mono-tabular text-xs opacity-70">
                      /art
                    </span>
                  </Command.Item>
                  {ART_MEDIUMS.map((m) => (
                    <Command.Item
                      key={m.slug}
                      value={`Fine Art ${m.label}`}
                      onSelect={() => navigate(`/art/${m.slug}`)}
                      className="flex cursor-pointer items-center justify-between px-2 py-2 text-sm font-sans normal-case tracking-normal text-[var(--ink)] aria-selected:bg-[var(--accent)] aria-selected:text-white"
                    >
                      <span>{m.label}</span>
                      <span className="font-mono-tabular text-xs opacity-70">
                        /art/{m.slug}
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group
                  heading="Pages & Accessibility"
                  className="mt-2 px-2 py-1 text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--muted)]"
                >
                  <Command.Item
                    value="Ask Portfolio AI Assistant Grounded Questions"
                    onSelect={openAssistant}
                    className="flex cursor-pointer items-center justify-between px-2 py-2 text-sm font-sans normal-case tracking-normal text-[var(--ink)] aria-selected:bg-[var(--accent)] aria-selected:text-white"
                  >
                    <span>Ask Portfolio AI</span>
                    <span className="font-mono-tabular text-xs opacity-70">
                      AI
                    </span>
                  </Command.Item>
                  <Command.Item
                    value="Resume ATS PDF"
                    onSelect={() => navigate("/resume")}
                    className="flex cursor-pointer items-center justify-between px-2 py-2 text-sm font-sans normal-case tracking-normal text-[var(--ink)] aria-selected:bg-[var(--accent)] aria-selected:text-white"
                  >
                    <span>Resume (web, PDF and DOCX)</span>
                    <span className="font-mono-tabular text-xs opacity-70">
                      /resume
                    </span>
                  </Command.Item>
                  <Command.Item
                    value="Contact Hiring Art Inquiry"
                    onSelect={() => navigate("/contact")}
                    className="flex cursor-pointer items-center justify-between px-2 py-2 text-sm font-sans normal-case tracking-normal text-[var(--ink)] aria-selected:bg-[var(--accent)] aria-selected:text-white"
                  >
                    <span>Contact</span>
                    <span className="font-mono-tabular text-xs opacity-70">
                      /contact
                    </span>
                  </Command.Item>
                  <Command.Item
                    value="For AI and Recruiters FAQ"
                    onSelect={() => navigate("/for-ai")}
                    className="flex cursor-pointer items-center justify-between px-2 py-2 text-sm font-sans normal-case tracking-normal text-[var(--ink)] aria-selected:bg-[var(--accent)] aria-selected:text-white"
                  >
                    <span>For AI &amp; Recruiters</span>
                    <span className="font-mono-tabular text-xs opacity-70">
                      /for-ai
                    </span>
                  </Command.Item>
                  <Command.Item
                    value="Toggle High Contrast Accessibility"
                    onSelect={toggleHighContrast}
                    className="flex cursor-pointer items-center justify-between px-2 py-2 text-sm font-sans normal-case tracking-normal text-[var(--ink)] aria-selected:bg-[var(--accent)] aria-selected:text-white"
                  >
                    <span>
                      {highContrast
                        ? "Disable High Contrast"
                        : "Enable High Contrast"}
                    </span>
                    <span className="font-mono-tabular text-xs opacity-70">
                      A11y
                    </span>
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
