import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { Suspense } from "react";

import { getProjectName } from "@/app/features/home/epics/actions/add-epic";
import EpicsSkeleton from "@/app/features/home/epics/list-epics/components/EpicsSkeleton";
import { type Epic } from "@/app/features/home/epics/list-epics/epics";
import { getProjectEpics } from "@/app/features/home/epics/list-epics/actions/list-epics";
import EpicsErrorState from "@/app/features/home/epics/list-epics/components/EpicsErrorState";
import EpicsEmptyState from "@/app/features/home/epics/list-epics/components/EpicsEmptyState";
import EpicCard from "@/app/features/home/epics/components/EpicCard";
import Pagination from "../../../../../../shared/components/Pagination";

export default async function EpicsPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;

  return (
    <Suspense key={projectId} fallback={<EpicsSkeleton />}>
      <EpicsContent projectId={projectId} />
    </Suspense>
  );
}

async function EpicsContent({ projectId }: { projectId: string }) {
  let epics: Epic[];
  const projectNameRequest = getProjectName(projectId).catch((error) => {
    unstable_rethrow(error);
    return null;
  });

  try {
    epics = await getProjectEpics(projectId);
  } catch (error) {
    unstable_rethrow(error);
    console.warn("Failed to load epics:", error);
    return <EpicsErrorState />;
  }

  if (epics.length === 0) return <EpicsEmptyState projectId={projectId} />;

  const projectName = await projectNameRequest;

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
        <span>{projectName ?? "Project"}</span>
        <span aria-hidden="true">›</span>
        <span aria-current="page" className="text-[#001848]">
          Epics
        </span>
      </nav>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[22px] font-bold text-[#041B3C]">Project Epics</h1>
        <div className="flex w-full gap-3 sm:w-auto sm:gap-6">
          {/* UI only */}
          <input
            type="search"
            aria-label="Search epics"
            placeholder="Search epics..."
            className="min-w-0 flex-1 rounded-sm bg-[#D8E2FF] px-3 py-2 text-[11px] text-[#041B3C] sm:w-[218px]"
          />
          <Link
            href={`/project/${projectId}/epics/new`}
            className="shrink-0 rounded-sm bg-gradient-to-br from-[#003D9B] to-[#0052CC] px-4 py-2 text-xs font-bold text-white shadow-md"
          >
            + New Epic
          </Link>
        </div>
      </div>

      <ul className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {epics.map((epic) => (
          <li key={epic.id} className="min-w-0">
            <EpicCard epic={epic} />
          </li>
        ))}
      </ul>

      {/* UI only: pagination logic is not part of this task */}
      <div className="mt-10">
        <Pagination />
      </div>
    </div>
  );
}
