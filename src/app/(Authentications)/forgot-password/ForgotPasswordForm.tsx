"use client";
import { ForgotPasswordFormValues } from "@/lib/defination";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { EnvelopeSimpleOpen } from "@phosphor-icons/react";
import { AuthField, AuthSubmit, FormAlert } from "@/components/auth/fields";
import { useMascot } from "@/components/auth/mascot";
import { authFocusRing } from "@/components/auth/styles";
import { cn } from "@/lib/utils";

// Step 1 of resetting a password: ask for the username, then email a reset link to the
// email on file. The server answers the same way for every username.

const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;

const ForgotPasswordForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>();
  const setMood = useMascot();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const submitForm = async (data: ForgotPasswordFormValues) => {
    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);
    setMood("thinking");
    try {
      const response = await fetch("/api/auth/forgotPassword", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: data.name }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }
      setSuccessMessage(result.message);
      setMood("cheer");
    } catch (error) {
      setMood("oops");
      setErrorMessage(
        error instanceof TypeError
          ? "Couldn't reach the server. Please check your connection and try again."
          : error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (successMessage) {
    return (
      <div className="lp-pop flex flex-col items-center gap-4 rounded-2xl bg-lp-cream p-6 text-center" role="status">
        <span className="lp-chunk flex h-16 w-16 items-center justify-center rounded-full bg-lp-green text-lp-navy [--edge:theme(colors.lp.greenDark)]">
          <EnvelopeSimpleOpen size={32} weight="duotone" aria-hidden="true" />
        </span>
        <h2 className="font-display heading-6 text-lp-navy">Check your email</h2>
        <p className="body-6 text-lp-navy/80">{successMessage}</p>
        {SUPPORT_EMAIL && (
          <p className="caption-2 text-lp-navy/70">
            No email on the account? Contact support at{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className={cn("rounded-sm font-semibold text-lp-blueDark underline", authFocusRing)}>
              {SUPPORT_EMAIL}
            </a>
          </p>
        )}
        <Link href="/sign-in" className={cn("rounded-full px-3 py-2 button-sm text-lp-blueDark underline underline-offset-2", authFocusRing)}>
          Back to log in
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(submitForm, () => setMood("oops"))} noValidate className="flex flex-col gap-4">
      <AuthField
        label="Username"
        autoComplete="username"
        registration={register("name", { required: "Enter your username" })}
        error={errors.name}
      />
      {errorMessage && <FormAlert>{errorMessage}</FormAlert>}
      <AuthSubmit label="Send reset link" loadingLabel="Sending" loading={loading} />
    </form>
  );
};

export default ForgotPasswordForm;
