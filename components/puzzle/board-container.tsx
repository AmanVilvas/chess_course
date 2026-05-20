"use client";

import React, { useEffect } from "react";
import { Chessboard } from "react-chessboard";
import { useChessGame } from "@/hooks/useChessGame";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Play, Pause, RotateCcw, ArrowLeft, ArrowRight, ShieldCheck, ShieldAlert, Award } from "lucide-react";

interface BoardContainerProps {
  initialFen?: string;
  targetMoves?: string[];
  annotations?: string[];
  hint?: string;
  successMessage?: string;
  onSuccess?: () => void;
  onMoveIndexChange?: (index: number) => void;
}

export function BoardContainer({
  initialFen,
  targetMoves = [],
  annotations = [],
  hint = "",
  successMessage = "Success! Perfect execution.",
  onSuccess,
  onMoveIndexChange,
}: BoardContainerProps) {
  const {
    fen,
    moveHistory,
    currentIndex,
    isSolved,
    isFailed,
    makeMove,
    stepBackward,
    resetBoard,
    playbackActive,
    setPlaybackActive,
    turn,
  } = useChessGame({
    initialFen,
    targetMoves,
    onSolved: onSuccess,
  });

  // Call onMoveIndexChange when currentIndex changes
  useEffect(() => {
    if (onMoveIndexChange) {
      onMoveIndexChange(currentIndex);
    }
  }, [currentIndex, onMoveIndexChange]);

  // Autoplay moves loop simulation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (playbackActive && !isSolved && !isFailed && targetMoves.length > 0) {
      interval = setInterval(() => {
        const nextMove = targetMoves[currentIndex];
        if (nextMove) {
          const from = nextMove.substring(0, 2);
          const to = nextMove.substring(2, 4);
          makeMove(from, to);
        } else {
          setPlaybackActive(false);
        }
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [playbackActive, currentIndex, targetMoves, isSolved, isFailed, makeMove, setPlaybackActive]);

  const onPieceDrop = (sourceSquare: string, targetSquare: string) => {
    return makeMove(sourceSquare, targetSquare);
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-[560px] mx-auto">
      {/* Interactive Chessboard Canvas */}
      <Card theme="gm" className="relative p-2 rounded-2xl glow-primary overflow-hidden shadow-2xl border border-gm-border/40">
        <div className="rounded-xl overflow-hidden aspect-square w-full">
          <Chessboard
            position={fen}
            onPieceDrop={onPieceDrop}
            boardWidth={540}
            customDarkSquareStyle={{ backgroundColor: "#2d3449" }}
            customLightSquareStyle={{ backgroundColor: "#454652" }}
            customBoardStyle={{
              borderRadius: "8px",
              boxShadow: "0 5px 15px rgba(0, 0, 0, 0.5)",
            }}
          />
        </div>

        {/* Dynamic Success / Failure Overlay banners */}
        {isSolved && (
          <div className="absolute inset-0 bg-gm-bg/85 backdrop-blur-md flex flex-col justify-center items-center gap-4 p-8 text-center animate-fade-in">
            <div className="w-16 h-16 bg-gm-success/20 text-gm-success rounded-full flex items-center justify-center border border-gm-success">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="font-geist text-xl font-bold text-gm-success">Module Solved</h3>
            <p className="font-inter text-sm text-slate-300">{successMessage}</p>
            <Button variant="gmPrimary" onClick={resetBoard} className="mt-2">
              <RotateCcw className="w-4 h-4 mr-2" /> Train Again
            </Button>
          </div>
        )}

        {isFailed && (
          <div className="absolute inset-0 bg-gm-bg/85 backdrop-blur-md flex flex-col justify-center items-center gap-4 p-8 text-center animate-fade-in">
            <div className="w-16 h-16 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center border border-rose-500">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <h3 className="font-geist text-xl font-bold text-rose-400">Incorrect Move</h3>
            <p className="font-inter text-sm text-slate-300">That was not the optimal sequence. Try analyzing the position again!</p>
            <div className="flex gap-4 mt-2">
              <Button variant="gmOutline" onClick={resetBoard}>
                Retry Puzzle
              </Button>
              {hint && (
                <Button variant="gmGhost" className="text-gm-secondary hover:text-gm-secondary/80" onClick={() => alert(`HINT: ${hint}`)}>
                  Reveal Hint
                </Button>
              )}
            </div>
          </div>
        )}
      </Card>

      {/* Move Playback Navigation Toolbar */}
      <Card theme="gm" className="p-4 rounded-xl flex justify-between items-center bg-slate-900/60 border border-slate-800">
        <div className="flex gap-2">
          {/* Reset */}
          <Button variant="gmOutline" size="icon" onClick={resetBoard} title="Reset Board">
            <RotateCcw className="w-4 h-4" />
          </Button>

          {/* Prev */}
          <Button variant="gmOutline" size="icon" onClick={stepBackward} disabled={moveHistory.length === 0} title="Step Backward">
            <ArrowLeft className="w-4 h-4" />
          </Button>

          {/* Play/Pause */}
          <Button
            variant="gmOutline"
            size="icon"
            onClick={() => setPlaybackActive(!playbackActive)}
            disabled={isSolved || isFailed || targetMoves.length === 0}
            title={playbackActive ? "Pause" : "Autoplay Sequence"}
          >
            {playbackActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
        </div>

        {/* Turn state indicator */}
        <div className="text-xs font-semibold uppercase tracking-wider font-geistmono text-gm-primary flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${turn === "w" ? "bg-white border border-slate-600" : "bg-black"}`} />
          {turn === "w" ? "White to Move" : "Black to Move"}
        </div>
      </Card>
    </div>
  );
}
