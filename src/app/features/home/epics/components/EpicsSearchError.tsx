"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export default function EpicsSearchError() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <div role="alert" className="mt-7 text-center text-sm text-[#041B3C]">
      <p>Failed to search epics</p>
      <button
        type="button"
        disabled={isPending}
        onClick={() => startTransition(() => router.refresh())}
        className="mt-3 rounded-sm bg-[#003D9B] px-4 py-2 text-xs font-bold text-white disabled:opacity-50"
      >
        {isPending ? "Retrying..." : "Retry"}
      </button>
    </div>
  );
}