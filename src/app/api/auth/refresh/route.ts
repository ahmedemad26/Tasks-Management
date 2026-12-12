import { z } from "zod";
import { AUTH_COOKIE_NAMES, authCookies } from "@/app/features/lib/auth-cookies";
import { NextResponse, type NextRequest } from "next/server";

const DEFAULT_RETURN_TO = "/project";

const tokensSchema = z.object({
  access_token: z.string().min(1),
  refresh_token: z.string().min(1),
  expires_in: z.number().positive(),
});

function getSafeReturnTo(raw: string | null, origin: string): string {
  if (!raw) return DEFAULT_RETURN_TO;

  try {
    const url = new URL(raw, origin);
    if (url.origin !== origin) return DEFAULT_RETURN_TO;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return DEFAULT_RETURN_TO;
  }
}

export async function GET(req: NextRequest) {
  const origin = req.nextUrl.origin;
  const returnTo = getSafeReturnTo(
    req.nextUrl.searchParams.get("returnTo"),
    origin,
  );

  const fail = () => {
    const res = NextResponse.redirect(
      new URL("/login?session=refresh-failed", origin),
    );
    AUTH_COOKIE_NAMES.forEach((n) => res.cookies.delete(n));
    return res;
  };

  const refreshToken = req.cookies.get("refresh_token")?.value;
  if (!refreshToken) return fail();

  try {
    const r = await fetch(
      `${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        },
        body: JSON.stringify({ refresh_token: refreshToken }),
        cache: "no-store",
      },
    );

    if (!r.ok) {
      console.error("refresh failed:", r.status);
      return fail();
    }

    const parsedTokens = tokensSchema.safeParse(await r.json());
    if (!parsedTokens.success) {
      console.error("refresh: invalid token response", parsedTokens.error.issues);
      return fail();
    }
    const tokens = parsedTokens.data;

    const remember = req.cookies.get("remember_me")?.value === "1";

    const res = NextResponse.redirect(new URL(returnTo, origin));
    authCookies(tokens, remember).forEach((c) =>
      res.cookies.set(c.name, c.value, c.options),
    );
    return res;
  } catch (e) {
    console.error("refresh error:", e);
    return fail();
  }
}