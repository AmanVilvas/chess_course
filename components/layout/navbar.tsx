"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { Menu, X, Bell, User, Compass, Route, BookOpen, Brain, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  theme?: "luxe" | "gm";
}

export function Navbar({ theme = "gm" }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Explore", icon: Compass },
    { href: "/explore", label: "Roadmaps", icon: Route },
    { href: "/courses", label: "Openings", icon: BookOpen },
    { href: "/train", label: "Tactics", icon: Brain },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 h-16 border-b transition-all duration-300 shadow-sm backdrop-blur-xl",
        theme === "luxe"
          ? "bg-luxe-bg/85 border-luxe-border/20 text-luxe-text"
          : "bg-gm-bg/85 border-gm-border/30 text-gm-text"
      )}
    >
      <div className="flex justify-between items-center px-4 md:px-margin-desktop h-full max-w-container-max mx-auto">
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className={cn(
              "font-bold tracking-tighter text-xl",
              theme === "luxe"
                ? "font-syne text-luxe-primary uppercase"
                : "font-geist text-gm-primary"
            )}
          >
            Rathish Chess
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex gap-6 items-center">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-xs font-bold uppercase tracking-widest font-geist transition-all pb-1",
                    isActive
                      ? theme === "luxe"
                        ? "text-luxe-primary border-b-2 border-luxe-primary"
                        : "text-gm-primary border-b-2 border-gm-primary"
                      : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <Button
            variant={theme === "luxe" ? "luxeGhost" : "gmGhost"}
            size="icon"
            className="rounded-full text-slate-400 hover:text-slate-100"
          >
            <Bell className="w-5 h-5" />
          </Button>

          {/* Avatar Profile */}
          <Link href="/explore">
            <img
              alt="User Grandmaster Profile"
              className={cn(
                "w-8 h-8 rounded-full border cursor-pointer hover:scale-105 transition-transform object-cover",
                theme === "luxe" ? "border-luxe-border" : "border-gm-border"
              )}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzGEIJutxQ-O7doW0ErNNKXmM-pEzu10VxvqBk_xLfrNkWBE5ZbFWxQgB8ywuneHebNXfBupcc7aWR3oIymM2RSgKHzJOFzJhzO-Cg-b-7fmgrINv_Sx4xgmo-VIzpUK4Oxfe1aFxKvuJEmfeaDbHpKwXUIz2X_sSaZWU-dOSXRQEY6Zu3bXA9Y0nr1YWj0RSyKhajDq4C9z-Fqt6RYVvBdJHHnsZVprCY0O7GQxV46Fe-oOKC7flvPBs1IlRcdiDkRyxlZqm76b4"
            />
          </Link>

          {/* Mobile hamburger menu toggle */}
          <Button
            variant={theme === "luxe" ? "luxeGhost" : "gmGhost"}
            size="icon"
            className="md:hidden text-slate-400 hover:text-slate-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className={cn(
            "fixed top-16 left-0 w-full h-[calc(100vh-64px)] z-40 p-6 flex flex-col gap-6 md:hidden animate-fade-in backdrop-blur-2xl",
            theme === "luxe" ? "bg-luxe-bg/95 text-luxe-text" : "bg-gm-bg/95 text-gm-text"
          )}
        >
          <nav className="flex flex-col gap-4 mt-6">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-xl text-base font-bold font-geist uppercase tracking-widest transition-all",
                    isActive
                      ? theme === "luxe"
                        ? "bg-luxe-containerHigh text-luxe-primary"
                        : "bg-gm-surfaceHigh text-gm-primary"
                      : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto border-t border-slate-800 pt-6">
            <Button
              variant={theme === "luxe" ? "luxePrimary" : "gmSecondary"}
              className="w-full py-4 text-base rounded-xl"
              onClick={() => setMobileMenuOpen(false)}
            >
              Start Training
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
