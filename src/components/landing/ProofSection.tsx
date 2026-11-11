import Reveal from "./Reveal";
import { SectionHeading } from "./ui";

type Testimonial = { quote: string; name: string; role: string };

/*
 * Replace these with real quotes from parents and teachers, with their
 * permission. The section stays hidden while any entry is still a
 * {{placeholder}}, so nothing invented ever reaches the live page.
 */
const TESTIMONIALS: Testimonial[] = [
  { quote: "{{testimonial}}", name: "{{name}}", role: "{{parent of a 7 year old}}" },
  { quote: "{{testimonial}}", name: "{{name}}", role: "{{grade 2 teacher}}" },
  { quote: "{{testimonial}}", name: "{{name}}", role: "{{parent of a 9 year old}}" },
];

const isPlaceholder = (t: Testimonial) => Object.values(t).some((v) => v.includes("{{"));

export default function ProofSection() {
  if (TESTIMONIALS.length === 0 || TESTIMONIALS.some(isPlaceholder)) return null;

  return (
    <section aria-labelledby="proof-heading" className="bg-lp-cream px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <Reveal>
          <SectionHeading id="proof-heading" sticker="From families and classrooms" tone="pink" title="What parents and teachers say" />
        </Reveal>
        <ul className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 100} className="h-full">
              <figure className="flex h-full flex-col justify-between gap-6 lp-chunk rounded-3xl bg-paper p-6 [--edge:rgba(19,35,91,0.12)] md:p-8">
                <blockquote className="body-2 text-lp-navy">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="flex flex-col gap-1">
                  <span className="title-4 text-lp-navy">{t.name}</span>
                  <span className="caption-2 text-lp-navy/70">{t.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
