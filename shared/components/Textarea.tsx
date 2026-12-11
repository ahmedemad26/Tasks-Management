import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  labelClassName?: string;
  optionalText?: string;
  hint?: string;
  error?: string;
  currentLength?: number;
  maxChars?: number;
  containerClassName?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      id,
      label,
      labelClassName,
      optionalText,
      hint,
      error,
      required,
      currentLength,
      maxChars,
      className,
      containerClassName,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const errorId = id ? `${id}-error` : undefined;
    const hintId = id ? `${id}-hint` : undefined;

    const describedBy =
      [error ? errorId : hint ? hintId : undefined, ariaDescribedBy]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
      <div className={cn("flex w-full flex-col gap-2", containerClassName)}>
        {(label || optionalText) && (
          <div className="flex items-center justify-between gap-2">
            {label && (
              <label
                htmlFor={id}
                className={cn(
                  "flex items-center gap-1 text-xs leading-4.25 font-semibold text-[color:var(--color-text-secondary)]",
                  labelClassName,
                )}
              >
                <span>{label}</span>
                {required && (
                  <span
                    aria-hidden="true"
                    className="text-[color:var(--color-error)]"
                  >
                    *
                  </span>
                )}
              </label>
            )}

            {optionalText && (
              <span className="hidden text-xs leading-4 font-normal text-[color:var(--neutral-500)] sm:inline">
                {optionalText}
              </span>
            )}
          </div>
        )}

        <textarea
          ref={ref}
          id={id}
          required={required}
          aria-invalid={!!error}
          className={cn(
            "w-full resize-none rounded-lg bg-[var(--blue-tint-300)] px-4 py-3",
            "font-sans text-base leading-6 font-normal tracking-normal text-[color:var(--primary-800)]",
            "placeholder:text-base placeholder:leading-6 placeholder:font-normal placeholder:text-[color:var(--neutral-400)]",
            "ring-1 ring-transparent transition outline-none",
            "focus:ring-2 focus:ring-[var(--color-accent)]",
            error &&
              "ring-1 ring-[var(--color-error)] focus:ring-2 focus:ring-[var(--color-error)]",
            className,
          )}
          {...props}
          aria-describedby={describedBy}
        />

        {(error || hint || (currentLength !== undefined && maxChars !== undefined)) && (
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              {error ? (
                <p
                  id={errorId}
                  role="alert"
                  className="flex items-center gap-1.5 text-xs leading-4.5 font-medium text-[color:var(--color-error)]"
                >
                  <svg
                    aria-hidden="true"
                    className="size-3.5 flex-none"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4M12 16h.01" />
                  </svg>
                  <span>{error}</span>
                </p>
              ) : hint ? (
                <p
                  id={hintId}
                  className="text-xs leading-4 text-[color:var(--neutral-300)]"
                >
                  {hint}
                </p>
              ) : null}
            </div>

            {currentLength !== undefined && maxChars !== undefined && (
              <span className="shrink-0 text-xs leading-4 font-bold text-[color:var(--neutral-600)]">
                {currentLength} / {maxChars}
                <span className="hidden sm:inline"> characters</span>
              </span>
            )}
          </div>
        )}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";