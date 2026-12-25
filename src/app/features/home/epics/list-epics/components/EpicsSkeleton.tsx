const bar = "rounded-sm bg-[#E8EDFF]";

function CardSkeleton() {
  return (
    <div className="rounded-sm bg-[#FAFAFA] p-[11px] shadow-[0_10px_20px_rgba(4,27,60,0.05)]">
      <div className="flex items-start justify-between">
        <div className="h-3.5 w-14 rounded-sm bg-[#F0F3FF]" />
        <div className="size-[23px] rounded-lg bg-[#E8EDFF]" />
      </div>
      <div className={`${bar} mt-3 h-[17px] w-full`} />
      <div className="mt-6 flex items-center gap-2">
        <div className="size-[23px] rounded-lg bg-[#E8EDFF]" />
        <div className={`${bar} h-3 w-[92px]`} />
      </div>
      <div className={`${bar} mt-4 h-1 w-full`} />
      <div className="mt-1.5 flex justify-between">
        <div className={`${bar} h-2 w-[34px]`} />
        <div className={`${bar} h-2 w-[34px]`} />
      </div>
    </div>
  );
}

export default function EpicsSkeleton() {
  return (
    <div role="status" className="animate-pulse p-4 motion-reduce:animate-none md:p-6">
      <span className="sr-only">Loading epics</span>

      <div aria-hidden="true">
        <div className="flex items-center gap-2">
          <div className="h-3 w-[46px] rounded-sm bg-[#F0F3FF]" />
          <span className="text-xs text-[#C3CBDD]">›</span>
          <div className={`${bar} h-3 w-[69px]`} />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className={`${bar} h-[29px] w-[184px]`} />
          <div className="flex gap-3">
            <div className={`${bar} h-[29px] w-[92px]`} />
            <div className={`${bar} h-[29px] w-[115px]`} />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-8">
          {Array.from({ length: 6 }, (_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}