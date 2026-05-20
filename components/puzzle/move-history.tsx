"use client";

import React from "react";
import { cn } from "@/lib/cn";
import { Card } from "@/components/ui/card";
import { Award, ClipboardList } from "lucide-react";

interface MoveHistoryProps {
  title?: string;
  annotations?: string[];
  currentMoveIndex?: number;
  className?: string;
}

export function MoveHistory({
  title = "Move Analysis",
  annotations = [],
  currentMoveIndex = 0,
  className,
}: MoveHistoryProps) {
  return (
    <Card theme="gm" className={cn("p-6 rounded-2xl flex flex-col gap-4 h-full", className)}>
      <h3 className="font-geist font-bold text-sm uppercase tracking-wider text-slate-400 flex items-center gap-2">
        <ClipboardList className="w-4 h-4 text-gm-primary" /> {title}
      </h3>

      <div className="flex-1 overflow-y-auto max-h-[320px] pr-2 no-scrollbar">
        {annotations.length === 0 ? (
          <p className="text-xs text-slate-500 font-inter leading-relaxed">
            Interact with the chessboard to execute moves. The step-by-step game annotations will appear here once you solve key sequences.
          </p>
        ) : (
          <div className="space-y-4">
            {annotations.map((annotation, index) => {
              const isActive = index < currentMoveIndex;
              return (
                <div
                  key={index}
                  className={cn(
                    "p-3 rounded-lg border text-xs font-inter transition-all duration-300",
                    isActive
                      ? "bg-gm-primary/10 border-gm-primary/35 text-slate-200"
                      : "bg-slate-900/40 border-slate-800 text-slate-500 opacity-55"
                  )}
                >
                  <div className="flex items-center justify-between mb-1.5 font-bold font-geistmono tracking-wider">
                    <span>Move {index + 1}</span>
                    {isActive && <span className="text-[10px] text-gm-primary uppercase">EXEC</span>}
                  </div>
                  <p className="leading-relaxed">{annotation}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {annotations.length > 0 && currentMoveIndex === annotations.length && (
        <div className="p-3 bg-gm-success/10 border border-gm-success/40 text-gm-success rounded-lg flex items-center gap-2 text-xs font-geist font-bold mt-auto animate-pulse">
          <Award className="w-4 h-4" /> Perfect Accuracy sequence solved!
        </div>
      )}
    </Card>
  );
}
