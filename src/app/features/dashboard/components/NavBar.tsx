import { redirect } from "next/navigation";

interface SupabaseUser {
  full_name?: unknown;
  name?: unknown;
  job_title?: unknown;
  jobTitle?: unknown;
  department?: unknown;
  user_metadata?: unknown;
  email?: unknown;
}

interface UserProfile {
  name: string | null;
  jobTitle: string | null;
}

function getString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function getProfile(payload: unknown): UserProfile | null {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return null;
  }

  const user = payload as SupabaseUser;
  const metadata =
    user.user_metadata &&
    typeof user.user_metadata === "object" &&
    !Array.isArray(user.user_metadata)
      ? (user.user_metadata as Record<string, unknown>)
      : null;

  return {
    name:
      getString(metadata?.full_name) ??
      getString(metadata?.name) ??
      getString(user.full_name) ??
      getString(user.name),
    jobTitle:
      getString(metadata?.job_title) ??
      getString(metadata?.jobTitle) ??
      getString(user.job_title) ??
      getString(user.jobTitle) ??
      getString(metadata?.department) ??
      getString(user.department),
  };
}

function getInitials(name: string | null): string {
  if (!name) return "?";

  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toLocaleUpperCase();

  return `${words[0][0]}${words[words.length - 1][0]}`.toLocaleUpperCase();
}

async function fetchUserProfile(
  accessToken: string,
): Promise<
  | { profile: UserProfile; error: null; unauthorized?: never }
  | { profile: null; error: string; unauthorized?: boolean }
> {
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!baseUrl || !apiKey) {
    return {
      profile: null,
      error:
        "User information is unavailable because Supabase is not configured.",
    };
  }

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/auth/v1/user`, {
      headers: {
        apikey: apiKey,
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });
  } catch {
    return {
      profile: null,
      error: "Unable to load user information. Please refresh the page.",
    };
  }

  if (response.status === 401 || response.status === 403) {
    return {
      profile: null,
      error: "Your session has expired. Please sign in again.",
      unauthorized: true,
    };
  }

  if (!response.ok) {
    return {
      profile: null,
      error: `Unable to load user information (request failed with status ${response.status}).`,
    };
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    return {
      profile: null,
      error: "The user information response could not be read.",
    };
  }

  const profile = getProfile(payload);
  if (!profile) {
    return {
      profile: null,
      error: "The user information response was empty or invalid.",
    };
  }

  return { profile, error: null };
}

export async function AuthenticatedUserProfile({
  accessToken,
}: {
  accessToken: string;
}) {
  const result = await fetchUserProfile(accessToken);

  if (result.unauthorized) {
    redirect("/login?session=expired");
  }

  if (!result.profile) {
    return (
      <div
        role="alert"
        className="max-w-48 text-xs text-[var(--color-error)] sm:text-sm"
      >
        {result.error}
      </div>
    );
  }

  const name = result.profile.name ?? "Name unavailable";
  const jobTitle = result.profile.jobTitle ?? "Job title unavailable";

  return (
    <div className="flex min-w-0 items-center gap-2 sm:gap-3">
      <div className="min-w-0">
        <p
          title={result.profile.name ?? undefined}
          className="truncate text-[11px] leading-4 font-semibold text-[var(--primary-800)] sm:text-xs"
        >
          {name}
        </p>
        <p
          title={result.profile.jobTitle ?? undefined}
          className="truncate text-[9px] leading-3 text-[var(--primary-800)] sm:text-[10px]"
        >
          {jobTitle}
        </p>
      </div>
      <div
        aria-label={`${name} initials`}
        className="grid size-8 shrink-0 place-items-center rounded-md bg-[var(--primary-800)] text-xs font-semibold text-white sm:size-9"
      >
        {getInitials(result.profile.name)}
      </div>
    </div>
  );
}
