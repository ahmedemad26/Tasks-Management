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
      <div className={cn("w-full space-y-1.5", containerClassName)}>
        {label && (
          <label
            htmlFor={id}
            className={cn(
              "block text-xs font-semibold text-[color:var(--color-text-secondary)]",
              labelClassName,
            )}
          >
            {label}{" "}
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
            aria-invalid={!!error}
            className={cn(
              "h-[48px] w-full rounded-[4px] bg-[var(--blue-tint-300)] px-[16px] py-[14px]",
              "font-sans text-[16px] font-normal leading-[24px] tracking-[0px] text-[color:var(--primary-900)]",
              "placeholder:text-[16px] placeholder:font-normal placeholder:leading-[24px] placeholder:text-[color:var(--neutral-400)]",
              "border border-transparent outline-none transition",
              "focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--primary-700-10)]",
              error &&
                "border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-[var(--error-600-10)]",
              rightElement && "pr-11",
              className,
            )}
            {...props}
            aria-describedby={describedBy}
          />

          {rightElement && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              {rightElement}
            </div>
          )}
        </div>

        {error ? (
          <p
            id={errorId}
            role="alert"
            className="text-xs text-[color:var(--color-error)]"
          >
            {error}
          </p>
        ) : hint ? (
          <p id={hintId} className="text-[11px] text-[color:var(--neutral-300)]">
            {hint}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";