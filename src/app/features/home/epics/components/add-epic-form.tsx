"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { createEpicSchema, getToday } from "../schema/add-epic";
import type { CreateEpicInput } from "../schema/add-epic";
import { createEpic, getProjectMembers } from "../actions/add-epic";
import type { ProjectMember } from "../actions/add-epic";
import AssigneeSelect from "./AssigneeSelect";

import { COMMON_MESSAGES } from "@/app/features/lib/messages";
import { Button } from "../../../../../../shared/components/Button";

const DESC_MAX = 500;

const FIELD =
  "w-full min-w-0 rounded bg-[#D7E2FF] px-4 text-base text-[#001848] outline-none placeholder:text-[#434654]/40 focus:ring-2 focus:ring-[#0052CC] disabled:opacity-60";
const LABEL = "text-[11px] leading-4 font-bold text-[#434654]";
const ERROR = "mt-2 text-[11px] leading-4 font-bold text-[#BA1A1A]";
const ROW =
  "flex flex-col gap-2 lg:grid lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-6";

export function AddEpicForm({ projectId }: { projectId: string }) {
  const router = useRouter();
  const epicsPath = `/project/${projectId}/epics`;

  const [apiError, setApiError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [members, setMembers] = useState<ProjectMember[]>([]);
  const [membersStatus, setMembersStatus] = useState<
    "loading" | "ready" | "error"
  >("loading");
  const [attempt, setAttempt] = useState(0);

  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CreateEpicInput>({
    resolver: zodResolver(createEpicSchema(getToday())),
    mode: "onTouched",
    defaultValues: { title: "", description: "", assigneeId: "", deadline: "" },
  });

  const description = useWatch({ control, name: "description" });
  const isBusy = isSubmitting || isSuccess;

  useEffect(() => {
    let ignore = false;

    getProjectMembers(projectId)
      .then((result) => {
        if (ignore) return;
        if (result.success) {
          setMembers(result.members);
          setMembersStatus("ready");
        } else {
          setMembersStatus("error");
        }
      })
      .catch(() => {
        if (!ignore) setMembersStatus("error");
      });

    return () => {
      ignore = true;
    };
  }, [projectId, attempt]);

  const retryMembers = () => {
    setMembersStatus("loading");
    setAttempt((value) => value + 1);
  };

  const onSubmit = async (values: CreateEpicInput) => {
    setApiError(null);

    if (!navigator.onLine) {
      setApiError(COMMON_MESSAGES.offline);
      return;
    }

    try {
      const result = await createEpic(projectId, values, getToday());

      if (!result.success) {
        if (result.unauthorized) {
          router.replace("/login?session=refresh-failed");
          return;
        }
        Object.entries(result.fieldErrors ?? {}).forEach(([name, message]) => {
          setError(name as keyof CreateEpicInput, { message });
        });
        setApiError(result.message);
        return;
      }

      setIsSuccess(true);
      reset();
      setTimeout(() => {
        setIsSuccess(false);
        router.push(epicsPath);
      }, 1000);
    } catch {
      setApiError(
        navigator.onLine ? COMMON_MESSAGES.generic : COMMON_MESSAGES.offline,
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Add epic form"
      className="flex w-full flex-col gap-5 rounded-lg border border-[#C3C6D6]/10 bg-[#FAFAFA] px-4 py-5 shadow-[0_24px_48px_-12px_rgba(4,27,60,0.06)] sm:px-8 sm:pt-10 sm:pb-12"
    >
      {apiError && (
        <div
          role="alert"
          className="rounded-md border border-(color:--color-error) bg-(--color-error-bg) px-4 py-3 text-sm text-(color:--color-error-dark)"
        >
          {apiError}
        </div>
      )}
      {isSuccess && (
        <div
          role="status"
          className="rounded-md border border-green-600 bg-green-50 px-4 py-3 text-sm text-green-800"
        >
          Epic created successfully.
        </div>
      )}

      <div className={ROW}>
        <label
          htmlFor="title"
          className={`${LABEL} tracking-[1.1px] uppercase lg:pt-2`}
        >
          Title <span className="text-(color:--color-error)">*</span>
        </label>
        <div className="min-w-0">
          <input
            id="title"
            type="text"
            autoComplete="off"
            placeholder="e.g. Structural Foundation Phase"
            aria-invalid={!!errors.title}
            className={`${FIELD} h-12`}
            {...register("title")}
          />
          {errors.title && (
            <p role="alert" className={ERROR}>
              {errors.title.message}
            </p>
          )}
        </div>
      </div>

      <div className={ROW}>
        <label htmlFor="description" className={`${LABEL} lg:pt-2`}>
          Description{" "}
          <span className="block text-[10px] leading-[15px] font-normal text-[#434654]/50">
            Optional
          </span>
        </label>
        <div className="min-w-0">
          <textarea
            id="description"
            rows={4}
            maxLength={DESC_MAX}
            placeholder="Describe the scope and objectives of this epic..."
            className={`${FIELD} block h-24 resize-none py-3`}
            {...register("description")}
          />
          <p className="mt-1 text-right text-[10px] leading-[15px] text-[#434654]/60">
            {description?.length ?? 0} / {DESC_MAX} characters
          </p>
          {errors.description && (
            <p role="alert" className={ERROR}>
              {errors.description.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-2">
          <label htmlFor="assigneeId" className={LABEL}>
            Assignee
          </label>
          <Controller
            control={control}
            name="assigneeId"
            render={({ field }) => (
              <AssigneeSelect
                id="assigneeId"
                ref={field.ref}
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                members={members}
                placeholder={
                  membersStatus === "loading"
                    ? "Loading members..."
                    : membersStatus === "ready" && members.length === 0
                      ? "No members found"
                      : "Select a member..."
                }
              />
            )}
          />
          {membersStatus === "error" && (
            <p role="alert" className={ERROR}>
              Failed to load members.{" "}
              <button
                type="button"
                onClick={retryMembers}
                className="underline"
              >
                Retry
              </button>
            </p>
          )}
          {errors.assigneeId && (
            <p role="alert" className={ERROR}>
              {errors.assigneeId.message}
            </p>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          <label htmlFor="deadline" className={LABEL}>
            Deadline
          </label>
          <input
            id="deadline"
            type="date"
            min={getToday()}
            suppressHydrationWarning
            className={`${FIELD} h-12`}
            {...register("deadline")}
          />
          {errors.deadline && (
            <p role="alert" className={ERROR}>
              {errors.deadline.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col-reverse gap-2 border-t border-[#C3C6D6]/10 pt-4 sm:flex-row sm:items-center sm:justify-end">
        <button
          type="button"
          onClick={() => router.push(epicsPath)}
          disabled={isBusy}
          className="h-11 w-full cursor-pointer rounded px-8 text-sm font-semibold text-[#4F5F7B] hover:bg-[#D7E2FF]/50 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          Cancel
        </button>
        <Button
          type="submit"
          isLoading={isSubmitting}
          disabled={isBusy}
          loadingText="Creating..."
          className="h-11 w-full! rounded bg-linear-135 from-[#003D9B] to-[#0052CC] px-10 text-sm font-semibold text-[#FAFAFA] shadow-lg shadow-[#003D9B]/20 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto!"
        >
          Create Epic
        </Button>
      </div>
    </form>
  );
}