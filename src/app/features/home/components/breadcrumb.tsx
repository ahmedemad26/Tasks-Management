import Link from "next/link";

import { AddProjectForm } from "./add-project";

export default function AddProjectPage() {
  return (
    <section
      aria-label="Add project workspace"
      className="flex w-full max-w-7xl flex-col gap-4"
    >
      {/* Breadcrumb & Header Action (960 × 64 عند top: 32px, left: 32px) */}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs leading-4 font-bold tracking-wide uppercase"
          >
            <Link
              href="/project"
              className="text-(color:--neutral-700-60) hover:underline"
            >
              Projects
            </Link>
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
            <span aria-current="page" className="text-(color:--primary-800)">
              Add New Project
            </span>
          </nav>

          <h1 className="tracking-title text-4xl leading-10 font-semibold text-(color:--primary-800)">
            Add New Project
          </h1>
        </div>
      </header>

      <AddProjectForm />
    </section>
  );
}