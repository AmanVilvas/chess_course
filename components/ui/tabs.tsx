import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface TabOption {
  id: string;
  label: string;
}

interface TabsProps {
  options: TabOption[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
  theme?: "luxe" | "gm";
}

export function Tabs({ options, activeId, onChange, className, theme = "gm" }: TabsProps) {
  return (
    <div
      className={cn(
        "flex border-b overflow-x-auto no-scrollbar",
        theme === "luxe" ? "border-luxe-border/20 mb-12" : "border-gm-border/20 mb-8",
        className
      )}
    >
      {options.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative px-8 py-4 text-xs font-semibold tracking-wider font-geist uppercase transition-colors whitespace-nowrap focus:outline-none",
              isActive
                ? theme === "luxe"
                  ? "text-luxe-accent"
                  : "text-gm-primary"
                : "text-slate-400 hover:text-slate-200"
            )}
          >
            {tab.label}
            {isActive && (
              <motion.div
                layoutId={`active-tab-line-${theme}`}
                className={cn(
                  "absolute bottom-0 left-0 right-0 h-[2px] z-10",
                  theme === "luxe" ? "bg-luxe-accent" : "bg-gm-primary"
                )}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
