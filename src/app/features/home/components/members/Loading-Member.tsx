const COLS =
  "grid grid-cols-[1fr_auto] items-center gap-4 sm:grid-cols-[1fr_140px]";

function Bone({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-pulse rounded bg-[#DCE4FD] ${className}`} />
  );
}

/* ---------- Table skeleton ---------- */
export function MembersSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading members"
      className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200/60"
    >
      {/* Table head */}
      <div className={`${COLS} bg-[#F1F5FE] px-4 py-4 sm:px-6`}>
        <Bone className="h-3 w-20" />
        <Bone className="h-3 w-12" />
      </div>

      {/* Rows: Avatar + Name + Email + Role */}
      <ul className="divide-y divide-slate-200/70">
        {Array.from({ length: rows }).map((_, i) => (
          <li key={i} className={`${COLS} px-4 py-4 sm:px-6`}>
            <div className="flex min-w-0 items-center gap-3">
              <Bone className="h-10 w-10 shrink-0 rounded-xl" />
              <div className="min-w-0 space-y-2">
                <Bone className="h-3.5 w-32 max-w-full" />
                <Bone className="h-3 w-44 max-w-full" />
              </div>
            </div>
            <Bone className="h-5 w-16 rounded-full" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MembersHeaderSkeleton() {
  return (
    <header
      aria-hidden
      className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
    >
      <div className="min-w-0 space-y-3">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2">
          <Bone className="h-3 w-16" />
          <span className="text-xs text-[#DCE4FD]">/</span>
          <Bone className="h-3 w-24" />
        </div>
        {/* Title */}
        <Bone className="h-9 w-56 max-w-full rounded-md" />
        {/* Subtitle */}
        <Bone className="h-3 w-72 max-w-full" />
      </div>

      {/* Invite button */}
      <Bone className="h-10 w-full rounded-md sm:w-36" />
    </header>
  );
}