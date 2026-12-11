import Link from "next/link";
import { type Project } from "../../actions/list-ptojects";
import { actions, formatDate } from "../project-card-utils/project-card.utils";

export default function ProjectCard({ project }: { project: Project }) {
  const base = `/project/${project.id}`;

  return (
    <article className="flex h-full min-h-0 w-full min-w-0 flex-col gap-3.5 rounded-lg border border-[rgba(195,198,214,0.3)] bg-white p-5 shadow-xs sm:min-h-[220px] sm:gap-4 sm:p-6">
      <Link href={`${base}/epics`} className="flex flex-col gap-1.5 sm:gap-2">
        <h2 className="text-[15px] font-bold break-words text-[#001848] sm:text-base">
          {project.name}
        </h2>
        {project.description && (
          <p className="line-clamp-3 text-xs leading-relaxed break-words text-[#434654] sm:text-sm">
            {project.description}
          </p>
        )}
      </Link>

      <ul className="flex items-center justify-between gap-2 pt-0.5 sm:flex-wrap sm:justify-start sm:gap-x-4 sm:gap-y-2 sm:pt-0">
        {actions.map(({ label, href, Icon }) => (
          <li
            key={label}
            className={href === "edit" ? "hidden sm:block" : undefined}
          >
            <Link
              href={`${base}/${href}`}
              className="flex min-h-8 items-center gap-1.5 text-[11px] font-bold text-[#001848] hover:opacity-70 sm:min-h-0 sm:gap-1"
            >
              <Icon className="shrink-0" />
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center justify-between border-t border-[rgba(195,198,214,0.3)] pt-3 sm:pt-4">
        <span className="text-[10px] font-bold tracking-wider text-[#737685] uppercase">
          Created At
        </span>
        <span className="text-xs font-medium text-[#434654] sm:text-sm">
          {formatDate(project.created_at)}
        </span>
      </div>
    </article>
  );
}