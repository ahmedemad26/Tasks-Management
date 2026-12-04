import { NextResponse, type NextRequest } from "next/server";

const ONE_MONTH = 60 * 60 * 24 * 30;

function getReturnUrl(request: NextRequest): URL {
  const returnTo = request.nextUrl.searchParams.get("returnTo");

  if (
    !returnTo ||
    !returnTo.startsWith("/") ||
    returnTo.startsWith("//") ||
    returnTo.includes("\\")
  ) {
    return new URL("/project", request.url);
  }

  const destination = new URL(returnTo, request.url);
  return destination.origin === request.nextUrl.origin
    ? destination
    : new URL("/project", request.url);
}

function redirectToLogin(
  request: NextRequest,
  session: "expired" | "refresh-failed",
  clearSession = false,
) {
  const url = new URL("/login", request.url);
  url.searchParams.set("session", session);
  const response = NextResponse.redirect(url);

  if (clearSession) {
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax" as const,
      path: "/",
      maxAge: 0,
    };

    response.cookies.set("access_token", "", cookieOptions);
    response.cookies.set("refresh_token", "", cookieOptions);
    response.cookies.set("remember_me", "", cookieOptions);
  }

  return response;
}

export async function GET(request: NextRequest) {
  const refreshToken = request.cookies.get("refresh_token")?.value;
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!refreshToken) {
    return redirectToLogin(request, "expired", true);
  }

  if (!baseUrl || !apiKey) {
    return redirectToLogin(request, "refresh-failed");
  }

  let tokenResponse: Response;
  try {
    tokenResponse = await fetch(
      `${baseUrl}/auth/v1/token?grant_type=refresh_token`,
      {
        method: "POST",
        headers: {
          apikey: apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ refresh_token: refreshToken }),
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      },
    );
  } catch {
    return redirectToLogin(request, "refresh-failed");
  }

  if (
    tokenResponse.status === 400 ||
    tokenResponse.status === 401 ||
    tokenResponse.status === 403
  ) {
    return redirectToLogin(request, "expired", true);
  }

  if (!tokenResponse.ok) {
    return redirectToLogin(request, "refresh-failed");
  }

  let tokenPayload: unknown;
  try {
    tokenPayload = await tokenResponse.json();
  } catch {
    return redirectToLogin(request, "refresh-failed");
  }

  if (
    !tokenPayload ||
    typeof tokenPayload !== "object" ||
    Array.isArray(tokenPayload)
  ) {
    return redirectToLogin(request, "expired", true);
  }

  const tokens = tokenPayload as {
    access_token?: unknown;
    refresh_token?: unknown;
  };
  if (
    typeof tokens.access_token !== "string" ||
    typeof tokens.refresh_token !== "string"
  ) {
    return redirectToLogin(request, "expired", true);
  }

  const rememberMe = request.cookies.get("remember_me")?.value === "true";
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    ...(rememberMe ? { maxAge: ONE_MONTH } : {}),
  };
  const response = NextResponse.redirect(getReturnUrl(request));

  response.cookies.set("access_token", tokens.access_token, cookieOptions);
  response.cookies.set("refresh_token", tokens.refresh_token, cookieOptions);
  response.cookies.set(
    "remember_me",
    rememberMe ? "true" : "false",
    cookieOptions,
  );

  return response;
}
