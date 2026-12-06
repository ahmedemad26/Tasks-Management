"use server";

import { registerSchema, type RegisterValues } from "../schemas/signup-schema";
import type { ApiResponse, AuthSuccess } from "../types";

export async function registerAction(
  values: RegisterValues,
): Promise<ApiResponse<AuthSuccess>> {
  const parsed = registerSchema.safeParse(values);

  if (!parsed.success) {
    return {
      error: {
        code: 400,
        message: parsed.error.issues[0]?.message ?? "Invalid form data.",
      },
    };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return { error: { code: 500, message: "Missing Supabase configuration." } };
  }

  const { email, password, name, jobTitle } = parsed.data;

  try {
    const response = await fetch(`${url}/auth/v1/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: key },
      body: JSON.stringify({
        email,
        password,
        data: {
          name,
          ...(jobTitle && { job_title: jobTitle }),
        },
      }),
      cache: "no-store",
    });

    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        error: {
          code: response.status,
          message: payload.msg ?? payload.message ?? "Failed to create account.",
          errorCode: payload.error_code,
        },
      };
    }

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