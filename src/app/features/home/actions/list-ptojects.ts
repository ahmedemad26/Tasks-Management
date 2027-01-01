"use server";

import { cookies } from "next/headers";
import {
  type GetProjectResult,
  projectsSchema,
  type GetProjectsResult,
} from "../schema/list-ptojects";

export async function getProjectsAction(
  limit = 10,
  offset = 0,
): Promise<GetProjectsResult> {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    return { ok: false, unauthorized: true, message: "Unauthorized" };
  }

  try {
    const res = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/rpc/get_projects?limit=${limit}&offset=${offset}`,
      {
        method: "GET",
        headers: {
          apikey: process.env.SUPABASE_ANON_KEY!,
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          Prefer: "count=exact",
        },
        cache: "no-store",
      },
    );

    if (res.status === 401) {
      return { ok: false, unauthorized: true, message: "Unauthorized" };
    }

    const match = res.headers.get("Content-Range")?.match(/\/(\d+)$/);
    const total = match ? Number(match[1]) : null;

    if (res.status === 416) return { ok: true, data: [], total };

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

    return { ok: true, data: parsed.data, total };
  } catch {
    return { ok: false, unauthorized: false, message: "Network error" };
  }
}

export async function getProjectAction(
  id: string | number,
): Promise<GetProjectResult> {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    return { ok: false, unauthorized: true, message: "Unauthorized" };
  }

  try {
    const res = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/rpc/get_projects?id=eq.${encodeURIComponent(id)}`,
      {
        headers: {
          apikey: process.env.SUPABASE_ANON_KEY!,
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

    const parsed = projectsSchema.safeParse(await res.json());

    if (!parsed.success) {
      console.error("Invalid project response", parsed.error.issues);
      return {
        ok: false,
        unauthorized: false,
        message: "Unexpected response from server",
      };
    }

    return { ok: true, data: parsed.data[0] ?? null };
  } catch {
    return { ok: false, unauthorized: false, message: "Network error" };
  }
}
