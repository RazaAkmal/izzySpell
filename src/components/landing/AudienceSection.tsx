import Image from "next/image";
import { Check, Cookie, HandCoins, ProhibitInset } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { SectionHeading, Sticker, toneClass, type Tone } from "./ui";

const AUDIENCES: { sticker: string; tone: Tone; title: string; body: string; points: string[]; art: string; artSize: [number, number] }[] = [
  {
    sticker: "At home",
    tone: "orange",
    title: "Ten minutes after school, no flashcard fights",
    body: "Your child practices on their own while IzzySpell reads the words, so you are not stuck reading the list out loud every night.",
    points: ["Short rounds between homework and dinner", "Stars and streaks make it feel like a game", "Same list the teacher sent home"],
    art: "/images/LandingPage/choose-card-4.png",
    artSize: [650, 527],
  },
  {
    sticker: "In the classroom",
    tone: "green",
    title: "One upload, a whole week of warm ups",
    body: "Upload the class list once and use it for warm ups, centers or quiet practice on a classroom screen or shared tablets.",
    points: ["A timed quiz for a quick check before the test", "Missed words get their own practice round", "Families can practice the same list at home"],
    art: "/images/LandingPage/3d/ready-icon-1.png",
    artSize: [426, 408],
  },
];

const SAFETY = [
  { icon: ProhibitInset, label: "No ads, ever" },
  { icon: HandCoins, label: "We never sell personal information" },
  { icon: Cookie, label: "Cookies only keep you signed in" },
];

export default function AudienceSection() {
  return (
    <section id="for-teachers" aria-labelledby="audience-heading" className="scroll-mt-24 bg-lp-cream px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <Reveal>
          <SectionHeading
            id="audience-heading"
            sticker="Parents and teachers"
            tone="purple"
            title={
              <>
                Built for the kitchen table
                <br />
                and the classroom
              </>
            }
          />
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2">
          {AUDIENCES.map((a, i) => (
            <Reveal key={a.sticker} delay={i * 120} className="h-full">
              <TiltCard>
                <article className={cn("lp-chunk relative flex h-full flex-col gap-6 overflow-hidden rounded-3xl p-6 pb-8 md:p-8", toneClass(a.tone))}>
                  <Image
                    src={a.art}
                    alt=""
                    width={a.artSize[0]}
                    height={a.artSize[1]}
                    className="lp-float-slow absolute -right-4 -top-2 w-28 drop-shadow-xl md:w-36"
                    style={{ ["--r" as string]: "6deg" }}
                    sizes="144px"
                  />
                  <Sticker tone="yellow" className="self-start bg-paper [--edge:rgba(19,35,91,0.2)]">
                    {a.sticker}
                  </Sticker>
                  <div className="flex flex-col gap-3 pr-24 md:pr-28">
                    <h3 className="font-display heading-5 text-lp-navy">{a.title}</h3>
                  </div>
                  <p className="body-3 text-lp-navy/85">{a.body}</p>
                  <ul className="flex flex-col gap-3">
                    {a.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 body-5 text-lp-navy">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lp-navy text-paper">
                          <Check size={12} weight="bold" aria-hidden="true" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="lp-chunk flex flex-col items-center gap-6 rounded-3xl bg-paper p-6 [--edge:rgba(19,35,91,0.12)] md:flex-row md:justify-between md:px-8">
            <div className="flex items-center gap-4">
              <Image src="/images/LandingPage/credibility-img-1.png" alt="" width={299} height={299} className="h-16 w-16" sizes="64px" />
              <div className="flex flex-col gap-1">
                <h3 className="font-display heading-6 text-lp-navy">Safe by design</h3>
                <p className="body-6 text-lp-navy/75">A calm space made for kids, not for advertisers.</p>
              </div>
            </div>
            <ul className="flex flex-wrap justify-center gap-2">
              {SAFETY.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 rounded-full bg-lp-cream px-3 py-2 text-lp-navy body-5">
                  <Icon size={18} weight="duotone" className="text-lp-blue" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
