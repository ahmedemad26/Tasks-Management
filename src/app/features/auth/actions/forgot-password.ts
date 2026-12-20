"use server";

import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from "../schemas/forgot-password-schema";
import type { ApiResponse, AuthSuccess } from "../types";

export async function forgotPasswordAction(
  values: ForgotPasswordValues,
): Promise<ApiResponse<AuthSuccess>> {
  const parsed = forgotPasswordSchema.safeParse(values);

  if (!parsed.success) {
    return {
      error: {
        code: 400,
        message: parsed.error.issues[0]?.message ?? "Invalid email address.",
      },
    };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return { error: { code: 500, message: "Missing Supabase configuration." } };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  let response: Response;

  try {
    response = await fetch(
      `${url}/auth/v1/recover${
        siteUrl
          ? `?redirect_to=${encodeURIComponent(`${siteUrl}/reset-password`)}`
          : ""
      }`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: key },
        body: JSON.stringify({ email: parsed.data.email.toLowerCase() }),
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      },
    );
  } catch {
    return {
      error: {
        code: 503,
        message:
          "Can't reach the server. Please check your connection and try again.",
      },
    };
  }

  if (response.status === 429) {
    return {
      error: {
        code: 429,
        message: "Too many requests. Please wait a few minutes and try again.",
      },
    };
  }

  if (!response.ok) {
    return {
      error: {
        code: response.status,
        message: "Something went wrong. Please try again later.",
      },
    };
  }

  return { data: { ok: true } };
}
