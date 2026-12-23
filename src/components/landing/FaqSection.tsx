import { Plus } from "@phosphor-icons/react/dist/ssr";
import Reveal from "./Reveal";
import Image from "next/image";
import { SectionHeading, focusRing, toneClass, type Tone } from "./ui";
import { cn } from "@/lib/utils";

export const FAQS = [
  {
    q: "What ages is IzzySpell for?",
    a: "IzzySpell is built for children aged 6 to 12, roughly first through sixth grade. Every word is read aloud, so younger spellers can practice without needing to read the list themselves.",
  },
  {
    q: "What kind of spelling list can I upload?",
    a: "A photo of a printed list (JPG or PNG), a PDF, a Word document, an Excel sheet, a CSV or a plain text file, up to 10 MB. IzzySpell pulls the words out and saves them as a list you can edit.",
  },
  {
    q: "Which games are included?",
    a: "Eight: Default mode, Syllables mode, Word groups, Quiz, Practice mistakes, Scramble words, Flash cards and Word builder. All of them use the words from your list.",
  },
  {
    q: "Does my child need someone to read the words to them?",
    a: "No. IzzySpell reads every word aloud, so your child can hear it, spell it and check the answer without a grown up sitting beside them.",
  },
  {
    q: "Can teachers use IzzySpell in class?",
    a: "Yes. Upload the class list once and run the games on a classroom screen or shared tablets. Families can practice the same list at home.",
  },
  {
    q: "What devices does it work on?",
    a: "IzzySpell runs in the web browser on tablets, laptops and desktop computers. There is nothing to install.",
  },
  {
    q: "How much does it cost?",
    a: "We are finalizing plans and pricing now, and will share the details here as soon as they are ready.",
  },
  {
    q: "Is my child's information safe?",
    a: "IzzySpell does not show ads and does not sell personal information. Cookies are only used to keep you signed in. Our privacy policy explains exactly what we collect and why.",
  },
  {
    q: "How does IzzySpell use AI?",
    a: "AI prepares the practice from your list, for example splitting longer words into syllables for Syllables mode. Your child plays with the words you uploaded.",
  },
];

const TONES: Tone[] = ["yellow", "pink", "green", "teal", "purple", "orange"];

export default function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative scroll-mt-24 overflow-hidden bg-lp-cream px-4 py-16 md:px-8 md:py-24">
      <Image
        src="/images/LandingPage/3d/anima-2.png"
        alt=""
        width={705}
        height={831}
        aria-hidden="true"
        className="lp-float pointer-events-none absolute -left-4 top-24 hidden w-28 lg:block xl:left-[6%]"
        style={{ ["--r" as string]: "-8deg" }}
        sizes="112px"
      />
      <Image
        src="/images/LandingPage/credibility-full-education.png"
        alt=""
        width={1024}
        height={1024}
        aria-hidden="true"
        className="lp-float-slow pointer-events-none absolute -right-4 bottom-24 hidden w-28 lg:block xl:right-[6%]"
        style={{ ["--r" as string]: "10deg" }}
        sizes="112px"
      />

      <div className="relative mx-auto flex max-w-3xl flex-col gap-12">
        <Reveal>
          <SectionHeading id="faq-heading" sticker="Good questions" tone="teal" title="Questions parents and teachers ask" />
        </Reveal>

        <div className="flex flex-col gap-4">
          {FAQS.map(({ q, a }, i) => (
            <Reveal key={q} delay={Math.min(i * 40, 400)}>
              <details className="lp-chunk group rounded-3xl bg-paper [--edge:rgba(19,35,91,0.12)]">
                <summary
                  className={cn(
                    "flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl p-4 title-2 text-lp-navy md:px-6 [&::-webkit-details-marker]:hidden",
                    focusRing,
                  )}
                >
                  {q}
                  <span
                    className={cn(
                      "lp-chunk flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-500 ease-brand group-hover:rotate-90 group-open:rotate-45",
                      toneClass(TONES[i % TONES.length]),
                    )}
                  >
                    <Plus size={20} weight="bold" aria-hidden="true" />
                  </span>
                </summary>
                <p className="px-4 pb-6 body-3 text-lp-navy/80 md:px-6">{a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
