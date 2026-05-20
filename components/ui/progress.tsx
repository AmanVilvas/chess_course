import React from "react";
import { cn } from "@/lib/cn";

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  theme?: "luxe" | "gm";
}

export function ProgressBar({ value, max = 100, className, theme = "gm" }: ProgressBarProps) {
  const percent = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={cn("w-full bg-slate-800 rounded-full h-1.5 overflow-hidden", className)}>
      <div
        className={cn(
          "h-full rounded-full transition-all duration-500 ease-out",
          theme === "luxe" ? "bg-luxe-accent" : "bg-gm-primary"
        )}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

interface CircularProgressProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  theme?: "luxe" | "gm";
  showText?: boolean;
}

export function CircularProgress({
  value,
  size = 48,
  strokeWidth = 4,
  className,
  theme = "gm",
  showText = true,
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)} style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        {/* Track */}
        <circle
          className="text-slate-800"
          strokeWidth={strokeWidth}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Progress */}
        <circle
          className={cn(
            "transition-all duration-700 ease-out",
            theme === "luxe" ? "text-luxe-accent" : "text-gm-primary"
          )}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      {showText && (
        <span className="absolute text-xs font-bold text-slate-100 font-geist">
          {Math.round(value)}%
        </span>
      )}
    </div>
  );
}
