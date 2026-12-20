import type { ReactNode } from "react";

interface ProjectFormHeaderProps {
  title: string;
  description: string;
  titleId?: string;
  icon?: ReactNode;
}

const DEFAULT_ICON = (
  <svg className="size-5.5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 5.18 10.59 16.6l-4.24-4.24 1.41-1.41 2.83 2.83 10-10L22 5.18ZM19 13h-2v3h-3v2h3v3h2v-3h3v-2h-3v-3Zm-7 7c-4.41 0-8-3.59-8-8s3.59-8 8-8c1.57 0 3.04.46 4.28 1.25l1.45-1.45C16.1 2.67 14.13 2 12 2 6.48 2 2 6.48 2 12s4.48 10 10 10c1.73 0 3.36-.44 4.78-1.22l-1.5-1.5c-1 .46-2.11.72-3.28.72Z" />
  </svg>
);

export default function ProjectFormHeader({
  title,
  description,
  titleId,
  icon = DEFAULT_ICON,
}: ProjectFormHeaderProps) {
  return (
    <header className="border-b border-(color:--blue-tint-100) px-5 py-6 sm:px-8 sm:pt-8 sm:pb-10">
      <div className="flex items-center gap-4">
        {/* Icon Box */}
        <div
          aria-hidden="true"
          className="flex h-11 w-11.5 flex-none items-center justify-center rounded-sm bg-(--primary-600-10) text-(color:--primary-800)"
        >
          {icon}
        </div>

        <div className="flex flex-col gap-0.5 sm:gap-0">
          <h2
            id={titleId}
            className="text-xl leading-7 font-semibold tracking-tight text-(color:--primary-800) sm:text-2xl sm:leading-8"
          >
            {title}
          </h2>
          <p className="text-sm leading-5 font-normal text-(color:--neutral-600)">
            {description}
          </p>
        </div>
      </div>
    </header>
  );
}