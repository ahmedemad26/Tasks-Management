import { cookies } from "next/headers";

const THIRTY_DAYS = 60 * 60 * 24 * 30;

const base = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

export function authCookies(
  t: { access_token: string; refresh_token: string; expires_in: number },
  rememberMe: boolean,
) {
  const persistent = rememberMe ? { maxAge: THIRTY_DAYS } : {};
  return [
    {
      name: "access_token",
      value: t.access_token,
      options: { ...base, ...(rememberMe && { maxAge: t.expires_in }) },
    },
    { name: "refresh_token", value: t.refresh_token, options: { ...base, ...persistent } },
    { name: "remember_me", value: rememberMe ? "1" : "0", options: { ...base, ...persistent } },
  ];
}

export const AUTH_COOKIE_NAMES = ["access_token", "refresh_token", "remember_me"];

export async function getAccessToken() {
  return (await cookies()).get("access_token")?.value;
}

export async function clearAuthCookies() {
  const store = await cookies();
  for (const name of AUTH_COOKIE_NAMES) {
    store.set(name, "", { ...base, maxAge: 0 });
  }
}