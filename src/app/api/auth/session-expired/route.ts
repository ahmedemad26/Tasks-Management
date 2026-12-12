import { AUTH_COOKIE_NAMES } from "@/app/features/lib/auth-cookies";
import { NextResponse, type NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const res = NextResponse.redirect(
    new URL("/login?session=refresh-failed", req.nextUrl.origin),
  );
  AUTH_COOKIE_NAMES.forEach((n) => res.cookies.delete(n));
  return res;
}