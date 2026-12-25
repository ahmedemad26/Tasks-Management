"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export default function EpicsErrorState() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <section
      role="alert"
      className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-10 text-center"
    >
      <div className="flex size-[46px] items-center justify-center rounded-lg bg-[#FFDAD6] text-[#BA1A1A]">
        {/* cloud off */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="size-6"
        >
          <path d="M9.5 6.3A6 6 0 0 1 17.7 10.5h.3a4 4 0 0 1 2.6 7M17.5 19H7a5 5 0 0 1-1.2-9.9M3 3l18 18" />
        </svg>
      </div>

      <h2 className="mt-5 text-[15px] font-bold text-[#041B3C]">
        Something went wrong
      </h2>
      <p className="mt-2 max-w-[215px] text-xs leading-[17px] text-[#434654]">
        We&apos;re having trouble retrieving your project epics right now.
        Please try again in a moment.
      </p>

      <button
        type="button"
        onClick={() => startTransition(() => router.refresh())}
        disabled={isPending}
        className="mt-4 rounded-sm bg-[#041848] px-[18px] py-2 text-xs font-bold text-white shadow-md hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052CC] disabled:opacity-60"
      >
        {isPending ? "Retrying…" : "Retry Connection"}
      </button>
    </section>
  );
}
