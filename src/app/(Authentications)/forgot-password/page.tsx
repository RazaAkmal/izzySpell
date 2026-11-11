import type { Metadata } from "next";
import AuthShell, { FooterLink } from "@/components/auth/AuthShell";
import ForgotPasswordForm from "./ForgotPasswordForm";

export const metadata: Metadata = { title: "Forgot password | IzzySpell" };

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      sticker="No worries"
      title="Forgot your password?"
      intro="Enter your username and we'll email a reset link to the grown up on the account."
      greeting="It happens to everyone. Let's get you back in!"
      character="forgot"
      footer={<FooterLink prompt="Remembered it?" href="/sign-in" label="Log in" />}
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
