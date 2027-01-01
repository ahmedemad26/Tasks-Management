"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

import { epicsHref } from "@/app/features/home/epics/actions/epicsHref";

export default function EpicsSearchInput({
  query,
  label = "epics",
}: {
  query: string;
  label?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const input = useRef<HTMLInputElement>(null);
  const sent = useRef(query);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (query === sent.current) return;
    clearTimeout(timer.current);
    sent.current = query;
    if (input.current) input.current.value = query;
  }, [query]);

  useEffect(() => () => clearTimeout(timer.current), []);

  function handleChange(value: string) {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const term = value.trim();
      if (term === sent.current) return;
      sent.current = term;
      router.replace(epicsHref(pathname, term), { scroll: false });
    }, 300);
  }

  return (
    <div className="relative min-w-0 flex-1 sm:w-[259px] sm:flex-none">
      <input
        ref={input}
        type="search"
        aria-label={`Search ${label}`}
        placeholder={`Search ${label}...`}
        defaultValue={query}
        onChange={(event) => handleChange(event.target.value)}
        className="block h-[41px] w-full rounded-[2px] bg-[#D7E2FF] pl-[29px] pr-3 text-[12px] text-[#041B3C] placeholder:text-[#737685]"
      />
      <svg
        aria-hidden="true"
        width="10"
        height="10"
        viewBox="3 3 17.5 17.5"
        fill="#737685"
        className="pointer-events-none absolute left-[10px] top-1/2 -translate-y-1/2"
      >
        <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
      </svg>
    </div>
  );
}