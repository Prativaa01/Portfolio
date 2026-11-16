"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MailContactCard } from "./MailContactCard";

/**
 * Centered "LET'S CONNECT" CTA for the case-study finale.
 *
 * The display heading is the click target: activating it opens the same
 * mail-message card (MailContactCard) in a floating overlay. The overlay is
 * portalled to document.body because the desktop finale lives inside a
 * scaled transform container — a fixed element rendered there would size
 * and position against the frame, not the viewport.
 */
export function ConnectCTA({
  fontSize,
  lineHeight = 1.06,
  className = "",
}: {
  /** Display heading size in px (each study passes its measured value). */
  fontSize: number;
  /** Line-height multiplier, matching the study's existing heading. */
  lineHeight?: number;
  /** Extra classes for the heading, e.g. the mobile docs' `font-semibold`. */
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  // Escape closes; background scroll stays locked while the overlay is up.
  // The previous body overflow is restored on cleanup so whoever locked the
  // page before (works menu, study dialog) keeps its state.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      {/* The finale heading doubles as the button that opens the card. */}
      <h2
        className={`text-center font-display uppercase text-cream ${className}`}
        style={{ fontSize, lineHeight }}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="cursor-pointer transition-opacity duration-200 hover:opacity-70"
        >
          LET’S CONNECT
        </button>
      </h2>
      <p className="flex items-center gap-3 font-ruda text-[11px] uppercase tracking-[0.18em] text-cream/50">
        <span className="h-px w-8 bg-cream/25" aria-hidden="true" />
        <span>Say hello — opens your mail app</span>
        <span className="h-px w-8 bg-cream/25" aria-hidden="true" />
      </p>

      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Send a message"
            className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          >
            {/* Dimmed backdrop; clicking it dismisses. */}
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close dialog"
                className="absolute -top-10 right-0 flex size-9 cursor-pointer items-center justify-center rounded-full border border-cream/30 bg-ink/80 text-cream transition-colors hover:bg-cream hover:text-ink"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
              <MailContactCard />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
