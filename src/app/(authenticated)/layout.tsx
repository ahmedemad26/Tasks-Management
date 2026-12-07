import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import type { ReactNode } from "react";
import { SideBar } from "../features/dashboard/components/SideBar";
import { AuthenticatedUserProfile } from "../features/dashboard/components/NavBar";

function ProfileLoading() {
  return (
    <div
      role="status"
      aria-label="Loading user information"
      className="flex items-center gap-2 sm:gap-3"
    >
      <div className="hidden text-right sm:block">
        <div className="ml-auto h-3 w-24 animate-pulse rounded bg-[var(--neutral-100)]" />
        <div className="mt-1 ml-auto h-2.5 w-16 animate-pulse rounded bg-[var(--neutral-100)]" />
      </div>
      <div className="size-8 animate-pulse rounded-md bg-[var(--blue-tint-200)] sm:size-9" />
      <span className="sr-only">Loading user information</span>
    </div>
  );
}

export default async function AuthenticatedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const accessToken = (await cookies()).get("access_token")?.value;

  if (!accessToken) {
    redirect("/login");
  }

  return (
    <SideBar
      userProfile={
        <Suspense fallback={<ProfileLoading />}>
          <AuthenticatedUserProfile accessToken={accessToken} />
        </Suspense>
      }
    >
      {children}
    </SideBar>
  );
}
