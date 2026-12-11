"use server";

import { cookies } from "next/headers";
import { COMMON_MESSAGES, PROJECT_MESSAGES } from "../../lib/messages";
import {
  type ProjectFormValues,
  projectSchema,
  toProjectPayload,
} from "../schema/add-project";

type CreateProjectResult =
  | { error: null }
  | { error: { message: string; unauthorized?: boolean } };

export async function createProjectAction(
  values: ProjectFormValues,
): Promise<CreateProjectResult> {

    const parsed = projectSchema.safeParse(values);
  if (!parsed.success) {
    return { error: { message: parsed.error.issues[0].message } };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return { error: { message: COMMON_MESSAGES.generic } };

  const token = (await cookies()).get("access_token")?.value;
  if (!token) {
    return { error: { message: "Session expired", unauthorized: true } };
  }

  try {
    const res = await fetch(`${url}/rest/v1/projects`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(toProjectPayload(parsed.data)),
    });

    if (res.ok) return { error: null };

    if (res.status === 401) {
      return { error: { message: "Session expired", unauthorized: true } };
    }

    let message = "";
    try {
      const body = await res.json();
      message = body?.message || body?.error || "";
    } catch {
    }
    return { error: { message: message || PROJECT_MESSAGES.createFailed } };
  } catch {
    return { error: { message: PROJECT_MESSAGES.createFailed } };
  }
}