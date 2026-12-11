"use client";

import { useParams, usePathname } from "next/navigation";
import type { IconName } from "../components/SidebarIcon";

export const mainLinks = [
  { label: "Projects", href: "/project", icon: "projects" as const },
  {
    label: "My Statistics",
    href: "/project/statistics",
    icon: "statistics" as const,
  },
];

export const projectLinkDefs = [
  { label: "Tasks", segment: "tasks", icon: "tasks" as const },
  { label: "Members", segment: "members", icon: "members" as const },
  { label: "Epics", segment: "epics", icon: "epics" as const },
  { label: "Details", segment: "edit", icon: "details" as const },
];

export interface ProjectLink {
  label: string;
  icon: IconName;
  href: string;
  active: boolean;
}

export function isNavigationLinkActive(
  href: string,
  pathname: string,
): boolean {
  if (href === "/project") return pathname === "/project";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function useProjectNav() {
  const { projectId } = useParams<{ projectId?: string }>();
  const pathname = usePathname();

  const links: ProjectLink[] = projectLinkDefs.map((l) => {
    const href = projectId ? `/project/${projectId}/${l.segment}` : "/project";
    return {
      label: l.label,
      icon: l.icon,
      href,
      active:
        !!projectId && (pathname === href || pathname.startsWith(`${href}/`)),
    };
  });

  return { projectId, isInProject: !!projectId, links };
}

export function useProjectTitle() {
  const { projectId } = useParams<{ projectId?: string }>();
  const name: string | undefined = undefined;
  return projectId ? (name ?? "Current Active Project") : "";
}
