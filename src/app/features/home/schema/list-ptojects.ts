import { z } from "zod";

export const projectSchema = z.object({
  id: z.union([z.string(), z.number()]),
  name: z.string(),
  description: z.string().nullable(),
  created_at: z.string(),
});

export const projectsSchema = z.array(projectSchema);

export type Project = z.infer<typeof projectSchema>;

type ActionError = { ok: false; unauthorized: boolean; message: string };

export type GetProjectsResult =
  | { ok: true; data: Project[]; total: number | null }
  | ActionError;

export type GetProjectResult =
  | { ok: true; data: Project | null }
  | ActionError;