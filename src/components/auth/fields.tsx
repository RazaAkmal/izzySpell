"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { Radio, RadioGroup } from "@headlessui/react";
import { CheckCircle, Eye, EyeSlash, WarningCircle } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { useMascot } from "./mascot";
import { authFocusRing } from "./styles";

type FieldProps = {
  label: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
  hint?: React.ReactNode;
  type?: "text" | "email" | "password";
  autoComplete?: string;
  /** Link shown at the right of the label, like "Forgot password?" */
  labelAction?: { href: string; label: string };
  /** Mood the mascot takes while this field has focus */
  focusMood?: "typing" | "password";
  children?: React.ReactNode;
};

/** Labelled input with hint and inline error, wired for react-hook-form. */
export function AuthField({
  label,
  registration,
  error,
  hint,
  type = "text",
  autoComplete,
  labelAction,
  focusMood = "typing",
  children,
}: FieldProps) {
  const id = useId();
  const setMood = useMascot();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

  return (
    <div className="flex w-full flex-col gap-1">
      <div className="flex items-center justify-between gap-3 pb-1">
        <label htmlFor={id} className="title-4 text-lp-navy">
          {label}
        </label>
        {labelAction && (
          <Link href={labelAction.href} className={cn("rounded-md body-5 text-lp-blue hover:underline", authFocusRing)}>
            {labelAction.label}
          </Link>
        )}
      </div>
      <div className="relative">
        <input
          id={id}
          type={type}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...registration}
          onFocus={() => setMood(focusMood)}
          onBlur={(e) => {
            setMood("idle");
            registration.onBlur(e);
          }}
          className={cn(
            "block w-full rounded-2xl border-2 bg-lp-cream px-4 py-2 text-lp-navy body-3 transition-colors duration-300 ease-brand placeholder:text-lp-navy/40",
            "hover:border-lp-navy/30 focus:border-lp-blue focus:bg-paper focus:outline-none focus:ring-4 focus:ring-lp-blue/20",
            error ? "border-red-500" : "border-lp-navy/15",
            children && "pr-12",
          )}
        />
        {children}
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className="caption-2 text-lp-navy/70">
          {hint}
        </p>
      )}
      {error?.message && (
        <p id={`${id}-error`} className="flex items-center gap-1 caption-1 text-red-600">
          <WarningCircle size={16} weight="fill" className="shrink-0" aria-hidden="true" />
          {error.message}
        </p>
      )}
    </div>
  );
}

/** Password input with a show/hide toggle. */
export function PasswordField(props: Omit<FieldProps, "type" | "children" | "focusMood">) {
  const [show, setShow] = useState(false);
  return (
    <AuthField {...props} type={show ? "text" : "password"} focusMood="password">
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        aria-label={show ? "Hide password" : "Show password"}
        aria-pressed={show}
        className={cn(
          "absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl text-lp-navy/60 transition-colors duration-300 ease-brand hover:bg-lp-navy/5 hover:text-lp-navy",
          authFocusRing,
        )}
      >
        {show ? <EyeSlash size={20} weight="bold" aria-hidden="true" /> : <Eye size={20} weight="bold" aria-hidden="true" />}
      </button>
    </AuthField>
  );
}

/** Four bars that fill as the password gets longer and more varied. */
export function StrengthMeter({ password, minLength }: { password: string; minLength: number }) {
  const value = password ?? "";
  const variety = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(value)).length;
  // 1 = under the minimum; past it, mixing character types and length each add a step
  const score = value.length === 0 ? 0 : value.length < minLength ? 1 : 2 + (variety >= 3 ? 1 : 0) + (value.length >= 12 ? 1 : 0);
  const labels = ["", "Too short", "Okay", "Good", "Strong"];
  const colors = ["", "bg-red-500", "bg-lp-orange", "bg-lp-yellow", "bg-lp-green"];

  return (
    <div className="flex items-center gap-3" aria-live="polite">
      <div className="flex flex-1 gap-1" aria-hidden="true">
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-300 ease-brand", i <= score ? colors[score] : "bg-lp-navy/10")} />
        ))}
      </div>
      <span className="shrink-0 whitespace-nowrap text-right caption-4 text-lp-navy/70">{score ? labels[score] : `${minLength}+ characters`}</span>
    </div>
  );
}

/** Toy style submit button with a bouncing dots loading state. */
export function AuthSubmit({ label, loadingLabel, loading, disabled }: { label: string; loadingLabel: string; loading?: boolean; disabled?: boolean }) {
  const inactive = loading || disabled;
  return (
    <button
      type="submit"
      disabled={inactive}
      aria-busy={loading || undefined}
      className={cn(
        "group relative w-full rounded-full transition-opacity duration-300 ease-brand disabled:cursor-not-allowed",
        disabled && !loading && "opacity-50",
        authFocusRing,
      )}
    >
      <span className="absolute inset-0 translate-y-1.5 rounded-full bg-lp-yellowDark" aria-hidden="true" />
      <span
        className={cn(
          "relative flex w-full items-center justify-center gap-2 rounded-full border-2 border-lp-navy/10 bg-lp-yellow px-3 py-3 text-lp-navy button-md transition-transform duration-300 ease-brand",
          inactive ? "translate-y-1" : "group-hover:-translate-y-0.5 group-active:translate-y-1.5",
        )}
      >
        {loading ? (
          <>
            {loadingLabel}
            <span className="flex gap-1" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span key={i} className="lp-hop h-1.5 w-1.5 rounded-full bg-lp-navy [animation-iteration-count:infinite]" style={{ animationDelay: `${i * 0.12}s` }} />
              ))}
            </span>
          </>
        ) : (
          label
        )}
      </span>
    </button>
  );
}

/** Form level message: an error, or a success note. */
export function FormAlert({ tone = "error", children }: { tone?: "error" | "success"; children: React.ReactNode }) {
  const Icon = tone === "error" ? WarningCircle : CheckCircle;
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "lp-pop flex items-start gap-3 rounded-2xl border-2 p-4 body-5",
        tone === "error" ? "border-red-200 bg-red-50 text-red-700" : "border-lp-green/40 bg-lp-green/10 text-lp-navy",
      )}
    >
      <Icon size={20} weight="fill" className={cn("mt-0.5 shrink-0", tone === "error" ? "text-red-600" : "text-lp-greenDark")} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

/** Row of toy style chips for picking one option, like age or grade. */
export function ChipGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  error,
  columns = "grid-cols-3 sm:grid-cols-6",
}: {
  label: string;
  options: readonly T[];
  value: string;
  onChange: (v: T) => void;
  error?: FieldError;
  columns?: string;
}) {
  const id = useId();
  const setMood = useMascot();
  return (
    <div className="flex flex-col gap-2">
      <p id={`${id}-label`} className="title-4 text-lp-navy">
        {label}
      </p>
      <RadioGroup
        value={value}
        onChange={(v: T) => {
          onChange(v);
          setMood("typing");
        }}
        aria-labelledby={`${id}-label`}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn("grid gap-2", columns)}
      >
        {options.map((option) => (
          <Radio
            key={option}
            value={option}
            className={cn(
              "group relative cursor-pointer rounded-2xl focus:outline-none",
              "data-[focus]:ring-4 data-[focus]:ring-lp-blue/30 data-[focus]:ring-offset-2",
            )}
          >
            <span className="absolute inset-0 translate-y-1 rounded-2xl bg-lp-navy/15 group-data-[checked]:bg-lp-yellowDark" aria-hidden="true" />
            <span
              className={cn(
                "relative flex items-center justify-center rounded-2xl border-2 px-2 py-2 text-center body-5 transition-transform duration-300 ease-brand",
                "border-lp-navy/15 bg-lp-cream text-lp-navy group-hover:-translate-y-0.5",
                "group-data-[checked]:border-lp-yellowDark/40 group-data-[checked]:bg-lp-yellow group-data-[checked]:font-semibold group-data-[checked]:translate-y-0.5",
              )}
            >
              {option}
            </span>
          </Radio>
        ))}
      </RadioGroup>
      {error?.message && (
        <p id={`${id}-error`} className="flex items-center gap-1 caption-1 text-red-600">
          <WarningCircle size={16} weight="fill" className="shrink-0" aria-hidden="true" />
          {error.message}
        </p>
      )}
    </div>
  );
}

/** The yellow toy button as a link, for "go somewhere next" actions. */
export function ToyLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={cn("group relative block w-full rounded-full", authFocusRing)}>
      <span className="absolute inset-0 translate-y-1.5 rounded-full bg-lp-yellowDark" aria-hidden="true" />
      <span className="relative flex w-full items-center justify-center gap-2 rounded-full border-2 border-lp-navy/10 bg-lp-yellow px-3 py-3 text-lp-navy button-md transition-transform duration-300 ease-brand group-hover:-translate-y-0.5 group-active:translate-y-1.5">
        {children}
      </span>
    </Link>
  );
}
