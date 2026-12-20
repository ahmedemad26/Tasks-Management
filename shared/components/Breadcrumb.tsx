import { Fragment } from "react";
import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

function ChevronSeparator() {
  return (
    <svg
      aria-hidden="true"
      className="h-1.5 w-1 flex-none text-(color:--neutral-700-40)"
      viewBox="0 0 4 6"
      fill="none"
    >
      <path
        d="M.7.7 3.3 3 .7 5.3"
        stroke="currentColor"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex flex-wrap items-center gap-2 text-xs leading-4 font-bold tracking-wide uppercase ${className}`}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <Fragment key={`${item.label}-${index}`}>
            {index > 0 && <ChevronSeparator />}

            {isLast ? (
              <span
                aria-current="page"
                className="text-(color:--primary-800)"
              >
                {item.label}
              </span>
            ) : item.href ? (
              <Link
                href={item.href}
                className="text-(color:--neutral-700-60) hover:underline"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-(color:--neutral-700-60)">
                {item.label}
              </span>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}