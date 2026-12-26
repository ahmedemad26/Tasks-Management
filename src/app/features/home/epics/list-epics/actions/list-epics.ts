import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Epic } from "../epics";

const SESSION_EXPIRED_PATH = "/api/auth/session-expired";

export async function getProjectEpics(projectId: string): Promise<Epic[]> {
  const token = (await cookies()).get("access_token")?.value;
  if (!token) redirect(SESSION_EXPIRED_PATH);

  const query = new URLSearchParams({ project_id: `eq.${projectId}` });

  const res = await fetch(
    `${process.env.SUPABASE_URL}/rest/v1/epics?${query}`,
    {
      headers: {
        apikey: process.env.SUPABASE_ANON_KEY!,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );

  if (res.status === 401) redirect(SESSION_EXPIRED_PATH);
  if (!res.ok) throw new Error(`Failed to fetch epics (${res.status})`);

  const data = await res.json();

  // Response shape as documented in the task
  return data as Epic[];
}
