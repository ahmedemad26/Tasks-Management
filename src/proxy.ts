import { NextResponse, type NextRequest } from "next/server";

const protectedRoutes = ["/", "/project"];
const authRoutes = ["/login", "/sign-up"];

function isProtectedRoute(path: string): boolean {
  return protectedRoutes.some((route) => {
    if (route === "/") return path === "/";
    return path === route || path.startsWith(`${route}/`);
  });
}

function parseJwtExp(accessToken: string): number | null {
  try {
    const payloadPart = accessToken.split(".")[1];
    if (!payloadPart) return null;

    const normalized = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(
      normalized.length + ((4 - (normalized.length % 4)) % 4),
      "=",
    );
    const payload = JSON.parse(atob(padded)) as { exp?: unknown };

    return typeof payload.exp === "number" ? payload.exp : null;
  } catch {
    return null;
  }
}

function isAuthenticated(request: NextRequest): boolean {
  const accessToken = request.cookies.get("access_token")?.value;
  if (!accessToken) return false;

  const exp = parseJwtExp(accessToken);
  return exp !== null && exp > Math.floor(Date.now() / 1000);
}

function redirectToRefresh(request: NextRequest, returnTo: string) {
  const url = new URL("/api/auth/refresh", request.nextUrl.origin);
  url.searchParams.set("returnTo", returnTo);
  return NextResponse.redirect(url);
}

function redirectToLogin(request: NextRequest) {
  const url = new URL("/login", request.nextUrl.origin);
  url.searchParams.set(
    "callbackUrl",
    `${request.nextUrl.pathname}${request.nextUrl.search}`,
  );
  return NextResponse.redirect(url);
}

export function proxy(request: NextRequest) {
  const authenticated = isAuthenticated(request);
  const path = request.nextUrl.pathname;

  if (authRoutes.includes(path)) {
    const sessionState = request.nextUrl.searchParams.get("session");
    const skipRefresh =
      sessionState === "expired" || sessionState === "refresh-failed";

    if (authenticated && !skipRefresh) {
      return NextResponse.redirect(new URL("/project", request.nextUrl.origin));
    }
    if (
      !authenticated &&
      !skipRefresh &&
      request.cookies.has("refresh_token")
    ) {
      return redirectToRefresh(request, "/project");
    }
    return NextResponse.next();
  }

  if (isProtectedRoute(path) && !authenticated) {
    if (request.cookies.has("refresh_token")) {
      return redirectToRefresh(
        request,
        `${request.nextUrl.pathname}${request.nextUrl.search}`,
      );
    }
    return redirectToLogin(request);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
