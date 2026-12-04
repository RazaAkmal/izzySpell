import { ArrowCounterClockwise, SpeakerHigh } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { SectionHeading, toneClass, type Tone } from "./ui";

/** One letter tile, used by every preview. */
function T({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <span
      style={style}
      className={cn(
        "lp-chunk flex h-9 w-7 items-center justify-center rounded-lg bg-lp-navy font-display text-xl font-semibold uppercase text-paper [--edge:#0b1640]",
        className,
      )}
    >
      {children}
    </span>
  );
}

const Slot = ({ className }: { className?: string }) => (
  <span className={cn("h-9 w-7 rounded-lg border-2 border-dashed border-lp-navy/30", className)} />
);

const delay = (s: number) => ({ animationDelay: `${s}s` });

/* Each preview is a tiny looping scene of the real game mode. */
const PREVIEWS: Record<string, React.ReactNode> = {
  default: (
    <div className="flex gap-1">
      {"dream".split("").map((l, i) => (
        <T key={i} className="lp-drop" style={delay(i * 0.15)}>
          {l}
        </T>
      ))}
    </div>
  ),
  syllables: (
    <div className="flex gap-1">
      <div className="lp-split-l flex gap-1">
        {"weath".split("").map((l, i) => (
          <T key={i}>{l}</T>
        ))}
      </div>
      <div className="lp-split-r flex gap-1">
        {"er".split("").map((l, i) => (
          <T key={i} className="bg-lp-blue [--edge:theme(colors.lp.blueDark)]">
            {l}
          </T>
        ))}
      </div>
    </div>
  ),
  groups: (
    <div className="flex gap-1">
      {"we_th_r".split("").map((l, i) =>
        l === "_" ? (
          <span key={i} className="lp-blink h-9 w-7 rounded-lg border-2 border-lp-blue bg-lp-blue/10" style={delay(i * 0.2)} />
        ) : (
          <T key={i}>{l}</T>
        ),
      )}
    </div>
  ),
  quiz: (
    <div className="flex items-center gap-4">
      <div className="relative h-16 w-16 rounded-full border-4 border-lp-navy bg-paper">
        <span className="lp-tick absolute bottom-1/2 left-1/2 -ml-0.5 h-6 w-1 rounded-full bg-lp-pinkDark" />
        <span className="absolute left-1/2 top-1/2 -ml-1 -mt-1 h-2 w-2 rounded-full bg-lp-navy" />
      </div>
      <span className="font-display text-3xl font-semibold text-lp-navy">0:30</span>
    </div>
  ),
  mistakes: (
    <div className="flex items-center gap-3">
      <span className="lp-boomerang flex h-12 w-12 items-center justify-center rounded-full bg-lp-pink text-lp-navy">
        <ArrowCounterClockwise size={24} weight="bold" aria-hidden="true" />
      </span>
      <div className="flex gap-1">
        {"friend".split("").map((l, i) => (
          <T key={i} className={i === 2 ? "bg-lp-pinkDark [--edge:#8f1f52]" : ""}>
            {l}
          </T>
        ))}
      </div>
    </div>
  ),
  scramble: (
    <div className="flex gap-1">
      <T className="lp-swap" style={{ ["--d" as string]: "64px" }}>
        t
      </T>
      <T>a</T>
      <T className="lp-swap" style={{ ["--d" as string]: "-64px" }}>
        c
      </T>
    </div>
  ),
  flash: (
    <div className="[perspective:600px]">
      <div className="lp-flip relative h-16 w-32">
        <div className="lp-face absolute inset-0 flex items-center justify-center rounded-xl bg-lp-navy text-paper">
          <SpeakerHigh size={28} weight="fill" aria-hidden="true" />
        </div>
        <div className="lp-face lp-face-back absolute inset-0 flex items-center justify-center rounded-xl bg-lp-blue font-display text-2xl font-semibold text-paper">
          castle
        </div>
      </div>
    </div>
  ),
  builder: (
    <div className="relative flex gap-1">
      <T>r</T>
      <T>o</T>
      <span className="relative">
        <Slot />
        <T className="lp-drag absolute inset-0 bg-lp-orangeDark [--edge:#8a3a05]" style={{ ["--fx" as string]: "28px", ["--fy" as string]: "34px" }}>
          c
        </T>
      </span>
      <T>k</T>
      <T>e</T>
      <T>t</T>
    </div>
  ),
};

const GAMES: { key: keyof typeof PREVIEWS; name: string; detail: string; tone: Tone }[] = [
  { key: "default", name: "Default mode", detail: "Tap letters to build the word", tone: "yellow" },
  { key: "syllables", name: "Syllables mode", detail: "Long words, one chunk at a time", tone: "teal" },
  { key: "groups", name: "Word groups", detail: "Fill in the missing letters", tone: "purple" },
  { key: "quiz", name: "Quiz", detail: "A timed check before test day", tone: "pink" },
  { key: "mistakes", name: "Practice mistakes", detail: "Only the words they missed", tone: "orange" },
  { key: "scramble", name: "Scramble words", detail: "Put the letters back in order", tone: "green" },
  { key: "flash", name: "Flash cards", detail: "Hear it, say it, flip it", tone: "teal" },
  { key: "builder", name: "Word builder", detail: "Drag each letter into place", tone: "yellow" },
];

export default function GamesSection() {
  return (
    <section id="games" aria-labelledby="games-heading" className="scroll-mt-24 bg-lp-cream px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <Reveal>
          <SectionHeading
            id="games-heading"
            sticker="8 games, 1 list"
            tone="green"
            title="Same words, eight ways to play"
            intro="Upload the list once. When one game starts to feel easy, your child switches to another, and every game uses the same words."
          />
        </Reveal>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GAMES.map((g, i) => (
            <Reveal as="li" key={g.key} delay={(i % 4) * 90} className="h-full">
              <TiltCard>
                {/* Outer rounded-3xl (24px) with an 8px gap gives the screen rounded-2xl (16px). */}
                <article className={cn("lp-chunk flex h-full flex-col gap-4 rounded-3xl p-2 pb-6", toneClass(g.tone))}>
                  <div className="flex h-32 items-center justify-center overflow-hidden rounded-2xl bg-paper" aria-hidden="true">
                    {PREVIEWS[g.key]}
                  </div>
                  <div className="flex flex-col gap-1 px-4">
                    <h3 className="font-display heading-6 text-lp-navy">{g.name}</h3>
                    <p className="body-6 text-lp-navy/80">{g.detail}</p>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
