"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  registerSchema,
  PASSWORD_CHECKS,
  type RegisterValues,
} from "../schemas/signup-schema";
import { registerAction } from "../actions/signup-action";
import { Input } from "../../../../../shared/components/Input";
import { cn } from "../../../../../utils/cn";
import { Button } from "../../../../../shared/components/Button";
import { COMMON_MESSAGES } from "../../lib/messages";

export function SignUpForm() {
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      jobTitle: "",
      password: "",
      confirmPassword: "",
    },
  });

  const passwordValue =
    useWatch({ control, name: "password", defaultValue: "" }) ?? "";

  const onSubmit = async (values: RegisterValues) => {
    setApiError(null);

    if (!navigator.onLine) {
      setApiError(COMMON_MESSAGES.offline);
      return;
    }

    try {
      const result = await registerAction(values);

      if (result.error) {
        setApiError(result.error.message);
        return;
      }

      router.push("/login");
    } catch {
      setApiError(
        navigator.onLine ? COMMON_MESSAGES.generic : COMMON_MESSAGES.offline,
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-2.5"
      aria-label="Sign up form"
    >
      {/* API Error Alert */}
      {apiError && (
        <div
          role="alert"
          className="rounded-[6px] border border-[var(--color-error)] bg-[var(--color-error-bg)] px-4 py-3 text-sm text-[color:var(--color-error-dark)]"
        >
          {apiError}
        </div>
      )}

      {/* Name */}
      <Input
        id="name"
        type="text"
        label="Name"
        autoComplete="name"
        placeholder="Enter your full name"
        hint="3-50 characters, letters only."
        error={errors.name?.message}
        {...register("name")}
      />

      {/* Email */}
      <Input
        id="email"
        type="email"
        label="Email"
        autoComplete="email"
        placeholder="yourname@company.com"
        error={errors.email?.message}
        {...register("email")}
      />

      {/* Job Title (Optional) */}
      <Input
        id="jobTitle"
        type="text"
        label="Job Title"
        optionalText="(Optional)"
        labelClassName="sm:uppercase"
        autoComplete="organization-title"
        placeholder="e.g. Project Manager"
        error={errors.jobTitle?.message}
        {...register("jobTitle")}
      />

      {/* Password, Confirm Password & Checks */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <Input
          id="password"
          type={showPassword ? "text" : "password"}
          label="Password"
          autoComplete="new-password"
          placeholder="Password"
          containerClassName="order-1"
          aria-describedby="password-requirements"
          error={errors.password?.message}
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="flex size-5 cursor-pointer items-center justify-center"
            >
              <Image
                src={showPassword ? "/icon.svg" : "/eye-close.svg"}
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
                className="flex-none"
              />
            </button>
          }
          {...register("password")}
        />

        {/* Password Requirements Box */}
        <div
          id="password-requirements"
          aria-live="polite"
          className="order-2 rounded-[6px] bg-[var(--blue-tint-150)] p-2.5 sm:order-3 sm:col-span-2"
        >
          <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-[color:var(--color-text-secondary)]">
            {PASSWORD_CHECKS.map((check) => {
              const passed =
                passwordValue.length > 0 && check.test(passwordValue);
              return (
                <li key={check.label} className="flex items-center gap-2">
                  {passed ? (
                    <span
                      aria-hidden="true"
                      className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[var(--color-success)] text-[color:var(--color-success)]"
                    >
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="2 6 5 9 10 3" />
                      </svg>
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 rounded-full border border-[var(--neutral-300)]"
                    />
                  )}
                  <span
                    className={cn(
                      passed && "font-medium text-[color:var(--primary-900)]",
                    )}
                  >
                    {check.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Confirm Password */}
        <Input
          id="confirmPassword"
          type={showPassword ? "text" : "password"}
          label="Confirm Password"
          autoComplete="new-password"
          placeholder="Repeat your password"
          containerClassName="order-3 sm:order-2"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        isLoading={isSubmitting}
        disabled={isSubmitting}
        loadingText="Creating Account..."
        className="disabled:cursor-not-allowed disabled:opacity-70"
      >
        Create Account
      </Button>

      {/* Footer Login Link */}
      <p className="text-center text-xs text-[color:var(--neutral-500)]">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-[color:var(--primary-900)] hover:underline"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}