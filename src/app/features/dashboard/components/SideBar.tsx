"use client";

import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { DesktopSidebar } from "./DesktopSidebar";
import { MobileSidebar } from "./MobileSidebar";
import { SidebarHeader } from "./SidebarHeader";
import { MobileBottomNavigation } from "./MobileBottomNavigation";
import { useProjectTitle } from "../lib/sidebar-nav";

export function SideBar({
  children,
  userProfile,
}: {
  children: ReactNode;
  userProfile: ReactNode;
}) {
  const pathname = usePathname();
  const projectTitle = useProjectTitle();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-dvh overflow-x-clip bg-[var(--blue-tint-50)] text-[var(--primary-900)]">
      <DesktopSidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((value) => !value)}
        pathname={pathname}
        projectTitle={projectTitle}
      />

      <MobileSidebar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
        projectTitle={projectTitle}
        
      />

      <div
        className={`min-h-dvh transition-[margin] duration-200 ${
          collapsed ? "lg:ml-[72px]" : "lg:ml-64"
        }`}
      >
        <SidebarHeader
          mobileOpen={mobileOpen}
          onOpenMobile={() => setMobileOpen(true)}
          userProfile={userProfile}
        />

        <main className="min-h-[calc(100dvh-4rem)] min-w-0 p-0 pb-16 sm:px-6 sm:py-7 sm:pb-7 lg:px-8 lg:pt-8 lg:pb-4">
          {children}
        </main>
      </div>

      <MobileBottomNavigation pathname={pathname} />
    </div>
  );
}