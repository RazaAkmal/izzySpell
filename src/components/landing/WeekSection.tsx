import Image from "next/image";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";
import { SectionHeading, toneClass, type Tone } from "./ui";

const DAYS: { day: string; tone: Tone; title: string; body: string; art: string }[] = [
  {
    day: "Mon",
    tone: "orange",
    title: "The list comes home",
    body: "Snap a photo of it. IzzySpell pulls out every word.",
    art: "/images/LandingPage/3d/ready-icon-2.png",
  },
  {
    day: "Tue",
    tone: "teal",
    title: "Hear it, build it",
    body: "Each word is read aloud, then built letter by letter.",
    art: "/images/LandingPage/3d/ready-icon-3.png",
  },
  {
    day: "Wed",
    tone: "purple",
    title: "Play with it",
    body: "Scrambles, flash cards and syllables keep it fresh.",
    art: "/images/LandingPage/feature-interactive-lessons.png",
  },
  {
    day: "Thu",
    tone: "pink",
    title: "Fix the tricky ones",
    body: "Missed words come back in their own round.",
    art: "/images/LandingPage/3d/rocket.png",
  },
  {
    day: "Fri",
    tone: "green",
    title: "Test day, ready",
    body: "A timed quiz first, so the real one feels easy.",
    art: "/images/LandingPage/how-it-works-interactive.png",
  },
];

export default function WeekSection() {
  return (
    <section aria-labelledby="week-heading" className="bg-lp-cream px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <Reveal>
          <SectionHeading
            id="week-heading"
            sticker="The weekly list"
            tone="orange"
            title={
              <>
                Monday list.
                <br />
                Friday test.
              </>
            }
            intro="Spelling practice used to mean a grown up reading words out loud every night. Here is the same week with IzzySpell."
          />
        </Reveal>

        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {DAYS.map((d, i) => (
            <Reveal
              as="li"
              key={d.day}
              delay={i * 90}
              className={cn("h-full", i % 2 === 1 && "lg:pt-8", i === 4 && "sm:col-span-2 lg:col-span-1")}
            >
              <article
                className={cn(
                  "lp-chunk group flex h-full flex-col gap-3 rounded-3xl p-6 transition-transform duration-500 ease-brand hover:-translate-y-2 hover:rotate-1",
                  toneClass(d.tone),
                )}
              >
                <div className="flex items-start justify-between">
                  <span className="rounded-full bg-lp-navy px-3 py-1 text-paper caption-3 uppercase tracking-wider">{d.day}</span>
                  <Image
                    src={d.art}
                    alt=""
                    width={400}
                    height={400}
                    className="-mr-2 -mt-6 h-auto w-20 drop-shadow-lg transition-transform duration-500 ease-brand group-hover:-rotate-6 group-hover:scale-110"
                    sizes="80px"
                  />
                </div>
                <h3 className="font-display heading-6 text-lp-navy">{d.title}</h3>
                <p className="body-6 text-lp-navy/80">{d.body}</p>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
