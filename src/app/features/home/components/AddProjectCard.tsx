import Link from "next/link";

export default function AddProjectCard() {
  return (
    <Link
      href="/project/add"
      className="group hidden h-full min-h-[220px] w-full flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-[rgba(195,198,214,0.6)] p-6 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-[#001848] sm:flex"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF1FF] text-[#001848]">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      </span>

      <span className="text-[11px] font-bold tracking-wide text-[#001848] uppercase">
        Add Project
      </span>
    </Link>
  );
}