import { type ProjectMember } from "../../types/types";
import { MemberRow, COLS } from "./MemberRow";

export function MembersTable({ members }: { members: ProjectMember[] }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200/60">
      <div
        className={`${COLS} bg-[#F1F5FE] px-4 py-4 text-[11px] font-semibold uppercase tracking-wide text-slate-600 sm:px-6`}
      >
        <span>Member</span>
        <span>Role</span>
      </div>

      <ul className="divide-y divide-slate-200/70">
        {members.map((m) => (
          <MemberRow key={m.id} member={m} />
        ))}
      </ul>
    </div>
  );
}