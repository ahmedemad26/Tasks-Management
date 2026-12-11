"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SidebarIcon } from "./SidebarIcon";
import { Brand, NavigationLink, ProjectLinks } from "./SidebarNavItems";
import {
  isNavigationLinkActive,
  mainLinks,
  useProjectNav,
  useProjectTitle,
} from "../lib/sidebar-nav";
import { LogoutButton } from "../../auth/components/LogoutButton";

export function DesktopSidebar({
  collapsed,
  onToggle,
  pathname,
}: {
  collapsed: boolean;
  onToggle: () => void;
  pathname: string;
}) {
  const { isInProject, links } = useProjectNav();
  const projectTitle = useProjectTitle();
  const [projectExpanded, setProjectExpanded] = useState(true);
  const [projectMenuOpen, setProjectMenuOpen] = useState(false);
  const [projectMenuPosition, setProjectMenuPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const projectMenuRef = useRef<HTMLDivElement>(null);
  const projectToggleRef = useRef<HTMLButtonElement>(null);

  const isProjectMenuOpen = isInProject && collapsed && projectMenuOpen;

  const toggleProjectMenu = () => {
    if (isProjectMenuOpen) {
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
    if (!isProjectMenuOpen) return;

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
  }, [isProjectMenuOpen]);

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
              onNavigate={() => setProjectMenuOpen(false)}
            />
          ))}
        </div>

        {isInProject && (
          <div ref={projectMenuRef} className="relative mt-2">
            {collapsed ? (
              <>
                <button
                  ref={projectToggleRef}
                  type="button"
                  aria-label="Current Active Project Links"
                  aria-expanded={isProjectMenuOpen}
                  aria-haspopup="menu"
                  title={projectTitle}
                  onClick={toggleProjectMenu}
                  className={`flex min-h-10 w-full items-center justify-center rounded-md transition-colors ${
                    isProjectMenuOpen
                      ? "bg-white text-[var(--primary-800)] shadow-sm"
                      : "text-[var(--primary-800)] hover:bg-white/70"
                  }`}
                >
                  <SidebarIcon name="project" />
                </button>
                {isProjectMenuOpen && (
                  <div
                    role="menu"
                    aria-label="Current Active Project Links"
                    style={projectMenuPosition ?? undefined}
                    className="fixed z-50 w-56 rounded-lg border border-[var(--neutral-200-30)] bg-white p-3 shadow-xl"
                  >
                    <p className="mb-2 truncate px-2 text-xs font-semibold text-[var(--neutral-600)]">
                      {projectTitle}
                    </p>
                    {links.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        role="menuitem"
                        aria-current={link.active ? "page" : undefined}
                        onClick={() => setProjectMenuOpen(false)}
                        className={`flex min-h-9 items-center gap-2 rounded-md px-2 text-sm ${
                          link.active
                            ? "bg-[var(--blue-tint-50)] font-semibold text-[var(--primary-800)]"
                            : "text-[var(--primary-900)] hover:bg-[var(--blue-tint-50)]"
                        }`}
                      >
                        <SidebarIcon name={link.icon} className="size-4" />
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
                  className="flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-left text-sm font-medium text-[var(--primary-800)] transition-colors hover:bg-white/70"
                >
                  <SidebarIcon name="project" className="size-4 shrink-0" />
                  <span className="min-w-0 flex-1 truncate">
                    {projectTitle}
                  </span>
                  <SidebarIcon
                    name="chevron"
                    className={`size-4 shrink-0 transition-transform ${
                      projectExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {projectExpanded && <ProjectLinks links={links} />}
              </>
            )}
          </div>
        )}
      </nav>

      <div
        className={`shrink-0 border-t border-[var(--neutral-200-30)] py-3 ${
          collapsed ? "px-2" : "px-4"
        }`}
      >
        <button
          type="button"
          onClick={() => {
            setProjectMenuOpen(false);
            onToggle();
          }}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={`flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-sm font-medium text-[var(--primary-900)] hover:bg-white/70 ${
            collapsed ? "justify-center px-0" : ""
          }`}
        >
          <SidebarIcon
            name="chevron"
            className={`size-4 shrink-0 rotate-90 transition-transform ${
              collapsed ? "rotate-[-90deg]" : ""
            }`}
          />
          {!collapsed && <span>Collapse</span>}
        </button>
        <LogoutButton
          title={collapsed ? "Logout" : undefined}
          hideLabel={collapsed}
          icon={<SidebarIcon name="logout" className="size-4 shrink-0" />}
          className={`mt-1 flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-sm font-medium text-[var(--color-error)] hover:bg-white/70 ${
            collapsed ? "justify-center px-0" : ""
          }`}
        />
      </div>
    </aside>
  );
}
