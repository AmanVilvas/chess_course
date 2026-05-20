"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { BottomNav } from "@/components/layout/bottom-nav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs } from "@/components/ui/tabs";
import { ProgressBar } from "@/components/ui/progress";
import { courses, modules, puzzles } from "@/lib/mockData";
import { 
  ArrowLeft, 
  Play, 
  BookOpen, 
  Brain, 
  HelpCircle, 
  CheckCircle2, 
  Lock,
  ChevronRight,
  ShieldCheck,
  Video,
  FileText,
  Clock,
  ExternalLink
} from "lucide-react";

export default function LessonModulePage() {
  const params = useParams();
  const router = useRouter();
  const courseId = (params?.id as string) || "c3";
  const activeModuleId = (params?.moduleId as string) || "mod1";

  const [activeTab, setActiveTab] = useState<string>("resources");
  const [videoPlaying, setVideoPlaying] = useState(false);

  // Fetch Course and Module data
  const currentCourse = courses.find((c) => c.id === courseId) || courses[2];
  const currentModule = modules.find((m) => m.id === activeModuleId) || modules[0];

  // Simulated chapters under this module
  const chapters = [
    { id: "ch1", name: "Absolute vs Relative Pins", duration: "12 mins", completed: true },
    { id: "ch2", name: "Fianchetto Deflection Tactics", duration: "18 mins", completed: false },
    { id: "ch3", name: "Tension in the Center Geometry", duration: "15 mins", completed: false },
    { id: "ch4", name: "Solver Gauntlet Test", duration: "10 mins", completed: false },
  ];

  const tabOptions = [
    { id: "resources", label: "Study Resources" },
    { id: "puzzles", label: "Solver Puzzles" },
  ];

  return (
    <div className="bg-gm-bg text-gm-text min-h-screen pb-20 lg:pb-0 font-inter selection:bg-gm-primary selection:text-slate-900">
      {/* Platform Header */}
      <Navbar theme="gm" />

      {/* Dynamic Breadcrumbs bar */}
      <div className="pt-20 bg-slate-950/40 border-b border-slate-900 py-3 px-4 md:px-8">
        <div className="max-w-container-max mx-auto flex items-center justify-between">
          <Link href="/explore" className="flex items-center gap-2 text-xs font-bold font-geist text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4 text-gm-primary" /> Back to Roadmap
          </Link>
          <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-widest font-geist">
            <span>Academy</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/courses" className="hover:text-slate-350">{currentCourse.title}</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gm-primary">{currentModule.name}</span>
          </div>
        </div>
      </div>

      {/* Platform Learning Grid */}
      <div className="max-w-container-max mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* Left Side: Chapter Navigation Index */}
        <aside className="w-full lg:w-[280px] shrink-0 flex flex-col gap-6">
          
          {/* Active Course Card */}
          <Card theme="gm" hoverLift={false} className="p-5 bg-slate-900/60 border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gm-primary/10 border border-gm-primary/20 flex items-center justify-center text-gm-primary shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-geist text-xs font-bold text-slate-400 uppercase tracking-wider">Curriculum Program</h4>
                <p className="font-geist text-sm font-extrabold text-white line-clamp-1">{currentCourse.title}</p>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-bold text-slate-400 font-geist">
                <span>Course Progress</span>
                <span>{currentModule.progressPercent}%</span>
              </div>
              <ProgressBar value={currentModule.progressPercent} theme="gm" />
            </div>
          </Card>

          {/* Module Chapters List */}
          <Card theme="gm" hoverLift={false} className="p-5 bg-slate-900/60 border-slate-800">
            <h3 className="font-geist text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
              Syllabus Outline
            </h3>
            <div className="flex flex-col gap-2">
              {modules.map((mod) => {
                const isActive = mod.id === activeModuleId;
                return (
                  <button
                    key={mod.id}
                    onClick={() => router.push(`/course/${courseId}/${mod.id}`)}
                    className={`flex items-center justify-between p-3 rounded-lg text-left transition-all ${
                      isActive
                        ? "bg-gm-primary/10 text-gm-primary border border-gm-primary/20 font-bold"
                        : "text-slate-400 hover:bg-slate-800/40 hover:text-slate-100 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-lg shrink-0">{mod.icon}</span>
                      <span className="font-geist text-xs truncate max-w-[150px]">{mod.name}</span>
                    </div>
                    {mod.progressPercent === 100 && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </Card>
        </aside>

        {/* Right Side: Main Learning Pane */}
        <main className="flex-1 w-full max-w-4xl">
          
          {/* Header Title Banner */}
          <div className="mb-6">
            <h1 className="font-geist text-2xl md:text-3xl font-extrabold tracking-tight text-white">
              {currentModule.name}
            </h1>
            <p className="text-sm text-slate-400 mt-2">
              {currentModule.description}
            </p>
          </div>

          {/* Custom Tabs Primitive */}
          <Tabs options={tabOptions} activeId={activeTab} onChange={setActiveTab} theme="gm" />

          {/* Tab: STUDY RESOURCES */}
          {activeTab === "resources" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              {/* Simulated Premium video player */}
              <div 
                className="relative aspect-video w-full rounded-2xl border border-slate-800 overflow-hidden bg-slate-950 flex flex-col justify-center items-center group cursor-pointer"
                onClick={() => setVideoPlaying(!videoPlaying)}
              >
                {videoPlaying ? (
                  <div className="absolute inset-0 bg-slate-900 flex flex-col justify-center items-center p-8 text-center select-none animate-fade-in">
                    <Video className="w-12 h-12 text-gm-primary animate-pulse mb-4" />
                    <h4 className="font-geist text-lg font-bold text-white">Cinematic Video Playing...</h4>
                    <p className="text-xs text-slate-400 mt-1 max-w-sm">
                      Master GM Julian Vane converts essential pawn coordination lines. Click anywhere to pause playback.
                    </p>
                    <div className="absolute bottom-4 left-4 right-4 flex items-center gap-4 text-slate-400 text-[10px] font-bold font-geist tracking-wide">
                      <span>04:12 / 12:40</span>
                      <div className="flex-grow bg-slate-850 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-gm-primary h-full w-[35%]" />
                      </div>
                      <span className="text-gm-primary">High Definition</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="absolute inset-0 grayscale opacity-40 group-hover:opacity-60 transition-opacity pointer-events-none">
                      <img
                        alt="Chess geometry tutorial cover"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4j0hIGnzXITkjokwAZo5L2W0ntTSF401mBNFEj1oWEuYxjN1xNLjbYuUpknwTeOF-pqh_YDubRiUW5XgE4mGkAG2wpNvb7pFrnCLIYUbFhahk1t7qBkgxIKWtTzqHVC4FldCJ5CgBEOAf9qP2TXk6LDKgRDW6QeLDeblbFkJUE6fG7WHyDGNpsE9vn-ibtz6QYo9oeLv4iWx9B-Or_Qp0O1YoFn40x129AkafCK3sdL0Sy4KOjrzYH0ukVRH83klN4FzI6pOJdoY"
                      />
                    </div>
                    
                    {/* Glowing Translucent play trigger circle button */}
                    <div className="w-16 h-16 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:border-gm-primary transition-all duration-300 relative z-10 shadow-2xl">
                      <Play className="w-6 h-6 text-white fill-white translate-x-0.5 group-hover:text-gm-primary group-hover:fill-gm-primary transition-colors" />
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 z-10 flex justify-between items-end">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gm-primary bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-slate-800">
                          VIDEO ESSAY
                        </span>
                        <h4 className="font-geist text-base font-extrabold text-white mt-2 drop-shadow-md">
                          Positional Pins: The Structural Breakdown
                        </h4>
                      </div>
                      <span className="text-[10px] font-bold text-slate-350 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-slate-800 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> 12 mins
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* High Quality Editorial Reading Section */}
              <article className="prose prose-invert max-w-none space-y-6">
                <div className="border-b border-slate-800 pb-4">
                  <h3 className="font-geist text-lg font-bold text-white flex items-center gap-2">
                    <FileText className="w-5 h-5 text-gm-secondary" /> Editorial Study Notes
                  </h3>
                </div>

                <div className="space-y-4 text-slate-300 text-sm leading-relaxed font-inter">
                  <h4 className="font-geist text-base font-bold text-white mt-6">Absolute vs. Relative Pins</h4>
                  <p>
                    A pin occurs when an attacking piece threatens an aligned defending piece which cannot move without exposing a more valuable piece behind it. In chess calculations, we distinguish between two critical types of pins:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 mt-2">
                    <li>
                      <strong className="text-white">The Absolute Pin:</strong> The piece masked behind the defender is the <span className="text-gm-primary font-semibold">King</span>. Moving the defending pinned piece is illegal under FIDE rules.
                    </li>
                    <li>
                      <strong className="text-white">The Relative Pin:</strong> The piece masked is valuable (e.g. Queen or Rook) but moving the defender remains legal. In relative setups, calculations must balance material trade-offs.
                    </li>
                  </ul>

                  <h4 className="font-geist text-base font-bold text-white mt-6">Positional Pressure Tactics</h4>
                  <p>
                    The pinned piece loses its flexibility and can no longer defend other target squares effectively. A core grandmaster directive is: <strong className="text-slate-200">"Build pressure against the pinned piece immediately using lower-value pawns."</strong>
                  </p>
                </div>
              </article>
            </motion.div>
          )}

          {/* Tab: SOLVER PUZZLES */}
          {activeTab === "puzzles" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {/* Highlight Solve CTA Box */}
              <Card theme="gm" className="p-6 relative overflow-hidden bg-slate-900/60 border border-slate-800">
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-gm-primary/10 rounded-full blur-xl" />
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div>
                    <h3 className="font-geist text-lg font-bold text-white flex items-center gap-2">
                      <Brain className="w-5 h-5 text-gm-primary" /> Interactive Chessboard Solver
                    </h3>
                    <p className="text-xs text-slate-400 mt-1.5 max-w-xl">
                      Put your tactical knowledge to the test. Load live FEN game positions, solve target move sequences, and analyze positional chess rules with immediate feedback.
                    </p>
                  </div>
                  <Link href="/train?puzzle=puz2" className="shrink-0 w-full md:w-auto">
                    <Button variant="gmPrimary" className="w-full h-11 px-6 font-bold uppercase tracking-widest text-xs font-geist flex items-center justify-center gap-2 shadow-lg shadow-gm-primary/20">
                      Launch Solver <ExternalLink className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </Card>

              {/* Puzzle Gauntlet List */}
              <div className="space-y-4">
                <h3 className="font-geist text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Puzzle Gauntlet Setup
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {puzzles.map((puzzle) => (
                    <Card key={puzzle.id} theme="gm" className="p-5 bg-slate-950/20 border-slate-850 flex flex-col justify-between group hover:border-slate-805">
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                            puzzle.difficulty === "easy" 
                              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                              : puzzle.difficulty === "medium"
                                ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                                : "bg-rose-500/10 border-rose-500/20 text-rose-450"
                          }`}>
                            {puzzle.difficulty}
                          </span>
                          
                          <span className="text-[10px] text-slate-500 font-bold uppercase font-geist">
                            {puzzle.targetMoves.length} Moves
                          </span>
                        </div>

                        <h4 className="font-geist text-sm font-bold text-white group-hover:text-gm-primary transition-colors">
                          {puzzle.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 mt-2 font-inter leading-relaxed line-clamp-2">
                          {puzzle.hint}
                        </p>
                      </div>

                      <Link href={`/train?puzzle=${puzzle.id}`} className="mt-5">
                        <Button variant="gmOutline" className="w-full py-2 text-[10px] font-bold uppercase tracking-widest font-geist flex items-center justify-center gap-1.5 h-8">
                          Solve Challenge <ChevronRight className="w-3.5 h-3.5" />
                        </Button>
                      </Link>
                    </Card>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </main>
      </div>

      {/* Mobile bottom navigation bar sheet */}
      <BottomNav theme="gm" />
    </div>
  );
}
