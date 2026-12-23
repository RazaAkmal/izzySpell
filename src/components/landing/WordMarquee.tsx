import { cn } from "@/lib/utils";
import { toneClass, type Tone } from "./ui";

const WORDS: [string, Tone][] = [
  ["dream", "pink"],
  ["rocket", "orange"],
  ["weather", "green"],
  ["planet", "purple"],
  ["smart", "teal"],
  ["because", "yellow"],
  ["friend", "pink"],
  ["castle", "green"],
  ["thought", "orange"],
  ["giraffe", "purple"],
];

function Row() {
  return (
    <ul className="flex shrink-0 items-center gap-6 pr-6">
      {WORDS.map(([word, tone]) => (
        <li key={word} className="flex gap-1">
          {word.split("").map((letter, i) => (
            <span
              key={i}
              className={cn(
                "lp-chunk flex h-10 w-8 items-center justify-center rounded-lg font-display text-2xl font-semibold uppercase",
                toneClass(tone),
              )}
            >
              {letter}
            </span>
          ))}
        </li>
      ))}
    </ul>
  );
}

/** A tilted ribbon of spelled out words that scrolls forever (pauses on hover). */
export default function WordMarquee() {
  return (
    <div className="relative z-10 -mt-6 bg-lp-cream py-6" aria-hidden="true">
      <div className="lp-marquee-wrap -mx-4 -rotate-2 overflow-hidden bg-lp-navy py-4">
        <div className="lp-marquee flex w-max">
          <Row />
          <Row />
        </div>
      </div>
    </div>
  );
}
