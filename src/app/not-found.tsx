import Image from "next/image";
import Link from "next/link";
import "@/components/landing/landing.css";

export default function NotFound() {
  return (
    <main className="lp flex min-h-screen flex-col items-center justify-center gap-6 bg-lp-sky px-4 py-16 text-center">
      <Image src="/images/LandingPage/app-in-action-1.png" alt="" width={1024} height={1024} className="lp-float h-auto w-32" sizes="128px" />
      <h1 className="font-display heading-3 text-lp-navy">This page went missing</h1>
      <p className="max-w-md body-3 text-lp-navy">The link may be old, or the page may have moved. Head back home to keep practicing.</p>
      <Link
        href="/"
        className="lp-chunk rounded-full bg-lp-yellow px-3 py-2 text-lp-navy button-md [--edge:theme(colors.lp.yellowDark)] transition-transform duration-300 ease-brand hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lp-navy/40 active:translate-y-1"
      >
        Back to IzzySpell
      </Link>
    </main>
  );
}
