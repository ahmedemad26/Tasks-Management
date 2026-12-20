import type { ReactNode } from "react";
import { PageTitle } from "./PageTitle";
import { Breadcrumb, type BreadcrumbItem } from "./Breadcrumb";

interface PageHeaderProps {
  title: string;
  breadcrumbs: BreadcrumbItem[];
  actions?: ReactNode;
}

export function PageHeader({ title, breadcrumbs, actions }: PageHeaderProps) {
  return (
    <header className="hidden flex-wrap items-end justify-between gap-4 sm:flex">
      <div className="flex flex-col gap-2">
        <Breadcrumb items={breadcrumbs} />
        <PageTitle>{title}</PageTitle>
      </div>
      {actions}
    </header>
  );
}