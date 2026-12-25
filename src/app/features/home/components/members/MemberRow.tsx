import Image from "next/image";
import { type ProjectMember } from "../../types/types";
import { RoleBadge } from "./RoleBadge";

export const COLS =
  "grid grid-cols-[1fr_auto] items-center gap-4 sm:grid-cols-[1fr_140px]";

export function MemberRow({ member }: { member: ProjectMember }) {
  return (
    <li className={`${COLS} px-4 py-4 sm:px-6`}>
      <div className="flex min-w-0 items-center gap-3">
        <Avatar name={member.name} src={member.avatar_url} />

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#0B1B4A]">
            {member.name}
          </p>
          <p className="truncate text-xs text-slate-500">{member.email}</p>
        </div>
      </div>

      <div>
        <RoleBadge role={member.role} />
      </div>
    </li>
  );
}

function Avatar({ name, src }: { name: string; src: string | null }) {
  const initials = (name ?? "")
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return src ? (
    <Image
      src={src}
      alt={name}
      width={40}
      height={40}
      unoptimized
      className="h-10 w-10 shrink-0 rounded-xl object-cover"
    />
  ) : (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCE4FD] text-sm font-semibold text-[#0B1B4A]">
      {initials || "?"}
    </div>
  );
}
