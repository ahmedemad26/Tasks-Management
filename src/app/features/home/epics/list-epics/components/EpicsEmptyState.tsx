import Link from "next/link";
import type { ReactNode } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5"
    >
      {children}
    </svg>
  );
}

const tile = "flex size-[46px] items-center justify-center rounded-md";

export default function EpicsEmptyState({ projectId }: { projectId: string }) {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-10 text-center">
      <div className="grid grid-cols-2 gap-[9px] rounded-3xl bg-[#FAFAFA] p-[30px] shadow-[0_10px_50px_rgba(0,82,204,0.08)]">
        <div className={`${tile} bg-[#C8D8F0] text-[#041B3C]`}>
          {/* rocket */}
          <Icon>
            <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1Z" />
            <path d="m12 15-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2Z" />
            <path d="M9 12H4s.5-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.5 4-2c1.1-1.6 0-5 0-5" />
            <circle cx="15.5" cy="8.5" r="1" />
          </Icon>
        </div>
        <div className={`${tile} bg-[#D8E2FF] text-[#A9B6D3]`}>
          {/* compass */}
          <Icon>
            <circle cx="12" cy="5" r="2" />
            <path d="m11 7-5 14M13 7l5 14M9 14h6" />
          </Icon>
        </div>
        <div className={`${tile} bg-[#D8E2FF] text-[#A9B6D3]`}>
          {/* grid */}
          <Icon>
            <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />
          </Icon>
        </div>
        <div
          className={`${tile} border-2 border-dashed border-[#C3CBDD] bg-[#EEF1F6] text-[#A9B6D3]`}
        >
          <Icon>
            <path d="M12 6v12M6 12h12" />
          </Icon>
        </div>
      </div>

      <h2 className="mt-3 max-w-[260px] text-[22px] font-semibold leading-[26px] text-[#041B3C]">
        No epics in this project yet.
      </h2>
      <p className="mt-2 max-w-[290px] text-[13px] font-medium leading-5 text-[#434654]">
        Break down your large project into manageable epics to track progress
        better and maintain architectural clarity.
      </p>

      <Link
        href={`/project/${projectId}/epics/new`} 
        className="mt-4 inline-flex items-center gap-2 rounded-sm bg-gradient-to-br from-[#003D9B] to-[#0052CC] px-7 py-3 text-[13px] font-semibold text-white shadow-[0_10px_20px_rgba(0,61,155,0.2)] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052CC]"
      >
        <Icon>
          <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
        </Icon>
        Create First Epic
      </Link>
    </section>
  );
}