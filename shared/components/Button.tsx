import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  loadingText?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      disabled,
      isLoading = false,
      loadingText,
      type = "button",
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        className={cn(
          "inline-flex h-[48px] w-full cursor-pointer items-center justify-center rounded-[8px] px-4",
          "bg-[linear-gradient(95.71deg,var(--primary-700)_0%,var(--primary-600)_100%)]",
          "shadow-[0px_1px_2px_0px_var(--black-05)]",
          "font-sans text-[16px] font-bold leading-[24px] tracking-[0px] text-center text-[color:var(--color-on-primary)]",
          "transition-opacity hover:opacity-95 active:opacity-90",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-700-30)] focus-visible:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-60",
          className,
        )}
        {...props}
      >
        {isLoading && loadingText ? loadingText : children}
      </button>
    );
  },
);

Button.displayName = "Button";