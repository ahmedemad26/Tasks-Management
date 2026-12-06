"use server";

import { cookies } from "next/headers";
import { loginSchema } from "../schemas/login-schema";
import type { LoginFormValues } from "../schemas/login-schema";
import type { ApiResponse, AuthSuccess } from "../types";

export async function loginAction(
  values: LoginFormValues,
): Promise<ApiResponse<AuthSuccess>> {
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) {
    return { error: { code: 400, message: "Invalid form data." } };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  try {
    const response = await fetch(`${url}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: key! },
      body: JSON.stringify({
        email: parsed.data.email,
        password: parsed.data.password,
      }),
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok || !payload?.access_token) {
      return {
        error: {
          code: response.status,
          message: "Invalid email or password.",
        },
      };
    }

    const cookieStore = await cookies();
    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax" as const,
      path: "/",
    };

    cookieStore.set("access_token", payload.access_token, options);
    cookieStore.set("refresh_token", payload.refresh_token, options);

    return { data: { ok: true } };
  } catch {
    return {
      error: {
        code: 503,
        message:
          "Can't reach the server. Please check your connection and try again.",
      },
    };
  }
}