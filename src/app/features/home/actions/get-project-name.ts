"use server";

import { cookies } from "next/headers";
import { z } from "zod";

const projectNameRowsSchema = z.array(z.object({ name: z.string() }));

export type GetProjectNameResult =
  | { ok: true; name: string }
  | { ok: false; unauthorized: boolean; message: string };

export async function getProjectNameAction(
  projectId: string,
): Promise<GetProjectNameResult> {
  const token = (await cookies()).get("access_token")?.value;

  if (!token) {
    return { ok: false, unauthorized: true, message: "Unauthorized" };
  }

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/projects?id=eq.${encodeURIComponent(projectId)}&select=name`,
      {
        method: "GET",
        headers: {
          apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      },
    );

    if (res.status === 401) {
      return { ok: false, unauthorized: true, message: "Unauthorized" };
    }

    if (!res.ok) {
      return {
        ok: false,
        unauthorized: false,
        message: `Failed to fetch project (${res.status})`,
      };
    }

    const parsed = projectNameRowsSchema.safeParse(await res.json());

    if (!parsed.success) {
      console.error("Invalid project response", parsed.error.issues);
      return {
        ok: false,
        unauthorized: false,
        message: "Unexpected response from server",
      };
    }

    const project = parsed.data[0];
    if (!project) {
      return { ok: false, unauthorized: false, message: "Project not found" };
    }

    return { ok: true, name: project.name };
  } catch {
    return { ok: false, unauthorized: false, message: "Network error" };
  }
}