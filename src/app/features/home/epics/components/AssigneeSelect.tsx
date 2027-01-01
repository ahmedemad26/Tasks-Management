"use client";

import { useState, type Ref } from "react";
import type { ProjectMember } from "../actions/add-epic";

type Props = {
  id: string;
  value: string;
  members: ProjectMember[];
  placeholder: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  ref?: Ref<HTMLButtonElement>;
};

export default function AssigneeSelect({
  id,
  value,
  members,
  placeholder,
  onChange,
  onBlur,
  ref,
}: Props) {
  const [open, setOpen] = useState(false);
  const selected = members.find((member) => String(member.id) === value);
  const options = [
    { id: "", name: "Unassigned" },
    ...members.map((member) => ({ id: String(member.id), name: member.name })),
  ];

  return (
    <div
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
          onBlur();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button
        ref={ref}
        id={id}
        type="button"
        aria-expanded={open}
        aria-describedby={`${id}-value`}
        onClick={(event) => {
          event.currentTarget.focus(); 
          setOpen((current) => !current);
        }}
        className="flex h-12 w-full items-center justify-between gap-2 rounded bg-[#D7E2FF] px-4 text-left text-base text-[#001848] outline-none focus:ring-2 focus:ring-[#0052CC]"
      >
        <span
          id={`${id}-value`}
          className={`truncate ${selected ? "" : "text-[#434654]/60"}`}
        >
          {selected?.name ?? placeholder}
        </span>
        <svg
          aria-hidden="true"
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="m1 1.5 5 5 5-5" />
        </svg>
      </button>

      {open && (
        <ul
          onMouseDown={(event) => event.preventDefault()}
          className="absolute z-20 mt-1 max-h-56 w-full overflow-y-auto rounded-md border border-[#C3C6D6]/40 bg-white p-1 shadow-lg"
        >
          {options.map((option) => (
            <li key={option.id}>
              <button
                type="button"
                aria-pressed={option.id === value}
                onClick={() => {
                  onChange(option.id);
                  setOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded px-3 py-2 text-left text-sm text-[#001848] hover:bg-[#D7E2FF]/60 aria-pressed:bg-[#D7E2FF] aria-pressed:font-bold"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#003D9B] text-xs font-bold text-white">
                  {option.id ? option.name.charAt(0).toUpperCase() : "–"}
                </span>
                <span className="truncate">{option.name}</span>
                {option.id === value && <span className="ml-auto">✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}