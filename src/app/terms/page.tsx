import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import TermsContent from "@/components/legal/TermsContent";

export const metadata: Metadata = {
  title: "Terms of Service - IzzySpell",
  description: "The terms for using IzzySpell, a spelling practice app.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <TermsContent />
    </LegalPage>
  );
}
