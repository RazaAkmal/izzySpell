"use client";
import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import { loginFormValues } from "@/lib/defination";
import { authenticate } from "@/app/actions/authenticate";
import { AuthField, AuthSubmit, FormAlert, PasswordField } from "@/components/auth/fields";
import { useMascot } from "@/components/auth/mascot";

const LoginForm = () => {
  const searchParams = useSearchParams();
  const userName = searchParams.get("userName") || "";
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<loginFormValues>({
    defaultValues: { name: userName },
  });
  const setMood = useMascot();
  const [errorMessage, setErrorMessage] = React.useState("");
  const [isPending, setIsPending] = React.useState(false);

  const onSubmit: SubmitHandler<loginFormValues> = async (data) => {
    setErrorMessage("");
    setIsPending(true);
    setMood("thinking");
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("password", data.password);
    // On success the server action redirects, so only failures come back here
    const result = await authenticate(userName, formData);
    if (result) {
      setErrorMessage(result);
      setMood("oops");
    }
    setIsPending(false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit, () => setMood("oops"))} noValidate className="flex flex-col gap-4">
      <AuthField
        label="Username"
        autoComplete="username"
        registration={register("name", { required: "Enter your username" })}
        error={errors.name}
      />
      <PasswordField
        label="Password"
        autoComplete="current-password"
        labelAction={{ href: "/forgot-password", label: "Forgot password?" }}
        registration={register("password", { required: "Enter your password" })}
        error={errors.password}
      />
      {errorMessage && <FormAlert>{errorMessage}</FormAlert>}
      <AuthSubmit label="Log in" loadingLabel="Logging in" loading={isPending} />
    </form>
  );
};

export default LoginForm;
