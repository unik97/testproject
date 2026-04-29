import * as React from "react";
import { cn } from "@/src/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outlined" | "warning";
  size?: "large" | "small";
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", size = "large", children, ...props }, ref) => {
    
    const baseStyles = "rounded-[var(--radius-xl)] font-sans overflow-hidden transition-all";
    
    const variants = {
      default: "bg-background-default shadow-sm border border-border-default",
      outlined: "bg-transparent border-2 border-border-default",
      warning: "bg-background-warning-tertiary border border-border-warning-tertiary shadow-sm",
    };

    const sizes = {
      large: "p-8",
      small: "p-4",
    };

    return (
      <div
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = "Card";

export { Card };
