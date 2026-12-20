
import { type MemberRole } from "../../types/types";

const ROLE_STYLES: Record<MemberRole, { label: string; className: string }> = {
  owner:  { label: "Owner",  className: "bg-[#0B1B4A] text-white" },
  admin:  { label: "Admin",  className: "bg-[#0B1B4A] text-white" },
  member: { label: "Member", className: "bg-[#C7D4FA] text-[#0B1B4A]" },
  viewer: { label: "Viewer", className: "bg-[#E6ECFD] text-slate-600" },
};

export function RoleBadge({ role }: { role: string }) {
  const key = role?.toLowerCase() as MemberRole;
  const style = ROLE_STYLES[key] ?? {
    label: role,
    className: "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${style.className}`}
    >
      {style.label}
    </span>
  );
}