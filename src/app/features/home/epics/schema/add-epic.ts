import { z } from "zod";

export function getToday() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

export const createEpicSchema = (today: string) =>
  z.object({
    title: z.string().trim().min(3, "Title is required (minimum 3 characters)"),
    description: z
      .string()
      .trim()
      .max(500, "Description must be 500 characters or less"),
    assigneeId: z.string(),
    deadline: z
      .string()
      .refine(
        (value) => value === "" || /^\d{4}-\d{2}-\d{2}$/.test(value),
        "Invalid date",
      )
      .refine(
        (value) => value === "" || value >= today,
        "Deadline cannot be before today",
      ),
  });

export type CreateEpicInput = z.infer<ReturnType<typeof createEpicSchema>>;