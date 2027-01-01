import Link from "next/link";
import { redirect, unstable_rethrow } from "next/navigation";
import { Suspense } from "react";

import { getProjectName } from "@/app/features/home/epics/actions/add-epic";
import { epicsHref } from "@/app/features/home/epics/actions/epicsHref";
import {
  EPICS_PAGE_SIZE,
  searchProjectEpics,
} from "@/app/features/home/epics/actions/searchProjectEpics";
import EpicCard from "@/app/features/home/epics/components/EpicCard";
import EpicsSearchError from "@/app/features/home/epics/components/EpicsSearchError";
import EpicsSearchInput from "@/app/features/home/epics/components/EpicsSearchInput";
import EpicsEmptyState from "@/app/features/home/epics/list-epics/components/EpicsEmptyState";
import EpicsErrorState from "@/app/features/home/epics/list-epics/components/EpicsErrorState";
import EpicsSkeleton from "@/app/features/home/epics/list-epics/components/EpicsSkeleton";
import Pagination from "../../../../../../shared/components/Pagination";

export default async function EpicsPage({
  params,
  searchParams,
}: {
  params: Promise<{ projectId: string }>;
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
}) {
  const { projectId } = await params;
  const { q, page } = await searchParams;

  const searchTerm = typeof q === "string" ? q.trim() : "";
  const parsedPage = Number(page);
  const currentPage =
    Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  return (
    <div className="p-4 md:p-6">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#434654]/60"
      >
        <Link href="/project" className="hover:text-[#001848]">
          Projects
        </Link>
        <span aria-hidden="true">›</span>
        <Suspense key={projectId} fallback={<span>Project</span>}>
          <ProjectName projectId={projectId} />
        </Suspense>
        <span aria-hidden="true">›</span>
        <span aria-current="page" className="text-[#001848]">
          Epics
        </span>
      </nav>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[22px] font-bold text-[#041B3C]">Project Epics</h1>
        <div className="flex w-full items-center gap-3 sm:w-auto sm:gap-6">
          <EpicsSearchInput key={projectId} query={searchTerm} />
          <Link
            href={`/project/${projectId}/epics/new`}
            className="shrink-0 rounded-sm bg-gradient-to-br from-[#003D9B] to-[#0052CC] px-4 py-2 text-xs font-bold text-white shadow-md"
          >
            + New Epic
          </Link>
        </div>
      </div>

      <Suspense
        key={JSON.stringify([projectId, searchTerm, currentPage])}
        fallback={<EpicsSkeleton />}
      >
        <EpicsResults
          projectId={projectId}
          searchTerm={searchTerm}
          currentPage={currentPage}
        />
      </Suspense>
    </div>
  );
}

async function ProjectName({ projectId }: { projectId: string }) {
  const name = await getProjectName(projectId).catch((error) => {
    unstable_rethrow(error);
    return null;
  });

  return <span>{name ?? "Project"}</span>;
}

async function EpicsResults({
  projectId,
  searchTerm,
  currentPage,
}: {
  projectId: string;
  searchTerm: string;
  currentPage: number;
}) {
  let result: Awaited<ReturnType<typeof searchProjectEpics>>;

  try {
    result = await searchProjectEpics({
      projectId,
      searchTerm,
      offset: (currentPage - 1) * EPICS_PAGE_SIZE,
    });
  } catch (error) {
    unstable_rethrow(error);
    console.warn("Failed to load epics:", error);
    return searchTerm ? <EpicsSearchError /> : <EpicsErrorState />;
  }

  const { epics, totalCount } = result;
  const lastPage = Math.max(1, Math.ceil(totalCount / EPICS_PAGE_SIZE));

  if (currentPage > lastPage) {
    redirect(epicsHref(`/project/${projectId}/epics`, searchTerm, lastPage));
  }

  if (totalCount === 0) {
    return searchTerm ? (
      <p role="status" className="mt-7 text-center text-sm text-[#041B3C]">
        No epics found matching your search
      </p>
    ) : (
      <EpicsEmptyState projectId={projectId} />
    );
  }

  return (
    <>
      <ul className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {epics.map((epic) => (
          <li key={epic.id} className="min-w-0">
            <EpicCard epic={epic} />
          </li>
        ))}
      </ul>
      <div className="mt-10">
        <Pagination
          page={currentPage}
          totalItems={totalCount}
          pageSize={EPICS_PAGE_SIZE}
        />
      </div>
    </>
  );
}