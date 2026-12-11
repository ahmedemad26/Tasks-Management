import type { ReactNode } from "react";

export type IconName =
  | "brand"
  | "projects"
  | "statistics"
  | "project"
  | "epics"
  | "tasks"
  | "members"
  | "details"
  | "chevron"
  | "logout"
  | "menu"
  | "close";

const iconPaths: Record<IconName, ReactNode> = {
  brand: (
    <>
      <path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4l8-4.6Z" />
      <path d="M12 21.2v-9.4m0 0 8-4.4m-8 4.4L4 7.4" />
      <circle cx="12" cy="12" r="1.2" />
    </>
  ),
  projects: (
    <>
      <path d="M3 7.5h7l2 2h9v9H3z" />
      <path d="M3 7.5v-2h7l2 2" />
    </>
  ),
  statistics: (
    <>
      <path d="M4 19V9m5 10V5m5 14v-7m5 7V3" />
      <path d="M2.5 19.5h19" />
    </>
  ),
  project: (
    <>
      <path d="M3 7.5h7l2 2h9v9H3z" />
      <path d="M3 7.5v-2h7l2 2" />
    </>
  ),
  epics: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m4.4 7.7 7.6 4.4 7.6-4.4M12 12.1V21" />
    </>
  ),
  tasks: (
    <>
      <path d="M8 5h12M8 12h12M8 19h12" />
      <path d="m3 5 1 1 2-2m-3 8 1 1 2-2m-3 8 1 1 2-2" />
    </>
  ),
  members: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20v-1a6 6 0 0 1 12 0v1H3Zm12-9a3 3 0 1 0-1-5.8M18 14a5 5 0 0 1 3 4.6v1h-3" />
    </>
  ),
  details: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5m0-8h.01" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  logout: (
    <>
      <path d="M10 17l5-5-5-5m5 5H3" />
      <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
};

export function SidebarIcon({
  name,
  className = "size-4",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}