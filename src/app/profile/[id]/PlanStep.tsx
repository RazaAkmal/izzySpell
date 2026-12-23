"use client";
import { CheckCircle, CreditCard, Lock } from "@phosphor-icons/react";
import { Sticker } from "@/components/landing/ui";

// Only what IzzySpell already does today; prices come once plans are final
const INCLUDED = [
  "Practice with the spelling list your child already has",
  "8 game modes that read every word out loud",
  "A timed quiz to check before test day",
  "Extra practice on the words they missed",
];

// Where Stripe's own card form (Payment Element) will mount. Card numbers are
// typed into Stripe's frame and never reach IzzySpell, so these rows are only
// a picture of it, not inputs.
const STRIPE_ROWS = [["Card number"], ["Expiry", "CVC"]];

/**
 * Plan and payment step, shown only as a preview until Stripe is connected
 * (NEXT_PUBLIC_SHOW_PAYMENT_PREVIEW=true). Continue goes straight on; no
 * payment is taken.
 */
export default function PlanStep({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="lp-chunk flex flex-col gap-4 rounded-3xl border-2 border-lp-yellowDark/30 bg-lp-cream p-5 [--edge:theme(colors.lp.yellowDark)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display heading-6 text-lp-navy">IzzySpell membership</h2>
          <Sticker tone="yellow" className="rotate-2">Price coming soon</Sticker>
        </div>
        <ul className="flex flex-col gap-2">
          {INCLUDED.map((item) => (
            <li key={item} className="flex items-start gap-2 body-6 text-lp-navy">
              <CheckCircle size={20} weight="fill" className="mt-0.5 shrink-0 text-lp-greenDark" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <section aria-labelledby="checkout-title" className="flex flex-col gap-3 rounded-3xl border-2 border-dashed border-lp-navy/20 p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="checkout-title" className="flex items-center gap-2 title-3 text-lp-navy">
            <Lock size={18} weight="bold" aria-hidden="true" />
            Secure checkout
          </h2>
          <span className="caption-4 text-lp-navy/60">Powered by Stripe</span>
        </div>
        <div className="flex flex-col gap-2" aria-hidden="true">
          {STRIPE_ROWS.map((row) => (
            <div key={row.join()} className="grid grid-flow-col auto-cols-fr gap-2">
              {row.map((label) => (
                <div key={label} className="flex items-center gap-2 rounded-2xl border-2 border-lp-navy/10 bg-lp-cream px-4 py-3 body-6 text-lp-navy/40">
                  {label === "Card number" && <CreditCard size={18} aria-hidden="true" />}
                  {label}
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="caption-2 text-lp-navy/70">
          Card details will be entered in Stripe&apos;s secure form. IzzySpell never sees or stores card numbers.
        </p>
      </section>

      <div className="flex flex-col gap-2">
        <button type="button" onClick={onComplete} className="group relative w-full rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lp-blue/30 focus-visible:ring-offset-2">
          <span className="absolute inset-0 translate-y-1.5 rounded-full bg-lp-yellowDark" aria-hidden="true" />
          <span className="relative flex w-full items-center justify-center rounded-full border-2 border-lp-navy/10 bg-lp-yellow px-3 py-3 text-lp-navy button-md transition-transform duration-300 ease-brand group-hover:-translate-y-0.5 group-active:translate-y-1.5">
            Continue
          </span>
        </button>
        <p className="text-center caption-2 text-lp-navy/70">Preview only. No payment is taken.</p>
      </div>
    </div>
  );
}
