import type { ReactNode } from "react";

export type IconName =
  | "project"
  | "chevron"
  | "epics"
  | "tasks"
  | "members"
  | "details"
  | "brand"
  | "projects"
  | "statistics"
  | "logout"
  | "menu"
  | "close";

const iconPaths: Record<IconName, ReactNode> = {
  project: (
    <path d="M20 20a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 4.9A2 2 0 0 0 7.93 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" />
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  epics: (
    <>
      <rect x="3" y="4" width="6" height="6" rx="0.6" />
      <rect x="15" y="4" width="6" height="6" rx="0.6" />
      <rect x="15" y="14" width="6" height="6" rx="0.6" />
      <path d="M9 7h6M12 7v10h3" />
    </>
  ),
  tasks: (
    <>
      <path d="m3.5 8 2.2 2.2 4.3-4.4M13 8h7.5" />
      <path d="m3.5 16 2.2 2.2 4.3-4.4M13 16h7.5" />
    </>
  ),
  members: (
    <>
      <circle cx="9" cy="8.2" r="3.3" />
      <path d="M2.5 19.5c0-3 2.9-5.1 6.5-5.1s6.5 2.1 6.5 5.1H2.5Z" />
      <path d="M13.5 5.2a3.2 3.2 0 0 1 0 6" />
      <path d="M13.4 15.6c.7-.7 1.6-1.1 2.7-1.1 2.9 0 5.4 2.1 5.4 5h-6" />
    </>
  ),
  details: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5m0-8h.01" />
    </>
  ),
  brand: (
    <>
      <path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4l8-4.6Z" />
      <path d="M12 21.2v-9.4m0 0 8-4.4m-8 4.4L4 7.4" />
      <circle cx="12" cy="12" r="1.2" />
    </>
  ),
  projects: (
    <>
      <path d="M2.5 17.8V6.2A1.2 1.2 0 0 1 3.7 5h3.5a1.5 1.5 0 0 1 1.1.5L9.8 7h8.7" />
      <path d="M2.85 18.65 6 11.3a1.2 1.2 0 0 1 1.1-.8h13.5a.9.9 0 0 1 .83 1.25L18.6 18.3a1.2 1.2 0 0 1-1.1.7H3.7a1.2 1.2 0 0 1-1.2-1.2" />
    </>
  ),
  statistics: (
    <path
      strokeWidth="1.4"
      d="M2.8 21V11.5M6.5 21V13M10.2 21V7.5M13.8 21V3.8M17.5 21V6.5M21.2 21V9.5"
    />
  ),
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