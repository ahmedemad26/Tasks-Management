import Link from "next/link";

export default function ProjectsError() {
  return (
    <div
      role="alert"
      className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center"
    >
      <h2 className="mb-2 text-xl font-semibold text-[#001848]">
        Something went wrong
      </h2>
      <p className="mb-6 text-sm text-[#434654]">
        We couldn’t load your projects. Please try again.
      </p>
      <Link
        href="/project"
        prefetch={false}
        className="w-full rounded-sm bg-[#001848] px-5 py-2.5 text-sm font-semibold text-[#FAFAFA] sm:w-auto"
      >
        Try again
      </Link>
    </div>
  );
}