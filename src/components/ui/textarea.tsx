import * as React from "react";
import { cn } from "@/src/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  variant?: "default" | "error";
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, variant = "default", disabled, ...props }, ref) => {
    
    const baseStyles = "flex min-h-[80px] w-full rounded-[var(--radius-200)] font-sans px-[var(--spacing-400)] py-[var(--spacing-300)] text-base transition-colors bg-background-default text-text-default placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-background-secondary";
    
    const variants = {
      default: "border border-border-default focus-visible:ring-border-default focus-visible:border-text-default",
      error: "border border-border-warning-default focus-visible:ring-border-warning-default text-text-warning-on-tertiary",
    };

    return (
      <textarea
        ref={ref}
        disabled={disabled}
        className={cn(baseStyles, variants[variant], className)}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
