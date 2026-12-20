"use server";

import { cookies } from "next/headers";
import { loginSchema } from "../schemas/login-schema";
import type { LoginFormValues } from "../schemas/login-schema";
import type { ApiResponse, AuthResponse, AuthSuccess } from "../types";
import { authCookies } from "../../lib/auth-cookies";

export async function loginAction(
  values: LoginFormValues,
): Promise<ApiResponse<AuthSuccess>> {
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) {
    return { error: { code: 400, message: "Invalid form data." } };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return { error: { code: 500, message: "Missing Supabase configuration." } };
  }

  let response: Response;
  let payload: AuthResponse | null;

  try {
    response = await fetch(`${url}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: key },
      body: JSON.stringify({
        email: parsed.data.email.trim().toLowerCase(),
        password: parsed.data.password,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    payload = await response.json().catch(() => null);
  } catch {
    return {
      error: {
        code: 503,
        message:
          "Can't reach the server. Please check your connection and try again.",
      },
    };
  }

  if (response.status === 400 || response.status === 401) {
    return {
      error: { code: response.status, message: "Invalid email or password." },
    };
  }

  if (response.status === 429) {
    return {
      error: {
        code: 429,
        message: "Too many attempts. Please wait a moment and try again.",
      },
    };
  }

  if (!response.ok || !payload?.access_token || !payload.refresh_token) {
    return {
      error: {
        code: response.status,
        message: "Something went wrong. Please try again later.",
      },
    };
  }

  const cookieStore = await cookies();
  for (const c of authCookies(payload, parsed.data.rememberMe)) {
    cookieStore.set(c.name, c.value, c.options);
  }

  return { data: { ok: true } };
}