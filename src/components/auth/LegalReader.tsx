"use client";

import { useEffect, useRef, useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { ArrowDown, Check, X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import DraftBanner from "@/components/legal/DraftBanner";
import { LegalBody } from "@/components/legal/LegalPage";
import PrivacyContent from "@/components/legal/PrivacyContent";
import TermsContent from "@/components/legal/TermsContent";
import { authFocusRing } from "./styles";

export type LegalDoc = "terms" | "privacy";

export const LEGAL_TITLES: Record<LegalDoc, string> = {
  terms: "Terms of Service",
  privacy: "Privacy Policy",
};

// How close to the bottom counts as read, so a pixel of rounding never blocks it
const END_SLACK = 24;

/**
 * Shows the Terms or Privacy text in a pop-up on the sign up page. It counts
 * as read only once it has been scrolled to the end; `onRead` fires then.
 */
export default function LegalReader({
  doc,
  onClose,
  onRead,
}: {
  doc: LegalDoc | null;
  onClose: () => void;
  onRead: (doc: LegalDoc) => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const done = useRef(false);
  const [reachedEnd, setReachedEnd] = useState(false);
  // Keeps the text showing while the closing transition plays
  const [last, setLast] = useState<LegalDoc>("terms");
  const shown = doc ?? last;

  const check = () => {
    const el = scroller.current;
    if (!el || !doc) return;
    const max = el.scrollHeight - el.clientHeight;
    // Progress bar is written directly so scrolling never re-renders the text
    if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, el.scrollTop / max) : 1})`;
    if (!done.current && el.scrollTop >= max - END_SLACK) {
      done.current = true;
      setReachedEnd(true);
      onRead(doc);
    }
  };

  useEffect(() => {
    if (!doc) return;
    setLast(doc);
    done.current = false;
    setReachedEnd(false);
    // Start at the top; a tall screen may show the whole text without scrolling
    const frame = requestAnimationFrame(() => {
      scroller.current?.scrollTo({ top: 0 });
      check();
    });
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc]);

  return (
    <Dialog open={doc !== null} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-lp-navy/40 backdrop-blur-sm" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel
          transition
          className="lp-chunk flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-paper [--edge:theme(colors.lp.blueDark)] duration-300 ease-brand data-[closed]:scale-95 data-[closed]:opacity-0"
        >
          <div className="flex items-center justify-between gap-4 border-b-2 border-lp-navy/10 px-6 py-4">
            <DialogTitle className="font-display heading-5 text-lp-navy">{LEGAL_TITLES[shown]}</DialogTitle>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className={cn("flex h-10 w-10 items-center justify-center rounded-xl text-lp-navy/70 hover:bg-lp-navy/5 hover:text-lp-navy", authFocusRing)}
            >
              <X size={20} weight="bold" aria-hidden="true" />
            </button>
          </div>

          {/* Reading progress */}
          <div className="h-1.5 bg-lp-navy/10" aria-hidden="true">
            <div ref={bar} className="h-full origin-left scale-x-0 bg-lp-green transition-transform duration-150" />
          </div>

          <div
            ref={scroller}
            onScroll={check}
            tabIndex={0}
            aria-label={`${LEGAL_TITLES[shown]} text`}
            className="flex-1 overflow-y-auto px-6 py-6 focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-lp-blue/30"
          >
            <div className="flex flex-col gap-6">
              <DraftBanner />
              <LegalBody>{shown === "terms" ? <TermsContent inline /> : <PrivacyContent inline />}</LegalBody>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t-2 border-lp-navy/10 px-6 py-4">
            <p className="body-5 text-lp-navy/75" aria-live="polite">
              {reachedEnd ? "Thanks for reading!" : "Scroll to the end to continue."}
            </p>
            <button
              type="button"
              onClick={onClose}
              disabled={!reachedEnd}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-full px-5 py-2 button-sm transition-colors duration-300 ease-brand",
                reachedEnd ? "bg-lp-green text-lp-navy hover:bg-lp-greenDark hover:text-paper" : "cursor-not-allowed bg-lp-navy/10 text-lp-navy/50",
                authFocusRing,
              )}
            >
              {reachedEnd ? <Check size={16} weight="bold" aria-hidden="true" /> : <ArrowDown size={16} weight="bold" aria-hidden="true" />}
              {reachedEnd ? "Done" : "Keep reading"}
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
