import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { PageTitle } from "../../../../../../shared/components/PageTitle";
import { getProjectAction } from "@/app/features/home/actions/list-ptojects";
import EpicsSearchInput from "@/app/features/home/epics/components/EpicsSearchInput";
import KanbanBoard from "@/app/features/home/tasks/components/KanbanBoard";

type Props = {
  params: Promise<{ projectId: string }>;
  searchParams: Promise<{ q?: string }>;
};

export default async function TasksPage({ params, searchParams }: Props) {
  const { projectId } = await params;
  const { q = "" } = await searchParams;
  const result = await getProjectAction(projectId);

  if (!result.ok) {
    if (result.unauthorized) redirect("/login");
    throw new Error(result.message);
  }

  if (!result.data) notFound();
  const project = result.data;

  return (
    <div className="flex min-h-full min-w-0 flex-col bg-[#FAFAFA]">
      <section className="flex flex-col gap-6 px-4 pb-6 pt-6 md:px-8 md:pt-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[10px] font-bold leading-[15px] text-[#64748B]"
        >
          <Link href="/projects">PROJECTS</Link>
          <span aria-hidden>›</span>
          <Link href={`/projects/${projectId}`}>{project.name}</Link>
          <span aria-hidden>›</span>
          <span aria-current="page" className="text-[#001848]">TASKS</span>
        </nav>

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-1">
            <PageTitle>Active Workboard</PageTitle>
            <p className="text-sm text-[#64748B]">
              Curating {project.name}&apos;s production pipeline and milestones.
            </p>
          </div>

          <div className="flex w-full sm:w-auto">
            <EpicsSearchInput query={q} label="tasks" />
          </div>
        </div>
      </section>

      <KanbanBoard />
    </div>
  );
}