import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { LinkBreak } from "@phosphor-icons/react/dist/ssr";
import AuthShell, { FooterLink } from "@/components/auth/AuthShell";
import { authFocusRing } from "@/components/auth/styles";
import { cn } from "@/lib/utils";
import ResetPasswordForm from "./ResetPasswordForm";

// The URL carries a one-time reset token: keep it out of search engines and out of
// the Referer header sent to other sites.
export const metadata: Metadata = {
  title: "Set a new password - IzzySpell",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const raw = (await searchParams).token;
  const token = typeof raw === "string" ? raw : "";

  return (
    <AuthShell
      sticker="Almost there"
      title="Choose a new password"
      intro={token ? "Pick something easy for you to remember and hard for others to guess." : undefined}
      greeting={token ? "A fresh password, coming right up!" : "Hmm, that link looks broken."}
      character="reset"
      footer={<FooterLink prompt="Remembered it?" href="/sign-in" label="Log in" />}
    >
      {token ? (
        <ResetPasswordForm token={token} />
      ) : (
        <div className="flex flex-col items-center gap-4 rounded-2xl bg-lp-cream p-6 text-center">
          <span className="lp-chunk flex h-16 w-16 items-center justify-center rounded-full bg-lp-orange text-lp-navy [--edge:theme(colors.lp.orangeDark)]">
            <LinkBreak size={32} weight="duotone" aria-hidden="true" />
          </span>
          <p className="body-6 text-lp-navy/80">This reset link is missing its code. Request a new one and use the link from the latest email.</p>
          <Link
            href="/forgot-password"
            className={cn("rounded-full px-3 py-2 button-sm text-lp-blueDark underline underline-offset-2", authFocusRing)}
          >
            Request a new reset link
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
