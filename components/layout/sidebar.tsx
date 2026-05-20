"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CircularProgress, ProgressBar } from "@/components/ui/progress";
import { Calendar, Donut, HelpCircle, LogOut, Award, Settings, Flame, Target } from "lucide-react";

interface SidebarProps {
  theme?: "luxe" | "gm";
}

export function Sidebar({ theme = "gm" }: SidebarProps) {
  // Streaks grid placeholder
  const activeDays = [2, 5, 8, 9, 12, 13, 14, 15, 19, 22, 23, 26, 27];

  const quickLinks = [
    { label: "Streak: 12 Days", icon: Flame, highlight: true },
    { label: "Progress: 84%", icon: Donut },
    { label: "Leaderboard #4", icon: Award },
    { label: "Settings", icon: Settings },
  ];

  return (
    <aside
      className={cn(
        "w-[280px] shrink-0 p-4 flex flex-col gap-6 border-l hidden xl:flex h-[calc(100vh-64px)] fixed right-0 top-16 overflow-y-auto backdrop-blur-md shadow-lg no-scrollbar",
        theme === "luxe"
          ? "bg-luxe-containerLow/60 border-luxe-border/10 text-luxe-text"
          : "bg-gm-surfaceLowest/60 border-gm-border/20 text-gm-text"
      )}
    >
      {/* Profile Card */}
      <Card theme={theme} hoverLift={false} className="p-5 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <img
            alt="Grandmaster Avatar"
            className="w-12 h-12 rounded-lg object-cover border border-gm-border"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQuxWXud8BMgsIZfS7f96R-8nSXYajP1AS3h0xp_qNQZYwWXqFSK9bqTFop7HzXpgbR0CCZEiaWuJYtTZ0-fO5oJuV4oGsnG9DQIdi_WTtwJh-l5m4a3qr6DmuGabh7wjhmCWNP9ZmKLEn-udD7XM9fKUxcvi2fmfiUKKzyjLbuBBHNo0qKrfZ8Nq37GMxfzp-pDlyvfRktnW8X3yr-ufcdlY8xSFwNa0zsZljhWJFKWvohz24a3nI1Gf6GCUhXWjHqhikFXsjEh8"
          />
          <div>
            <div className="font-geist font-bold text-slate-100 text-sm">GM Magnus</div>
            <div className="font-geistmono text-xs text-gm-secondary">Rating: 2850</div>
          </div>
        </div>
        <Button variant={theme === "luxe" ? "luxePrimary" : "gmSecondary"} className="w-full py-2 text-xs">
          Train Now
        </Button>
      </Card>

      {/* Consistency Streak Heatmap */}
      <Card theme={theme} hoverLift={false} className="p-5">
        <h4 className="font-geist font-bold text-xs uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gm-primary" /> Training Consistency
        </h4>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 28 }).map((_, index) => {
            const isActive = activeDays.includes(index);
            return (
              <div
                key={index}
                className={cn(
                  "aspect-square rounded-sm transition-all duration-300",
                  isActive
                    ? theme === "luxe"
                      ? "bg-luxe-accent opacity-90 shadow-sm shadow-luxe-accent/50"
                      : "bg-gm-secondary shadow-sm shadow-gm-secondary/40"
                    : "bg-slate-800 opacity-30"
                )}
                title={`Day ${index + 1}`}
              />
            );
          })}
        </div>
      </Card>

      {/* Daily Study Goals */}
      <Card theme={theme} hoverLift={false} className="p-5 flex flex-col gap-4">
        <h4 className="font-geist font-bold text-xs uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <Target className="w-4 h-4 text-gm-tertiary" /> Daily Study Goals
        </h4>
        <div className="space-y-3">
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-200">
              <span>Tactics (15/20)</span>
              <span>75%</span>
            </div>
            <ProgressBar value={75} theme={theme} />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-200">
              <span>Openings (1/2)</span>
              <span>50%</span>
            </div>
            <ProgressBar value={50} theme={theme} />
          </div>
        </div>
      </Card>

      {/* Sidebar Links */}
      <div className="flex flex-col gap-1">
        {quickLinks.map((link) => {
          const Icon = link.icon;
          return (
            <div
              key={link.label}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all hover:translate-x-1",
                link.highlight
                  ? "bg-gm-primary/10 text-gm-primary font-semibold"
                  : "text-slate-400 hover:bg-slate-800/40 hover:text-slate-100"
              )}
            >
              <Icon className="w-4 h-4" />
              <span className="font-geist text-xs font-medium">{link.label}</span>
            </div>
          );
        })}
      </div>

      {/* Footer Navigation within Sidebar */}
      <div className="mt-auto border-t border-slate-800 pt-4 flex flex-col gap-1">
        <div className="flex items-center gap-3 p-3 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer">
          <HelpCircle className="w-4 h-4" />
          <span className="font-geist text-xs">Help Support</span>
        </div>
        <div className="flex items-center gap-3 p-3 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer">
          <LogOut className="w-4 h-4" />
          <span className="font-geist text-xs">Logout</span>
        </div>
      </div>
    </aside>
  );
}
