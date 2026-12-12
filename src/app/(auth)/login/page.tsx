import { LoginForm } from "@/app/features/auth/components/LoginForm";
import { COMMON_MESSAGES } from "@/app/features/lib/messages";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | TASKLY",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ session?: string }>;
}) {
  const { session } = await searchParams;
  const sessionExpired = session === "refresh-failed";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      {sessionExpired && (
        <div
          role="alert"
          className="mb-4 w-full max-w-[480px] rounded-[6px] border border-[var(--color-error)] bg-[var(--color-error-bg)] px-4 py-3 text-sm text-[color:var(--color-error-dark)]"
        >
          {COMMON_MESSAGES.sessionExpired}
        </div>
      )}
      <LoginForm />
    </div>
  );
}