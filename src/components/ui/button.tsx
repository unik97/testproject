import * as React from "react";
import { cn } from "@/src/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "neutral" | "subtle" | "danger";
  size?: "medium" | "small";
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "medium", iconStart, iconEnd, children, disabled, ...props }, ref) => {
    
    const baseStyles = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-200)] font-sans font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-default disabled:pointer-events-none disabled:opacity-50";
    
    const variants = {
      primary: "bg-text-default text-background-default hover:opacity-90 shadow-sm",
      neutral: "bg-background-secondary text-text-default border border-border-default hover:bg-[#e5e5e5]",
      subtle: "bg-transparent text-text-default hover:bg-background-secondary",
      danger: "bg-background-warning-tertiary text-text-warning-on-tertiary border border-border-warning-tertiary hover:bg-background-warning-secondary hover:border-border-warning-default",
    };

    const sizes = {
      medium: "h-10 px-[var(--spacing-400)] py-[var(--spacing-200)] text-base",
      small: "h-8 px-[var(--spacing-300)] py-[var(--spacing-200)] text-sm",
    };

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {iconStart && <span className="shrink-0 size-4 flex items-center justify-center">{iconStart}</span>}
        {children}
        {iconEnd && <span className="shrink-0 size-4 flex items-center justify-center">{iconEnd}</span>}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
