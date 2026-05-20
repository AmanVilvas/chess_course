import React from "react";
import { cn } from "@/lib/cn";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  theme?: "luxe" | "gm";
  hoverLift?: boolean;
}

export function Card({ children, theme = "gm", hoverLift = true, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl overflow-hidden transition-all duration-300",
        theme === "luxe"
          ? "bg-white border border-luxe-border shadow-sm"
          : "glass-panel shadow-lg",
        hoverLift && (theme === "luxe" ? "hover:scale-[1.02] hover:shadow-md" : "hover:scale-[1.02] hover:border-gm-borderHover hover:shadow-2xl"),
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
