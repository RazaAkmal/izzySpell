import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { focusRing } from "./ui";

const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { href: "#how-it-works", label: "How it works" },
      { href: "#games", label: "Games" },
      { href: "#for-teachers", label: "For teachers" },
      { href: "#faq", label: "FAQ" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/signup", label: "Create an account" },
      { href: "/sign-in", label: "Log in" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of service" },
    ],
  },
];

const linkClass = cn("rounded-md body-6 text-paper/80 transition-colors duration-300 ease-brand hover:text-lp-yellow", focusRing);

export default function LandingFooter() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-lp-navy px-4 pb-16 pt-16 md:px-8">
      <div className="relative mx-auto flex max-w-6xl flex-col gap-12">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="flex flex-col items-start gap-4">
            {/* Logo sits on a light chip so its blue outline stays visible on navy */}
            <span className="rounded-2xl bg-paper px-3 py-2">
              <Image src="/images/LandingPage/logo.png" alt="IzzySpell" width={1003} height={410} className="h-10 w-auto" sizes="100px" />
            </span>
            <p className="max-w-xs body-6 text-paper/80">Spelling practice for ages 6 to 12, built from the list your child brings home.</p>
            {SUPPORT_EMAIL && (
              <a href={`mailto:${SUPPORT_EMAIL}`} className={cn(linkClass, "body-5 text-lp-yellow")}>
                {SUPPORT_EMAIL}
              </a>
            )}
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <h2 className="title-4 text-paper">{col.title}</h2>
              <ul className="flex flex-col gap-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-paper/15 pt-6">
          <p className="caption-5 text-paper/70">© {new Date().getFullYear()} IzzySpell. All rights reserved.</p>
          <Image
            src="/images/LandingPage/3d/footer-img-2.png"
            alt=""
            width={1185}
            height={1092}
            className="lp-float-slow h-auto w-16"
            sizes="64px"
          />
        </div>
      </div>
    </footer>
  );
}
