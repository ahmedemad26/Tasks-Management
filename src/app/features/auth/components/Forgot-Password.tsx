"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { forgotPasswordSchema } from "../schemas/forgot-password-schema";
import type { ForgotPasswordValues } from "../schemas/forgot-password-schema";

import { Input } from "../../../../../shared/components/Input";
import { Button } from "../../../../../shared/components/Button";
import { COMMON_MESSAGES } from "../../lib/messages";
import { forgotPasswordAction } from "../actions/forgot-password";
import { ResetLinkSentCard } from "./Success-Card-Forgot";

const RESEND_SECONDS = 300;
const MAX_RESENDS = 3;

export function ForgotPasswordForm() {
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSent, setIsSent] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [resendCount, setResendCount] = useState(0);
  const [isResending, setIsResending] = useState(false);
  const [sentEmail, setSentEmail] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
    },
  });

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [secondsLeft]);

  const resendsLeft = MAX_RESENDS - resendCount;
  const isSubmitDisabled = isSubmitting || isResending || secondsLeft > 0;

  const onSubmit = async (values: ForgotPasswordValues) => {
    if (isResending || secondsLeft > 0) return;

    setApiError(null);

    if (!navigator.onLine) {
      setApiError(COMMON_MESSAGES.offline);
      return;
    }

    try {
      const result = await forgotPasswordAction(values);

      if (result.error) {
        setApiError(result.error.message);
        return;
      }

      setSentEmail(values.email);
      setResendCount(0);
      setIsSent(true);
      setSecondsLeft(RESEND_SECONDS);
    } catch {
      setApiError(
        navigator.onLine ? COMMON_MESSAGES.generic : COMMON_MESSAGES.offline,
      );
    }
  };

  const onResend = async () => {
    if (isResending || secondsLeft > 0 || resendsLeft <= 0) return;

    setApiError(null);

    if (!navigator.onLine) {
      setApiError(COMMON_MESSAGES.offline);
      return;
    }

    setIsResending(true);

    try {
      const result = await forgotPasswordAction({ email: sentEmail });

      if (result.error) {
        setApiError(result.error.message);
        return;
      }

      setResendCount((c) => c + 1);
      setSecondsLeft(RESEND_SECONDS);
    } catch {
      setApiError(
        navigator.onLine ? COMMON_MESSAGES.generic : COMMON_MESSAGES.offline,
      );
    } finally {
      setIsResending(false);
    }
  };

  return (
    <section
      aria-labelledby="forgot-password-title"
      className="flex w-full max-w-[448px] flex-col gap-8 rounded-[8px] bg-[rgba(250,250,250,1)] p-6 shadow-[0px_24px_48px_-12px_rgba(4,27,60,0.06)] sm:p-10"
    >
      {/* Header */}
      <header className="flex flex-col gap-[7px]">
        <h1
          id="forgot-password-title"
          className="text-[30px] leading-9 font-semibold tracking-[-0.4px] text-[#001848]"
        >
          Forgot password?
        </h1>
        <p className="text-sm leading-5 text-[#4F5F7B]">
          No worries, we&apos;ll send you reset instructions.
        </p>
      </header>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-label="Forgot password form"
        className="flex flex-col gap-6"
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
          label="Email address"
          autoComplete="email"
          placeholder="Enter your email"
          error={errors.email?.message}
          {...register("email")}
        />

        {/* Submit Button */}
        <Button
          type="submit"
          isLoading={isSubmitting}
          disabled={isSubmitDisabled}
          loadingText="Sending..."
          className="h-12 rounded-[8px] bg-[linear-gradient(135deg,#003D9B_0%,#0052CC_100%)] text-base font-bold text-[#FAFAFA] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          Send Reset Link
        </Button>

        {/* Back to log in */}
        <div className="flex justify-center">
          <Link
            href="/login"
            className="flex items-center gap-2 text-sm leading-5 font-medium text-[#001848] hover:underline"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M3.825 9L9.425 14.6L8 16L0 8L8 0L9.425 1.4L3.825 7H16V9H3.825V9"
                fill="currentColor"
              />
            </svg>
            Back to log in
          </Link>
        </div>
      </form>

      {/* Success card */}
      {isSent && (
        <ResetLinkSentCard
          secondsLeft={secondsLeft}
          resendsLeft={resendsLeft}
          isResending={isResending}
          onResend={onResend}
        />
      )}
    </section>
  );
}