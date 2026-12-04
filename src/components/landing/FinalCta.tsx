import Image from "next/image";
import { cn } from "@/lib/utils";
import { Cloud } from "./LandingHero";
import Reveal from "./Reveal";
import { PrimaryCta, CTA_NOTE, Sticker } from "./ui";

// The cast pops up from behind the hills, one after another.
const CAST = [
  { src: "/images/LandingPage/hero-character-alt.png", w: 1024, h: 1024, cls: "left-[4%] w-24 md:w-36", delay: 0 },
  { src: "/images/LandingPage/3d/anima-1.png", w: 1002, h: 870, cls: "left-[24%] hidden w-28 md:block md:w-32", delay: 120 },
  { src: "/images/LandingPage/3d/anima-2.png", w: 705, h: 831, cls: "right-[24%] hidden w-20 md:block md:w-24", delay: 240 },
  { src: "/images/LandingPage/app-in-action-1.png", w: 1024, h: 1024, cls: "right-[4%] w-24 md:w-36", delay: 360 },
];

export default function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-lp-cream px-4 pb-16 md:px-8 md:pb-24">
      <div className="lp-chunk relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-lp-sky [--edge:theme(colors.lp.blueDark)]">
        <Cloud className="lp-float-slow absolute left-[8%] top-8 w-24 opacity-90" />
        <Cloud className="lp-float absolute right-[10%] top-16 w-32 opacity-90" />

        <Reveal className="relative z-10 flex flex-col items-center gap-6 px-6 pb-48 pt-16 text-center md:pb-64 md:pt-24">
          <Sticker tone="pink">Ready when you are</Sticker>
          <h2 id="final-cta-heading" className="max-w-[680px] font-display heading-4 text-lp-navy md:heading-1">
            Turn this week&apos;s list
            <br />
            into tonight&apos;s game
          </h2>
          <p className="max-w-[680px] body-2 text-lp-navy md:body-7 md:font-medium">
            Upload the list, pick a game, and let IzzySpell read every word aloud. Your child does the spelling.
          </p>
          <div className="flex flex-col items-center gap-4">
            <PrimaryCta />
            <p className="caption-1 text-lp-navy">{CTA_NOTE}</p>
          </div>
        </Reveal>

        {/* Hills with the cast peeking over them */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 md:h-56" aria-hidden="true">
          {CAST.map((c) => (
            <Reveal key={c.src} delay={c.delay} className={cn("absolute bottom-12 md:bottom-20", c.cls)}>
              <Image src={c.src} alt="" width={c.w} height={c.h} className="lp-float h-auto w-full drop-shadow-xl" sizes="144px" />
            </Reveal>
          ))}
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-24 w-full md:h-32">
            <path d="M0 70 C 200 10, 380 10, 600 60 S 1000 120, 1200 40 V120 H0 Z" fill="#4ADE8A" />
            <path d="M0 95 C 250 50, 450 60, 700 95 S 1050 70, 1200 85 V120 H0 Z" fill="#1FA35A" />
          </svg>
        </div>
      </div>
    </section>
  );
}
