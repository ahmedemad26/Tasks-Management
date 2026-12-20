"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { editProjectSchema, type EditProjectValues } from "../schema/edit-project"; 

export interface Project {
  id: string | number;
  name: string;
  description: string | null;
}

type FieldErrors = Partial<Record<keyof EditProjectValues, string>>;

export type ActionResult<T = void> =
  | { success: true; message: string; data: T }
  | {
      success: false;
      error: string;
      unauthorized?: boolean;
      fieldErrors?: FieldErrors;
    };

interface ApiErrorBody {
  message?: string;
  error?: string;
  error_description?: string;
  details?: string;
}

const ACCESS_TOKEN_COOKIE = "access_token"; 
const PROJECTS_PATH = "/project";

function getApiConfig() {
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!baseUrl || !apiKey) {
    throw new Error("Missing API base URL or API key configuration.");
  }

  return { baseUrl, apiKey };
}

async function getAccessToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(ACCESS_TOKEN_COOKIE)?.value ?? null;
}

function buildHeaders(apiKey: string, accessToken: string): HeadersInit {
  return {
    apikey: apiKey,
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };
}

function buildProjectEndpoint(baseUrl: string, projectId: string): string {
  return `${baseUrl}/rest/v1/projects?id=eq.${encodeURIComponent(projectId)}`;
}

function extractFieldErrors(
  issues: { path: PropertyKey[]; message: string }[],
): FieldErrors {
  const fieldErrors: FieldErrors = {};

  for (const issue of issues) {
    const field = issue.path[0];
    if (field === "name" || field === "description") {
      fieldErrors[field] ??= issue.message;
    }
  }

  return fieldErrors;
}

async function parseApiError(response: Response): Promise<string> {
  const rawText = await response.text();

  if (rawText) {
    try {
      const body = JSON.parse(rawText) as ApiErrorBody;
      const message =
        body.message || body.error_description || body.error || body.details;

      if (message) return message;
    } catch {
      return rawText;
    }
  }

  return response.statusText || `Request failed with status ${response.status}`;
}

export async function getProjectByIdAction(
  projectId: string,
): Promise<ActionResult<Project>> {
  const trimmedId = projectId.trim();
  if (!trimmedId) {
    return { success: false, error: "Invalid project ID." };
  }

  try {
    const { baseUrl, apiKey } = getApiConfig();
    const accessToken = await getAccessToken();

    if (!accessToken) {
      return {
        success: false,
        unauthorized: true,
        error: "Unauthorized. Please log in again.",
      };
    }

    const url = `${buildProjectEndpoint(baseUrl, trimmedId)}&select=id,name,description`;

    const response = await fetch(url, {
      method: "GET",
      headers: buildHeaders(apiKey, accessToken),
      cache: "no-store",
    });

    if (!response.ok) {
      const message = await parseApiError(response);
      return {
        success: false,
        unauthorized: response.status === 401,
        error: `Failed to fetch project: ${message}`,
      };
    }

    const projects = (await response.json()) as Project[];
    const project = projects[0];

    if (!project) {
      return { success: false, error: "Project not found." };
    }

    return {
      success: true,
      message: "Project loaded successfully",
      data: project,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected error occurred.";
    return { success: false, error: `Failed to fetch project: ${message}` };
  }
}

export async function updateProjectAction(
  projectId: string,
  values: EditProjectValues,
): Promise<ActionResult<Project>> {
  const trimmedId = projectId.trim();
  if (!trimmedId) {
    return {
      success: false,
      error: "Failed to update project: Invalid project ID.",
    };
  }

  const parsed = editProjectSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      error: "Please fix the validation errors and try again.",
      fieldErrors: extractFieldErrors(parsed.error.issues),
    };
  }

  try {
    const { baseUrl, apiKey } = getApiConfig();
    const accessToken = await getAccessToken();

    if (!accessToken) {
      return {
        success: false,
        unauthorized: true,
        error: "Failed to update project: Unauthorized. Please log in again.",
      };
    }

    const response = await fetch(buildProjectEndpoint(baseUrl, trimmedId), {
      method: "PATCH",
      headers: {
        ...buildHeaders(apiKey, accessToken),
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        name: parsed.data.name,
        description: parsed.data.description ?? "",
      }),
    });

    if (!response.ok) {
      const message = await parseApiError(response);
      return {
        success: false,
        unauthorized: response.status === 401,
        error: `Failed to update project: ${message}`,
      };
    }

    const updatedRows = (await response.json()) as Project[];
    const updatedProject = updatedRows[0];

    if (!updatedProject) {
      return {
        success: false,
        error:
          "Failed to update project: Project not found or you do not have permission to edit it.",
      };
    }

    revalidatePath(PROJECTS_PATH);
    revalidatePath(`${PROJECTS_PATH}/${trimmedId}`);
    revalidatePath(`${PROJECTS_PATH}/${trimmedId}/edit`);

    return {
      success: true,
      message: "Project updated successfully",
      data: updatedProject,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected error occurred.";
    return { success: false, error: `Failed to update project: ${message}` };
  }
}