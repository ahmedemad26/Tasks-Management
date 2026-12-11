import Link from "next/link";
import { AddProjectForm } from "@/app/features/home/components/add-project";
import { PageTitle } from "../../../../../shared/components/PageTitle";

export default function AddProjectPage() {
  return (
    <section
      aria-label="Add project workspace"
      className="flex w-full flex-col gap-5"
    >
      <header className="hidden flex-wrap items-end justify-between gap-4 sm:flex">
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

          <PageTitle>Add New Project</PageTitle>
        </div>
      </header>

      <AddProjectForm />
    </section>
  );
}