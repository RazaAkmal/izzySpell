"use client";
import { SignupFormValues } from "@/lib/defination";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import SuccessSignUpModal from "./SuccessSignUpModal";
import ConsentCheckbox from "@/components/ConsentCheckbox";
import { authenticate } from "@/app/actions/authenticate";
import { AuthField, AuthSubmit, FormAlert, PasswordField, StrengthMeter } from "@/components/auth/fields";
import { useMascot } from "@/components/auth/mascot";
import LegalReader, { LEGAL_TITLES, type LegalDoc } from "@/components/auth/LegalReader";
import { Check } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import {
  AUTH_MESSAGES,
  PASSWORD_MIN_LENGTH,
  emailSchema,
  normalizeEmail,
  passwordSchema,
  usernameSchema,
  zodFieldRule,
} from "@/lib/authValidation";

// The email is typed twice because it is the only way to reset a password. One
// password field: the show/hide toggle replaces "confirm password", and the API
// still receives the confirm value (src/lib/authValidation.ts).
type SignupFields = Omit<SignupFormValues, "confirmPassword">;

const SignupForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<SignupFields>();
  const router = useRouter();
  const setMood = useMascot();
  const password = watch("password");
  const parentEmail = watch("parentEmail");
  const acceptedTerms = watch("acceptedTerms");
  // Both texts must be opened and scrolled to the end before the box can be ticked
  const [read, setRead] = useState<Record<LegalDoc, boolean>>({ terms: false, privacy: false });
  const [openDoc, setOpenDoc] = useState<LegalDoc | null>(null);
  const readBoth = read.terms && read.privacy;
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successModal, setSuccessModal] = useState<boolean>(false);
  const [data, setData] = useState<{ name: string } | null>(null);

  const submitForm = async (data: SignupFields) => {
    setLoading(true);
    setErrorMessage(null);
    setMood("thinking");
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          parentEmail: data.parentEmail,
          confirmParentEmail: data.confirmParentEmail,
          password: data.password,
          confirmPassword: data.password,
          acceptedTerms: data.acceptedTerms === true,
        }),
      });

      // Check if the request was successful
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Signup failed. Please try again.");
      }
      const user = await response.json();
      setData(user);
      setMood("cheer");

      // Sign the new user in straight away and send them to profile setup.
      // On success the server action redirects; if it fails, fall back to
      // the success modal so the user can log in manually.
      const formData = new FormData();
      // Use the name as stored by the server (trimmed)
      formData.append("name", user.name ?? data.name);
      formData.append("password", data.password);
      formData.append("redirectTo", `/profile/${user.id}`);
      const signInError = await authenticate(undefined, formData).catch(
        () => "Automatic sign-in failed"
      );
      if (signInError) {
        setLoading(false);
        setSuccessModal(true);
      }
    } catch (error: any) {
      setLoading(false);
      setMood("oops");
      // fetch throws a TypeError when the server can't be reached
      setErrorMessage(
        error instanceof TypeError
          ? "Couldn't reach the server. Please check your connection and try again."
          : error.message
      );
    }
  };
  const handleNavigate = () => {
    if (data?.name) {
      router.push(`/sign-in?userName=${data.name}`);
      setSuccessModal(false);
    }
  };
  return (
    <form onSubmit={handleSubmit(submitForm, () => setMood("oops"))} noValidate className="flex flex-col gap-4">
      <AuthField
        label="Username"
        autoComplete="username"
        hint="4 to 30 letters or numbers. Your child uses this to log in."
        registration={register("name", {
          // Same rules as the server (src/lib/authValidation.ts)
          validate: zodFieldRule(usernameSchema),
        })}
        error={errors.name}
      />
      <AuthField
        label="Grown up's email"
        type="email"
        autoComplete="email"
        hint="Used for password resets."
        registration={register("parentEmail", {
          validate: zodFieldRule(emailSchema),
        })}
        error={errors.parentEmail}
      />
      <AuthField
        label="Confirm email"
        type="email"
        autoComplete="email"
        registration={register("confirmParentEmail", {
          validate: (value: string) =>
            normalizeEmail(value) === normalizeEmail(parentEmail) || AUTH_MESSAGES.parentEmailsDoNotMatch,
        })}
        error={errors.confirmParentEmail}
      />
      <div className="flex flex-col gap-2">
        <PasswordField
          label="Password"
          autoComplete="new-password"
          registration={register("password", {
            validate: zodFieldRule(passwordSchema),
          })}
          error={errors.password}
        />
        <StrengthMeter password={password} minLength={PASSWORD_MIN_LENGTH} />
      </div>
      <div className="flex flex-col gap-2">
        <ConsentCheckbox
          playful
          disabled={!readBoth}
          describedBy={readBoth ? undefined : "legal-read-hint"}
          onOpenDoc={setOpenDoc}
          registration={register("acceptedTerms", {
            shouldUnregister: true,
            validate: (value: boolean) => value === true || AUTH_MESSAGES.termsRequired,
          })}
          error={errors.acceptedTerms?.message}
        />
        {!readBoth && (
          <div id="legal-read-hint" className="flex flex-wrap items-center gap-2 pl-8">
            <span className="caption-2 text-lp-navy/70">Read both first:</span>
            {(["terms", "privacy"] as const).map((doc) => (
              <button
                key={doc}
                type="button"
                onClick={() => setOpenDoc(doc)}
                className={cn(
                  "flex items-center gap-1 rounded-full border-2 px-2 py-0.5 caption-3 transition-colors duration-300 ease-brand focus:outline-none focus-visible:ring-4 focus-visible:ring-lp-blue/30",
                  read[doc] ? "border-lp-green bg-lp-green/15 text-lp-navy" : "border-lp-navy/15 text-lp-navy/80 hover:border-lp-blue",
                )}
              >
                {read[doc] && <Check size={12} weight="bold" aria-hidden="true" />}
                {LEGAL_TITLES[doc]}
                <span className="sr-only">{read[doc] ? "(read)" : "(not read yet)"}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      {errorMessage && <FormAlert>{errorMessage}</FormAlert>}
      <AuthSubmit label="Create account" loadingLabel="Creating your account" loading={loading} disabled={acceptedTerms !== true} />
      <LegalReader doc={openDoc} onClose={() => setOpenDoc(null)} onRead={(doc) => setRead((r) => ({ ...r, [doc]: true }))} />
      <SuccessSignUpModal
        isOpen={successModal}
        handleNavigate={handleNavigate}
      />
    </form>
  );
};

export default SignupForm;
