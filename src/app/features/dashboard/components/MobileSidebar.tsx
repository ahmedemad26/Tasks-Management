"use client";

import { useEffect, useState } from "react";
import { SidebarIcon } from "./SidebarIcon";
import { Brand, NavigationLink, ProjectLinks } from "./SidebarNavItems";
import {
  isNavigationLinkActive,
  mainLinks,
  useProjectNav,
  useProjectTitle,
} from "../lib/sidebar-nav";
import { LogoutButton } from "../../auth/components/LogoutButton";

export function MobileSidebar({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) {
  const { isInProject, links } = useProjectNav();
  const projectTitle = useProjectTitle();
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
            <SidebarIcon name="close" />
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
                active={isNavigationLinkActive(link.href, pathname)}
                onNavigate={onClose}
              />
            ))}
          </div>

          {isInProject && (
            <div className="mt-2">
              <button
                type="button"
                aria-expanded={projectExpanded}
                onClick={() => setProjectExpanded((open) => !open)}
                className="flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-left text-sm font-medium text-[var(--primary-800)] hover:bg-white/70"
              >
                <SidebarIcon name="project" className="size-4 shrink-0" />
                <span className="min-w-0 flex-1 truncate">{projectTitle}</span>
                <SidebarIcon
                  name="chevron"
                  className={`size-4 shrink-0 transition-transform ${
                    projectExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>
              {projectExpanded && (
                <ProjectLinks links={links} onNavigate={onClose} />
              )}
            </div>
          )}
        </nav>

        <div className="shrink-0 border-t border-[var(--neutral-200-30)] px-4 py-3">
          <LogoutButton
            icon={<SidebarIcon name="logout" className="size-4 shrink-0" />}
            className="flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-sm font-medium text-[var(--color-error)] hover:bg-white/70"
          />
        </div>
      </aside>
    </>
  );
}
