"use client";

import Link from "next/link";
import { SidebarIcon } from "./SidebarIcon";
import {
  isNavigationLinkActive,
  mainLinks,
  useProjectNav,
} from "../lib/sidebar-nav";

export function MobileBottomNavigation({ pathname }: { pathname: string }) {
  const { links: projectNavLinks } = useProjectNav();

  const links = [
    ...mainLinks.map((l) => ({
      label: l.label,
      icon: l.icon,
      href: l.href,
      active: isNavigationLinkActive(l.href, pathname),
    })),
    ...projectNavLinks,
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-6 border-t border-[var(--neutral-200-30)] bg-white/95 px-1 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur sm:hidden"
    >
      {links.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          aria-label={link.label}
          aria-current={link.active ? "page" : undefined}
          className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-md py-1 text-[9px] leading-3 ${
            link.active
              ? "font-semibold text-[var(--primary-700)]"
              : "text-[var(--neutral-600)]"
          }`}
        >
          <SidebarIcon name={link.icon} className="size-[18px] shrink-0" />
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
