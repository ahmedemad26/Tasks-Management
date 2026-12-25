import "server-only";

import { cookies } from "next/headers";
import { getProjectMembers } from "../../actions/add-epic";
import type { Epic } from "../epics";

type EpicRow = {
  id: string;
  epic_number: number;
  title: string;
  description: string | null;
  deadline: string | null;
  created_at: string;
  created_by: string;
  assignee_id: string | null;
};

export async function getProjectEpics(projectId: string): Promise<Epic[]> {
  const token = (await cookies()).get("access_token")?.value;
  if (!token) throw new Error("Unauthorized: no access token");

  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const query = new URLSearchParams({ project_id: `eq.${projectId}` });

  const [res, membersResult] = await Promise.all([
    fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/epics?${query}`, {
      headers: {
        apikey: apiKey,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    }),
    getProjectMembers(projectId),
  ]);

  if (!res.ok) throw new Error(`Failed to fetch epics (${res.status})`);

  const rows: EpicRow[] = await res.json();
  const members = membersResult.success ? membersResult.members : [];
  const names = new Map(members.map((m) => [m.id, m.name]));
  const toUser = (id: string) => ({
    sub: id,
    name: names.get(id) ?? "Unknown member",
    email: "",
    department: null,
  });

  return rows.map((row) => ({
    id: row.id,
    epic_id: `EPIC-${row.epic_number}`,
    title: row.title,
    description: row.description,
    deadline: row.deadline,
    created_at: row.created_at,
    created_by: toUser(row.created_by),
    assignee: row.assignee_id ? toUser(row.assignee_id) : null,
  }));
}