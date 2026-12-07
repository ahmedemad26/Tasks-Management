import * as z from "zod";

export const PASSWORD_RULES = [
  {
    label: "8-64 characters",
    message: "Password must be 8-64 characters",
    regex: /^.{8,64}$/,
  },
  {
    label: "No spaces",
    message: "Password cannot contain spaces",
    regex: /^\S*$/,
  },
  {
    label: "One uppercase letter",
    message: "Must contain one uppercase letter",
    regex: /[A-Z]/,
  },
  {
    label: "One lowercase letter",
    message: "Must contain one lowercase letter",
    regex: /[a-z]/,
  },
  {
    label: "One number",
    message: "Must contain one number",
    regex: /[0-9]/,
  },
  {
    label: "One special character",
    message: "Must contain one special character",
    regex: /[^A-Za-z0-9\s]/,
  },
] as const;

export const PASSWORD_CHECKS = PASSWORD_RULES.map((rule) => ({
  label: rule.label,
  test: (p: string) => rule.regex.test(p),
}));

const passwordSchema = z
  .string()
  .min(1, "Password is required")
  .superRefine((password, ctx) => {
    for (const rule of PASSWORD_RULES) {
      if (!rule.regex.test(password)) {
        ctx.addIssue({ code: "custom", message: rule.message });
      }
    }
  });

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Name is required")
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name must be at most 50 characters")
      .regex(
        /^[A-Za-z][A-Za-z\s'.-]*$/,
        "Name can only contain English letters, spaces, apostrophes, dots, and hyphens",
      )
      .regex(/^(?!.*\s{2}).*$/, "Name cannot contain consecutive spaces"),
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Invalid email address"),
    jobTitle: z
      .string()
      .trim()
      .max(100, "Job title must be at most 100 characters")
      .optional(),
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterValues = z.infer<typeof registerSchema>;