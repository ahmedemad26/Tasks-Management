"use server";

import { cookies } from "next/headers";
import { z } from "zod";

const projectSchema = z.object({
  id: z.union([z.string(), z.number()]),
  name: z.string(),
  description: z.string().nullable(),
  created_at: z.string(),
});

const projectsSchema = z.array(projectSchema);

export type Project = z.infer<typeof projectSchema>;

export type GetProjectsResult =
  | { ok: true; data: Project[] }
  | { ok: false; unauthorized: boolean; message: string };

export async function getProjectsAction(): Promise<GetProjectsResult> {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    return { ok: false, unauthorized: true, message: "Unauthorized" };
  }

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/projects`,
      {
        method: "GET",
        headers: {
          apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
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
        message: `Failed to fetch projects (${res.status})`,
      };
    }

    const parsed = projectsSchema.safeParse(await res.json());

    if (!parsed.success) {
      console.error("Invalid projects response", parsed.error.issues);
      return {
        ok: false,
        unauthorized: false,
        message: "Unexpected response from server",
      };
    }

    return { ok: true, data: parsed.data };
  } catch {
    return { ok: false, unauthorized: false, message: "Network error" };
  }
}