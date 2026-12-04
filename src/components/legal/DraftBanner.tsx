// "Draft - pending legal review" banner for the Terms and Privacy pages.
// To remove it once the texts are approved: set SHOW_LEGAL_DRAFT_BANNER to false
// (or delete this component and its two usages in LegalPage.tsx).
export const SHOW_LEGAL_DRAFT_BANNER = true;

export default function DraftBanner() {
  if (!SHOW_LEGAL_DRAFT_BANNER) return null;
  return (
    <div
      role="note"
      className="w-full rounded-2xl border-2 border-dashed border-lp-orangeDark bg-lp-orange/15 px-4 py-3 text-center font-display title-3 font-semibold text-lp-navy"
    >
      Draft - pending legal review
    </div>
  );
}
