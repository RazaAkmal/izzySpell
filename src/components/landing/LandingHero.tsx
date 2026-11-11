import Image from "next/image";
import { GameController, SpeakerHigh, Student } from "@phosphor-icons/react/dist/ssr";
import Parallax from "./Parallax";
import SpellGame from "./SpellGame";
import { PrimaryCta, CTA_NOTE, Sticker } from "./ui";

const FACTS = [
  { icon: Student, label: "Ages 6 to 12" },
  { icon: SpeakerHigh, label: "Every word read aloud" },
  { icon: GameController, label: "8 spelling games" },
];

const CLOUDS = [
  { top: "10%", size: "w-32", dur: "70s", delay: "-10s" },
  { top: "34%", size: "w-20", dur: "55s", delay: "-40s" },
  { top: "60%", size: "w-40", dur: "90s", delay: "-25s" },
  { top: "82%", size: "w-24", dur: "65s", delay: "-55s" },
];

/** Flat, puffy cloud made of three circles and a base. */
export function Cloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden="true">
      <g fill="#FFFFFF">
        <circle cx="38" cy="34" r="20" />
        <circle cx="64" cy="26" r="24" />
        <circle cx="88" cy="36" r="16" />
        <rect x="20" y="36" width="84" height="20" rx="10" />
      </g>
    </svg>
  );
}

// The cast floating around the demo: each drifts with the pointer at its own depth.
const ART = [
  { src: "/images/LandingPage/hero-character.png", w: 1024, h: 1024, pos: "-bottom-12 -left-4 w-20 sm:-bottom-16 sm:-left-24 sm:w-32 lg:w-36", depth: "28px", rot: "-6deg", float: "lp-float" },
  { src: "/images/LandingPage/app-in-action-1.png", w: 1024, h: 1024, pos: "-right-6 -top-12 w-24 sm:-right-14 sm:w-32", depth: "-22px", rot: "8deg", float: "lp-float-slow" },
  { src: "/images/LandingPage/3d/abc.png", w: 1179, h: 1182, pos: "-left-16 -top-12 hidden w-32 sm:block", depth: "16px", rot: "-10deg", float: "lp-float-slow" },
  { src: "/images/LandingPage/how-it-works-interactive.png", w: 1024, h: 1024, pos: "-bottom-10 -right-6 w-20 sm:w-24", depth: "-14px", rot: "12deg", float: "lp-float" },
];

export default function LandingHero() {
  return (
    <Parallax className="relative overflow-hidden bg-lp-sky">
      <section aria-labelledby="hero-heading" className="relative">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {CLOUDS.map((c, i) => (
            <div
              key={i}
              className="lp-cloud absolute left-0"
              style={{ top: c.top, ["--dur" as string]: c.dur, ["--delay" as string]: c.delay }}
            >
              <Cloud className={c.size} />
            </div>
          ))}
        </div>

        <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-4 pb-24 pt-24 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
            <Sticker tone="pink">Spelling practice for kids</Sticker>

            <h1 id="hero-heading" className="max-w-[680px] font-display heading-3 text-lp-navy sm:heading-1">
              Spelling practice{" "}
              <span className="lp-chunk inline-block -rotate-3 rounded-2xl bg-lp-yellow px-3 [--edge:theme(colors.lp.yellowDark)]">
                kids
              </span>
              <br />
              actually ask for
            </h1>

            <p className="max-w-[680px] body-2 text-lp-navy md:body-7 md:font-medium">
              Snap a photo of this week&apos;s spelling list. IzzySpell reads every word aloud and turns it into games,
              so practice feels like play instead of a chore.
            </p>

            <div className="flex flex-col items-center gap-4 lg:items-start">
              <PrimaryCta />
              <p className="caption-1 text-lp-navy">{CTA_NOTE}</p>
            </div>

            <ul className="flex flex-wrap justify-center gap-2 lg:justify-start" aria-label="At a glance">
              {FACTS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 rounded-full bg-paper/60 px-3 py-1 text-lp-navy body-5">
                  <Icon size={18} weight="fill" className="text-lp-blue" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto flex w-full max-w-[460px] justify-center">
            {ART.map((a) => (
              <div
                key={a.src}
                className={`lp-parallax pointer-events-none absolute z-10 ${a.pos}`}
                style={{ ["--depth" as string]: a.depth }}
                aria-hidden="true"
              >
                <div className={a.float} style={{ ["--r" as string]: a.rot }}>
                  <Image src={a.src} alt="" width={a.w} height={a.h} className="h-auto w-full drop-shadow-xl" sizes="160px" priority />
                </div>
              </div>
            ))}
            <SpellGame />
          </div>
        </div>

        {/* Scalloped edge into the cream page */}
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-8 w-full md:h-12" aria-hidden="true">
          <path
            d="M0 48V24c60 0 60-24 120-24s60 24 120 24 60-24 120-24 60 24 120 24 60-24 120-24 60 24 120 24 60-24 120-24 60 24 120 24 60-24 120-24 60 24 120 24 60-24 120-24 60 24 120 24v24z"
            fill="#FFF8EC"
          />
        </svg>
      </section>
    </Parallax>
  );
}
