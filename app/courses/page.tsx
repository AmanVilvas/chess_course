"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { Sidebar } from "@/components/layout/sidebar";
import { BottomNav } from "@/components/layout/bottom-nav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { courses } from "@/lib/mockData";
import { Star, Clock, Layers, Sparkles, ArrowRight, BookOpen, Search, Filter } from "lucide-react";

export default function CoursesPage() {
  const [selectedLevel, setSelectedLevel] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const levels = ["All", "Beginner", "Intermediate", "Advanced"];

  const filteredCourses = courses.filter((course) => {
    const matchesLevel = selectedLevel === "All" || course.level === selectedLevel;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLevel && matchesSearch;
  });

  return (
    <div className="bg-gm-bg text-gm-text min-h-screen pb-20 xl:pb-0 font-inter selection:bg-gm-primary selection:text-slate-900">
      {/* Platform Header */}
      <Navbar theme="gm" />

      {/* Main Grid Workspace */}
      <div className="flex pt-16 max-w-container-max mx-auto relative">
        
        {/* Center Main Pane */}
        <main className="flex-1 px-4 md:px-8 py-8 xl:pr-[310px] w-full max-w-5xl">
          
          {/* Header Title */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gm-secondary font-geist">
              Academy Catalog
            </span>
            <h1 className="font-geist text-3xl md:text-4xl font-extrabold tracking-tight text-white mt-1">
              Curated Chess Courses
            </h1>
            <p className="text-sm text-slate-400 mt-2 max-w-2xl">
              Immerse yourself in structured study programs curated by world-class Grandmasters. Break free from random videos and follow a strategic syllabus.
            </p>
          </motion.div>

          {/* Search and Filters Toolbar */}
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8 bg-slate-900/40 p-4 rounded-xl border border-slate-800/80">
            {/* Search Input */}
            <div className="relative w-full md:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950/60 border border-slate-800 text-xs font-medium text-slate-300 pl-10 pr-4 py-2.5 rounded-lg focus:outline-none focus:border-gm-primary transition-colors placeholder:text-slate-600"
              />
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 overflow-x-auto w-full md:w-auto no-scrollbar py-1">
              {levels.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold font-geist uppercase tracking-wider transition-all shrink-0 ${
                    selectedLevel === level
                      ? "bg-gm-primary text-slate-950 shadow-md shadow-gm-primary/10"
                      : "bg-slate-900/60 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 border border-slate-800/60"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* COURSES CATALOG GRID */}
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card theme="gm" className="group flex flex-col h-full overflow-hidden hover:border-gm-primary/30 transition-all duration-500">
                    
                    {/* Course Card Cover Image */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950 border-b border-slate-800/60">
                      <img
                        alt={course.title}
                        className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                        src={course.image}
                      />
                      <span className="absolute top-4 left-4 bg-slate-950/85 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold font-geist uppercase tracking-widest text-gm-primary border border-gm-primary/20">
                        {course.level}
                      </span>
                    </div>

                    {/* Course Body Contents */}
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex justify-between items-start mb-2 gap-4">
                        <h3 className="font-geist text-xl font-bold tracking-tight text-white group-hover:text-gm-primary transition-colors duration-300">
                          {course.title}
                        </h3>
                        <span className="flex items-center gap-1 text-xs font-bold text-slate-300 shrink-0 bg-slate-900/60 border border-slate-850 px-2.5 py-1 rounded-lg">
                          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {course.rating.toFixed(1)}
                        </span>
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed mb-6 font-inter flex-grow">
                        {course.description}
                      </p>

                      <div className="flex items-center justify-between border-t border-slate-850 pt-5 mt-auto">
                        <div className="flex gap-4 text-[10px] font-bold text-slate-500 font-geist tracking-wider uppercase">
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-gm-secondary" /> {course.durationHours} Hours
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Layers className="w-3.5 h-3.5 text-gm-tertiary" /> {course.lessonsCount} Modules
                          </span>
                        </div>

                        <Link href={`/course/${course.id}/mod1`}>
                          <Button variant="gmSecondary" size="sm" className="h-8 px-4 text-[10px] font-bold uppercase tracking-widest font-geist flex items-center gap-1">
                            Start Study <ArrowRight className="w-3.5 h-3.5" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center flex flex-col items-center justify-center border border-dashed border-slate-800 rounded-2xl bg-slate-900/10">
              <BookOpen className="w-12 h-12 text-slate-700 mb-4" />
              <h3 className="font-geist font-bold text-base text-slate-300">No courses match your query</h3>
              <p className="text-xs text-slate-500 mt-1">Try tweaking your search filters or input keyword.</p>
            </div>
          )}

          {/* Quick FAQ / Info block for extra Linear-level details */}
          <div className="mt-12">
            <Card theme="gm" className="p-6 bg-slate-900/20 border-slate-800/60 flex items-center gap-4">
              <Sparkles className="w-8 h-8 text-gm-primary shrink-0 animate-pulse" />
              <div>
                <h4 className="font-geist text-xs font-bold text-white uppercase tracking-wider">
                  Grandmaster Curriculum Integration
                </h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Completing lessons unlock matching ELO nodes along the timeline roadmap automatically. Master core concepts and test accuracy triggers live.
                </p>
              </div>
            </Card>
          </div>
        </main>

        {/* User Sidebar */}
        <Sidebar theme="gm" />
      </div>

      {/* Mobile navigation tab layout */}
      <BottomNav theme="gm" />
    </div>
  );
}
