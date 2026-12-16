import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils";
import { Cloud } from "./LandingHero";
import { authFocusRing as focusRing } from "@/components/auth/styles";

const CLOUDS = [
  { top: "8%", size: "w-32", dur: "80s", delay: "-15s" },
  { top: "28%", size: "w-20", dur: "60s", delay: "-45s" },
  { top: "52%", size: "w-36", dur: "95s", delay: "-30s" },
];

/** Drifting clouds and flat rolling hills behind sky pages (auth, legal). */
export function SkyBackdrop() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {CLOUDS.map((c, i) => (
          <div key={i} className="lp-cloud absolute left-0" style={{ top: c.top, ["--dur" as string]: c.dur, ["--delay" as string]: c.delay }}>
            <Cloud className={c.size} />
          </div>
        ))}
      </div>
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full md:h-40" aria-hidden="true">
        <path d="M0 70 C 200 10, 380 10, 600 60 S 1000 120, 1200 40 V120 H0 Z" fill="#4ADE8A" />
        <path d="M0 95 C 250 50, 450 60, 700 95 S 1050 70, 1200 85 V120 H0 Z" fill="#1FA35A" />
      </svg>
    </>
  );
}

export type BackLink = { href: string; label: string } | null;

/** Logo chip and a back link (home by default, none when null) along the top of sky pages. */
export function SkyHeader({ back = { href: "/", label: "Back to home" } }: { back?: BackLink }) {
  return (
    <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 pt-4 md:px-8">
      <Link href="/" aria-label="IzzySpell home" className={cn("lp-chunk rounded-2xl bg-paper px-3 py-2 [--edge:rgba(19,35,91,0.15)]", focusRing)}>
        <Image src="/images/LandingPage/logo.png" alt="IzzySpell" width={1003} height={410} priority className="h-8 w-auto" sizes="80px" />
      </Link>
      {back && (
        <Link
          href={back.href}
          className={cn("flex items-center gap-2 rounded-full px-3 py-2 text-lp-navy button-sm transition-colors duration-300 ease-brand hover:bg-paper/40", focusRing)}
        >
          <ArrowLeft size={16} weight="bold" aria-hidden="true" />
          {back.label}
        </Link>
      )}
    </header>
  );
}
