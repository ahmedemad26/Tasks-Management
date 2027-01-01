"use client";

import { useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { type Epic } from "../list-epics/epics";
import EpicDetailsModal from "./EpicDetailsModal";
import { initials } from "../list-epics/types/epic-format";

const dateParts = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC", 
});

function formatDate(value: string | null) {
  if (!value) return "No deadline";
  const parts = dateParts.formatToParts(new Date(value));
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value;
  return `${get("day")} ${get("month")} ${get("year")}`;
}

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "size-3 shrink-0",
} as const;

export default function EpicCard({
  epic,
  projectId: projectIdProp,
}: {
  epic: Epic;
  projectId?: string;
}) {
  const pathname = usePathname();
  const projectId = projectIdProp ?? pathname.split("/")[2];
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(
    () => searchParams.get("epic") === epic.id,
  );

  const close = () => {
    setIsOpen(false);
    const url = new URL(window.location.href);
    url.searchParams.delete("epic");
    window.history.replaceState(null, "", url);
  };
  const assignee = epic.assignee?.name;

  return (
    <>
      <article className="relative min-w-0 rounded-md border-l-[3px] border-[#041B3C] bg-[#FAFAFA] p-4 shadow-[0_4px_14px_rgba(4,27,60,0.04)]">
        <span className="inline-block rounded-sm bg-[#D8E2FF] px-2 py-0.5 text-[10px] font-bold text-[#041B3C]">
          {epic.epic_id}
        </span>

        <h2 className="mt-3 break-words text-[15px] font-bold text-[#041B3C]">
          {/* The ::after layer makes the whole card clickable. */}
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setIsOpen(true)}
            className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-md focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-[#0052CC]"
          >
            {epic.title}
          </button>
        </h2>

        <div className="mt-3 flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex size-[30px] shrink-0 items-center justify-center rounded-lg bg-[#041848] text-[11px] font-bold text-white"
          >
            {initials(assignee)}
          </span>
          <div className="min-w-0">
            <p className="text-[10px] text-[#434654]">Assignee</p>
            <p className="truncate text-[11px] font-bold text-[#041B3C]">
              {assignee ?? "Unassigned"}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8EDFF] pt-3 text-[10px] text-[#6B6E7B]">
          <p className="flex min-w-0 items-center gap-1.5">
            <svg {...iconProps}>
              <circle cx="9" cy="8" r="4" />
              <path d="M2 20c0-4 3-6 7-6 1.5 0 3 .3 4 1M15 18l2 2 4-4" />
            </svg>
            <span className="truncate">
              Created by:{" "}
              <span className="text-[#041B3C]">{epic.created_by.name}</span>
            </span>
          </p>
          <p className="flex items-center gap-1.5">
            <svg {...iconProps}>
              <path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" />
            </svg>
            {formatDate(epic.deadline)}
          </p>
        </div>
      </article>

      {isOpen && (
        <EpicDetailsModal
          projectId={projectId}
          epicId={epic.id}
          onClose={close}
        />
      )}
    </>
  );
}