"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

type IconName =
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

const mainLinks = [
  { label: "Projects", href: "/project", icon: "projects" as const },
  {
    label: "My Statistics",
    href: "/project/statistics",
    icon: "statistics" as const,
  },
];

const projectLinks = [
  { label: "Epics", href: "/project/epics", icon: "epics" as const },
  { label: "Tasks", href: "/project/tasks", icon: "tasks" as const },
  { label: "Members", href: "/project/members", icon: "members" as const },
  { label: "Details", href: "/project/details", icon: "details" as const },
];

function Icon({
  name,
  className = "size-4",
}: {
  name: IconName;
  className?: string;
}) {
  const paths: Record<IconName, ReactNode> = {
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
      {paths[name]}
    </svg>
  );
}

function NavigationLink({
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
      <Icon name={icon} className="size-4 shrink-0" />
      {!compact && <span className="truncate">{label}</span>}
      {compact && <span className="sr-only">{label}</span>}
    </Link>
  );
}

function isNavigationLinkActive(href: string, pathname: string): boolean {
  if (href === "/project") {
    return (
      pathname === href ||
      (pathname.startsWith("/project/") &&
        !pathname.startsWith("/project/statistics"))
    );
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function ProjectLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="mt-1 grid gap-1 pl-9">
      {projectLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className="flex min-h-9 items-center gap-2 rounded-md px-2 text-sm text-[var(--neutral-600)] transition-colors hover:bg-white/70 hover:text-[var(--primary-800)]"
        >
          <Icon name={link.icon} className="size-4 shrink-0" />
          <span>{link.label}</span>
        </Link>
      ))}
    </div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-2 text-[var(--primary-800)]">
      <Icon name="brand" className="size-5 shrink-0" />
      {!compact && (
        <span className="truncate text-sm font-bold tracking-tight">
          TASKLY
        </span>
      )}
    </div>
  );
}

function UserProfileLoading() {
  return (
    <div
      role="status"
      aria-label="Loading user information"
      className="flex items-center gap-3"
    >
      <div className="hidden animate-pulse text-right sm:block">
        <div className="ml-auto h-3 w-24 rounded bg-[var(--neutral-100)]" />
        <div className="mt-1 ml-auto h-2.5 w-16 rounded bg-[var(--neutral-100)]" />
      </div>
      <div className="size-9 animate-pulse rounded-md bg-[var(--blue-tint-200)]" />
      <span className="sr-only">Loading user information</span>
    </div>
  );
}

function DesktopSidebar({
  collapsed,
  onToggle,
  pathname,
}: {
  collapsed: boolean;
  onToggle: () => void;
  pathname: string;
}) {
  const [projectExpanded, setProjectExpanded] = useState(true);
  const [projectMenuOpen, setProjectMenuOpen] = useState(false);
  const [projectMenuPosition, setProjectMenuPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const projectMenuRef = useRef<HTMLDivElement>(null);
  const projectToggleRef = useRef<HTMLButtonElement>(null);

  const toggleProjectMenu = () => {
    if (projectMenuOpen) {
      setProjectMenuOpen(false);
      return;
    }

    const bounds = projectToggleRef.current?.getBoundingClientRect();
    if (bounds) {
      setProjectMenuPosition({
        top: Math.max(8, Math.min(bounds.top, window.innerHeight - 220)),
        left: bounds.right + 12,
      });
    }
    setProjectMenuOpen(true);
  };

  useEffect(() => {
    if (!projectMenuOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!projectMenuRef.current?.contains(event.target as Node)) {
        setProjectMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProjectMenuOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [projectMenuOpen]);

  const projectActive = pathname.startsWith("/project/");

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-[var(--neutral-200-30)] bg-[var(--blue-tint-100)] transition-[width] duration-200 lg:flex ${
        collapsed ? "w-[72px]" : "w-64"
      }`}
    >
      <div
        className={`flex h-16 shrink-0 items-center ${
          collapsed ? "justify-center px-2" : "px-5"
        }`}
      >
        <Brand compact={collapsed} />
      </div>

      <nav
        aria-label="Main navigation"
        className={`flex-1 overflow-y-auto py-3 ${collapsed ? "px-2" : "px-4"}`}
      >
        <div className="grid gap-1">
          {mainLinks.map((link) => (
            <NavigationLink
              key={link.href}
              {...link}
              compact={collapsed}
              active={isNavigationLinkActive(link.href, pathname)}
            />
          ))}
        </div>

        <div ref={projectMenuRef} className="relative mt-2">
          {collapsed ? (
            <>
              <button
                ref={projectToggleRef}
                type="button"
                aria-label="Current Active Project Links"
                aria-expanded={projectMenuOpen}
                aria-haspopup="menu"
                title="Current Active Project Links"
                onClick={toggleProjectMenu}
                className={`flex min-h-10 w-full items-center justify-center rounded-md transition-colors ${
                  projectActive || projectMenuOpen
                    ? "bg-white text-[var(--primary-800)] shadow-sm"
                    : "text-[var(--primary-900)] hover:bg-white/70"
                }`}
              >
                <Icon name="project" />
              </button>
              {projectMenuOpen && (
                <div
                  role="menu"
                  aria-label="Current Active Project Links"
                  style={projectMenuPosition ?? undefined}
                  className="fixed z-50 w-56 rounded-lg border border-[var(--neutral-200-30)] bg-white p-3 shadow-xl"
                >
                  <p className="mb-2 px-2 text-xs font-semibold text-[var(--neutral-600)]">
                    Current Active Project
                  </p>
                  {projectLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      role="menuitem"
                      onClick={() => setProjectMenuOpen(false)}
                      className="flex min-h-9 items-center gap-2 rounded-md px-2 text-sm text-[var(--primary-900)] hover:bg-[var(--blue-tint-50)]"
                    >
                      <Icon name={link.icon} className="size-4" />
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </>
          ) : (
            <>
              <button
                type="button"
                aria-expanded={projectExpanded}
                onClick={() => setProjectExpanded((open) => !open)}
                className={`flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-left text-sm font-medium transition-colors ${
                  projectActive
                    ? "text-[var(--primary-800)]"
                    : "text-[var(--primary-900)] hover:bg-white/70"
                }`}
              >
                <Icon name="project" className="size-4 shrink-0" />
                <span className="min-w-0 flex-1 truncate">
                  Current Active Project
                </span>
                <Icon
                  name="chevron"
                  className={`size-4 shrink-0 transition-transform ${
                    projectExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>
              {projectExpanded && <ProjectLinks />}
            </>
          )}
        </div>
      </nav>

      <div
        className={`shrink-0 border-t border-[var(--neutral-200-30)] py-3 ${
          collapsed ? "px-2" : "px-4"
        }`}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={`flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-sm font-medium text-[var(--primary-900)] hover:bg-white/70 ${
            collapsed ? "justify-center px-0" : ""
          }`}
        >
          <Icon
            name="chevron"
            className={`size-4 shrink-0 rotate-90 transition-transform ${
              collapsed ? "rotate-[-90deg]" : ""
            }`}
          />
          {!collapsed && <span>Collapse</span>}
        </button>
        <button
          type="button"
          title={collapsed ? "Logout" : undefined}
          className={`mt-1 flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-sm font-medium text-[var(--color-error)] hover:bg-white/70 ${
            collapsed ? "justify-center px-0" : ""
          }`}
        >
          <Icon name="logout" className="size-4 shrink-0" />
          {!collapsed && <span>Logout</span>}
          {collapsed && <span className="sr-only">Logout</span>}
        </button>
      </div>
    </aside>
  );
}

function MobileSidebar({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) {
  const [projectExpanded, setProjectExpanded] = useState(true);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-[rgba(4,27,60,0.55)] lg:hidden"
      />
      <aside
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className="fixed inset-y-0 left-0 z-50 flex w-[min(18rem,calc(100vw-3rem))] flex-col bg-[var(--blue-tint-100)] shadow-2xl lg:hidden"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--neutral-200-30)] px-5">
          <Brand />
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-md hover:bg-white/70"
          >
            <Icon name="close" />
          </button>
        </div>

        <nav
          aria-label="Main navigation"
          className="flex-1 overflow-y-auto px-4 py-4"
        >
          <div className="grid gap-1">
            {mainLinks.map((link) => (
              <NavigationLink
                key={link.href}
                {...link}
                active={pathname === link.href}
                onNavigate={onClose}
              />
            ))}
          </div>
          <div className="mt-2">
            <button
              type="button"
              aria-expanded={projectExpanded}
              onClick={() => setProjectExpanded((open) => !open)}
              className="flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-left text-sm font-medium text-[var(--primary-900)] hover:bg-white/70"
            >
              <Icon name="project" className="size-4 shrink-0" />
              <span className="min-w-0 flex-1 truncate">
                Current Active Project
              </span>
              <Icon
                name="chevron"
                className={`size-4 shrink-0 transition-transform ${
                  projectExpanded ? "rotate-180" : ""
                }`}
              />
            </button>
            {projectExpanded && <ProjectLinks onNavigate={onClose} />}
          </div>
        </nav>

        <div className="shrink-0 border-t border-[var(--neutral-200-30)] px-4 py-3">
          <button
            type="button"
            className="flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-sm font-medium text-[var(--color-error)] hover:bg-white/70"
          >
            <Icon name="logout" className="size-4" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

function MobileBottomNavigation({ pathname }: { pathname: string }) {
  const links = [...mainLinks, ...projectLinks];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-6 border-t border-[var(--neutral-200-30)] bg-white/95 px-1 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur sm:hidden"
    >
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-label={link.label}
          aria-current={
            isNavigationLinkActive(link.href, pathname) ? "page" : undefined
          }
          className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-md py-1 text-[9px] leading-3 ${
            isNavigationLinkActive(link.href, pathname)
              ? "font-semibold text-[var(--primary-700)]"
              : "text-[var(--neutral-600)]"
          }`}
        >
          <Icon name={link.icon} className="size-[18px] shrink-0" />
          <span className="max-w-full text-center text-[8px] leading-[10px]">
            {link.label === "My Statistics" ? (
              <>
                My
                <br />
                Statistics
              </>
            ) : (
              link.label
            )}
          </span>
        </Link>
      ))}
    </nav>
  );
}

export function SideBar({
  children,
  userProfile,
}: {
  children: ReactNode;
  userProfile: ReactNode;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-dvh overflow-x-clip bg-[var(--blue-tint-50)] text-[var(--primary-900)]">
      <DesktopSidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((value) => !value)}
        pathname={pathname}
      />

      <MobileSidebar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />

      <div
        className={`min-h-dvh transition-[margin] duration-200 ${
          collapsed ? "lg:ml-[72px]" : "lg:ml-64"
        }`}
      >
        <header className="sticky top-0 z-20 flex h-16 min-w-0 items-center justify-between gap-2 border-b border-[var(--black-10)] bg-[var(--off-white)] px-3 sm:px-5 lg:px-6">
          <div className="flex min-w-0 items-center gap-2 lg:hidden">
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen(true)}
              className="grid size-9 shrink-0 place-items-center rounded-md text-[var(--primary-800)] hover:bg-[var(--blue-tint-100)]"
            >
              <Icon name="menu" />
            </button>
            <Brand />
          </div>

          <div className="ml-auto flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="max-w-[clamp(5.5rem,30vw,13rem)] min-w-0 text-right">
              {userProfile ?? <UserProfileLoading />}
            </div>
          </div>
        </header>

        <main className="min-h-[calc(100dvh-4rem)] min-w-0 px-4 py-5 pb-24 sm:px-6 sm:py-7 sm:pb-7 lg:px-8">
          {children}
        </main>
      </div>

      <MobileBottomNavigation pathname={pathname} />
    </div>
  );
}
