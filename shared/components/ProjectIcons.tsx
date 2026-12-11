type IconProps = { className?: string };

const common = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function EpicsIcon({ className }: IconProps) {
  return (
    <svg {...common} className={className}>
      <rect x="3" y="3" width="6" height="6" rx="1" />
      <rect x="15" y="3" width="6" height="6" rx="1" />
      <rect x="15" y="15" width="6" height="6" rx="1" />
      <rect x="3" y="15" width="6" height="6" rx="1" />
      <path d="M9 6h6M6 9v6M9 18h6M18 9v6" />
    </svg>
  );
}

export function TasksIcon({ className }: IconProps) {
  return (
    <svg {...common} className={className}>
      <path d="m3 6 2 2 4-4" />
      <path d="m3 14 2 2 4-4" />
      <path d="M13 6h8M13 10h8M13 16h8M13 20h8" />
    </svg>
  );
}

export function MembersIcon({ className }: IconProps) {
  return (
    <svg {...common} className={className}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M17 14.5c2.6 0 4.5 1.8 4.5 4.5" />
    </svg>
  );
}

export function EditIcon({ className }: IconProps) {
  return (
    <svg {...common} className={className}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="m10 16 5-5 2 2-5 5h-2z" />
    </svg>
  );
}