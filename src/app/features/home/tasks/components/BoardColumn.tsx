import { type Column } from "../types/columns";

function PlusIcon({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 7v10M7 12h10" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}

function EmptyIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-[30px]" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4" y="5" width="16" height="16" rx="2" />
      <path d="M4 10h16M8 3v4M16 3v4M9.5 13l5 5M14.5 13l-5 5" />
    </svg>
  );
}

export default function BoardColumn({ column }: { column: Column }) {
  const { title, dot, badge, addButton, headerAdd, emptyLabel = "No Tasks" } = column;

  return (
    <section aria-label={title} className="flex w-[min(288px,80vw)] shrink-0 flex-col gap-4">
      <header className="flex h-[19px] items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span aria-hidden className={`size-2 rounded-full ${dot}`} />
          <h3 className="whitespace-nowrap text-[11px] font-bold leading-4 text-[#64748B]">{title}</h3>
          <span className={`rounded-sm px-1.5 py-0.5 text-[10px] font-bold leading-[15px] ${badge}`}>0</span>
        </div>
        {headerAdd && (
          <button type="button" aria-label={`Add new task to ${title}`} className="text-[#94A3B8]">
            <PlusIcon className="size-3.5" />
          </button>
        )}
      </header>

      {addButton && (
        <button
          type="button"
          className="flex h-[52px] items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[#C3C6D6]/30 text-xs font-bold text-[#434654]/60"
        >
          <PlusIcon className="size-[18px]" />
          Add New Task
        </button>
      )}

      <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-[#C3C6D6]/30 bg-[#F1F3FF]/30 p-8 text-[#94A3B8]">
        <EmptyIcon />
        <p className="text-[11px] font-bold leading-4">{emptyLabel}</p>
      </div>
    </section>
  );
}