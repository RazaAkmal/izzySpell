"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";
import { PrimaryCta, SectionHeading, toneClass, type Tone } from "./ui";

const LEVELS: { title: string; body: string; art: string; tone: Tone }[] = [
  {
    title: "Add this week's list",
    body: "Take a photo of the handout, or upload a PDF, Word, Excel, CSV or text file up to 10 MB. IzzySpell pulls out the words for you.",
    art: "/images/LandingPage/choose-card-img3.png",
    tone: "teal",
  },
  {
    title: "Pick a game and play",
    body: "Start with letter tiles, then try syllables, scrambles or flash cards. Every word is read aloud, so no grown up is needed.",
    art: "/images/LandingPage/choose-card-img2.png",
    tone: "pink",
  },
  {
    title: "Check what stuck",
    body: "See scores and recent attempts, then send missed words to a Practice Mistakes round before the quiz.",
    art: "/images/LandingPage/3d/ready-icon-4.png",
    tone: "yellow",
  },
];

/**
 * A level map: the trail fills as you scroll (scaleY on a single bar) and the
 * mascot rides its tip. Throttled through rAF while the section is on screen.
 */
export default function LevelMap() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const line = window.innerHeight * 0.6;
      setProgress(Math.min(Math.max((line - r.top) / r.height, 0), 1));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", onScroll, { passive: true });
        update();
      } else {
        window.removeEventListener("scroll", onScroll);
      }
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-24 bg-lp-sky px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-16">
        <Reveal>
          <SectionHeading id="how-heading" sticker="How it works" tone="yellow" title="Three levels to test day" />
        </Reveal>

        <div ref={trackRef} className="relative">
          {/* Trail: dashed track with a solid fill that grows from the top */}
          <div className="absolute bottom-0 left-6 top-0 w-2 -translate-x-1/2 md:left-1/2" aria-hidden="true">
            <div className="absolute inset-0 rounded-full bg-paper/50" />
            <div
              className="absolute inset-0 origin-top rounded-full bg-lp-yellow transition-transform duration-300 ease-brand"
              style={{ transform: `scaleY(${progress})` }}
            />
          </div>
          <Rider progress={progress} />

          <ol className="relative flex flex-col gap-16">
            {LEVELS.map((lvl, i) => {
              const reached = progress >= (i + 0.3) / LEVELS.length;
              return (
                <li key={lvl.title} className="relative grid items-center gap-6 pl-16 md:grid-cols-2 md:gap-24 md:pl-0">
                  {/* Level node on the trail */}
                  <span
                    className={cn(
                      "lp-chunk absolute left-6 top-0 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full font-display text-2xl font-semibold transition-transform duration-500 ease-brand md:left-1/2 md:top-1/2 md:-translate-y-1/2",
                      reached ? "scale-110 bg-lp-yellow text-lp-navy [--edge:theme(colors.lp.yellowDark)]" : "bg-paper text-lp-navy/50 [--edge:rgba(19,35,91,0.2)]",
                    )}
                  >
                    {i + 1}
                  </span>

                  <Reveal className={cn("md:row-start-1", i % 2 === 0 ? "md:col-start-1" : "md:col-start-2")}>
                    <article className={cn("lp-chunk flex flex-col gap-3 rounded-3xl p-6 md:p-8", toneClass(lvl.tone))}>
                      <span className="caption-3 uppercase tracking-wider text-lp-navy/70">Level {i + 1}</span>
                      <h3 className="font-display heading-5 text-lp-navy">{lvl.title}</h3>
                      <p className="body-6 text-lp-navy/85 md:body-3">{lvl.body}</p>
                    </article>
                  </Reveal>

                  <Reveal
                    delay={120}
                    className={cn("hidden justify-center md:row-start-1 md:flex", i % 2 === 0 ? "md:col-start-2" : "md:col-start-1")}
                  >
                    <Image
                      src={lvl.art}
                      alt=""
                      width={400}
                      height={400}
                      className={cn(
                        "h-auto w-40 drop-shadow-2xl transition-transform duration-700 ease-brand",
                        reached ? "rotate-3 scale-110" : "-rotate-6 scale-90",
                      )}
                      sizes="160px"
                    />
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>

        <Reveal className="flex justify-center">
          <PrimaryCta />
        </Reveal>
      </div>
    </section>
  );
}

/** The mascot that rides the tip of the trail. */
function Rider({ progress }: { progress: number }) {
  return (
    <div
      className="pointer-events-none absolute left-6 top-0 z-20 h-full w-0 md:left-1/2"
      aria-hidden="true"
    >
      <div
        className="absolute left-0 top-0 h-full w-0 transition-transform duration-300 ease-brand"
        style={{ transform: `translateY(${progress * 100}%)` }}
      >
        <Image
          src="/images/LandingPage/3d/anima-2.png"
          alt=""
          width={705}
          height={831}
          className="lp-float absolute -left-6 -top-12 h-auto w-12 max-w-none drop-shadow-lg md:-left-8 md:w-16"
          sizes="64px"
        />
      </div>
    </div>
  );
}
