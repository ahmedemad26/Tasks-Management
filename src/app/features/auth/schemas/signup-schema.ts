import * as z from "zod";

export const PASSWORD_CHECKS = [
  {
    label: "At least 8 characters",
    test: (p: string) => p.length >= 8 && p.length <= 64 && !/\s/.test(p),
  },
  {
    label: "One uppercase, lowercase, and digit",
    test: (p: string) => /[A-Z]/.test(p) && /[a-z]/.test(p) && /[0-9]/.test(p),
  },
  {
    label: "One special character",
    test: (p: string) => /[^A-Za-z0-9\s]/.test(p),
  },
];

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Name is required")
      .min(3, "Name must be at least 3 characters")
      .max(50, "Name must be at most 50 characters")
      .regex(/^[\p{L}\s]+$/u, "Name must contain letters only")
      .regex(/^(?!.*\s{2}).*$/, "Name cannot contain consecutive spaces"),
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Invalid email address"),
    jobTitle: z.string().trim().optional(),
    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters")
      .max(64, "Password must be at most 64 characters")
      .regex(/^\S+$/, "Password cannot contain spaces")
      .regex(/[A-Z]/, "Must contain one uppercase letter")
      .regex(/[a-z]/, "Must contain one lowercase letter")
      .regex(/[0-9]/, "Must contain one number")
      .regex(/[^A-Za-z0-9\s]/, "Must contain one special character"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterValues = z.infer<typeof registerSchema>;