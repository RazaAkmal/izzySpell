"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Each inner array is one line; lines break where the thought breaks.
const LINES = [
  ["Hear", "it.", "Build", "it.", "Spell", "it."],
  ["Every", "word", "on", "the", "list,"],
  ["practiced", "until", "it", "sticks."],
];
const WORDS = LINES.flat();
const COLORS = ["text-lp-yellow", "text-lp-pink", "text-lp-green", "text-lp-teal", "text-lp-orange", "text-lp-purple"];

// Tiny twinkling dots behind the words, placed by hand so SSR matches.
const STARS = [
  [8, 18], [22, 72], [35, 12], [48, 88], [62, 24], [74, 64], [88, 14], [93, 82], [15, 45], [55, 50], [80, 40], [4, 90],
];

/**
 * Words brighten one at a time, in reading order, as the section scrolls
 * through the viewport. The scroll listener only runs while the section is
 * on screen and is throttled through requestAnimationFrame.
 */
export default function TaglineReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setLit(WORDS.length);
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts when the text top reaches 85% of the viewport, finishes when its bottom passes 45%.
      const start = vh * 0.85;
      const end = vh * 0.45;
      const progress = (start - rect.top) / (start - end + rect.height);
      const count = Math.ceil(Math.min(Math.max(progress, 0), 1) * WORDS.length);
      setLit((prev) => Math.max(prev, count));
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

  const done = lit >= WORDS.length;
  let index = 0;

  return (
    <section aria-label="What IzzySpell does" className="relative overflow-hidden bg-lp-navy px-4 py-24 md:px-8">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {STARS.map(([x, y], i) => (
          <span
            key={i}
            className="lp-blink absolute h-1.5 w-1.5 rounded-full bg-lp-yellow"
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${(i % 5) * 0.3}s`, animationDuration: `${1.6 + (i % 4) * 0.4}s` }}
          />
        ))}
      </div>

      <div ref={ref} className="relative mx-auto max-w-[680px] md:max-w-4xl">
        <p className="font-display heading-4 sm:heading-3 md:heading-1">
          {LINES.map((line, li) => (
            <span key={li} className="block">
              {line.map((word) => {
                const i = index++;
                return (
                  <span
                    key={i}
                    className={cn(
                      "inline-block transition-[opacity,transform] duration-500 ease-brand",
                      COLORS[i % COLORS.length],
                      i < lit ? "translate-y-0 opacity-100" : "translate-y-1 opacity-25",
                    )}
                  >
                    {word}&nbsp;
                  </span>
                );
              })}
            </span>
          ))}
        </p>

        {/* The mascot pops up to cheer once the last word lights */}
        <Image
          src="/images/LandingPage/3d/anima-1.png"
          alt=""
          width={1002}
          height={870}
          aria-hidden="true"
          className={cn(
            "absolute -bottom-24 right-0 hidden w-32 transition-[opacity,transform] duration-700 ease-brand md:block lg:-right-16 lg:w-40",
            done ? "translate-y-0 rotate-6 opacity-100" : "translate-y-16 opacity-0",
          )}
          sizes="160px"
        />
      </div>
    </section>
  );
}
