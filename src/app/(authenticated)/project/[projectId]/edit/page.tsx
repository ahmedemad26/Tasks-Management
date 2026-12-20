import Link from "next/link";
import { redirect } from "next/navigation";

import { EditProjectForm } from "@/app/features/home/components/edit-project/Edit-Project";
import { getProjectByIdAction } from "@/app/features/home/actions/edit-project"; 
import { PageHeader } from "../../../../../../shared/components/PageHeader";

const FALLBACK_EDIT_BREADCRUMBS = [
  { label: "Projects", href: "/project" },
  { label: "Edit" },
];

interface EditProjectPageProps {
  params: Promise<{ projectId: string }>;
}

export default async function EditProjectPage({
  params,
}: EditProjectPageProps) {
  const { projectId } = await params;
  const result = await getProjectByIdAction(projectId);

  if (!result.success) {
    if (result.unauthorized) {
      redirect("/login?session=refresh-failed");
    }

    return (
      <section
        aria-label="Edit project workspace"
        className="flex w-full flex-col gap-5"
      >
        <PageHeader title="Edit Project" breadcrumbs={FALLBACK_EDIT_BREADCRUMBS} />

        <div
          role="alert"
          className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 rounded-lg border border-(color:--color-error) bg-(--color-error-bg) px-5 py-8 text-center sm:px-8"
        >
          <p className="wrap-break-word text-sm font-medium text-(color:--color-error-dark) sm:text-base">
            {result.error}
          </p>
          <Link
            href="/project"
            className="rounded-lg bg-(--primary-700) px-6 py-2.5 text-sm font-semibold text-(color:--off-white) hover:opacity-90"
          >
            Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  const editBreadcrumbs = [
    { label: "Projects", href: "/project" },
    { label: result.data.name },
    { label: "Edit" },
  ];

  return (
    <section
      aria-label="Edit project workspace"
      className="flex w-full flex-col gap-5"
    >
      <PageHeader title="Edit Project" breadcrumbs={editBreadcrumbs} />

      <EditProjectForm
        projectId={String(result.data.id)}
        initialValues={{
          name: result.data.name,
          description: result.data.description,
        }}
      />
    </section>
  );
}