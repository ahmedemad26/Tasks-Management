import { z } from "zod";

const apiErrorSchema = z.object({
  code: z.string().optional(),
  message: z.string().optional(),
  details: z.string().nullable().optional(),
  hint: z.string().nullable().optional(),
  error: z.string().optional(),
});

const USER_FACING_CODES = new Set(["23505", "23502", "23514", "22001"]);

export async function parseApiError(
  res: Response,
  fallback: string,
): Promise<{ message: string; unauthorized: boolean }> {
  if (res.status === 401) {
    return { message: "Session expired", unauthorized: true };
  }

  let body: unknown = null;
  try {
    body = await res.json();
  } catch {}

  const parsed = apiErrorSchema.safeParse(body);

  if (parsed.success) {
    console.error("API error", res.status, parsed.data);

    const { code, message } = parsed.data;
    if (res.status < 500 && code && USER_FACING_CODES.has(code) && message) {
      return { message, unauthorized: false };
    }
  }

  return { message: fallback, unauthorized: false };
}