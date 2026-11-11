"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { PrimaryCta, SecondaryLink, focusRing } from "./ui";

const LINKS = [
  { id: "how-it-works", label: "How it works" },
  { id: "games", label: "Games" },
  { id: "for-teachers", label: "For teachers" },
  { id: "faq", label: "FAQ" },
];

// Each link steps 60ms after the last, capped so the whole sequence stays under 400ms.
const linkDelay = (index: number) => Math.min(index * 60, 400);

export default function LandingNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Mark the section currently in view so the nav shows where you are.
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (!sections.length || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-4 top-4 z-50 flex justify-center">
      <nav
        aria-label="Main"
        className="relative z-10 flex w-full items-center justify-between gap-6 rounded-full border border-lp-navy/10 bg-paper/75 py-2 pl-4 pr-2 shadow-sm backdrop-blur-md md:w-auto"
      >
        <Link href="/" aria-label="IzzySpell home" className={cn("shrink-0 rounded-lg", focusRing)}>
          <Image src="/images/LandingPage/logo.png" alt="IzzySpell" width={1003} height={410} priority className="h-8 w-auto" sizes="80px" />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "true" : undefined}
                className={cn(
                  "rounded-full px-3 py-2 title-4 transition-colors duration-300 ease-brand",
                  active === link.id ? "bg-lp-yellow text-lp-navy" : "text-lp-navy/70 hover:bg-lp-navy/5 hover:text-lp-navy",
                  focusRing,
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-1 md:flex">
          <SecondaryLink href="/sign-in">Log in</SecondaryLink>
          <PrimaryCta label="Get started" size="sm" />
        </div>

        <button
          type="button"
          className={cn("relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 ease-brand hover:bg-lp-navy/5 md:hidden", focusRing)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {/* Two lines that rotate into a cross */}
          <span
            className={cn(
              "absolute h-0.5 w-5 rounded-full bg-lp-navy transition-transform duration-500 ease-brand",
              open ? "rotate-45" : "-translate-y-1",
            )}
          />
          <span
            className={cn(
              "absolute h-0.5 w-5 rounded-full bg-lp-navy transition-transform duration-500 ease-brand",
              open ? "-rotate-45" : "translate-y-1",
            )}
          />
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 flex flex-col bg-paper/95 px-4 pb-8 pt-24 backdrop-blur-xl transition-[opacity,visibility] duration-500 ease-brand md:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <ul className="flex flex-col gap-2">
          {LINKS.map((link, i) => (
            <li
              key={link.id}
              style={{ transitionDelay: open ? `${linkDelay(i)}ms` : "0ms" }}
              className={cn(
                "transition-[opacity,transform] duration-500 ease-brand motion-reduce:translate-y-0",
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
              )}
            >
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                aria-current={active === link.id ? "true" : undefined}
                className={cn("block rounded-2xl px-3 py-3 font-display heading-4", active === link.id ? "bg-lp-yellow text-lp-navy" : "text-lp-navy", focusRing)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div
          style={{ transitionDelay: open ? `${linkDelay(LINKS.length)}ms` : "0ms" }}
          className={cn(
            "mt-auto flex flex-col gap-3 transition-[opacity,transform] duration-500 ease-brand motion-reduce:translate-y-0",
            open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
          )}
        >
          <PrimaryCta className="justify-center" />
          <SecondaryLink href="/sign-in" className="justify-center">
            Log in
          </SecondaryLink>
        </div>
      </div>
    </header>
  );
}
