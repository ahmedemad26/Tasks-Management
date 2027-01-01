"use server";

import { cookies } from "next/headers";
import { type Epic } from "../epics";

export type EpicDetails = Epic & {
  description?: string | null;
  created_at?: string | null;
};

export type EpicDetailsResult =
  | { success: true; epic: EpicDetails }
  | { success: false; reason: "unauthorized" | "not-found" | "error" };

export async function getEpicDetails(
  projectId: string,
  epicId: string,
): Promise<EpicDetailsResult> {
  const token = (await cookies()).get("access_token")?.value;
  if (!token) return { success: false, reason: "unauthorized" };

  const query = new URLSearchParams({
    project_id: `eq.${projectId}`,
    id: `eq.${epicId}`,
  });

  try {
    const res = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/project_epics?${query}`,
      {
        headers: {
          apikey: process.env.SUPABASE_ANON_KEY!,
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      },
    );

    if (res.status === 401) return { success: false, reason: "unauthorized" };
    if (!res.ok) {
      console.error(
        `Failed to fetch epic details (${res.status}) ?${query}`,
        await res.text(),
      );
      return { success: false, reason: "error" };
    }

    const [epic] = (await res.json()) as EpicDetails[];
    return epic
      ? { success: true, epic }
      : { success: false, reason: "not-found" };
  } catch (error) {
    console.error("Failed to fetch epic details", error);
    return { success: false, reason: "error" };
  }
}
