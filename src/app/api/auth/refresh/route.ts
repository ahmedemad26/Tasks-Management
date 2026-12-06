import { AUTH_COOKIE_NAMES, authCookies } from "@/app/features/lib/auth-cookies";
import { NextResponse, type NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const origin = req.nextUrl.origin;

  const raw = req.nextUrl.searchParams.get("returnTo") ?? "/project";
  const returnTo = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/project";

  const fail = () => {
    const res = NextResponse.redirect(new URL("/login?session=refresh-failed", origin));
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
      console.error("refresh failed:", r.status, await r.text());
      return fail();
    }

    const tokens = await r.json();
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