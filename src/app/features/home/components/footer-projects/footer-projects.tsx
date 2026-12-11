import React from "react";

export default function FooterProjects() {
  return (
    <footer className="flex items-start gap-3 bg-(--blue-tint-100) px-6 py-4">
      <svg
        aria-hidden="true"
        className="mt-0.5 size-4 flex-none text-(color:--neutral-600)"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
        <path d="M9 18h6M10 22h4" />
      </svg>
      <p className="text-xs leading-5 text-(color:--neutral-600)">
        <span className="font-bold">Pro Tip:</span> You can invite project
        members and assign epics immediately after the initial creation process.
      </p>
    </footer>
  );
}
