"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  type EpicDetailsResult,
  getEpicDetails,
} from "../list-epics/actions/get-epic-details";
import { formatLongDate, initials } from "../list-epics/types/epic-format";

type Props = { projectId: string; epicId: string; onClose: () => void };

const BOX = "rounded-xl border border-[#D7E2FF] p-3";

export default function EpicDetailsModal({
  projectId,
  epicId,
  onClose,
}: Props) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);
  const [attempt, setAttempt] = useState(0);
  const [response, setResponse] = useState<{
    key: string;
    result: EpicDetailsResult;
  } | null>(null);

  const key = `${projectId}:${epicId}:${attempt}`;
  const result = response?.key === key ? response.result : null;
  const epic = result?.success ? result.epic : null;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const overflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  useEffect(() => {
    let ignore = false;

    getEpicDetails(projectId, epicId)
      .catch((): EpicDetailsResult => ({ success: false, reason: "error" }))
      .then((next) => {
        if (ignore) return;
        if (!next.success && next.reason === "unauthorized") {
          router.replace("/login?session=refresh-failed");
          return;
        }
        setResponse({ key, result: next });
      });

    return () => {
      ignore = true;
    };
  }, [projectId, epicId, key, router]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={epic ? epic.title : "Epic details"}
      aria-busy={!result}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (!dialogRef.current?.open) onClose();
      }}
      onMouseDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (pressedBackdrop.current && event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="m-auto h-[min(869px,calc(100dvh-2rem))] max-h-[min(921px,calc(100dvh-2rem))] w-[calc(100%-2rem)] max-w-[672px] flex-col overflow-hidden rounded-lg bg-[#FAFAFA] p-0 text-[#001848] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] backdrop:bg-[#041B3C]/40 open:flex"
    >
      <header className="flex h-13 shrink-0 items-center justify-between gap-3 px-4 pt-5 sm:h-16 sm:px-8 sm:pt-8">
        <p className="flex min-w-0 items-center gap-2 text-xs font-bold text-[#041B3C]/60">
          <svg
            viewBox="0 0 20 14"
            fill="#001848"
            aria-hidden="true"
            className="h-3.5 w-5 shrink-0"
          >
            <path d="M0 2h3v10H0zM5 0h10v14H5zM17 2h3v10h-3z" />
          </svg>
          <span className="truncate">{epic?.epic_id}</span>
        </p>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          {epic && <CopyLinkButton epicId={epicId} />}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-[30px] shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#041B3C]/60 hover:bg-[#D7E2FF]/50 focus-visible:outline-2 focus-visible:outline-[#0052CC]"
          >
            <svg
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
              className="size-3.5"
            >
              <path d="M1 1l12 12M13 1L1 13" />
            </svg>
          </button>
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-4 pb-5 sm:px-8 sm:pb-8">
        {!result && <Loading />}

        {result && !result.success && (
          <div
            role="alert"
            className="flex flex-col items-center gap-4 py-16 text-center"
          >
            <p className="font-semibold">
              {result.reason === "not-found"
                ? "This epic could not be found. It may have been removed."
                : "We couldn't load this epic. Check your connection and try again."}
            </p>
            {result.reason === "error" && (
              <button
                type="button"
                onClick={() => setAttempt((value) => value + 1)}
                className="cursor-pointer rounded-sm bg-linear-135 from-[#003D9B] to-[#0052CC] px-6 py-2.5 text-sm font-bold text-[#FAFAFA]"
              >
                Try again
              </button>
            )}
          </div>
        )}

        {epic && (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4 sm:gap-11">
              <h2
                className={`${BOX} text-xl leading-7 font-bold tracking-[-0.2px] wrap-anywhere`}
              >
                {epic.title}
              </h2>
              <p
                className={`${BOX} min-h-[150px] text-base leading-6 wrap-anywhere whitespace-pre-wrap`}
              >
                {epic.description?.trim() || "No description provided"}
              </p>
            </div>

            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Assignee">
                <Person name={epic.assignee?.name} fallback="Unassigned" />
              </Field>
              <Field label="Deadline">
                <DateValue
                  value={epic.deadline}
                  timeZone="UTC"
                  fallback="No deadline"
                />
              </Field>
              <Field label="Created By">
                <Person name={epic.created_by?.name} fallback="Unknown user" />
              </Field>
              <Field label="Created At">
                <DateValue value={epic.created_at} fallback="Unknown date" />
              </Field>
            </dl>

            <EpicTasks />
          </div>
        )}
      </div>
    </dialog>
  );
}

function CopyLinkButton({ epicId }: { epicId: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set("epic", epicId);
    try {
      await navigator.clipboard.writeText(url.toString());
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="flex h-8 cursor-pointer items-center gap-2 rounded-sm px-3 text-sm leading-5 font-medium text-[#434654] hover:bg-[#D7E2FF]/50 focus-visible:outline-2 focus-visible:outline-[#0052CC]"
    >
      <svg
        viewBox="0 0 16 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
        className="h-2 w-[15px]"
      >
        <path d="M6.5 1H4a3 3 0 0 0 0 6h2.5M9.5 1H12a3 3 0 0 1 0 6H9.5M5 4h6" />
      </svg>
      <span aria-live="polite">
        {status === "copied"
          ? "Copied!"
          : status === "failed"
            ? "Copy failed"
            : "Copy link"}
      </span>
    </button>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <dt className="text-[10px] leading-[15px] font-bold text-[#041B3C]/40">
        {label}
      </dt>
      <dd className="flex min-h-10 min-w-0 items-center gap-2 rounded-lg border border-[#D7E2FF] p-2 text-sm font-medium">
        {children}
      </dd>
    </div>
  );
}

function Person({
  name,
  fallback,
}: {
  name?: string | null;
  fallback: string;
}) {
  return (
    <>
      <span
        aria-hidden="true"
        className="flex size-6 shrink-0 items-center justify-center rounded-xl bg-[#001848] text-[10px] font-bold text-[#F1F3FF]"
      >
        {initials(name)}
      </span>
      <span className="truncate">{name || fallback}</span>
    </>
  );
}

function DateValue({
  value,
  timeZone,
  fallback,
}: {
  value?: string | null;
  timeZone?: string;
  fallback: string;
}) {
  return (
    <>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
        className="size-[15px] shrink-0 text-[#041B3C]/40"
      >
        <path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" />
      </svg>
      <span className="truncate">
        {value ? formatLongDate(value, timeZone) : fallback}
      </span>
    </>
  );
}

function EpicTasks() {
  return (
    <section className="flex flex-col gap-6">
      <h3 className="flex h-8 items-center text-lg leading-7 font-semibold">
        Epic Tasks
      </h3>
      <div className="flex flex-col items-center rounded-lg border-2 border-dashed border-[#C3C6D6]/30 bg-[#F1F3FF] px-4 py-8 text-center sm:p-12">
        <span className="flex size-12 items-center justify-center rounded-xl bg-[#D7E2FF] text-[#041B3C]/30">
          <svg
            viewBox="0 0 18 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
            className="h-4 w-[18px]"
          >
            <path d="M0 2h3M6 2h12M0 8h3M6 8h12M0 14h3M6 14h12" />
          </svg>
        </span>
        <p className="mt-4 text-base leading-6 font-bold">
          No tasks have been added to this epic yet
        </p>
        <button
          type="button"
          className="mt-4 flex h-11 items-center gap-2 rounded-sm bg-linear-135 from-[#003D9B] to-[#0052CC] px-6 text-base font-bold text-[#FAFAFA] shadow-xs"
        >
          <span aria-hidden="true">+</span> Add New Task
        </button>
      </div>
    </section>
  );
}

function Loading() {
  const bar = "rounded-xl bg-[#D7E2FF]/60";
  return (
    <div
      role="status"
      className="flex animate-pulse flex-col gap-8 motion-reduce:animate-none"
    >
      <span className="sr-only">Loading epic details</span>
      <div className="flex flex-col gap-4 sm:gap-11">
        <div className={`${bar} h-[52px]`} />
        <div className={`${bar} h-[150px]`} />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className={`${bar} h-16`} />
        ))}
      </div>
      <div className={`${bar} h-[248px]`} />
    </div>
  );
}
