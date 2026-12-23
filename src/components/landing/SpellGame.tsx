"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowClockwise, ArrowRight, SpeakerHigh, Star } from "@phosphor-icons/react";
import type JSConfetti from "js-confetti";
import { cn } from "@/lib/utils";

const WORDS = [
  { word: "dream", clue: "What you do when you sleep" },
  { word: "rocket", clue: "It zooms up into space" },
  { word: "smart", clue: "Another word for clever" },
  { word: "planet", clue: "Earth is one of these" },
  { word: "weather", clue: "Sunny, rainy or snowy" },
];

const TILE_TONES = [
  "bg-lp-pink [--edge:theme(colors.lp.pinkDark)]",
  "bg-lp-orange [--edge:theme(colors.lp.orangeDark)]",
  "bg-lp-green [--edge:theme(colors.lp.greenDark)]",
  "bg-lp-purple [--edge:theme(colors.lp.purpleDark)]",
  "bg-lp-teal [--edge:theme(colors.lp.tealDark)]",
  "bg-lp-yellow [--edge:theme(colors.lp.yellowDark)]",
];

type Tile = { id: number; letter: string };

// Seeded shuffle so the server and client render the same order.
function scramble(word: string): Tile[] {
  const tiles = word.split("").map((letter, id) => ({ id, letter }));
  let seed = word.split("").reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0;
  const rand = () => ((seed = (seed * 1103515245 + 12345) >>> 0) % 1000) / 1000;
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  if (tiles.map((t) => t.letter).join("") === word) tiles.push(tiles.shift()!);
  return tiles;
}

function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.85;
  u.pitch = 1.1;
  window.speechSynthesis.speak(u);
}

export default function SpellGame() {
  const [round, setRound] = useState(0);
  const { word, clue } = WORDS[round % WORDS.length];
  const tiles = useMemo(() => scramble(word), [word]);
  const [slots, setSlots] = useState<(number | null)[]>(() => Array(word.length).fill(null));
  const [status, setStatus] = useState<"playing" | "wrong" | "right">("playing");
  const [stars, setStars] = useState(0);
  const [canSpeak, setCanSpeak] = useState(true);
  const [message, setMessage] = useState("");
  const confetti = useRef<JSConfetti | null>(null);

  useEffect(() => setCanSpeak("speechSynthesis" in window), []);

  const nextWord = () => {
    const next = round + 1;
    setRound(next);
    setSlots(Array(WORDS[next % WORDS.length].word.length).fill(null));
    setStatus("playing");
    setMessage("");
  };

  const used = new Set(slots.filter((s): s is number => s !== null));

  const check = useCallback(
    async (next: (number | null)[]) => {
      const attempt = next.map((id) => tiles.find((t) => t.id === id)!.letter).join("");
      if (attempt === word) {
        setStatus("right");
        setStars((s) => s + 1);
        setMessage(`Correct. ${word} is spelled ${word.split("").join(" ")}.`);
        speak("Great spelling!");
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          if (!confetti.current) {
            const { default: Confetti } = await import("js-confetti");
            confetti.current = new Confetti();
          }
          confetti.current.addConfetti({
            confettiColors: ["#FFC93C", "#FF7AB6", "#4ADE8A", "#B39BFF", "#4FD8E8", "#FF9A4D"],
            confettiNumber: 160,
          });
        }
      } else {
        setStatus("wrong");
        setMessage("Not quite. The letters in the wrong spots went back. Try again.");
        // Keep letters that are already in the right place, send the rest back.
        setTimeout(() => {
          setSlots(next.map((id, i) => (id !== null && tiles.find((t) => t.id === id)!.letter === word[i] ? id : null)));
          setStatus("playing");
        }, 550);
      }
    },
    [tiles, word],
  );

  const place = (id: number) => {
    if (status !== "playing" || used.has(id)) return;
    const i = slots.indexOf(null);
    if (i === -1) return;
    const next = [...slots];
    next[i] = id;
    setSlots(next);
    if (!next.includes(null)) check(next);
  };

  const unplace = (i: number) => {
    if (status !== "playing" || slots[i] === null) return;
    const next = [...slots];
    next[i] = null;
    setSlots(next);
  };

  const tileTone = (id: number) => TILE_TONES[id % TILE_TONES.length];
  const tileSize = word.length > 6 ? "h-11 w-9 text-2xl sm:h-14 sm:w-12 sm:text-3xl" : "h-12 w-10 text-2xl sm:h-14 sm:w-12 sm:text-3xl";

  return (
    // Tablet frame: outer rounded-3xl (24px) with a 12px bezel, so the screen uses rounded-xl (12px).
    <div className="lp-chunk relative w-full max-w-[460px] rounded-3xl bg-lp-teal p-3 [--edge:theme(colors.lp.tealDark)]">
      <div className="flex flex-col items-center gap-6 rounded-xl bg-paper px-4 pb-6 pt-4 sm:px-6">
        <div className="flex w-full items-center justify-between">
          <span className="rounded-full bg-lp-navy px-3 py-1 text-paper caption-3 uppercase tracking-wider">Try it now</span>
          <span className="flex items-center gap-1 text-lp-navy body-4" aria-label={`${stars} stars`}>
            <Star size={20} weight="fill" className="text-lp-yellow" aria-hidden="true" />
            {stars}
          </span>
        </div>

        <div className="flex flex-col items-center gap-3 text-center">
          {canSpeak && (
            <button
              type="button"
              onClick={() => speak(word)}
              className="group relative rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lp-navy/40"
              aria-label="Hear the word"
            >
              <span className="absolute inset-0 translate-y-1.5 rounded-full bg-lp-blueDark" aria-hidden="true" />
              <span className="relative flex items-center gap-2 rounded-full bg-lp-blue py-2 pl-3 pr-4 text-paper button-md transition-transform duration-300 ease-brand group-hover:-translate-y-0.5 group-active:translate-y-1.5">
                <SpeakerHigh size={24} weight="fill" aria-hidden="true" />
                Hear the word
              </span>
            </button>
          )}
          <p className="body-6 text-lp-navy/70">
            Clue: <span className="body-4 text-lp-navy">{clue}</span>
          </p>
        </div>

        {/* Answer slots */}
        <div
          className={cn("flex gap-1.5 sm:gap-2", status === "wrong" && "lp-shake")}
          role="group"
          aria-label="Your answer"
        >
          {slots.map((id, i) => {
            const tile = id === null ? null : tiles.find((t) => t.id === id)!;
            return (
              <button
                key={i}
                type="button"
                onClick={() => unplace(i)}
                disabled={!tile || status !== "playing"}
                aria-label={tile ? `Remove ${tile.letter}` : `Empty slot ${i + 1}`}
                className={cn(
                  "flex items-center justify-center rounded-xl border-2 font-display font-semibold uppercase transition-colors duration-300 ease-brand",
                  tileSize,
                  tile
                    ? cn("lp-chunk lp-pop border-transparent text-lp-navy", status === "right" ? "bg-lp-green [--edge:theme(colors.lp.greenDark)]" : tileTone(tile.id))
                    : "border-dashed border-lp-navy/20 bg-lp-cream",
                )}
              >
                {tile?.letter}
              </button>
            );
          })}
        </div>

        {/* Letter tiles, or the next word button once solved */}
        <div className="flex min-h-14 flex-wrap items-center justify-center gap-2">
          {status === "right" ? (
            <button
              type="button"
              autoFocus
              onClick={nextWord}
              className="lp-pop group relative rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lp-navy/40"
            >
              <span className="absolute inset-0 translate-y-1.5 rounded-full bg-lp-greenDark" aria-hidden="true" />
              <span className="relative flex items-center gap-2 rounded-full bg-lp-green py-2 pl-4 pr-3 text-lp-navy button-md transition-transform duration-300 ease-brand group-hover:-translate-y-0.5 group-active:translate-y-1.5">
                Next word
                <ArrowRight size={20} weight="bold" aria-hidden="true" />
              </span>
            </button>
          ) : (
            tiles.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => place(t.id)}
                disabled={used.has(t.id)}
                aria-label={`Letter ${t.letter}`}
                className={cn(
                  "lp-chunk flex items-center justify-center rounded-xl font-display font-semibold uppercase text-lp-navy transition-[transform,opacity] duration-300 ease-brand hover:-translate-y-1 hover:-rotate-3 active:translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lp-navy/40",
                  tileSize,
                  tileTone(t.id),
                  used.has(t.id) && "pointer-events-none scale-75 opacity-0",
                )}
              >
                {t.letter}
              </button>
            ))
          )}
        </div>

        <div className="flex w-full items-center justify-between">
          <div className="flex gap-1.5" aria-label={`Word ${(round % WORDS.length) + 1} of ${WORDS.length}`}>
            {WORDS.map((w, i) => (
              <span
                key={w.word}
                className={cn(
                  "h-2 w-2 rounded-full transition-[transform,background-color] duration-500 ease-brand",
                  i === round % WORDS.length ? "scale-150 bg-lp-blue" : i < round % WORDS.length ? "bg-lp-green" : "bg-lp-navy/15",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setSlots(Array(word.length).fill(null))}
            disabled={status !== "playing" || used.size === 0}
            className="flex items-center gap-1 rounded-full px-2 py-1 text-lp-navy/70 caption-1 transition-colors duration-300 ease-brand hover:bg-lp-navy/5 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lp-navy/40"
          >
            <ArrowClockwise size={16} weight="bold" aria-hidden="true" />
            Start over
          </button>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {message}
        </p>
      </div>
    </div>
  );
}
