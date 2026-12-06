import { SignUpForm } from "@/app/features/auth/components/SignUpForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create your workspace | TASKLY",
  description: "Join the editorial approach to task management.",
};

export default function SignUpPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[var(--color-bg)] sm:items-center sm:justify-center sm:py-4">
      {/* Top-Left Logo */}
      <header className="px-6 pt-4 sm:absolute sm:top-4 sm:left-8 sm:p-0">
        <div className="flex items-center gap-2 text-[color:var(--primary-900)]">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M12 22V12M12 12L20.66 7M12 12L3.34 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-base font-bold tracking-tight">TASKLY</span>
        </div>
      </header>

      {/* Main Form Container */}
      <main className="w-full px-6 py-4 sm:max-w-[576px] sm:rounded-[8px] sm:bg-[var(--color-bg-subtle)] sm:px-[48px] sm:py-7 sm:shadow-[0px_24px_48px_0px_rgba(4,27,60,0.06)]">
        <div className="mb-5 text-center">
          <h2 className="flex h-9 w-full max-w-[480px] flex-none flex-col items-center self-stretch p-0 text-[26px] leading-tight font-bold text-[color:var(--primary-900)]">
            Create your workspace
          </h2>
          <p className="mt-1 text-sm text-[color:var(--neutral-500)]">
            Join the editorial approach to task management.
          </p>
        </div>

        <SignUpForm />
      </main>
    </div>
  );
}
