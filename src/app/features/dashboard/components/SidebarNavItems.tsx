import Link from "next/link";
import { SidebarIcon, type IconName } from "./SidebarIcon";
import type { ProjectLink } from "../lib/sidebar-nav";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-2 text-[var(--primary-800)]">
      <SidebarIcon name="brand" className="size-5 shrink-0" />
      {!compact && (
        <span className="truncate text-sm font-bold tracking-tight">
          TASKLY
        </span>
      )}
    </div>
  );
}

export function NavigationLink({
  href,
  label,
  icon,
  compact = false,
  active = false,
  onNavigate,
}: {
  href: string;
  label: string;
  icon: IconName;
  compact?: boolean;
  active?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      title={compact ? label : undefined}
      className={`flex min-h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors ${
        compact ? "justify-center px-0" : ""
      } ${
        active
          ? "bg-white text-[var(--primary-800)] shadow-sm"
          : "text-[var(--primary-900)] hover:bg-white/70"
      }`}
    >
      <SidebarIcon name={icon} className="size-4 shrink-0" />
      {!compact && <span className="truncate">{label}</span>}
      {compact && <span className="sr-only">{label}</span>}
    </Link>
  );
}

export function ProjectLinks({
  links,
  onNavigate,
}: {
  links: ProjectLink[];
  onNavigate?: () => void;
}) {
  return (
    <div className="mt-1 grid gap-1 pl-9">
      {links.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          onClick={onNavigate}
          aria-current={link.active ? "page" : undefined}
          className={`flex min-h-9 items-center gap-2 rounded-md px-2 text-sm transition-colors ${
            link.active
              ? "bg-white font-semibold text-[var(--primary-800)] shadow-sm"
              : "text-[var(--neutral-600)] hover:bg-white/70 hover:text-[var(--primary-800)]"
          }`}
        >
          <SidebarIcon name={link.icon} className="size-4 shrink-0" />
          <span>{link.label}</span>
        </Link>
      ))}
    </div>
  );
}
