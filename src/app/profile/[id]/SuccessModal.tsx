"use client";
import { useEffect } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { ToyLink } from "@/components/auth/fields";
import { useMascot } from "@/components/auth/mascot";

const CONFETTI_COLORS = ["#FFC93C", "#FF7AB6", "#4ADE8A", "#B39BFF", "#4FD8E8", "#FF9A4D"];

/** Last step: celebrate, then off to the dashboard. */
export default function SuccessModal({ onboarding }: { onboarding: boolean }) {
  const setMood = useMascot();

  useEffect(() => {
    setMood("cheer");
    // A burst of confetti for finishing setup, not for routine profile edits
    if (!onboarding || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    import("js-confetti").then(({ default: Confetti }) => {
      if (!cancelled) new Confetti().addConfetti({ confettiColors: CONFETTI_COLORS, confettiNumber: 160 });
    });
    return () => {
      cancelled = true;
    };
  }, [onboarding, setMood]);

  return (
    <div className="flex flex-col gap-6">
      <p className="body-3 text-lp-navy/80">
        {onboarding
          ? "Bring this week's spelling list and turn it into games and a quiz before test day."
          : "Your changes are saved."}
      </p>
      <ToyLink href="/dashboard">
        {onboarding ? "Start practicing" : "Back to dashboard"}
        <ArrowRight size={18} weight="bold" aria-hidden="true" />
      </ToyLink>
    </div>
  );
}
