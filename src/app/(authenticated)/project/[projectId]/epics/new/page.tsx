import { Fragment } from "react";
import Link from "next/link";

import { getProjectName } from "@/app/features/home/epics/actions/add-epic";
import { AddEpicForm } from "@/app/features/home/epics/components/add-epic-form";

export default async function AddEpicPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;

  const projectName = await getProjectName(projectId);

  const breadcrumbs = [
    { label: "Projects", href: "/project" },
    { label: projectName ?? "Project", href: `/project/${projectId}` },
    { label: "Epics", href: `/project/${projectId}/epics` },
  ];

  return (
    <section
      aria-labelledby="add-epic-title"
      className="mx-auto flex w-full max-w-4xl flex-col gap-4 px-4 sm:px-6"
    >
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#434654]/60"
      >
        {breadcrumbs.map((item) => (
          <Fragment key={item.href}>
            <Link href={item.href} className="hover:text-[#001848]">
              {item.label}
            </Link>
            <span aria-hidden="true">›</span>
          </Fragment>
        ))}
        <span aria-current="page" className="text-[#001848]">
          New Epic
        </span>
      </nav>

      <header className="flex flex-col gap-1">
        <h1
          id="add-epic-title"
          className="text-2xl font-semibold tracking-[-0.5px] text-[#001848] sm:text-3xl"
        >
          Create New Epic
        </h1>
        <p className="max-w-lg text-sm leading-5 text-[#434654]">
          Define a major project phase or high-level milestone to group related
          tasks and track architectural progress.
        </p>
      </header>

      <AddEpicForm projectId={projectId} />
    </section>
  );
}