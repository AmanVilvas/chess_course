"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { BottomNav } from "@/components/layout/bottom-nav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BoardContainer } from "@/components/puzzle/board-container";
import { MoveHistory } from "@/components/puzzle/move-history";
import { puzzles } from "@/lib/mockData";
import { 
  Trophy, 
  Sparkles, 
  HelpCircle, 
  ChevronRight, 
  Compass, 
  CheckCircle,
  Play,
  RotateCcw
} from "lucide-react";

function TacticalTrainerContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const puzzleParam = searchParams?.get("puzzle");

  // Get active puzzle, default to first puzzle if param not found
  const activePuzzle = puzzles.find((p) => p.id === puzzleParam) || puzzles[0];

  const [currentMoveIndex, setCurrentMoveIndex] = useState(0);
  const [successCount, setSuccessCount] = useState(0);

  // Sync index on puzzle swap
  useEffect(() => {
    setCurrentMoveIndex(0);
  }, [activePuzzle]);

  const handlePuzzleSelect = (puzzleId: string) => {
    router.push(`/train?puzzle=${puzzleId}`);
  };

  const handleSuccess = () => {
    setSuccessCount((prev) => prev + 1);
  };

  return (
    <div className="bg-gm-bg text-gm-text min-h-screen pb-20 lg:pb-0 font-inter selection:bg-gm-primary selection:text-slate-900">
      {/* Platform Header */}
      <Navbar theme="gm" />

      {/* Main Container Layout */}
      <main className="pt-24 max-w-container-max mx-auto px-4 md:px-8 py-4">
        
        {/* Title Grid */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gm-secondary font-geist">
              Tactical Lab
            </span>
            <h1 className="font-geist text-3xl font-extrabold tracking-tight text-white mt-1">
              Pattern Solver gauntlet
            </h1>
          </div>

          <div className="flex items-center gap-3 text-xs font-bold text-slate-350 bg-slate-900/60 border border-slate-800 px-4 py-2.5 rounded-xl font-geist uppercase">
            <Trophy className="w-4 h-4 text-gm-primary" /> Solve Score: <span className="text-gm-primary">{successCount} Completed</span>
          </div>
        </div>

        {/* Large Chessboard & Side details Pane */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN 1: Large Interactive Chessboard (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePuzzle.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="w-full flex justify-center"
              >
                <BoardContainer
                  initialFen={activePuzzle.fen}
                  targetMoves={activePuzzle.targetMoves}
                  annotations={activePuzzle.annotations}
                  hint={activePuzzle.hint}
                  successMessage={activePuzzle.successMessage}
                  onSuccess={handleSuccess}
                  onMoveIndexChange={setCurrentMoveIndex}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* COLUMN 2: Tactical stats and lists (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6 w-full">
            
            {/* Active Puzzle Stats Info card */}
            <Card theme="gm" hoverLift={false} className="p-6 bg-slate-900/60 border-slate-800">
              <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                activePuzzle.difficulty === "easy" 
                  ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                  : activePuzzle.difficulty === "medium"
                    ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                    : "bg-rose-500/10 border-rose-500/20 text-rose-450"
              }`}>
                {activePuzzle.difficulty}
              </span>

              <h2 className="font-geist text-xl font-bold text-white mt-3">
                {activePuzzle.title}
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed mt-2 font-inter">
                {activePuzzle.hint}
              </p>
            </Card>

            {/* Sync annotated move annotations history list */}
            <div className="w-full">
              <MoveHistory
                title="Syllabus Step-by-Step Analysis"
                annotations={activePuzzle.annotations}
                currentMoveIndex={currentMoveIndex}
              />
            </div>

            {/* Challenge Gauntlet Selector panel */}
            <Card theme="gm" hoverLift={false} className="p-6 bg-slate-900/60 border-slate-800">
              <h3 className="font-geist text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gm-secondary animate-pulse" /> Gauntlet Challenges
              </h3>
              
              <div className="flex flex-col gap-2.5">
                {puzzles.map((puzzle) => {
                  const isActive = puzzle.id === activePuzzle.id;
                  return (
                    <button
                      key={puzzle.id}
                      onClick={() => handlePuzzleSelect(puzzle.id)}
                      className={`flex items-center justify-between p-3 rounded-lg text-left transition-all ${
                        isActive
                          ? "bg-gm-primary/10 text-gm-primary border border-gm-primary/20 font-bold"
                          : "text-slate-400 hover:bg-slate-850 border border-slate-800/40 hover:text-slate-100 bg-slate-900/20"
                      }`}
                    >
                      <div>
                        <div className="font-geist text-xs text-slate-200">{puzzle.title}</div>
                        <span className="text-[9px] text-slate-500 font-bold uppercase font-geist">
                          Difficulty: {puzzle.difficulty}
                        </span>
                      </div>
                      <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? "text-gm-primary translate-x-1" : "text-slate-600"}`} />
                    </button>
                  );
                })}
              </div>
            </Card>
          </div>

        </div>

      </main>

      {/* Mobile navigation bottom drawer */}
      <BottomNav theme="gm" />
    </div>
  );
}

export default function TacticalTrainerPage() {
  return (
    <Suspense fallback={
      <div className="bg-gm-bg text-gm-text min-h-screen flex items-center justify-center font-geist uppercase text-xs tracking-widest animate-pulse">
        Loading Training Room...
      </div>
    }>
      <TacticalTrainerContent />
    </Suspense>
  );
}
