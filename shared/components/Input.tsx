import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  labelClassName?: string;
  optionalText?: string;
  hint?: string;
  error?: string;
  rightElement?: ReactNode;
  containerClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      id,
      label,
      labelClassName,
      optionalText,
      hint,
      error,
      required,
      rightElement,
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
            {optionalText && (
              <span className="font-normal text-[color:var(--neutral-500)]">
                {optionalText}
              </span>
            )}
          </label>
        )}

        <div className="relative">
          <input
            ref={ref}
            id={id}
            required={required}
            aria-invalid={!!error}
            className={cn(
              "h-13 w-full rounded-lg bg-[var(--blue-tint-300)] px-4 py-3",
              "font-sans text-base leading-6 font-normal tracking-normal text-[color:var(--primary-800)]",
              "placeholder:text-base placeholder:leading-6 placeholder:font-normal placeholder:text-[color:var(--neutral-400)]",
              "ring-1 ring-transparent transition outline-none",
              "focus:ring-2 focus:ring-[var(--color-accent)]",
              error &&
                "ring-1 ring-[var(--color-error)] focus:ring-2 focus:ring-[var(--color-error)]",
              rightElement && "pr-11",
              className,
            )}
            {...props}
            aria-describedby={describedBy}
          />

          {rightElement && (
            <div className="absolute top-1/2 right-3 -translate-y-1/2">
              {rightElement}
            </div>
          )}
        </div>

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
    );
  },
);

Input.displayName = "Input";