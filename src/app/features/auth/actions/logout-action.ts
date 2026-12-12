"use server";

import { getAccessToken, clearAuthCookies } from "../../lib/auth-cookies";
import type { ApiResponse } from "../types";

export async function logoutAction(): Promise<ApiResponse<{ ok: true }>> {
  const token = await getAccessToken();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  let remoteRevoked = true;

  if (token && url && key) {
    try {
      const response = await fetch(`${url}/auth/v1/logout`, {
        method: "POST",
        headers: {
          apikey: key,
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      remoteRevoked = response.ok || response.status === 401;
    } catch {
      remoteRevoked = false;
    }
  }

  await clearAuthCookies();

  if (!remoteRevoked) {
    console.error("Remote logout failed; local session cleared");
  }

  return { data: { ok: true } };
}