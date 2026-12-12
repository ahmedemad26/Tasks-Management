"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export default function ProjectsError() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleRetry = () => {
    startTransition(() => {
      router.refresh();
    });
  };

  return (
    <div
      role="alert"
      className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center"
    >
      <h2 className="mb-2 text-xl font-semibold text-[#001848]">
        Something went wrong
      </h2>
      <p className="mb-6 text-sm text-[#434654]">
        We couldn’t load your projects. Please try again.
      </p>
      <button
        type="button"
        onClick={handleRetry}
        disabled={isPending}
        aria-busy={isPending}
        className="w-full cursor-pointer rounded-sm bg-[#001848] px-5 py-2.5 text-sm font-semibold text-[#FAFAFA] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {isPending ? "Retrying..." : "Try again"}
      </button>
    </div>
  );
}