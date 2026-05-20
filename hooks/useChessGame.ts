"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { Chess } from "chess.js";

interface UseChessGameProps {
  initialFen?: string;
  targetMoves?: string[];
  onSolved?: () => void;
  onFailed?: () => void;
}

export function useChessGame({
  initialFen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
  targetMoves = [],
  onSolved,
  onFailed,
}: UseChessGameProps = {}) {
  const chessRef = useRef<Chess>(new Chess(initialFen));
  const [fen, setFen] = useState(initialFen);
  const [moveHistory, setMoveHistory] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSolved, setIsSolved] = useState(false);
  const [isFailed, setIsFailed] = useState(false);
  const [playbackActive, setPlaybackActive] = useState(false);

  // Sync with initial FEN when puzzle changes
  useEffect(() => {
    chessRef.current = new Chess(initialFen);
    setFen(initialFen);
    setMoveHistory([]);
    setCurrentIndex(0);
    setIsSolved(false);
    setIsFailed(false);
    setPlaybackActive(false);
  }, [initialFen]);

  // Main move validation
  const makeMove = useCallback(
    (from: string, to: string) => {
      if (isSolved || isFailed) return false;

      try {
        const chess = chessRef.current;
        const moveAttempt = `${from}${to}`;
        const targetMove = targetMoves[currentIndex];

        // Check if move matches the puzzle target sequence
        if (targetMoves.length > 0) {
          if (moveAttempt.toLowerCase() !== targetMove?.toLowerCase()) {
            setIsFailed(true);
            if (onFailed) onFailed();
            return false;
          }
        }

        // Execute the move in chess.js
        const result = chess.move({ from, to, promotion: "q" });
        if (result) {
          const newHistory = [...moveHistory, result.san];
          setFen(chess.fen());
          setMoveHistory(newHistory);
          const nextIndex = currentIndex + 1;
          setCurrentIndex(nextIndex);

          // Verify if puzzle is fully solved
          if (targetMoves.length > 0 && nextIndex === targetMoves.length) {
            setIsSolved(true);
            if (onSolved) onSolved();
          }
          return true;
        }
      } catch (error) {
        console.error("Invalid move attempt:", error);
      }
      return false;
    },
    [targetMoves, currentIndex, moveHistory, isSolved, isFailed, onSolved, onFailed]
  );

  // Playback Navigation helpers
  const stepBackward = useCallback(() => {
    const chess = chessRef.current;
    const history = chess.history({ verbose: true });
    if (history.length === 0) return;

    // Undo the last move
    chess.undo();
    setFen(chess.fen());
    setMoveHistory(chess.history());
    setCurrentIndex((prev) => Math.max(0, prev - 1));
    setIsSolved(false);
    setIsFailed(false);
  }, []);

  const resetBoard = useCallback(() => {
    chessRef.current = new Chess(initialFen);
    setFen(initialFen);
    setMoveHistory([]);
    setCurrentIndex(0);
    setIsSolved(false);
    setIsFailed(false);
  }, [initialFen]);

  return {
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
    turn: chessRef.current.turn(),
  };
}
