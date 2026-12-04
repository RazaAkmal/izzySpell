import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import PrivacyContent from "@/components/legal/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy - IzzySpell",
  description: "How IzzySpell collects, uses and shares information about its users.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <PrivacyContent />
    </LegalPage>
  );
}
