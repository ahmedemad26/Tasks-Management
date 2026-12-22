import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-[var(--color-bg)] sm:items-center sm:justify-center sm:py-4">
      {/* Top-Left Logo */}
      <header className="px-6 pt-4 sm:absolute sm:top-4 sm:left-8 sm:p-0">
        <div className="flex items-center gap-2 text-[color:var(--primary-900)]">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M12 22V12M12 12L20.66 7M12 12L3.34 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-base font-bold tracking-tight">TASKLY</span>
        </div>
      </header>

      {children}
    </div>
  );
}