"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SidebarIcon } from "./SidebarIcon";
import { Brand, NavigationLink } from "./SidebarNavItems";
import {
  isNavigationLinkActive,
  mainLinks,
  useProjectNav,
} from "../lib/sidebar-nav";
import { LogoutButton } from "../../auth/components/LogoutButton";

export function DesktopSidebar({
  collapsed,
  onToggle,
  pathname,
  projectTitle,
}: {
  collapsed: boolean;
  onToggle: () => void;
  pathname: string;
  projectTitle: string;
}) {
  const { isInProject, links } = useProjectNav();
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
      className={`fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-[#C3C6D6]/20 bg-[#F1F3FF] transition-[width] duration-200 lg:flex ${
        collapsed ? "w-[72px]" : "w-64"
      }`}
    >
      <div
        className={`flex h-16 shrink-0 items-center text-[#001848] ${
          collapsed ? "justify-center px-2" : "px-5"
        }`}
      >
        <Brand compact={collapsed} />
      </div>

      <nav
        aria-label="Main navigation"
        className={`flex-1 overflow-y-auto py-3 ${collapsed ? "px-2" : "px-4"}`}
      >
        <div className="grid gap-1 text-[#001848]">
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
          <div
            ref={projectMenuRef}
            className={`relative ${
              collapsed ? "mt-2" : "mt-3 border-t border-black/10 pt-4"
            }`}
          >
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
                  className={`flex min-h-10 w-full items-center justify-center rounded-[6px] text-[#001848] transition-colors ${
                    isProjectMenuOpen ? "bg-[#D7E2FF]" : "hover:bg-[#D7E2FF]/60"
                  }`}
                >
                  <SidebarIcon name="project" className="size-5" />
                </button>
                {isProjectMenuOpen && (
                  <div
                    role="menu"
                    aria-label="Current Active Project Links"
                    style={projectMenuPosition ?? undefined}
                    className="fixed z-50 w-56 rounded-[6px] border border-black/10 bg-[#FAFAFA] p-2 shadow-xl"
                  >
                    <p className="mb-1 truncate rounded-t-[4px] bg-[#D7E2FF] px-3 py-2 text-xs font-semibold text-[#001848]">
                      {projectTitle}
                    </p>
                    <div className="flex flex-col gap-1">
                      {links.map((link) => (
                        <Link
                          key={link.label}
                          href={link.href}
                          role="menuitem"
                          aria-current={link.active ? "page" : undefined}
                          onClick={() => setProjectMenuOpen(false)}
                          className={`flex min-h-10 items-center gap-3 rounded-full px-4 py-2 text-sm font-medium text-[#001848] transition-colors ${
                            link.active
                              ? "bg-[#F1F3FF]"
                              : "hover:bg-[#F1F3FF]/60"
                          }`}
                        >
                          <SidebarIcon name={link.icon} className="size-4 shrink-0" />
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <>
                <button
                  type="button"
                  aria-expanded={projectExpanded}
                  onClick={() => setProjectExpanded((open) => !open)}
                  className={`flex h-12 w-full items-center gap-3 bg-[#D7E2FF] px-3 text-left text-sm font-semibold text-[#001848] transition-colors hover:bg-[#D7E2FF]/85 ${
                    projectExpanded ? "rounded-t-[6px]" : "rounded-[6px]"
                  }`}
                >
                  <SidebarIcon
                    name="project"
                    className="size-5 shrink-0 text-[#001848]"
                  />
                  <span className="min-w-0 flex-1 truncate">
                    {projectTitle}
                  </span>
                  <SidebarIcon
                    name="chevron"
                    className={`size-5 shrink-0 text-[#6B7280] transition-transform ${
                      projectExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {projectExpanded && (
                  <div className="flex flex-col gap-1 rounded-b-[6px] bg-[#FAFAFA] p-2">
                    {links.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        aria-current={link.active ? "page" : undefined}
                        className={`flex min-h-10 w-full items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium text-[#001848] transition-colors ${
                          link.active
                            ? "bg-[#F1F3FF]"
                            : "hover:bg-[#F1F3FF]/60"
                        }`}
                      >
                        <SidebarIcon
                          name={link.icon}
                          className="size-5 shrink-0"
                        />
                        <span>{link.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </nav>

      <div
        className={`flex shrink-0 flex-col gap-1 border-t border-[#C3C6D6]/20 pb-3 pt-6 ${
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
          className={`flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-sm font-medium text-[#001848] transition-colors hover:bg-white/70 ${
            collapsed ? "justify-center px-0" : ""
          }`}
        >
          <SidebarIcon
            name="chevron"
            className={`size-4 shrink-0 transition-transform ${
              collapsed ? "-rotate-90" : "rotate-90"
            }`}
          />
          {!collapsed && <span>Collapse</span>}
        </button>
        <LogoutButton
          title={collapsed ? "Logout" : undefined}
          hideLabel={collapsed}
          icon={<SidebarIcon name="logout" className="size-4 shrink-0" />}
          className={`flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-sm font-medium text-[#BA1A1A] transition-colors hover:bg-white/70 ${
            collapsed ? "justify-center px-0" : ""
          }`}
        />
      </div>
    </aside>
  );
}