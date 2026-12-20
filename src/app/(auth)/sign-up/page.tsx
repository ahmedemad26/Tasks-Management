import { SignUpForm } from "@/app/features/auth/components/SignUpForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create your workspace | TASKLY",
  description: "Join the editorial approach to task management.",
};

export default function SignUpPage() {
  return (
    <main className="w-full px-6 py-4 sm:max-w-[576px] sm:rounded-[8px] sm:bg-[var(--color-bg-subtle)] sm:px-[48px] sm:py-7 sm:shadow-[0px_24px_48px_0px_rgba(4,27,60,0.06)]">
      <div className="mb-5 text-center">
        <h1 className="text-[26px] leading-tight font-bold text-[color:var(--primary-900)]">
          Create your workspace
        </h1>
        <p className="mt-1 text-sm text-[color:var(--neutral-500)]">
          Join the editorial approach to task management.
        </p>
      </div>

      <SignUpForm />
    </main>
  );
}