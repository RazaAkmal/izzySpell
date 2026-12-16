"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { MascotEyes, type EyeSpec } from "./eyes";

export type Mood = "idle" | "typing" | "password" | "thinking" | "oops" | "cheer";

const DEFAULT_LINES: Record<Mood, string> = {
  idle: "Hi there!",
  typing: "Keep going, you're doing great!",
  password: "I'm not peeking, promise!",
  thinking: "Checking...",
  oops: "Oops! Let's fix that together.",
  cheer: "Yay! You did it!",
};

const SIGNIN_EYES: EyeSpec = {
  eyes: [
    { cx: 247.5, cy: 138, rx: 24.5, ry: 27, iris: 16 },
    { cx: 325, cy: 148, rx: 29, ry: 29, iris: 17 },
  ],
  sclera: ["#FFE1BC", "#FFCB99"],
  irisColor: "#0165CF",
  pupilColor: "#29015C",
  outline: "#E8840A",
  skin: ["#FDC700", "#FDD000"],
};

const SIGNUP_EYES: EyeSpec = {
  eyes: [
    { cx: 149.5, cy: 185, rx: 30.5, ry: 31, iris: 21 },
    { cx: 240.5, cy: 164.5, rx: 30.5, ry: 30.5, iris: 20 },
  ],
  sclera: ["#FEFDF8", "#CFC4C5"],
  irisColor: "#5A22B0",
  pupilColor: "#0B0B14",
  outline: "#D67343",
  skin: ["#FDA412", "#FDAE1C"],
};

const FORGOT_EYES: EyeSpec = {
  eyes: [
    { cx: 400, cy: 294.5, rx: 68, ry: 69.5, iris: 47 },
    { cx: 620, cy: 327.5, rx: 69, ry: 70.5, iris: 47 },
  ],
  sclera: ["#EFECE8", "#C9D3D0"],
  irisColor: "#6133AF",
  pupilColor: "#0D113A",
  outline: "#1E9EA3",
  skin: ["#26B9BD", "#48DDDC"],
};

const RESET_EYES: EyeSpec = {
  eyes: [
    { cx: 293, cy: 344.5, rx: 70, ry: 72.5, iris: 43 },
    { cx: 487.5, cy: 345.5, rx: 65.5, ry: 71.5, iris: 42 },
  ],
  sclera: ["#F2F0E0", "#C4D2D3"],
  irisColor: "#1C1230",
  pupilColor: "#140C26",
  outline: "#C9A43A",
  skin: ["#F6DC12", "#FDE81A"],
};

const HERO_EYES: EyeSpec = {
  eyes: [
    // Whole shaded eyeball, not just its lit side, so none of the painted eye peeks out
    { cx: 404, cy: 409, rx: 70, ry: 70, iris: 40 },
    { cx: 591, cy: 446.5, rx: 71, ry: 70, iris: 40 },
  ],
  sclera: ["#EFE8E6", "#C9BCC8"],
  irisColor: "#7A2AA6",
  pupilColor: "#2E1834",
  outline: "#8E1F68",
  skin: ["#F062AE", "#DC54A2"],
};

const SHIELD = { src: "/images/LandingPage/credibility-img-1.png", w: 299, h: 299 };
const ROCKET = { src: "/images/LandingPage/3d/rocket.png", w: 579, h: 717 };
const HERO = { src: "/images/LandingPage/hero-character.png", w: 1024, h: 1024, eyes: HERO_EYES };

// One character per page, picked to match what the page is for.
const CHARACTERS = {
  // Settled in with a tablet: back to practicing
  signin: { src: "/images/LandingPage/choose-card-4.png", w: 650, h: 527, eyes: SIGNIN_EYES },
  // Graduation cap and a bright idea: starting out
  signup: { src: "/images/LandingPage/3d/ready-icon-1.png", w: 426, h: 408, eyes: SIGNUP_EYES },
  // Pointing the way back in
  forgot: { src: "/images/LandingPage/3d/anima-1.png", w: 1002, h: 870, eyes: FORGOT_EYES },
  // Waving hello to a fresh password, with a safety shield
  reset: { src: "/images/LandingPage/3d/anima-2.png", w: 705, h: 831, badge: SHIELD, eyes: RESET_EYES },
  // The landing page's pink guide welcomes new spellers through setup
  profile: HERO,
  // ...keeps a shield beside it while plans and payment are shown
  plan: { ...HERO, badge: SHIELD },
  // ...and blasts off when everything is ready
  ready: { ...HERO, badge: ROCKET },
} as const;
export type Character = keyof typeof CHARACTERS;

type MascotState = { mood: Mood; setMood: (m: Mood) => void; lines: Record<Mood, string>; character: Character };
const MascotContext = createContext<MascotState | null>(null);

/** Shares the mascot's mood between the form and the mascot art. */
export function MascotProvider({
  children,
  greeting,
  character,
}: {
  children: React.ReactNode;
  greeting: string;
  character: Character;
}) {
  const [mood, setMoodState] = useState<Mood>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>();

  // Reactions (oops, cheer) settle back to idle on their own.
  const setMood = useCallback((m: Mood) => {
    clearTimeout(timer.current);
    setMoodState(m);
    if (m === "oops") timer.current = setTimeout(() => setMoodState("idle"), 2500);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <MascotContext.Provider value={{ mood, setMood, lines: { ...DEFAULT_LINES, idle: greeting }, character }}>
      {children}
    </MascotContext.Provider>
  );
}

const noop = () => {};
export function useMascot() {
  return useContext(MascotContext)?.setMood ?? noop;
}

const POSES: Record<Mood, string> = {
  idle: "translate-y-0 rotate-0",
  typing: "translate-y-0 rotate-6",
  // Ducks behind the hill so only the top of its head shows
  password: "translate-y-[70%] rotate-0",
  thinking: "translate-y-0 -rotate-3",
  oops: "translate-y-0 rotate-0",
  cheer: "-translate-y-4 rotate-0",
};

/**
 * The guide character. `size="lg"` stands on a hill beside the form on wide
 * screens; `size="sm"` peeks over the card on phones.
 */
export function AuthMascot({ size = "lg", className }: { size?: "sm" | "lg"; className?: string }) {
  const ctx = useContext(MascotContext);
  const mood = ctx?.mood ?? "idle";
  const line = ctx?.lines[mood] ?? "";
  const art = CHARACTERS[ctx?.character ?? "signin"];

  return (
    <div className={cn("flex flex-col items-center", size === "lg" ? "gap-6" : "gap-2", className)} aria-hidden="true">
      {/* Speech bubble; key restarts the pop when the line changes */}
      <div
        key={line}
        className={cn(
          "lp-pop lp-chunk relative rounded-3xl bg-paper text-center font-display text-lp-navy [--edge:rgba(19,35,91,0.15)]",
          size === "lg" ? "max-w-xs px-6 py-4 heading-6" : "max-w-[200px] px-3 py-2 body-4",
        )}
      >
        {line}
        <span className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 rounded-sm bg-paper" />
      </div>

      {/* Clipped at the bottom so the duck pose hides the mascot behind the edge */}
      <div className={cn("relative overflow-hidden", size === "lg" ? "h-64 w-64" : "h-24 w-24")}>
        <div
          className={cn(
            "h-full w-full transition-transform duration-500 ease-brand",
            POSES[mood],
            mood === "oops" && "lp-shake",
            mood === "cheer" && "lp-hop",
          )}
        >
          <div className={cn("relative h-full w-full", mood === "idle" && "lp-float")}>
            <Image
              src={art.src}
              alt=""
              width={art.w}
              height={art.h}
              priority
              className="h-full w-full object-contain drop-shadow-xl"
              sizes={size === "lg" ? "256px" : "96px"}
            />
            {"eyes" in art && <MascotEyes spec={art.eyes} mood={mood} width={art.w} height={art.h} />}
          </div>
        </div>
        {"badge" in art && (
          <Image
            src={art.badge.src}
            alt=""
            width={art.badge.w}
            height={art.badge.h}
            className={cn("lp-float-slow absolute right-0 top-0 h-auto", size === "lg" ? "w-20" : "w-8")}
            style={{ ["--r" as string]: "10deg" }}
            sizes="80px"
          />
        )}
      </div>
    </div>
  );
}
