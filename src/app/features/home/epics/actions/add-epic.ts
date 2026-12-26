"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { createEpicSchema, type CreateEpicInput } from "../schema/add-epic";

const BASE_URL = process.env.SUPABASE_URL!;
const API_KEY = process.env.SUPABASE_ANON_KEY!;
const TOKEN_COOKIE = "access_token";

export type FieldErrors = Partial<Record<keyof CreateEpicInput, string>>;

export type CreateEpicResult =
  | { success: true }
  | {
      success: false;
      message: string;
      unauthorized?: boolean;
      fieldErrors?: FieldErrors;
    };

export type ProjectMember = { id: string; name: string };

export type MembersResult =
  | { success: true; members: ProjectMember[] }
  | { success: false; message: string };

async function getAuthHeaders() {
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  if (!token) return null;

  return {
    apikey: API_KEY,
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

function resolveToday(clientToday: string) {
  const utcDate = (offset: number) =>
    new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);

  const allowed = [utcDate(-1), utcDate(0), utcDate(1)];
  return allowed.includes(clientToday) ? clientToday : utcDate(0);
}

export async function createEpic(
  projectId: string,
  input: CreateEpicInput,
  clientToday: string,
): Promise<CreateEpicResult> {
  const parsed = createEpicSchema(resolveToday(clientToday)).safeParse(input);
  if (!parsed.success) {
    const fieldErrors: FieldErrors = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[issue.path[0] as keyof CreateEpicInput] = issue.message;
    }
    return { success: false, message: "Please fix the errors below", fieldErrors };
  }
  const { title, description, assigneeId, deadline } = parsed.data;

  const headers = await getAuthHeaders();
  if (!headers) {
    return {
      success: false,
      unauthorized: true,
      message: "Your session has expired. Please log in again.",
    };
  }

  try {
    const res = await fetch(`${BASE_URL}/rest/v1/epics`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        title,
        description: description || undefined,
        assignee_id: assigneeId || undefined,
        deadline: deadline || undefined,
        project_id: projectId,
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      console.error("createEpic failed:", res.status, error);

      const message =
        res.status === 401
          ? "Your session has expired. Please log in again."
          : res.status === 403
            ? "You don't have permission to create epics in this project."
            : "Failed to create the epic. Please try again.";

      return { success: false, message, unauthorized: res.status === 401 };
    }
  } catch (error) {
    console.error("createEpic error:", error);
    return { success: false, message: "Network error. Please try again." };
  }

  revalidatePath(`/project/${projectId}/epics`);
  return { success: true };
}

export async function getProjectMembers(projectId: string): Promise<MembersResult> {
  const failed = { success: false as const, message: "Failed to load project members" };

  const headers = await getAuthHeaders();
  if (!headers) return failed;

  try {
    const res = await fetch(
      `${BASE_URL}/rest/v1/project_members?project_id=eq.${encodeURIComponent(projectId)}&select=*,profiles(*)`,
      { headers, cache: "no-store" },
    );
    if (!res.ok) {
      console.error("members failed:", res.status, await res.text());
      return failed;
    }

    const data: {
      user_id?: string;
      profiles: {
        id?: string;
        full_name?: string | null;
        name?: string | null;
        email?: string | null;
      } | null;
    }[] = await res.json();

    const members = data.flatMap((m) => {
      const id = m.user_id ?? m.profiles?.id;
      if (!id) return [];

      const name =
        m.profiles?.full_name?.trim() ||
        m.profiles?.name?.trim() ||
        m.profiles?.email?.split("@")[0] ||
        "Unknown member";

      return [{ id, name }];
    });

    return { success: true, members };
  } catch (error) {
    console.error("getProjectMembers error:", error);
    return failed;
  }
}

export async function getProjectName(projectId: string): Promise<string | null> {
  const headers = await getAuthHeaders();
  if (!headers) return null;

  try {
    const res = await fetch(
      `${BASE_URL}/rest/v1/projects?id=eq.${encodeURIComponent(projectId)}&select=*`,
      { headers, cache: "no-store" },
    );
    if (!res.ok) {
      console.error("project failed:", res.status, await res.text());
      return null;
    }

    const [project] = await res.json();
    return project?.name ?? project?.title ?? null;
  } catch (error) {
    console.error("getProjectName error:", error);
    return null;
  }
}