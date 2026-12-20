"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  editProjectSchema,
  type EditProjectValues,
} from "../../schema/edit-project";
import { COMMON_MESSAGES } from "@/app/features/lib/messages";
import { updateProjectAction } from "../../actions/edit-project";
import { Input } from "../../../../../../shared/components/Input";
import { Textarea } from "../../../../../../shared/components/Textarea";
import { Button } from "../../../../../../shared/components/Button";
import ProjectFormHeader from "../header-projects/header-add-project";
import FooterProjects from "../footer-projects/footer-projects";

const DESC_MAX = 500;
const PROJECTS_ROUTE = "/project";
const REDIRECT_DELAY_MS = 800;

interface EditProjectFormProps {
  projectId: string;
  initialValues: {
    name: string;
    description?: string | null;
  };
}

export function EditProjectForm({
  projectId,
  initialValues,
}: EditProjectFormProps) {
  const router = useRouter();

  const [apiError, setApiError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const defaultValues: EditProjectValues = {
    name: initialValues.name,
    description: initialValues.description ?? "",
  };

  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EditProjectValues>({
    resolver: zodResolver(editProjectSchema),
    mode: "onTouched",
    defaultValues,
  });

  const description = useWatch({ control, name: "description" });
  const descLength = description?.length ?? 0;
  const isBusy = isSubmitting || Boolean(successMessage);

  useEffect(() => {
    if (!successMessage) return;

    const timer = setTimeout(() => {
      router.push(PROJECTS_ROUTE);
      router.refresh();
    }, REDIRECT_DELAY_MS);

    return () => clearTimeout(timer);
  }, [successMessage, router]);

  const handleCancel = () => {
    setSuccessMessage(null);
    reset(defaultValues);
    router.push(PROJECTS_ROUTE);
  };

  const onSubmit = async (values: EditProjectValues) => {
    if (successMessage) return;

    setApiError(null);

    if (!navigator.onLine) {
      setApiError(COMMON_MESSAGES.offline);
      return;
    }

    try {
      const result = await updateProjectAction(projectId, values);

      if (!result.success) {
        if (result.unauthorized) {
          router.replace("/login?session=refresh-failed");
          return;
        }

        if (result.fieldErrors) {
          for (const [field, message] of Object.entries(result.fieldErrors)) {
            if (message) {
              setError(field as keyof EditProjectValues, {
                type: "server",
                message,
              });
            }
          }
        }

        setApiError(result.error);
        return;
      }

      setSuccessMessage(result.message);
    } catch {
      setApiError(
        navigator.onLine ? COMMON_MESSAGES.generic : COMMON_MESSAGES.offline,
      );
    }
  };

  return (
    <section
      aria-labelledby="edit-project-title"
      className="mx-auto flex w-full max-w-2xl flex-col overflow-hidden bg-(--off-white) sm:rounded-lg sm:shadow-xs sm:ring-1 sm:ring-(color:--neutral-200-20)"
    >
      <ProjectFormHeader
        titleId="add-project-title"
        title="Edit Project"
        description="Define the scope and foundational details of your project."
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-label="Edit project form"
        className="flex w-full flex-col gap-5 px-5 pt-4 pb-6 sm:gap-8 sm:px-8 sm:pt-8 sm:pb-6"
      >
        {apiError && (
          <div
            role="alert"
            className="rounded-md border border-(color:--color-error) bg-(--color-error-bg) px-4 py-3 text-sm wrap-break-word text-(color:--color-error-dark)"
          >
            {apiError}
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="rounded-md border border-emerald-500 bg-emerald-50 px-4 py-3 text-sm wrap-break-word text-emerald-800"
          >
            {successMessage}
          </div>
        )}

        {/* Project Name Field */}
        <Input
          id="name"
          label="Project Name"
          type="text"
          required
          autoComplete="off"
          error={errors.name?.message}
          labelClassName="text-label font-bold tracking-wider uppercase text-(color:--neutral-600)"
          {...register("name")}
        />

        {/* Description Field */}
        <Textarea
          id="description"
          label="Description"
          optionalText="Optional"
          rows={5}
          placeholder="Provide a high-level overview of the project's architectural objectives and key milestones..."
          error={errors.description?.message}
          currentLength={descLength}
          maxChars={DESC_MAX}
          labelClassName="text-label font-bold text-(color:--neutral-600)"
          {...register("description")}
        />

        {/* Actions */}
        <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pt-0">
          <button
            type="button"
            onClick={handleCancel}
            disabled={isBusy}
            className="w-full cursor-pointer rounded-lg px-6 py-3 text-sm font-semibold text-(color:--primary-800) hover:bg-(--blue-tint-100) disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:rounded-sm sm:text-(color:--neutral-600)"
          >
            Cancel
          </button>

          <Button
            type="submit"
            isLoading={isSubmitting}
            disabled={isBusy}
            loadingText="Saving..."
            className="w-full! rounded-lg bg-linear-135 from-(--primary-700) to-(--primary-600) px-8 py-3.5 text-sm font-semibold text-(color:--off-white) shadow-lg shadow-(color:--primary-700-20) disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto! sm:rounded-sm sm:py-3"
          >
            Save Changes
          </Button>
        </div>
      </form>

      {/* Footer Context */}
      <FooterProjects />
    </section>
  );
}
