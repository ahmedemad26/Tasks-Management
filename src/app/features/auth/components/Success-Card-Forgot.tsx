"use client";

interface ResetLinkSentCardProps {
  secondsLeft: number;
  resendsLeft: number;
  isResending: boolean;
  onResend: () => void;
}

function formatTime(total: number) {
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
}

export function ResetLinkSentCard({
  secondsLeft,
  resendsLeft,
  isResending,
  onResend,
}: ResetLinkSentCardProps) {
  return (
    <div
      role="status"
      className="flex flex-col gap-4 rounded-[8px] bg-[#D9FBE6] p-4"
    >
      <div className="flex items-start gap-3">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle cx="12" cy="12" r="12" fill="#0B5D3B" />
          <path
            d="M7 12.5L10.5 16L17 9"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="text-sm leading-5 font-medium text-[#0B3B2A]">
          If an account exists with this email, we&apos;ve sent a password
          reset link.
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[rgba(11,93,59,0.15)] pt-4 text-xs leading-4">
        <span className="font-medium text-[#5E8A74]">
          Don&apos;t Receive An Email?
        </span>
        <button
          type="button"
          onClick={onResend}
          disabled={isResending || secondsLeft > 0 || resendsLeft <= 0}
          className="font-bold text-[#0B3B2A] enabled:cursor-pointer enabled:hover:underline disabled:opacity-70"
        >
          {resendsLeft <= 0
            ? "No resends left"
            : isResending
              ? "Sending..."
              : secondsLeft > 0
                ? `Resend in ${formatTime(secondsLeft)}`
                : `Resend (${resendsLeft} left)`}
        </button>
      </div>
    </div>
  );
}