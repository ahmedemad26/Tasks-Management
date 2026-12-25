import { redirect } from "next/navigation";
import Pagination from "../../../../../shared/components/Pagination";
import ProjectsError from "@/app/features/home/ProjectsError";
import ProjectsEmptyState from "@/app/features/home/ProjectsEmptyState";
import AddProjectCard from "@/app/features/home/components/AddProjectCard";
import { getProjectsAction } from "@/app/features/home/actions/list-ptojects";
import ProjectsGrid from "@/app/features/home/components/list-ptojects/projects-grid";

const PAGE_SIZE = 6;

export default async function ListProjects({ page = 1 }: { page?: number }) {
  let currentPage = Math.max(1, Math.floor(page) || 1);
  let result = await getProjectsAction(PAGE_SIZE, (currentPage - 1) * PAGE_SIZE);

  if (result.ok && !result.data.length && currentPage > 1 && result.total) {
    currentPage = Math.ceil(result.total / PAGE_SIZE);
    result = await getProjectsAction(PAGE_SIZE, (currentPage - 1) * PAGE_SIZE);
  }

  if (!result.ok && result.unauthorized) redirect("/api/auth/session-expired");
  if (!result.ok) return <ProjectsError />;
  if (result.data.length === 0) return <ProjectsEmptyState />;

  const { data, total } = result;
  const totalPages =
    total === null
      ? currentPage + (data.length === PAGE_SIZE ? 1 : 0)
      : Math.ceil(total / PAGE_SIZE);

  return (
    <>
      <ProjectsGrid
        key={currentPage}
        initialProjects={data}
        initialTotal={total}
        page={currentPage}
        pageSize={PAGE_SIZE}
        addCard={<AddProjectCard />}
      />

      <div className="mt-10 hidden sm:block">
        <Pagination page={currentPage} totalPages={totalPages} />
      </div>
    </>
  );
}