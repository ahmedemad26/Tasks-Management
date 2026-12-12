"use client";

import { usePathname, useRouter } from "next/navigation";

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
  "flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-[rgba(195,198,214,0.3)] text-xs font-bold text-[#434654] disabled:cursor-not-allowed disabled:opacity-50";

const active = "border-[#001848] bg-[#001848] text-[#FAFAFA]";

export default function Pagination({
  page = 1,
  totalItems,
  totalPages: totalPagesProp,
  pageSize = 5,
  onPageChange,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const totalPages = Math.max(
    1,
    totalPagesProp ??
      (totalItems !== undefined ? Math.ceil(totalItems / pageSize) : 1),
  );

  const items = getItems(page, totalPages);

  const handlePageChange = (nextPage: number) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === page) return;

    if (onPageChange) {
      onPageChange(nextPage);
      return;
    }

    const params = new URLSearchParams(window.location.search);
    params.set("page", String(nextPage));
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <nav aria-label="Pagination" className="flex w-full max-w-full justify-end">
      <ul className="flex w-full items-center justify-between gap-2 sm:w-auto sm:flex-wrap sm:justify-end">
        <li>
          <button
            type="button"
            aria-label="Previous page"
            className={btn}
            disabled={page <= 1}
            onClick={() => handlePageChange(page - 1)}
          >
            <svg
              width="5"
              height="8"
              viewBox="0 0 5 8"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 1L1 4L4 7"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </li>

        {/* Mobile: compact current page indicator */}
        <li className="sm:hidden">
          <span aria-live="polite" className="text-xs font-bold text-[#434654]">
            Page {page} of {totalPages}
          </span>
        </li>

        {/* Desktop: full numbered pagination */}
        {items.map((item, i) => (
          <li key={`${item}-${i}`} className="hidden sm:block">
            {item === "ellipsis" ? (
              <span className={`${btn} select-none`} aria-hidden="true">
                ...
              </span>
            ) : (
              <button
                type="button"
                aria-label={`Page ${item}`}
                aria-current={item === page ? "page" : undefined}
                className={`${btn} ${item === page ? active : ""}`}
                onClick={() => handlePageChange(item)}
              >
                {item}
              </button>
            )}
          </li>
        ))}

        <li>
          <button
            type="button"
            aria-label="Next page"
            className={btn}
            disabled={page >= totalPages}
            onClick={() => handlePageChange(page + 1)}
          >
            <svg
              width="5"
              height="8"
              viewBox="0 0 5 8"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 1L4 4L1 7"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </li>
      </ul>
    </nav>
  );
}
