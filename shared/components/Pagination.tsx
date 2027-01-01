"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

type Props = {
  page?: number;
  totalItems?: number;
  totalPages?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
};

type Item = number | "ellipsis";

function getItems(page: number, total: number): Item[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  if (page <= 3) return [1, 2, 3, "ellipsis", total];
  if (page >= total - 2) return [1, "ellipsis", total - 2, total - 1, total];
  return [1, "ellipsis", page - 1, page, page + 1, "ellipsis", total];
}

const btn =
  "flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-[rgba(195,198,214,0.3)] text-xs font-bold text-[#434654]";

const active = "border-[#001848] bg-[#001848] text-[#FAFAFA]";

export default function Pagination({
  page = 1,
  totalItems,
  totalPages: totalPagesProp,
  pageSize = 5,
  onPageChange,
}: Props) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const totalPages = Math.max(
    1,
    totalPagesProp ??
      (totalItems !== undefined ? Math.ceil(totalItems / pageSize) : 1),
  );

  const items = getItems(page, totalPages);

  const hrefFor = (target: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(target));
    params.delete("epic");
    return `${pathname}?${params.toString()}`;
  };

  
  const handleClick = (event: MouseEvent, target: number) => {
    if (!onPageChange) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (target !== page) onPageChange(target);
  };

  const arrow = (
    target: number,
    label: string,
    rel: "prev" | "next",
    icon: ReactNode,
  ) =>
    target < 1 || target > totalPages ? (
      <span
        role="link"
        aria-disabled="true"
        aria-label={label}
        className={`${btn} cursor-not-allowed opacity-50`}
      >
        {icon}
      </span>
    ) : (
      <Link
        href={hrefFor(target)}
        rel={rel}
        aria-label={label}
        className={btn}
        onClick={(event) => handleClick(event, target)}
      >
        {icon}
      </Link>
    );

  const chevron = (d: string) => (
    <svg width="5" height="8" viewBox="0 0 5 8" fill="none" aria-hidden="true">
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <nav aria-label="Pagination" className="flex w-full max-w-full justify-end">
      <ul className="flex w-full items-center justify-between gap-2 sm:w-auto sm:flex-wrap sm:justify-end">
        <li>
          {arrow(page - 1, "Previous page", "prev", chevron("M4 1L1 4L4 7"))}
        </li>

        <li className="sm:hidden">
          <span aria-live="polite" className="text-xs font-bold text-[#434654]">
            Page {page} of {totalPages}
          </span>
        </li>

        {items.map((item, i) => (
          <li key={`${item}-${i}`} className="hidden sm:block">
            {item === "ellipsis" ? (
              <span className={`${btn} select-none`} aria-hidden="true">
                ...
              </span>
            ) : (
              <Link
                href={hrefFor(item)}
                aria-label={`Page ${item}`}
                aria-current={item === page ? "page" : undefined}
                className={`${btn} ${item === page ? active : ""}`}
                onClick={(event) => handleClick(event, item)}
              >
                {item}
              </Link>
            )}
          </li>
        ))}

        <li>
          {arrow(page + 1, "Next page", "next", chevron("M1 1L4 4L1 7"))}
        </li>
      </ul>
    </nav>
  );
}