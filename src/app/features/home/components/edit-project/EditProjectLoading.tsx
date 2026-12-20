export default function EditProjectLoading() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading project details"
      className="mx-auto flex w-full max-w-2xl animate-pulse flex-col gap-6 rounded-lg bg-(--off-white) px-5 py-8 sm:px-8 sm:shadow-xs sm:ring-1 sm:ring-(color:--neutral-200-20)"
    >
      <div className="h-7 w-48 rounded bg-neutral-200" />
      <div className="flex flex-col gap-2">
        <div className="h-4 w-28 rounded bg-neutral-200" />
        <div className="h-11 w-full rounded bg-neutral-200" />
      </div>
      <div className="flex flex-col gap-2">
        <div className="h-4 w-24 rounded bg-neutral-200" />
        <div className="h-32 w-full rounded bg-neutral-200" />
      </div>
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
        <div className="h-11 w-full rounded bg-neutral-200 sm:w-24" />
        <div className="h-11 w-full rounded bg-neutral-200 sm:w-36" />
      </div>
    </section>
  );
}