"use server";

import { getAccessToken, clearAuthCookies } from "../../lib/auth-cookies";
import type { ApiResponse } from "../types";

export async function logoutAction(): Promise<ApiResponse<{ ok: true }>> {
  const token = await getAccessToken();

  if (!token) {
    await clearAuthCookies();
    return { data: { ok: true } };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  try {
    const response = await fetch(`${url}/auth/v1/logout`, {
      method: "POST",
      headers: {
        apikey: key!,
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return { error: { code: response.status, message: "Logout failed" } };
    }
  } catch {
    return { error: { code: 503, message: "Logout failed" } };
  }

  await clearAuthCookies();
  return { data: { ok: true } };
}