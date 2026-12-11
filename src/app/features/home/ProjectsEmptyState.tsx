import Link from "next/link";

export default function ProjectsEmptyState() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center">
      {/* حط الـ illustration من Figma هنا */}
      <h2 className="mb-2 text-xl font-semibold text-[#001848]">No Projects</h2>
      <p className="mb-6 text-sm text-[#434654]">
        You don’t have any projects yet. Start by defining your first
        architectural workspace to begin tracking tasks and epics.
      </p>
      <Link
        href="/project/add"
        className="w-full rounded-sm bg-[#001848] px-5 py-2.5 text-sm font-semibold text-[#FAFAFA] sm:w-auto"
      >
        Create New Project
      </Link>
    </div>
  );
}