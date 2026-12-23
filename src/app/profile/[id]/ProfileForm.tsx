"use client";
import React, { useEffect, useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import Image from "next/image";
import { Camera } from "@phosphor-icons/react";
import { ProfileFormValues } from "@/lib/defination";
import { photoSrc } from "@/lib/profilePhoto";
import { shrinkImage } from "@/lib/shrinkImage";
import { AGE_OPTIONS, GRADE_OPTIONS, firstNameSchema, lastNameSchema } from "@/lib/profileValidation";
import { AUTH_MESSAGES, emailSchema, normalizeEmail, zodFieldRule } from "@/lib/authValidation";
import ConsentCheckbox from "@/components/ConsentCheckbox";
import { AuthField, AuthSubmit, ChipGroup, FormAlert } from "@/components/auth/fields";
import { useMascot } from "@/components/auth/mascot";
import { authFocusRing } from "@/components/auth/styles";
import { cn } from "@/lib/utils";

const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;

const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg"];
// Checked before shrinking; the uploaded file is only a few KB
const MAX_IMAGE_SIZE_BYTES = 8 * 1024 * 1024;

type Props = {
  onComplete: () => void,
  userId: string | string[] | undefined;
  userData: any
  /** First visit after sign up (vs. "My Profile" later) */
  onboarding: boolean;
}
const ProfileForm = ({onComplete, userId, userData, onboarding}: Props) => {
  const [localImage, setLocalImage] = useState<string | null>(null); // Local preview image
  const [isPending, startTransition] = useTransition();
  const setMood = useMascot();
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
    watch,
    getValues,
  } = useForm<ProfileFormValues>();

  // Email (add-only): accounts without one can add it here; accounts with one
  // only see it masked. userData never contains the full address.
  const hasParentEmail = Boolean(userData?.hasParentEmail);
  const showAddParentEmail = !hasParentEmail;
  // Shown on "My Profile" only - not on the first profile step right after sign-up
  const showMaskedParentEmail = hasParentEmail && Boolean(userData?.profileUpdated);
  // The three fields are optional, but all-or-nothing
  const parentEmailStarted = () => {
    const v = getValues();
    return Boolean((v.parentEmail ?? "").trim() || (v.confirmParentEmail ?? "").trim() || v.acceptedTerms);
  };
  useEffect(() => {
    if (userData) {
      setValue("firstName", userData.firstName ?? "");
      setValue("lastName", userData.lastName ?? "");
      setValue("age", userData.age ?? "");
      setValue("grade", userData.grade ?? "");
      setValue("profileImage", userData.profileImage ?? "");
    }
  }, [userData, setValue]);
  const profileImage = watch("profileImage");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  // Send the email fields only when the section is shown and was filled in
  const buildPayload = (data: ProfileFormValues) => {
    const { parentEmail, confirmParentEmail, acceptedTerms, ...profile } = data;
    if (!showAddParentEmail || !parentEmailStarted()) return profile;
    return { ...profile, parentEmail, confirmParentEmail, acceptedTerms: acceptedTerms === true };
  };
  const submitForm = async (data: ProfileFormValues) => {
    setSaving(true);
    setSaveError(null);
    setMood("thinking");
    try {
      if (typeof userId === "string") {
        const response = await fetch("/api/auth/updateProfile", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ data: buildPayload(data), userId }),
        });

        if (!response.ok) {
          const result = await response.json().catch(() => ({}));
          throw new Error(
            response.status === 401
              ? "Your session has expired. Please log in again."
              : response.status === 400 && typeof result.error === "string"
              ? result.error
              : "We couldn't save your profile. Please try again."
          );
        }
        setMood("idle");
        onComplete();
      }
    } catch (error) {
      console.error("Profile update failed:", error);
      setMood("oops");
      setSaveError(
        error instanceof TypeError
          ? "Couldn't reach the server. Please check your connection and try again."
          : error instanceof Error
          ? error.message
          : "We couldn't save your profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };
  const [uploadError, setUploadError] = useState<string | null>(null);
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Clear the input so picking the same file again still triggers onChange
    event.target.value = "";
    if (!file) return;

    setUploadError(null);
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setUploadError("Please choose a .png or .jpeg image.");
      return;
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      setUploadError("Image is too large. Please choose one up to 8 MB.");
      return;
    }

    const localPreview = URL.createObjectURL(file);
    setLocalImage(localPreview);

    startTransition(async () => {
      try {
        const photo = await shrinkImage(file);
        const response = await fetch("/api/profile/photo", {
          method: "POST",
          headers: { "Content-Type": photo.type },
          body: photo,
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || typeof result.pathname !== "string") {
          throw new Error(typeof result.error === "string" ? result.error : "Image upload failed. Please try again.");
        }
        // Saved to the profile together with the rest of the form
        setValue("profileImage", result.pathname);
      } catch (error) {
        // Covers storage errors, unreadable images and network failures
        console.error("File upload failed:", error);
        setLocalImage(null);
        setUploadError(
          error instanceof Error && !(error instanceof TypeError) ? error.message : "Image upload failed. Please try again."
        );
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(submitForm, () => setMood("oops"))} noValidate className="flex flex-col gap-6">
      {/* Photo */}
      <div className="flex items-center gap-4">
        <div className="lp-chunk relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-4 border-paper bg-lp-cream [--edge:theme(colors.lp.pinkDark)]">
          {/* Unoptimized: photos are private, and the image optimizer can't sign in */}
          <Image
            src={localImage || photoSrc(profileImage) || "/images/avatar.png"}
            alt="Profile photo"
            width={80}
            height={80}
            unoptimized
            className={cn("h-full w-full object-cover", isPending && "opacity-50")}
          />
        </div>
        <div className="flex flex-col items-start gap-1">
          <label
            htmlFor="file-upload"
            className={cn(
              "flex cursor-pointer items-center gap-2 rounded-full border-2 border-lp-navy/15 bg-lp-cream px-4 py-2 text-lp-navy button-sm transition-colors duration-300 ease-brand hover:border-lp-blue",
              "has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-lp-blue/30 has-[:focus-visible]:ring-offset-2",
            )}
          >
            <Camera size={18} weight="bold" aria-hidden="true" />
            {isPending ? "Uploading..." : photoSrc(profileImage) ? "Change photo" : "Add a photo"}
            <input
              id="file-upload"
              type="file"
              accept={ALLOWED_IMAGE_TYPES.join(",")}
              className="sr-only"
              onChange={handleFileUpload}
            />
          </label>
          <p className="caption-5 text-lp-navy/70">Optional. .png or .jpeg up to 8 MB</p>
          {uploadError && <p role="alert" className="caption-1 text-red-600">{uploadError}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <AuthField
          label="First name"
          autoComplete="given-name"
          registration={register("firstName", { validate: zodFieldRule(firstNameSchema) })}
          error={errors.firstName}
        />
        <AuthField
          label="Last name"
          autoComplete="family-name"
          registration={register("lastName", { validate: zodFieldRule(lastNameSchema) })}
          error={errors.lastName}
        />
      </div>

      <Controller
        name="age"
        control={control}
        defaultValue=""
        rules={{ required: "Please choose an age" }}
        render={({ field }) => (
          <ChipGroup label="Age" options={AGE_OPTIONS} value={field.value} onChange={field.onChange} error={errors.age} />
        )}
      />
      <Controller
        name="grade"
        control={control}
        defaultValue=""
        rules={{ required: "Please choose a grade" }}
        render={({ field }) => (
          <ChipGroup label="Grade" options={GRADE_OPTIONS} value={field.value} onChange={field.onChange} error={errors.grade} />
        )}
      />

      {showAddParentEmail && (
        <fieldset className="flex flex-col gap-4 rounded-3xl border-2 border-dashed border-lp-navy/15 p-4">
          <legend className="px-2 title-4 text-lp-navy">Grown up&apos;s email (optional)</legend>
          <p className="-mt-2 caption-2 text-lp-navy/70">
            Add one so a password reset link can be sent if the password is ever forgotten.
          </p>
          <AuthField
            label="Email"
            type="email"
            autoComplete="email"
            registration={register("parentEmail", {
              validate: (value?: string) => !parentEmailStarted() || zodFieldRule(emailSchema)(value ?? ""),
            })}
            error={errors.parentEmail}
          />
          <AuthField
            label="Confirm email"
            type="email"
            autoComplete="email"
            registration={register("confirmParentEmail", {
              validate: (value?: string) =>
                !parentEmailStarted() ||
                normalizeEmail(value ?? "") === normalizeEmail(getValues("parentEmail") ?? "") ||
                AUTH_MESSAGES.parentEmailsDoNotMatch,
            })}
            error={errors.confirmParentEmail}
          />
          <ConsentCheckbox
            playful
            registration={register("acceptedTerms", {
              shouldUnregister: true,
              validate: (value?: boolean) => !parentEmailStarted() || value === true || AUTH_MESSAGES.termsRequired,
            })}
            error={errors.acceptedTerms?.message}
          />
        </fieldset>
      )}
      {showMaskedParentEmail && (
        <div className="flex flex-col gap-1 rounded-2xl bg-lp-cream p-4">
          <p className="title-4 text-lp-navy">Grown up&apos;s email</p>
          <p className="body-3 text-lp-navy">{userData?.parentEmailMasked}</p>
          <p className="caption-2 text-lp-navy/70">
            To change it, contact support
            {SUPPORT_EMAIL ? (
              <>
                {" "}at{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className={cn("rounded font-semibold text-lp-blueDark underline", authFocusRing)}>
                  {SUPPORT_EMAIL}
                </a>
              </>
            ) : null}
            .
          </p>
        </div>
      )}
      {saveError && <FormAlert>{saveError}</FormAlert>}
      <AuthSubmit
        label={onboarding ? "Next" : "Save profile"}
        loadingLabel="Saving"
        loading={saving}
        disabled={isPending}
      />
    </form>
  );
};

export default ProfileForm;
