import React from "react";
import Link from "next/link";
import { poppins } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { SkyBackdrop, SkyHeader } from "@/components/landing/sky";
import { authFocusRing } from "@/components/auth/styles";
import DraftBanner from "./DraftBanner";
import { CONSENT_VERSION } from "@/lib/consent";
import "@/components/landing/landing.css";

const footerLink = cn("rounded-md hover:underline", authFocusRing);

// Shared layout for /terms and /privacy: the same sky world as the sign in
// pages, with the text on a white card that stays readable on phones.
export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className={cn(poppins.className, "lp relative min-h-screen overflow-hidden bg-lp-sky text-lp-navy")}>
      <SkyBackdrop />
      <SkyHeader />

      <main className="relative z-10 mx-auto max-w-3xl px-4 pb-32 pt-8 md:px-8 md:pb-48">
        <article className="lp-chunk flex flex-col gap-6 rounded-3xl bg-paper p-6 [--edge:theme(colors.lp.blueDark)] md:p-10">
          <DraftBanner />
          <header className="flex flex-col items-center gap-1 text-center">
            <h1 className="font-display heading-3 text-lp-navy">{title}</h1>
            {/* Same version string that is stored with each account's consent */}
            <p className="caption-2 text-lp-navy/70">Last updated: {CONSENT_VERSION}</p>
          </header>
          <LegalBody>{children}</LegalBody>
          <footer className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-t-2 border-lp-navy/10 pt-4 caption-1 text-lp-navy/80">
            <Link href="/" className={footerLink}>Home</Link>
            <Link href="/privacy" className={footerLink}>Privacy Policy</Link>
            <Link href="/terms" className={footerLink}>Terms of Service</Link>
            <span>&copy; {new Date().getFullYear()} IzzySpell</span>
          </footer>
        </article>
      </main>
    </div>
  );
}

/** Text styles for the legal sections, shared by the pages and the sign up pop-up. */
export function LegalBody({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-6 text-lp-navy body-6 leading-relaxed [&_li]:marker:text-lp-blue">{children}</div>;
}

// A fact that must be filled in before publishing; rendered highlighted on purpose
export function Placeholder({ children }: { children: React.ReactNode }) {
  return <mark className="rounded bg-lp-yellow/50 px-1 font-semibold text-lp-navy">{children}</mark>;
}

// Cross link between the legal texts; plain bold text when shown in a pop-up
export function LegalLink({ href, inline, children }: { href: string; inline?: boolean; children: React.ReactNode }) {
  if (inline) return <strong className="font-semibold">{children}</strong>;
  return (
    <Link href={href} className={cn("rounded font-semibold text-lp-blueDark underline underline-offset-2 hover:text-lp-navy", authFocusRing)}>
      {children}
    </Link>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 font-display heading-6 text-lp-navy">{title}</h2>
      <div className="flex flex-col gap-2">{children}</div>
    </section>
  );
}
