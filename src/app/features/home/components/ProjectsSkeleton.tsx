export default function ProjectsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading projects"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="h-40 animate-pulse rounded-lg bg-[#D7E2FF]/60" />
      ))}
    </div>
  );
}