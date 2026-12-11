import type { ReactNode } from "react";
import { SidebarIcon } from "./SidebarIcon";
import { Brand } from "./SidebarNavItems";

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

export function SidebarHeader({
  mobileOpen,
  onOpenMobile,
  userProfile,
}: {
  mobileOpen: boolean;
  onOpenMobile: () => void;
  userProfile: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-20 flex h-16 min-w-0 items-center justify-between gap-2 border-b border-[var(--black-10)] bg-[var(--off-white)] px-3 sm:px-5 lg:px-6">
      <div className="flex min-w-0 items-center gap-2 lg:hidden">
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={onOpenMobile}
          className="grid size-9 shrink-0 place-items-center rounded-md text-[var(--primary-800)] hover:bg-[var(--blue-tint-100)]"
        >
          <SidebarIcon name="menu" />
        </button>
        <Brand />
      </div>

      <div className="ml-auto flex min-w-0 items-center gap-2 sm:gap-3">
        <div className="max-w-[clamp(5.5rem,30vw,13rem)] min-w-0 text-right">
          {userProfile ?? <UserProfileLoading />}
        </div>
      </div>
    </header>
  );
}