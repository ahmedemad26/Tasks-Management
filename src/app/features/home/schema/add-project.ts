import { z } from "zod";

const NO_ARABIC_REGEX =
  /^[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]*$/;

export const projectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Project title is required.")
    .min(3, "Project title must be at least 3 characters.")
    .max(100, "Project title must be at most 100 characters.")
    .regex(
      NO_ARABIC_REGEX,
      "Project title must not contain Arabic characters.",
    ),
  description: z
    .string()
    .max(500, "Description must be at most 500 characters.")
    .regex(
      NO_ARABIC_REGEX,
      "Description must not contain Arabic characters.",
    ),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;

export const toProjectPayload = (v: ProjectFormValues) => ({
  name: v.title.trim(),
  description: v.description.trim(),
});