"use client";
import { ResetPasswordFormValues } from "@/lib/defination";
import { useRouter } from "next/navigation";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { AuthSubmit, FormAlert, PasswordField, StrengthMeter } from "@/components/auth/fields";
import { useMascot } from "@/components/auth/mascot";
import { AUTH_MESSAGES, PASSWORD_MIN_LENGTH, passwordSchema, zodFieldRule } from "@/lib/authValidation";

// Step 2 of resetting a password: choose a new one using the token from the email link.
// One field with a show/hide toggle; the API still receives the confirm value.

type ResetFields = Pick<ResetPasswordFormValues, "password">;

const ResetPasswordForm = ({ token }: { token: string }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ResetFields>();
  const password = watch("password");
  const router = useRouter();
  const setMood = useMascot();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [linkInvalid, setLinkInvalid] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const submitForm = async (data: ResetFields) => {
    setLoading(true);
    setErrorMessage(null);
    setLinkInvalid(false);
    setMood("thinking");
    try {
      const response = await fetch("/api/auth/resetPassword", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          password: data.password,
          confirmPassword: data.password,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (result.error === AUTH_MESSAGES.resetLinkInvalid) setLinkInvalid(true);
        throw new Error(result.error || "Password reset failed");
      }
      setSuccessMessage(`${result.message} Taking you to log in...`);
      setMood("cheer");
      setTimeout(() => router.push(`/sign-in`), 2500);
    } catch (error) {
      setMood("oops");
      setErrorMessage(
        error instanceof TypeError
          ? "Couldn't reach the server. Please check your connection and try again."
          : error instanceof Error
          ? error.message
          : "Password reset failed"
      );
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(submitForm, () => setMood("oops"))} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <PasswordField
          label="New password"
          autoComplete="new-password"
          registration={register("password", {
            // Same rules as the server (src/lib/authValidation.ts)
            validate: zodFieldRule(passwordSchema),
          })}
          error={errors.password}
        />
        <StrengthMeter password={password} minLength={PASSWORD_MIN_LENGTH} />
      </div>
      {errorMessage && (
        <FormAlert>
          {errorMessage}
          {linkInvalid && (
            <>
              {" "}
              <Link href="/forgot-password" className="font-semibold underline">
                Request a new link
              </Link>
            </>
          )}
        </FormAlert>
      )}
      {successMessage && <FormAlert tone="success">{successMessage}</FormAlert>}
      <AuthSubmit label="Save new password" loadingLabel="Saving" loading={loading} disabled={!!successMessage} />
    </form>
  );
};

export default ResetPasswordForm;
