import type { Metadata } from "next";
import AuthShell, { FooterLink } from "@/components/auth/AuthShell";
import SignupForm from "./CreateAccount";

export const metadata: Metadata = { title: "Create an account | IzzySpell" };

export default function SignupPage() {
  return (
    <AuthShell
      sticker="New here?"
      title="Create your account"
      intro="Set up a login for your young speller. A grown up's email keeps the account safe."
      greeting="Hi! I'm so happy you're here."
      character="signup"
      footer={<FooterLink prompt="Already have an account?" href="/sign-in" label="Log in" />}
    >
      <SignupForm />
    </AuthShell>
  );
}
