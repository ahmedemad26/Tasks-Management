import { AddProjectForm } from "@/app/features/home/components/add-project";
import { PageHeader } from "../../../../../shared/components/PageHeader";

const ADD_BREADCRUMBS = [
  { label: "Projects", href: "/project" },
  { label: "Add New Project" },
];

export default function AddProjectPage() {
  return (
    <section
      aria-label="Add project workspace"
      className="flex w-full flex-col gap-5"
    >
      <PageHeader title="Add New Project" breadcrumbs={ADD_BREADCRUMBS} />
      <AddProjectForm />
    </section>
  );
}