import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface PageTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
}

export function PageTitle({
  children,
  as: Component = "h1",
  className,
  ...props
}: PageTitleProps) {
  return (
    <Component
      className={cn(
        "tracking-title text-4xl leading-10 font-semibold text-(color:--primary-800)",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}