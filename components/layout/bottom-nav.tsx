"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { Compass, Route, BookOpen, Brain, Trophy } from "lucide-react";

interface BottomNavProps {
  theme?: "luxe" | "gm";
}

export function BottomNav({ theme = "gm" }: BottomNavProps) {
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Explore", icon: Compass },
    { href: "/explore", label: "Roadmaps", icon: Route },
    { href: "/courses", label: "Openings", icon: BookOpen },
    { href: "/train", label: "Trainer", icon: Brain },
  ];

  return (
    <nav
      className={cn(
        "fixed bottom-0 left-0 w-full z-40 h-16 border-t md:hidden flex justify-around items-center px-4 backdrop-blur-xl shadow-lg transition-all duration-300",
        theme === "luxe"
          ? "bg-luxe-bg/90 border-luxe-border/10 text-luxe-text"
          : "bg-gm-bg/90 border-gm-border/30 text-gm-text"
      )}
    >
      {navLinks.map((link) => {
        const Icon = link.icon;
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex flex-col items-center gap-1 py-1 px-3 rounded-lg transition-all",
              isActive
                ? theme === "luxe"
                  ? "text-luxe-accent font-bold"
                  : "text-gm-primary font-bold"
                : "text-slate-500 hover:text-slate-300"
            )}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] uppercase tracking-wider font-geist">{link.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
