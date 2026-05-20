import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 active:scale-95",
  {
    variants: {
      variant: {
        // Luxe Theme variants
        luxePrimary: "bg-luxe-primary text-white rounded-full font-syne hover:translate-y-[-2px] hover:shadow-lg hover:shadow-luxe-accent/20 hover:bg-luxe-primary/95",
        luxeSecondary: "border border-luxe-primary text-luxe-primary bg-transparent rounded-full font-syne hover:bg-luxe-containerHigh",
        luxeGhost: "text-luxe-primary hover:text-luxe-accent bg-transparent font-syne font-bold flex items-center gap-1",
        
        // Grandmaster Theme variants
        gmPrimary: "bg-gm-primary text-gm-surfaceLowest rounded-lg font-geist font-bold hover:opacity-90 shadow-md",
        gmSecondary: "bg-gm-secondary text-gm-surfaceLowest rounded-lg font-geist font-bold hover:opacity-90 shadow-md achievement-glow",
        gmAccent: "bg-gm-success text-white rounded-lg font-geist font-bold hover:opacity-90",
        gmOutline: "border border-gm-border text-gm-text bg-transparent rounded-lg font-geist hover:bg-gm-surfaceHigh/50 hover:border-gm-primary/45",
        gmGhost: "text-gm-text hover:bg-gm-surfaceHigh/40 rounded-lg font-geist",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-8 px-4 text-xs",
        lg: "h-12 px-8 py-3 text-base",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "gmOutline",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
