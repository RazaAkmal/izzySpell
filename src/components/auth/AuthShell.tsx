import Link from "next/link";
import { poppins } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { SkyBackdrop, SkyHeader, type BackLink } from "@/components/landing/sky";
import { Sticker } from "@/components/landing/ui";
import { AuthMascot, MascotProvider, type Character } from "./mascot";
import { authFocusRing } from "./styles";
import "@/components/landing/landing.css";

/**
 * Shared layout for log in, sign up and password pages: the landing page's
 * sky world, with the guide mascot beside the card on wide screens and
 * peeking over it on phones.
 */
export default function AuthShell({
  sticker,
  title,
  intro,
  greeting,
  character,
  footer,
  back,
  wide = false,
  children,
}: {
  sticker: string;
  title: string;
  intro?: React.ReactNode;
  /** What the mascot says before anyone types */
  greeting: string;
  /** Which guide character appears on this page */
  character: Character;
  footer?: React.ReactNode;
  /** Header link; home by default, none when null */
  back?: BackLink;
  /** Roomier card for longer forms like the profile */
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <MascotProvider greeting={greeting} character={character}>
      <div className={cn(poppins.className, "lp relative min-h-screen overflow-hidden bg-lp-sky text-lp-navy")}>
        <SkyBackdrop />
        <SkyHeader back={back} />

        <main
          className={cn(
            "relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 pb-24 pt-6 md:px-8 lg:min-h-[calc(100vh-80px)] lg:pb-40 lg:pt-8",
            wide ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-2",
          )}
        >
          <div className="hidden justify-center lg:flex">
            <AuthMascot size="lg" />
          </div>

          {/* On phones the mascot sits in the padding above the card, bubble to its left */}
          <div className={cn("relative mx-auto w-full pt-24 lg:pt-0", wide ? "max-w-xl" : "max-w-md")}>
            <AuthMascot size="sm" className="absolute right-0 top-0 z-10 flex-row items-end lg:hidden" />

            <section
              aria-labelledby="auth-title"
              className="lp-chunk relative flex flex-col gap-4 rounded-3xl bg-paper p-6 [--edge:theme(colors.lp.blueDark)]"
            >
              <div className="flex flex-col items-start gap-2">
                <Sticker tone="pink">{sticker}</Sticker>
                <h1 id="auth-title" className="font-display heading-4 text-lp-navy">
                  {title}
                </h1>
                {intro && <p className="body-6 text-lp-navy/75">{intro}</p>}
              </div>
              {children}
            </section>

            {footer && <div className="mt-4 text-center body-5 text-lp-navy">{footer}</div>}
          </div>
        </main>
      </div>
    </MascotProvider>
  );
}

/** "Already have an account? Log in" style link line under the card. */
export function FooterLink({ prompt, href, label }: { prompt: string; href: string; label: string }) {
  return (
    <p className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full bg-paper/60 px-3 py-2">
      {prompt}
      <Link href={href} className={cn("rounded-md body-4 text-lp-blueDark underline underline-offset-2 hover:text-lp-navy", authFocusRing)}>
        {label}
      </Link>
    </p>
  );
}
