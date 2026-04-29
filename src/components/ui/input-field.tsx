import * as React from "react";
import { cn } from "@/src/lib/utils";

export interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: "default" | "error";
  inputSize?: "medium" | "small"; // size is a native prop in HTMLInputElement
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
}

const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  ({ className, variant = "default", inputSize = "medium", iconStart, iconEnd, disabled, ...props }, ref) => {
    
    const baseStyles = "flex w-full rounded-[var(--radius-200)] font-sans transition-colors bg-background-default text-text-default file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-background-secondary";
    
    const variants = {
      default: "border border-border-default focus-visible:ring-border-default focus-visible:border-text-default",
      error: "border border-border-warning-default focus-visible:ring-border-warning-default text-text-warning-on-tertiary",
    };

    const sizes = {
      medium: "h-10 px-[var(--spacing-400)] py-[var(--spacing-200)] text-base",
      small: "h-8 px-[var(--spacing-300)] py-[var(--spacing-200)] text-sm",
    };

    return (
      <div className="relative w-full">
        {iconStart && (
          <div className="absolute left-[var(--spacing-300)] top-1/2 -translate-y-1/2 flex items-center justify-center size-4 text-gray-500">
            {iconStart}
          </div>
        )}
        <input
          ref={ref}
          disabled={disabled}
          className={cn(
            baseStyles,
            variants[variant],
            sizes[inputSize],
            iconStart && "pl-10",
            iconEnd && "pr-10",
            className
          )}
          {...props}
        />
        {iconEnd && (
          <div className="absolute right-[var(--spacing-300)] top-1/2 -translate-y-1/2 flex items-center justify-center size-4 text-gray-500">
            {iconEnd}
          </div>
        )}
      </div>
    );
  }
);
InputField.displayName = "InputField";

export { InputField };
