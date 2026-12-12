import ProjectCard from "@/app/features/home/components/list-ptojects/list-projects-card";
import { redirect } from "next/navigation";
import Pagination from "../../../../../shared/components/Pagination";
import ProjectsError from "@/app/features/home/ProjectsError";
import ProjectsEmptyState from "@/app/features/home/ProjectsEmptyState";
import AddProjectCard from "@/app/features/home/components/AddProjectCard";
import { getProjectsAction } from "@/app/features/home/actions/list-ptojects";

const PAGE_SIZE = 6;

export default async function ListProjects({ page = 1 }: { page?: number }) {
  const result = await getProjectsAction();
  
  if (!result.ok && result.unauthorized) redirect("/api/auth/session-expired");
  if (!result.ok) return <ProjectsError />;

  if (result.data.length === 0) return <ProjectsEmptyState />;

  const projects = result.data;
  const totalPages = Math.max(1, Math.ceil(projects.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), totalPages);

  const visibleProjects = projects.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {visibleProjects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
        <AddProjectCard />
      </div>

      <div className="mt-10">
        <Pagination
          page={currentPage}
          totalItems={projects.length}
          pageSize={PAGE_SIZE}
        />
      </div>
    </>
  );
}
