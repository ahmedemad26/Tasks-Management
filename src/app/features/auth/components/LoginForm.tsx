// src/features/auth/components/LoginForm.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema } from "../schemas/login-schema";
import type { LoginFormValues } from "../schemas/login-schema";

import { Input } from "../../../../../shared/components/Input";
import { Button } from "../../../../../shared/components/Button";
import { loginAction } from "../actions/login-action";

export function LoginForm() {
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setApiError(null);

    if (!navigator.onLine) {
      setApiError(
        "No internet connection. Please check your network and try again.",
      );
      return;
    }

    try {
      const result = await loginAction(values);

      if (result.error) {
        setApiError(result.error.message);
        return;
      }

      router.push("/project");
      router.refresh();
    } catch {
      setApiError(
        navigator.onLine
          ? "Something went wrong. Please try again."
          : "No internet connection. Please check your network and try again.",
      );
    }
  };

  return (
    <section
      aria-labelledby="login-title"
      className="w-full max-w-[480px] rounded-[8px] bg-[#FAFAFA] px-6 py-12 shadow-[0px_24px_48px_0px_rgba(4,27,60,0.06)] sm:min-h-[586px] sm:px-12"
    >
      {/* Header */}
      <header className="flex flex-col items-center gap-2 text-center">
        <h2
          id="login-title"
          className="flex h-9 w-full max-w-96 flex-none flex-col items-center self-stretch p-0 text-center text-[30px] leading-9 font-semibold tracking-[-0.4px] text-[#001848]"
        >
          Welcome Back
        </h2>
        <p className="order-1 flex h-5 w-full max-w-96 flex-none flex-col items-center self-stretch p-0 text-center text-sm leading-5 text-[#4F5F7B]">
          Please enter your details to access your workspace
        </p>
      </header>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-label="Login form"
        className="mt-10 flex flex-col gap-6"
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

        {/* Password */}
        <Input
          id="password"
          type={showPassword ? "text" : "password"}
          label="Password"
          autoComplete="current-password"
          placeholder="Enter your password"
          error={errors.password?.message}
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="flex cursor-pointer items-center justify-center"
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

        {/* Remember Me + Forgot Password */}
        <div className="flex items-center justify-between py-2">
          <label
            htmlFor="rememberMe"
            className="flex cursor-pointer items-center gap-2 text-sm leading-5 font-medium text-[#434654]"
          >
            <input
              id="rememberMe"
              type="checkbox"
              className="h-4 w-4 cursor-pointer rounded-[2px] border border-[#C3C6D6] accent-[#003D9B]"
              {...register("rememberMe")}
            />
            Remember Me
          </label>

          <button
            type="button"
            className="cursor-pointer text-sm leading-5 font-medium text-[#001848] hover:underline"
          >
            Forgot Password?
          </button>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          isLoading={isSubmitting}
          disabled={isSubmitting}
          loadingText="Logging in..."
          className="h-12 rounded-[8px] bg-[linear-gradient(97.13deg,#003D9B_0%,#0052CC_100%)] text-base font-bold text-[#FAFAFA] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          Log In
        </Button>
      </form>

      {/* Sign Up */}
      <div className="mt-6 border-t border-[rgba(195,198,214,0.15)] pt-8">
        <p className="flex items-center justify-center gap-1 text-sm leading-5 text-[#4F5F7B]">
          Don&apos;t have an account?
          <Link
            href="/sign-up"
            className="font-semibold text-[#001848] hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </section>
  );
}
