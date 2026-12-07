"use client";

import { useEffect, useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { logoutAction } from "../actions/logout-action";
import { COMMON_MESSAGES } from "../auth/constants/messages";

export function LogoutButton({
  className,
  title,
  icon,
  label = "Logout",
  hideLabel = false,
  failedMessage = "Logout failed, please try again.",
}: {
  className?: string;
  title?: string;
  icon: ReactNode;
  label?: string;
  hideLabel?: boolean;
  failedMessage?: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => setError(null), 4000);
    return () => clearTimeout(timer);
  }, [error]);

  function handleLogout() {
    setError(null);

    if (!navigator.onLine) {
      setError(COMMON_MESSAGES.offline);
      return;
    }

    startTransition(async () => {
      try {
        const result = await logoutAction();
        if (result?.error) {
          setError(failedMessage);
          return;
        }
        router.replace("/login");
        router.refresh();
      } catch {
        setError(navigator.onLine ? failedMessage : COMMON_MESSAGES.offline);
      }
    });
  }

  const text = isPending ? "Logging out..." : label;

  return (
    <>
      <button
        type="button"
        title={title}
        onClick={handleLogout}
        disabled={isPending}
        aria-busy={isPending}
        className={`${className ?? ""} disabled:cursor-not-allowed disabled:opacity-60`}
      >
        {icon}
        {hideLabel ? (
          <span className="sr-only">{text}</span>
        ) : (
          <span>{text}</span>
        )}
      </button>

      {error && (
        <div
          role="alert"
          className="fixed top-4 left-1/2 z-[100] -translate-x-1/2 rounded-md bg-[var(--color-error)] px-4 py-3 text-sm font-medium text-white shadow-lg"
        >
          {error}
        </div>
      )}
    </>
  );
}