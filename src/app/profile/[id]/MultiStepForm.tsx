"use client";
import React, { useState } from "react";
import AuthShell from "@/components/auth/AuthShell";
import type { Character } from "@/components/auth/mascot";
import ProfileForm from "./ProfileForm";
import PlanStep from "./PlanStep";
import SuccessModal from "./SuccessModal";

type Step = "profile" | "plan" | "ready";

type Props = {
  userId: string | string[] | undefined;
  userData: any
};

// Plans and payment show only as a client preview until Stripe is connected
const SHOW_PAYMENT_PREVIEW = process.env.NEXT_PUBLIC_SHOW_PAYMENT_PREVIEW === "true";

const MultiStepForm = ({ userId, userData }: Props) => {
  // First visit right after sign up, as opposed to "My Profile" later
  const onboarding = !userData?.profileUpdated;
  const steps: Step[] = onboarding && SHOW_PAYMENT_PREVIEW ? ["profile", "plan", "ready"] : ["profile", "ready"];
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const next = () => setIndex((i) => Math.min(i + 1, steps.length - 1));

  const COPY: Record<Step, { sticker: string; title: string; intro?: string; greeting: string; character: Character }> = {
    profile: {
      sticker: onboarding ? `Step 1 of ${steps.length}` : "My profile",
      title: onboarding ? "Tell us about your speller" : "Your profile",
      intro: onboarding ? "We use this to pick the right words and games." : undefined,
      greeting: onboarding ? "Hi! Let's get to know you!" : "Looking good!",
      character: "profile",
    },
    plan: {
      sticker: `Step 2 of ${steps.length} · Preview`,
      title: "Choose your plan",
      intro: "Plans and pricing are being finalized. Here's how checkout will look.",
      greeting: "Almost there!",
      character: "plan",
    },
    ready: {
      sticker: onboarding ? "All set" : "Saved",
      title: onboarding ? "You're ready to spell!" : "Profile saved!",
      greeting: "Woohoo! Let's go!",
      character: "ready",
    },
  };
  const copy = COPY[step];

  return (
    <AuthShell
      sticker={copy.sticker}
      title={copy.title}
      intro={copy.intro}
      greeting={copy.greeting}
      character={copy.character}
      back={onboarding ? null : { href: "/dashboard", label: "Back to dashboard" }}
      wide={step !== "ready"}
    >
      {step === "profile" && <ProfileForm userId={userId} userData={userData} onboarding={onboarding} onComplete={next} />}
      {step === "plan" && <PlanStep onComplete={next} />}
      {step === "ready" && <SuccessModal onboarding={onboarding} />}
    </AuthShell>
  );
};

export default MultiStepForm;
