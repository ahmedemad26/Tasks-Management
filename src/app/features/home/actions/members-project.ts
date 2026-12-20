"use server";

import { getAccessToken } from "../../lib/auth-cookies";
import type { ProjectMember } from "../types/types";

export type GetMembersResult =
  | { status: "success"; members: ProjectMember[] }
  | { status: "unauthorized" }
  | { status: "error" };

type RawMember = {
  id: string;
  project_id: string;
  role: string;
  profiles: {
    full_name?: string | null;
    name?: string | null;
    email?: string | null;
    avatar_url?: string | null;
  } | null;
};

export async function getProjectMembers(
  projectId: string,
): Promise<GetMembersResult> {
  const accessToken = await getAccessToken();
  if (!accessToken) return { status: "unauthorized" };

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/project_members` +
        `?project_id=eq.${encodeURIComponent(projectId)}` +
        `&select=id,project_id,role,profiles(*)`,
      {
        method: "GET",
        cache: "no-store",
        headers: {
          apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      },
    );

    if (res.status === 401) return { status: "unauthorized" };
    if (!res.ok) {
      console.error("members error:", res.status, await res.text());
      return { status: "error" };
    }

    const raw: RawMember[] = await res.json();

    const members: ProjectMember[] = raw.map((m) => {
      const email = m.profiles?.email ?? "";
      const name =
        m.profiles?.full_name?.trim() ||
        m.profiles?.name?.trim() ||
        email.split("@")[0] ||
        "Unknown";

      return {
        id: m.id,
        project_id: m.project_id,
        role: m.role.toLowerCase() as ProjectMember["role"],
        name,
        email,
        avatar_url: m.profiles?.avatar_url ?? null,
      };
    });

    return { status: "success", members };
  } catch {
    return { status: "error" };
  }
}