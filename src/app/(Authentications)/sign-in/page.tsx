import { Suspense } from "react";
import type { Metadata } from "next";
import AuthShell, { FooterLink } from "@/components/auth/AuthShell";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Log in | IzzySpell" };

/** Skeleton shaped like the form while search params load. */
function LoginFormSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      {[0, 1].map((i) => (
        <div key={i} className="flex flex-col gap-2">
          <div className="h-5 w-24 animate-pulse rounded-md bg-lp-navy/10" />
          <div className="h-11 animate-pulse rounded-2xl bg-lp-navy/5" />
        </div>
      ))}
      <div className="h-12 animate-pulse rounded-full bg-lp-yellow/40" />
    </div>
  );
}

export default function LoginPage() {
  return (
    <AuthShell
      sticker="Welcome back"
      title="Log in to IzzySpell"
      intro="Pick up right where you left off."
      greeting="Welcome back! Your words are waiting."
      character="signin"
      footer={<FooterLink prompt="New to IzzySpell?" href="/signup" label="Create an account" />}
    >
      <Suspense fallback={<LoginFormSkeleton />}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
