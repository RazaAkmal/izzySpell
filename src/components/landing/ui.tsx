import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils";

export const SIGNUP_HREF = "/signup";
export const PRIMARY_CTA_LABEL = "Start practicing";
// Pricing is not final yet, so this line makes no cost claims.
export const CTA_NOTE = "Works with the spelling list your child already has.";

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lp-navy/40 focus-visible:ring-offset-2";

/**
 * Toy button: a darker base sits 6px below the face. Hover lifts the face,
 * press pushes it down onto the base.
 */
export function PrimaryCta({
  className,
  label = PRIMARY_CTA_LABEL,
  size = "md",
}: {
  className?: string;
  label?: string;
  size?: "sm" | "md";
}) {
  return (
    <Link href={SIGNUP_HREF} className={cn("group relative inline-flex rounded-full", focusRing, className)}>
      <span className="absolute inset-0 translate-y-1.5 rounded-full bg-lp-yellowDark" aria-hidden="true" />
      <span
        className={cn(
          "relative flex w-full items-center justify-center gap-2 rounded-full border-2 border-lp-navy/10 bg-lp-yellow py-2 pl-3 pr-2 text-lp-navy transition-transform duration-300 ease-brand group-hover:-translate-y-0.5 group-active:translate-y-1.5 motion-reduce:group-hover:translate-y-0",
          size === "md" ? "button-md" : "button-sm",
        )}
      >
        <span className="pl-2">{label}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lp-navy text-lp-yellow transition-transform duration-500 ease-brand group-hover:-rotate-12">
          <ArrowRight size={16} weight="bold" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

export function SecondaryLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-3 py-2 text-lp-navy button-sm transition-colors duration-300 ease-brand hover:bg-lp-navy/5 active:scale-[0.98]",
        focusRing,
        className,
      )}
    >
      {children}
    </Link>
  );
}

const TONES = {
  yellow: "bg-lp-yellow text-lp-navy [--edge:theme(colors.lp.yellowDark)]",
  pink: "bg-lp-pink text-lp-navy [--edge:theme(colors.lp.pinkDark)]",
  green: "bg-lp-green text-lp-navy [--edge:theme(colors.lp.greenDark)]",
  purple: "bg-lp-purple text-lp-navy [--edge:theme(colors.lp.purpleDark)]",
  teal: "bg-lp-teal text-lp-navy [--edge:theme(colors.lp.tealDark)]",
  orange: "bg-lp-orange text-lp-navy [--edge:theme(colors.lp.orangeDark)]",
} as const;
export type Tone = keyof typeof TONES;
export const toneClass = (tone: Tone) => TONES[tone];

/** A small tilted label, like a sticker slapped on the page. */
export function Sticker({ children, tone = "yellow", className }: { children: React.ReactNode; tone?: Tone; className?: string }) {
  return (
    <p
      className={cn(
        "lp-chunk inline-flex -rotate-2 items-center gap-2 rounded-full px-3 py-1 caption-3 uppercase tracking-wider",
        toneClass(tone),
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  sticker,
  tone = "yellow",
  title,
  intro,
  id,
  invert = false,
}: {
  sticker: string;
  tone?: Tone;
  title: React.ReactNode;
  intro?: string;
  id?: string;
  invert?: boolean;
}) {
  return (
    <div className="mx-auto flex max-w-[680px] flex-col items-center gap-4 text-center">
      <Sticker tone={tone}>{sticker}</Sticker>
      <h2 id={id} className={cn("font-display heading-4 md:heading-2", invert ? "text-paper" : "text-lp-navy")}>
        {title}
      </h2>
      {intro && <p className={cn("body-3 md:body-7", invert ? "text-paper/85" : "text-lp-navy/75")}>{intro}</p>}
    </div>
  );
}

/** Row of cream scallops, used where a coloured band meets the cream page. Flip it for a top edge. */
export function Scallop({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      className={cn("absolute inset-x-0 h-8 w-full md:h-12", flip && "rotate-180", className)}
      aria-hidden="true"
    >
      <path
        d="M0 48V24c60 0 60-24 120-24s60 24 120 24 60-24 120-24 60 24 120 24 60-24 120-24 60 24 120 24 60-24 120-24 60 24 120 24 60-24 120-24 60 24 120 24 60-24 120-24 60 24 120 24v24z"
        fill="#FFF8EC"
      />
    </svg>
  );
}
