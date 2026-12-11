"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { projectSchema } from "../schema/add-project";
import type { ProjectFormValues } from "../schema/add-project";

import { Button } from "../../../../../shared/components/Button";
import { Input } from "../../../../../shared/components/Input";
import { Textarea } from "../../../../../shared/components/Textarea";
import { createProjectAction } from "../actions/add-project";
import { COMMON_MESSAGES, PROJECT_MESSAGES } from "../../lib/messages";
import FooterProjects from "./footer-projects/footer-projects";
import HeaderAddProject from "./header-projects/header-add-project";

const DESC_MAX = 500;

export function AddProjectForm() {
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    mode: "onTouched",
    defaultValues: { title: "", description: "" },
  });

  const descLength = watch("description")?.length ?? 0;

  const onSubmit = async (values: ProjectFormValues) => {
    setApiError(null);
    setSuccessMessage(null);

    if (!navigator.onLine) {
      setApiError(COMMON_MESSAGES.offline);
      return;
    }

    try {
      const result = await createProjectAction(values);

      if (result.error) {
        if (result.error.unauthorized) {
          router.replace("/login");
          return;
        }
        setApiError(result.error.message);
        return;
      }

      reset();
      setSuccessMessage(PROJECT_MESSAGES.createSuccess);
    } catch {
      setApiError(
        navigator.onLine ? COMMON_MESSAGES.generic : COMMON_MESSAGES.offline,
      );
    }
  };

  return (
    <section
      aria-labelledby="add-project-title"
      className="mx-auto flex w-full max-w-2xl flex-col overflow-hidden bg-(--off-white) sm:rounded-lg sm:shadow-xs sm:ring-1 sm:ring-(color:--neutral-200-20)"
    >
      <HeaderAddProject />

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-label="Add project form"
        className="flex w-full flex-col gap-5 px-5 pt-4 pb-6 sm:gap-8 sm:px-8 sm:pt-8 sm:pb-6"
      >
        {apiError && (
          <div
            role="alert"
            className="rounded-md border border-(color:--color-error) bg-(--color-error-bg) px-4 py-3 text-sm text-(color:--color-error-dark)"
          >
            {apiError}
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="rounded-md border border-(color:--color-success) bg-(--color-success-bg) px-4 py-3 text-sm text-(color:--color-success-dark)"
          >
            {successMessage}
          </div>
        )}

        {/* Project Name Field */}
        <Input
          id="title"
          label="Project Title"
          type="text"
          required
          autoComplete="off"
          error={errors.title?.message}
          labelClassName="text-label font-bold tracking-wider uppercase text-(color:--neutral-600)"
          {...register("title")}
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
            onClick={() => router.back()}
            disabled={isSubmitting}
            className="w-full cursor-pointer rounded-lg px-6 py-3 text-sm font-semibold text-(color:--primary-800) hover:bg-(--blue-tint-100) disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:rounded-sm sm:text-(color:--neutral-600)"
          >
            Back
          </button>

          <Button
            type="submit"
            isLoading={isSubmitting}
            disabled={isSubmitting}
            loadingText="Creating..."
            className="w-full! rounded-lg bg-linear-135 from-(--primary-700) to-(--primary-600) px-8 py-3.5 text-sm font-semibold text-(color:--off-white) shadow-lg shadow-(color:--primary-700-20) disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto! sm:rounded-sm sm:py-3"
          >
            Create Project
          </Button>
        </div>
      </form>

      {/* Footer Context */}
     
     <FooterProjects />
    </section>
  );
}