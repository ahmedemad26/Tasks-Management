export function MembersHeader() {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400"
        >
          <span>Projects</span>
          <span aria-hidden>›</span>
          <span className="truncate">Project Name</span>
          <span aria-hidden>›</span>
          <span className="text-[#0B1B4A]" aria-current="page">
            Members
          </span>
        </nav>

        <h1 className="mt-2 text-3xl font-bold text-[#0B1B4A] sm:text-4xl">
          Project Members
        </h1>
      </div>

      <button
        type="button"
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0A4DBF] px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-900/20 transition hover:bg-[#0941a3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4DBF] focus-visible:ring-offset-2 sm:w-auto"
      >
        <UserPlusIcon />
        Invite Member
      </button>
    </header>
  );
}

function UserPlusIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M19 8v6M22 11h-6" />
    </svg>
  );
}