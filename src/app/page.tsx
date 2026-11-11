import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import LandingNav from "@/components/landing/LandingNav";
import LandingHero from "@/components/landing/LandingHero";
import WordMarquee from "@/components/landing/WordMarquee";
import WeekSection from "@/components/landing/WeekSection";
import TaglineReveal from "@/components/landing/TaglineReveal";
import GamesSection from "@/components/landing/GamesSection";
import LevelMap from "@/components/landing/LevelMap";
import AudienceSection from "@/components/landing/AudienceSection";
import ProofSection from "@/components/landing/ProofSection";
import FaqSection, { FAQS } from "@/components/landing/FaqSection";
import FinalCta from "@/components/landing/FinalCta";
import LandingFooter from "@/components/landing/LandingFooter";
import "@/components/landing/landing.css";

// Headings use the brand's rounded Pally (font-display); body copy uses Poppins for easy reading.
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

const title = "IzzySpell: spelling practice games for kids ages 6 to 12";
const description =
  "Upload this week's spelling list as a photo, PDF or Word file. IzzySpell reads every word aloud and turns the list into eight practice games for home and the classroom.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/images/LandingPage/hero-img.png", width: 1728, height: 1622, alt: "IzzySpell on a tablet" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/LandingPage/hero-img.png"] },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Home() {
  return (
    <div className={`${poppins.className} lp min-h-screen w-full overflow-x-hidden bg-lp-cream text-lp-navy`}>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-lp-navy px-3 py-2 text-paper button-sm focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <LandingNav />
      <main id="main">
        <LandingHero />
        <WordMarquee />
        <WeekSection />
        <GamesSection />
        <TaglineReveal />
        <LevelMap />
        <AudienceSection />
        <ProofSection />
        <FaqSection />
        <FinalCta />
      </main>
      <LandingFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
