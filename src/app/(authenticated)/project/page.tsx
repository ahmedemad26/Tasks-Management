import Link from "next/link";
import { Suspense } from "react";
import { PageTitle } from "../../../../shared/components/PageTitle";
import ListProjects from "./list-project/ListProjects";
import ProjectsSkeleton from "@/app/features/home/components/ProjectsSkeleton";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);

  return (
    <section className="flex w-full flex-col gap-5 px-4 pt-5 pb-24 sm:gap-6 sm:p-0">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-0.5">
          <PageTitle className="text-xl sm:text-2xl">Projects</PageTitle>
          <p className="text-xs text-[#434654] sm:text-sm">
            Manage and curate your projects
          </p>
        </div>

        <Link
          href="/project/add"
          className="hidden rounded-sm bg-linear-135 from-(--primary-700) to-(--primary-600) px-5 py-2.5 text-sm font-semibold text-(color:--off-white) shadow-sm sm:inline-flex"
        >
          Create New Project
        </Link>
      </header>

      <Suspense key={currentPage} fallback={<ProjectsSkeleton />}>
        <ListProjects page={currentPage} />
      </Suspense>

      <Link
        href="/project/add"
        aria-label="Create New Project"
        className="fixed right-4 bottom-20 z-30 flex size-12 items-center justify-center rounded-xl bg-linear-135 from-(--primary-700) to-(--primary-600) text-(color:--off-white) shadow-lg transition-transform active:scale-95 sm:hidden"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </Link>
    </section>
  );
}