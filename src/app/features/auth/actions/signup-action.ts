"use server";

import { registerSchema, type RegisterValues } from "../schemas/signup-schema";
import type { ApiResponse, AuthSuccess } from "../types";

interface SupabaseAuthError {
  msg?: string;
  message?: string;
  error_code?: string;
}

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
        email: email.trim().toLowerCase(),
        password,
        data: {
          name: name.trim(),
          ...(jobTitle && { job_title: jobTitle.trim() }),
        },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      const details: SupabaseAuthError | null = await response
        .json()
        .catch(() => null);

      return {
        error: {
          code: response.status,
          message:
            details?.msg ?? details?.message ?? "Failed to create account.",
          errorCode: details?.error_code,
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