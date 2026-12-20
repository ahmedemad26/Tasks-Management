export type MemberRole = "owner" | "admin" | "member" | "viewer";

export interface ProjectMember {
  id: string;
  project_id: string;
  role: MemberRole;
  name: string;
  email: string;
  avatar_url: string | null;
}