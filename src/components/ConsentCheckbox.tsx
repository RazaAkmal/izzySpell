import React from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

type LegalDoc = "terms" | "privacy";

// Consent checkbox, shared by sign-up and "My Profile" (adding an email). The wording is what users agree to (stored as consent_version), so it lives
// in one place.
export default function ConsentCheckbox({
  registration,
  error,
  id = "acceptedTerms",
  playful = false,
  disabled = false,
  describedBy,
  onOpenDoc,
}: {
  registration: UseFormRegisterReturn;
  error?: string;
  id?: string;
  /** Landing style colours, used on the sign up page */
  playful?: boolean;
  disabled?: boolean;
  describedBy?: string;
  /** Opens the texts in a pop-up instead of a new tab */
  onOpenDoc?: (doc: LegalDoc) => void;
}) {
  const docLink = (doc: LegalDoc, href: string, label: string) =>
    onOpenDoc ? (
      <button
        type="button"
        onClick={() => onOpenDoc(doc)}
        className="cursor-pointer rounded font-bold underline focus:outline-none focus-visible:ring-4 focus-visible:ring-lp-blue/30"
      >
        {label}
      </button>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" className="font-bold underline">
        {label}
      </a>
    );

  return (
    <div className="w-full max-w-md">
      <label
        htmlFor={id}
        className={`flex items-start gap-3 text-sm ${disabled ? "cursor-default" : "cursor-pointer"} ${playful ? "text-lp-navy" : "text-inputText"}`}
      >
        <input
          id={id}
          type="checkbox"
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`flex-shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${playful ? "h-5 w-5 accent-lp-blue" : "mt-1 h-4 w-4 accent-blue"}`}
          {...registration}
        />
        <span>
          I agree to the {docLink("terms", "/terms", "Terms of Service")} and {docLink("privacy", "/privacy", "Privacy Policy")}
        </span>
      </label>
      {error && <p className={playful ? "mt-2 text-sm font-medium text-red-600" : "text-red-500 mt-2"}>{error}</p>}
    </div>
  );
}
