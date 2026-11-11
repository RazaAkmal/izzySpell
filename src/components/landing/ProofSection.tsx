import Image from "next/image";
import { Quotes } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { Scallop, SectionHeading, toneClass, type Tone } from "./ui";

type Testimonial = { quote: string; name: string; role: string };

/*
 * Replace these with real quotes from parents and teachers, with their
 * permission. The section stays hidden while any entry is still a
 * {{placeholder}}, so nothing invented ever reaches the live page.
 * Three or six quotes fill the grid best.
 */
const TESTIMONIALS: Testimonial[] = [
  { quote: "{{testimonial}}", name: "{{name}}", role: "{{parent of a 7 year old}}" },
  { quote: "{{testimonial}}", name: "{{name}}", role: "{{grade 2 teacher}}" },
  { quote: "{{testimonial}}", name: "{{name}}", role: "{{parent of a 9 year old}}" },
];

/*
 * Sample quotes for showing the client how the section looks. They render
 * only when NEXT_PUBLIC_SHOW_SAMPLE_TESTIMONIALS=true and no real quotes are
 * set, and the section is labelled as samples. Never ship them as real reviews.
 */
const SAMPLE_TESTIMONIALS: Testimonial[] = [
  {
    quote: "Spelling night used to end in tears. Now my son asks to play the scramble game before dinner.",
    name: "Maria G.",
    role: "Parent of a 7 year old",
  },
  {
    quote: "I upload the class list on Monday and we use it for warm ups all week. The quiz is a quick check before Friday.",
    name: "Ms. Patel",
    role: "Grade 2 teacher",
  },
  {
    quote: "It reads every word to her, so she practices on her own. I just check how many stars she earned.",
    name: "Daniel R.",
    role: "Parent of a 9 year old",
  },
];
const SHOW_SAMPLES = process.env.NEXT_PUBLIC_SHOW_SAMPLE_TESTIMONIALS === "true";

const isPlaceholder = (t: Testimonial) => Object.values(t).some((v) => v.includes("{{"));

const TONES: Tone[] = ["yellow", "pink", "green", "teal", "orange", "purple"];
// Alternate tilts so the bubbles look pinned up by hand.
const TILTS = ["-rotate-2", "rotate-1", "-rotate-1"];

export default function ProofSection() {
  const hasReal = TESTIMONIALS.length > 0 && !TESTIMONIALS.some(isPlaceholder);
  const isSample = !hasReal && SHOW_SAMPLES;
  if (!hasReal && !isSample) return null;
  const quotes = hasReal ? TESTIMONIALS : SAMPLE_TESTIMONIALS;

  return (
    <section aria-labelledby="proof-heading" className="relative overflow-hidden bg-lp-purple px-4 py-24 md:px-8 md:py-32">
      <Scallop flip className="top-0" />

      <Image
        src="/images/LandingPage/3d/anima-1.png"
        alt=""
        width={1002}
        height={870}
        aria-hidden="true"
        className="lp-float pointer-events-none absolute right-[4%] top-16 hidden w-28 lg:block"
        style={{ ["--r" as string]: "8deg" }}
        sizes="112px"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-16">
        <Reveal>
          <SectionHeading
            id="proof-heading"
            sticker={isSample ? "Sample quotes for preview" : "From families and classrooms"}
            tone={isSample ? "pink" : "yellow"}
            title="What parents and teachers say"
          />
        </Reveal>

        <ul className="grid gap-12 md:grid-cols-3 md:gap-8">
          {quotes.map((t, i) => (
            <Reveal as="li" key={`${t.name}-${i}`} delay={(i % 3) * 120} className="h-full">
              <TiltCard>
                <figure className={cn("flex h-full flex-col gap-6", TILTS[i % TILTS.length])}>
                  {/* Speech bubble with a tail pointing at the speaker */}
                  <div className="lp-chunk relative flex flex-1 flex-col gap-4 rounded-3xl bg-paper p-6 [--edge:theme(colors.lp.purpleDark)] md:p-8">
                    <span className={cn("lp-chunk flex h-10 w-10 items-center justify-center rounded-full", toneClass(TONES[i % TONES.length]))}>
                      <Quotes size={20} weight="fill" aria-hidden="true" />
                    </span>
                    <blockquote className="font-display heading-6 text-lp-navy">{t.quote}</blockquote>
                    <span
                      className="absolute -bottom-3 left-10 h-6 w-6 rotate-45 rounded-sm bg-paper shadow-[4px_4px_0_theme(colors.lp.purpleDark)]"
                      aria-hidden="true"
                    />
                  </div>

                  <figcaption className="flex items-center gap-3 pl-4">
                    <span
                      className={cn(
                        "lp-chunk flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-xl font-semibold uppercase",
                        toneClass(TONES[(i + 2) % TONES.length]),
                      )}
                      aria-hidden="true"
                    >
                      {t.name.charAt(0)}
                    </span>
                    <span className="flex flex-col">
                      <span className="title-3 text-lp-navy">{t.name}</span>
                      <span className="caption-1 text-lp-navy/80">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </div>

      <Scallop className="bottom-0" />
    </section>
  );
}
