type Props = {
  onRetry: () => void;
};

export function MembersError({ onRetry }: Props) {
  return (
    <div
      role="alert"
      className="flex min-h-[60vh] flex-col items-center justify-center bg-[#F9F9FF] px-6 text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
        <CloudOffIcon />
      </div>

      <h2 className="mt-6 text-lg font-bold text-[#0B1B4A]">
        Something went wrong
      </h2>

      <p className="mt-2 max-w-xs text-sm text-slate-600">
        We&apos;re having trouble retrieving your project members right now. Please try again in a moment.
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 rounded-md bg-[#0B1B4A] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#12276b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4DBF] focus-visible:ring-offset-2"
      >
        Retry Connection
      </button>
    </div>
  );
}

function CloudOffIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m2 2 20 20" />
      <path d="M5.78 5.78A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.31-.2" />
      <path d="M21.5 15.5A4.5 4.5 0 0 0 17.5 9h-1.26A7 7 0 0 0 9.5 4.1" />
    </svg>
  );
}