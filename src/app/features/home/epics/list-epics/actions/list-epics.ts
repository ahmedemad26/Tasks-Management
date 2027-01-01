import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { type Epic } from "@/app/features/home/epics/list-epics/epics";

const SESSION_EXPIRED_PATH = "/api/auth/session-expired";

export const EPICS_PAGE_SIZE = 10;

export async function searchProjectEpics({
  projectId,
  searchTerm,
  offset,
}: {
  projectId: string;
  searchTerm: string;
  offset: number;
}): Promise<{ epics: Epic[]; totalCount: number }> {
  const token = (await cookies()).get("access_token")?.value;
  if (!token) redirect(SESSION_EXPIRED_PATH);

  const query = new URLSearchParams({
    project_id: `eq.${projectId}`,
    order: "created_at.desc",
    limit: String(EPICS_PAGE_SIZE),
    offset: String(offset),
  });

  if (searchTerm) {
    const escaped = searchTerm.replace(/[\\%_]/g, "\\$&");
    query.set("title", `ilike.%${escaped}%`);
  }

  const res = await fetch(
    `${process.env.SUPABASE_URL}/rest/v1/project_epics?${query}`,
    {
      headers: {
        apikey: process.env.SUPABASE_ANON_KEY!,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Prefer: "count=exact",
      },
      cache: "no-store",
    },
  );

  if (res.status === 401) redirect(SESSION_EXPIRED_PATH);

  const total = res.headers.get("Content-Range")?.split("/")[1];
  const totalCount = Number(total);

  if (res.status === 416) return { epics: [], totalCount: totalCount || 0 };

  if (!res.ok || !total || Number.isNaN(totalCount)) {
    throw new Error(`Failed to fetch epics (${res.status})`);
  }

  return { epics: (await res.json()) as Epic[], totalCount };
}